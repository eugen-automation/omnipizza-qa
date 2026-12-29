import test from 'node:test';
import assert from 'node:assert/strict';
import { isProfile, userLabel, complete, expected } from '../helpers/observations.ts';

test('Profile gate includes queries and excludes other origins and paths', () => {
  const matches = (url: string) => isProfile(new URL(url), 'https://demo.invalid', '/profile');
  assert(matches('https://demo.invalid/profile?locale=en'));
  assert(!matches('https://other.invalid/profile'));
  assert(!matches('https://demo.invalid/profile/more'));
});
test('Identity label rejects lookalikes', () => {
  const label = userLabel('standard_user');
  assert(label.test('standard_user'));
  assert(!label.test('Welcome, standard_user!'));
  assert(!label.test('standard_user2'));
  assert(!label.test('other_standard_user'));
});
test('Missing, repeated, skipped or retried rows cannot pass a full gate', () => {
  const rows = expected('full').map(key => ({key, attempt:1, status:'passed'}));
  assert.equal(rows.length,13);
  assert(complete('full', rows));
  assert(!complete('full', rows.slice(1)));
  assert(!complete('full', [...rows.slice(1), rows[1]]));
  assert(!complete('full', [{...rows[0],status:'skipped'}, ...rows.slice(1)]));
  assert(!complete('full', [{...rows[0],attempt:2}, ...rows.slice(1)]));
});