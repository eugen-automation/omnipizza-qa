# OmniPizza Playwright • US-001

From automation/ use Node 26, npm ci --ignore-scripts and npx playwright install --only-shell chromium firefox webkit on an approved test machine. Windows PowerShell can use npm.cmd and npx.cmd. The lockfile pins Playwright Test 1.66.1. Keep the sibling requirements folder available for the synthetic PRD fixture.

| Command | Scope |
| --- | --- |
| npm run typecheck | Strict TypeScript |
| npm run test:controls | Offline oracle and reporting controls |
| npm run list | List discovery without logging in |
| npm run test:api | Seven API checks including two exploratory logins |
| npm run test:web | Two Web cases per engine |
| npm test | Full live matrix |
| npm run ci | Type check, offline controls, discovery and full live run |

Live commands use only the approved Render sandbox. They create synthetic sessions. No authenticated storage is persisted. Use a dedicated runner with restricted egress, since Playwright routing alone cannot enforce network isolation. Do not enable trace, video, debug logging or screenshots. Do not publish test-results. Browser contexts and API clients are test scoped. The separate profile client cannot inherit login cookies. UI tests type credentials and verify visible catalog, exact identity in a header button and logout. An optional profile GET is held until assertions finish.

The matrix in helpers/observations.ts is an independent expected inventory. Update it deliberately when changing coverage. A partial grep or skipped target fails the normal gate. For scoped runs use the named npm scripts. No automatic retries.

Each run prints a unique ../evidence/playwright directory. Archive only that run's summary.json, junit.xml and allure-results. Jenkins can consume the XML and an Allure installation can consume the minimal result JSON. No service is contacted. Inspect the process exit status even if no report exists. Reports allowlist identifiers and omit raw failures. Use a filtered source line and target to triage a mismatch. The previous script is retained outside discovery as web/US-001.ts.retired.

Mobile has its own [Maestro workspace](mobile/.maestro/README.md).