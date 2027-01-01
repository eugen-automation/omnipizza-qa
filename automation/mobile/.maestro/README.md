# OmniPizza Android login • US-001

Maestro 2.12.1, com.omnipizza.app 1.1.8. Use a single approved, unlocked test device with the installed app signed out. Keep it awake. These flows use the deployed sandbox and a synthetic credential. No iOS coverage is implied.

From automation/mobile, run `./Run-Login.ps1 -Tag smoke` for TC-004, `-Tag persona` for three exploratory variants or `-Tag regression` for all four. The wrapper supplies [static login data](../../../test-data/README.md). Keep CLI diagnostics in the private temporary directory and out of reports. Only filtered per-flow outcomes belong in evidence. Never commit runner captures. Use `maestro check-syntax .maestro/flows/auth/ValidLogin.yaml` for syntax only.

Discovery matches feature entries only. OpenLogin launches without clearing data or granting permissions and requires the login form. Login selects the supplied market and submits typed credentials. AuthenticatedCatalog requires visible pizza content, authenticated navigation and no login button. Logout verifies return to login. If interrupted after login, confirm the owned synthetic session and sign out before restarting. A failure must remain in the attempt record.

US is a setup choice. Market localization and persistence are outside TC-004. The catalog does not show a username. These checks establish the observable signed-in state, not exact identity. Distinguishing an optional profile fetch from waiting on it requires an independent approved network control. Token injection cannot validate the login UI.