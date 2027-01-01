# Static login accounts

Copy .env.example to .env in the repository root for local use. Node 26 reads the file for Playwright and the Android Run-Login.ps1 wrapper. Jenkins can inject the same keys as environment variables, which take precedence. Bind credentials as masked values and keep raw diagnostics private.

Set WEB_BASE_URL and API_BASE_URL to the approved origins in automation/config/sandbox.ts for Playwright, including discovery. Set ANDROID_APP_ID to com.omnipizza.app for Android. Other targets are rejected.

Supply each required role's _USERNAME and _PASSWORD pair. Web and Android smoke use STANDARD. Android persona runs use PROBLEM, PERFORMANCE and ERROR. Regression uses all four. API adds A11Y and SECURITY. Reserve LOCKED for negative tests. Report labels remain fixed across runs. Never commit .env.
