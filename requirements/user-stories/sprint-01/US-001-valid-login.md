# US-001 — Valid login

**Story ID:** US-001  
**Title:** Valid login  
**User story:** As an OmniPizza test user, I want to sign in with valid credentials so that I can use authenticated features.  
**Business objective:** Provide an authenticated entry point for the Web and Mobile ordering flows.

## Description

The authentication API authenticates the PRD's deterministic test users and issues a JWT access token. Web and Mobile include login flows.

## Acceptance criteria

1. `POST /api/auth/login` authenticates a PRD test user with valid credentials, except the separately specified `locked_out_user`, and returns `200` with an access-token payload.
2. The response includes `access_token`, `token_type`, `username`, and `behavior`.
3. After successful ordinary login, Web and Mobile display the catalog in an authenticated state.
4. With a valid JWT, a separate `GET /api/auth/profile` request returns current-user profile metadata; fetching it is not required to complete login.

## Decision provenance

RF-001–RF-003 identify the Sprint 1 decisions on persona scope, post-login destination, and profile-fetch boundary. AC3 and the login-completion boundary in AC4 are project decisions; API response fields and profile endpoint behavior come from the PRD.

## Business rules

- The PRD defines `standard_user` / `pizza123` as the normal-flow persona; other defined personas have behavior-specific effects.
- Sprint 1 successful-login scope includes PRD-defined personas with valid credentials except `locked_out_user` (project decision RF-001).
- Login request `username` length is 3–50; `password` length is 6–100.

**Supported platforms:** Web, Mobile (Android and iOS), API.  
**Dependencies:** The deterministic test-user list and authentication API described in the PRD.  
**Source PRD section:** [§3.1–3.3, §5, §6.1, §7.1, §8](../../source/Product_Requirement_Doc.md).
