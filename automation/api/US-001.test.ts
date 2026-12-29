import test from 'node:test';
import assert from 'node:assert/strict';

import { violations } from '../helpers/loginContract.ts';

for (const persona of ['standard_user','problem_user','performance_glitch_user','error_user']) {
  const sample = {username:persona, access_token:'synthetic-placeholder', token_type:'sample', behavior:'sample'};
  const check = (raw: unknown, status = 200) => violations(status, raw, persona);
  test(persona + ' accepts minimum fields without profile and tolerates extra fields', () => {
    assert.deepEqual(check(sample), []);
    assert.deepEqual(check({...sample, extra:true}), []);
  });
  for (const key of Object.keys(sample)) test(persona + ' missing ' + key, () => {
    const copy: Record<string,unknown> = {...sample};
    delete copy[key];
    assert.deepEqual(check(copy), ['missing:' + key]);
  });
  test(persona + ' status', () => assert.deepEqual(check(sample, 201), ['status']));
  test(persona + ' body', () => {
    for (const bad of [null, [], 'invalid']) assert.deepEqual(check(bad), ['body']);
  });
  test(persona + ' identity', () => assert.deepEqual(check({...sample, username:'different'}), ['identity']));
  test(persona + ' token', () => {
    for (const value of ['', ' ', null, 0]) assert.deepEqual(check({...sample, access_token:value}), ['token']);
  });
}