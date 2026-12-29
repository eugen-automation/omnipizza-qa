import { test as base, type APIRequestContext } from '@playwright/test';
import { api, web, marketHeaders } from '../config/sandbox';
import { LoginPage } from '../pages/LoginPage';
import { CatalogPage } from '../pages/CatalogPage';

type Fixtures = { client: APIRequestContext; login: LoginPage; catalog: CatalogPage };
export const test = base.extend<Fixtures>({
  client: async ({ playwright }, use) => {
    const client = await playwright.request.newContext({
      baseURL: api, extraHTTPHeaders: marketHeaders, timeout: 40_000, maxRedirects: 0
    });
    try { await use(client); } finally { await client.dispose(); }
  },
  login: async ({ page, context, browser }, use, info) => {
    info.annotations.push({type:'engine',description:browser.version()});
    await context.route('**/*', route => {
      const origin = new URL(route.request().url()).origin;
      return [web, api].includes(origin) ? route.continue() : route.abort();
    });
    await use(new LoginPage(page));
  },
  catalog: async ({ page }, use) => { await use(new CatalogPage(page)); }
});
export { expect } from '@playwright/test';