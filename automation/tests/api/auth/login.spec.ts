import { test, expect } from '../../../fixtures/test';
import { api, loginPath, marketHeaders, profilePath } from '../../../config/sandbox';
import { account } from '../../../config/environment.cjs';
import { violations } from '../../../helpers/loginContract';

// Stable case labels keep the evidence independent of login values.
for (const [role, id, label] of [
  ['STANDARD', 'TC-001', 'standard_user'],
  ['PROBLEM', 'TC-002', 'problem_user'],
  ['PERFORMANCE', 'TC-002', 'performance_glitch_user'],
  ['ERROR', 'TC-002', 'error_user'],
  ['A11Y', 'EXP', 'a11y_glitch_user'],
  ['SECURITY', 'EXP', 'security_glitch_user'],
]) {
  test('US-001 AC1-2 ' + id + ' ' + label, async ({client}) => {
    const { username, password } = account(role);
    const response = await client.post(loginPath, {data: {username, password}});
    expect(response.status()).toBe(200);
    const issues = violations(response.status(), await response.json(), username);
    expect(issues).toEqual([]);
  });
}

test('US-001 AC4 TC-005 standard_user', async ({client, playwright}) => {
  const { username: standard, password } = account('STANDARD');
  const response = await client.post(loginPath, {data: {username:standard, password}});
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(violations(response.status(), body, standard)).toEqual([]);
  const isolated = await playwright.request.newContext({baseURL:api, maxRedirects:0, timeout:20_000});
  try {
    const profile = await isolated.get(profilePath, {headers:{
      ...marketHeaders, Authorization: 'Bearer ' + body.access_token
    }});
    expect(profile.status()).toBe(200);
    expect((await profile.json()).username === standard).toBe(true);
  } finally { await isolated.dispose(); }
});