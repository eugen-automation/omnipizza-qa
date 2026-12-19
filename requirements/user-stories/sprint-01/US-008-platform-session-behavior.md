# US-008 — Platform-specific session behavior

**Story ID:** US-008  
**Title:** Platform-specific session behavior  
**User story:** As a Mobile customer, I want my current session and deep-link entry to behave consistently so that I reach the intended screen with the intended authenticated state.  
**Business objective:** Define Mobile session continuity and deep-link entry without duplicating Web persistence in US-005.

## Description

Mobile uses in-memory state by default and supports optional token injection through a deep link. The PRD identifies an existing-token Mobile redirect path without defining its rules; Sprint 1 project decisions below establish those rules. Web persistence remains in US-005.

## Acceptance criteria

1. Mobile uses in-memory state by default; the current baseline has no persistent auth store.
2. A Mobile `omnipizza://` deep link may provide an `accessToken` that injects auth at deep-link time and bypasses the login screen.
3. Mobile deep links may carry the PRD's optional `market`, `lang`, `hydrateCart`, and `resetSession` parameters. This story defines only the session-related effects of `market` and `resetSession`; detailed `lang` and `hydrateCart` effects are outside Sprint 1 session scope.
4. Mobile auth remains in memory through screen navigation and background/foreground transitions while the app process stays alive; it is not restored after process termination and relaunch.
5. An injected `accessToken` replaces the existing in-memory token only after `GET /api/auth/profile` accepts it. If that request returns `401`, Mobile clears in-memory auth, returns to login with `Session expired`, and does not open the deep-link target screen.
6. For a deep link with `resetSession=true`, Mobile clears its in-memory token, cart, and last order before applying any injected token. A supplied `market` selects the market for the resulting session; if it changes the prior market, local and current-session backend carts are cleared as in US-004. With no valid token after reset, Mobile remains on login with the selected market.

## Decision provenance

RF-018–RF-020 identify the Sprint 1 decisions on Mobile lifecycle, injected-token precedence, and session-related deep-link parameters. AC1–AC3 reflect the PRD baseline; AC4–AC6 are project decisions.

## Business rules

- The Mobile existing-token redirect path is mentioned in the PRD; the validation, precedence, and rejection behavior in AC5 are project decisions.
- Deep-link parameters are optional; no persistence beyond the Mobile in-memory baseline is specified.

**Supported platforms:** Mobile (Android and iOS); Web session persistence is covered by US-005.  
**Dependencies:** Mobile login/auth state and the documented `omnipizza://` entry mechanism.  
**Source PRD section:** [§3.1–3.2, §6.2, §11.2–11.3](../../source/Product_Requirement_Doc.md).
