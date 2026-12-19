# US-002 — Invalid login

**Story ID:** US-002  
**Title:** Invalid login  
**User story:** As a person attempting to sign in, I want invalid credentials to be rejected visibly so that I know the attempt did not authenticate me.  
**Business objective:** Prevent invalid credentials from establishing an authenticated session.

## Description

The PRD covers a wrong password for a known user and an unknown username. Both are rejected by the authentication API and remain on the login UI.

## Acceptance criteria

1. A wrong password for `standard_user` returns `401 Unauthorized`.
2. An unknown username returns `401 Unauthorized`.
3. For either case, the UI stays on login, shows an error, and does not persist a token.
4. Web and Mobile show `Invalid username or password` for either invalid-credential outcome.
5. When `username` is outside 3–50 characters or `password` is outside 6–100 characters, the API returns `400 Bad Request`; Web and Mobile remain on login and show a field-level validation error for the offending input.

## Decision provenance

RF-004–RF-005 identify the Sprint 1 decisions on the visible message and input-length violation outcome. The `401` invalid-credential responses and length limits are PRD-confirmed; AC4–AC5 add project decisions.

## Business rules

- Login request `username` length is 3–50; `password` length is 6–100.
- HTTP exceptions use structured JSON containing `error`, `status_code`, and `timestamp`.
- Errors are visible near the relevant control or in a clear form-level banner (PRD §10.2). The message in AC4 is a project decision, not original PRD text.

**Supported platforms:** Web, Mobile (Android and iOS), API.  
**Dependencies:** Login flow and `POST /api/auth/login` from US-001.  
**Source PRD section:** [§6.1, §7.1, §8–10.2 (NF-AUTH-001, NF-AUTH-002)](../../source/Product_Requirement_Doc.md).
