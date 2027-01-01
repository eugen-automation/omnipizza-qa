import { isProfile } from '../../../helpers/observations';
import { test, expect } from '../../../fixtures/test';
import { api, loginPath, profilePath } from '../../../config/sandbox';
import { account } from '../../../config/environment.cjs';

for (const hold of [false, true]) {
  const scenario = hold ? 'AC4 PROFILE-INDEPENDENCE' : 'AC3 TC-003';
  test('US-001 ' + scenario, async ({page, login, catalog}, info) => {
    const { username: standard, password } = account('STANDARD');
    const profileURL = (url: URL) => isProfile(url, api, profilePath);
    let pending = false;
    let received = false;
    let release!: () => void;
    const gate = new Promise<void>(resolve => { release = resolve; });
    if (hold) {
      page.on('response', r => {
        if (profileURL(new URL(r.url())) && r.request().method() === 'GET') received = true;
      });
      await page.route(profileURL, async route => {
        if (route.request().method() !== 'GET') return route.fallback();
        pending = true;
        await gate;
        await route.abort();
      });
    }
    try {
      await login.open();
      await expect(login.screen).toBeVisible();
      await expect(catalog.logout).toBeHidden();
      const [response] = await Promise.all([
        page.waitForResponse(r => r.url() === api + loginPath && r.request().method() === 'POST'),
        login.submit(standard, password)
      ]);
      expect(response.status()).toBe(200);
      await expect(login.screen).toBeHidden();
      await expect(catalog.screen).toBeVisible();
      await expect(catalog.cards.first()).toBeVisible();
      await expect(catalog.logout).toBeVisible();
      await expect(catalog.signedInUser(standard)).toHaveCount(1);
      if (hold) {
        expect(received).toBe(false);
        info.annotations.push({type:'profile',description:pending ? 'held' : 'absent'});
      }
    } finally {
      release();
      if (hold) await page.unrouteAll({behavior:'wait'});
    }
  });
}