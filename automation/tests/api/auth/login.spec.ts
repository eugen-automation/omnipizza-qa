import { test, expect } from '../../../fixtures/test';
import { api, loginPath, marketHeaders, profilePath } from '../../../config/sandbox';
import { baseline, exploratory, fixturePassword, standard } from '../../../data/personas';
import { violations } from '../../../helpers/loginContract';

for (const username of [...baseline, ...exploratory]) {
  const id = exploratory.includes(username) ? 'EXP' : username === standard ? 'TC-001' : 'TC-002';
  test(`US-001 AC1-2 ${id} ${username}`, async ({client}) => {
    const response = await client.post(loginPath, {data: {username, password: fixturePassword()}});
    expect(response.status()).toBe(200);
    const issues = violations(response.status(), await response.json(), username);
    expect(issues).toEqual([]);
  });
}

test('US-001 AC4 TC-005 standard_user', async ({client, playwright}) => {
  const response = await client.post(loginPath, {data: {username:standard, password:fixturePassword()}});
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