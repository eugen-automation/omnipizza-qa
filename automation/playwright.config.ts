import { defineConfig } from '@playwright/test';
import { web } from './config/sandbox';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 20_000 },
  forbidOnly: true,
  retries: 0,
  workers: 2,
  reporter: [['./reporters/filtered.ts']],
  use: {
    baseURL: web,
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
    serviceWorkers: 'block',
    screenshot: 'off', trace: 'off', video: 'off',
    viewport: {width: 1440, height: 900},
    locale: 'en-US'
  },
  projects: [
    {name: 'api', testMatch: '**/api/**/*.spec.ts'},
    ...(['chromium','firefox','webkit'] as const).map(browserName => ({
      name: browserName, testMatch: '**/web/**/*.spec.ts', use: {browserName}
    }))
  ]
});