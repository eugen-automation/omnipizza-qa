import type { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { complete, expected, type Scope } from '../helpers/observations';

type Row = {
  project: string; title: string; status: string; attempt: number; ms: number;
  line?: number; engine?: string; profile?: string
};
export default class Filtered implements Reporter {
  private rows: Row[] = [];
  private errors = 0;
  private scope: Scope = process.env.npm_lifecycle_event === 'test:api' ? 'api'
    : process.env.npm_lifecycle_event === 'test:web' ? 'web' : 'full';

  printsToStdio() { return true; }
  onError() { this.errors++; }
  onStdOut() {}
  onStdErr() {}

  onTestEnd(test: TestCase, result: TestResult) {
    const project = test.parent.project()!.name;
    if (!expected(this.scope).includes(project + ' ' + test.title)) {
      this.errors++;
      return;
    }
    const row: Row = {
      project, title:test.title, status:result.status, attempt:result.retry + 1,
      ms:result.duration, line:result.error?.location?.line
    };
    for (const a of result.annotations) {
      if (a.type==='engine' && /^[0-9.]+$/.test(a.description ?? '')) row.engine=a.description;
      if (a.type==='profile' && ['held','absent'].includes(a.description ?? '')) row.profile=a.description;
    }
    this.rows.push(row);
    console.log(JSON.stringify(row));
  }

  async onEnd(run: FullResult) {
    const folder = resolve(__dirname, '../../evidence/playwright', randomUUID());
    const allure = resolve(folder,'allure-results');
    mkdirSync(allure,{recursive:true});
    const ok = complete(this.scope, this.rows.map(r => ({...r, key:r.project+' '+r.title})));
    const status = this.errors || !ok ? 'failed' as const : run.status;
    const data = {utc:run.startTime, scope:this.scope, status, errors:this.errors, rows:this.rows};
    writeFileSync(resolve(folder,'summary.json'),JSON.stringify(data,null,2));

    const xml: string[] = [];
    const record = (project: string, name: string, passed: boolean, ms: number) => {
      const uuid = randomUUID();
      const title = project + ' ' + name;
      writeFileSync(resolve(allure,uuid+'-result.json'),JSON.stringify({
        uuid, name:title, fullName:title, status:passed?'passed':'failed', stage:'finished',
        labels:[{name:'suite',value:'US-001'}, {name:'subSuite',value:project}]
      }));
      xml.push(`<testcase classname="${project}" name="${name}" time="${ms/1000}">${passed?'':'<failure message="Check failed or incomplete"/>'}</testcase>`);
    };
    for (const row of this.rows) record(row.project,row.title,row.status==='passed',row.ms);
    if (status !== 'passed') record('runner','Run incomplete or failed',false,0);
    const failures = xml.filter(line => line.includes('<failure')).length;
    writeFileSync(resolve(folder,'junit.xml'),
      `<testsuite name="US-001-${this.scope}" tests="${xml.length}" failures="${failures}">${xml.join('')}</testsuite>`);
    console.log(folder);
    return {status};
  }
}