export function isProfile(url: URL, origin: string, path: string) {
  return url.origin === origin && url.pathname === path;
}
export function userLabel(username: string) {
  if (!/^\w+$/.test(username)) throw Error('Unsupported fixture identity');
  return new RegExp('^' + username + '$');
}

const apiCases = [
  'AC1-2 TC-001 standard_user',
  'AC1-2 TC-002 problem_user',
  'AC1-2 TC-002 performance_glitch_user',
  'AC1-2 TC-002 error_user',
  'AC1-2 EXP a11y_glitch_user',
  'AC1-2 EXP security_glitch_user',
  'AC4 TC-005 standard_user'
].map(title => 'api US-001 ' + title);
const webCases = ['chromium','firefox','webkit'].flatMap(engine =>
  ['AC3 TC-003','AC4 PROFILE-INDEPENDENCE'].map(title => engine + ' US-001 ' + title)
);
export type Scope = 'api' | 'web' | 'full';
export function expected(scope: Scope) {
  return scope === 'api' ? apiCases : scope === 'web' ? webCases : [...apiCases,...webCases];
}
export function complete(scope: Scope, rows: {key:string; attempt:number; status:string}[]) {
  const remaining = new Set(expected(scope));
  return rows.every(r => r.attempt === 1 && r.status === 'passed' && remaining.delete(r.key))
    && remaining.size === 0;
}