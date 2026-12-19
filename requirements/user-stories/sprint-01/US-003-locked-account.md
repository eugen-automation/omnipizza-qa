# US-003 — Locked account

**Story ID:** US-003  
**Title:** Locked account  
**User story:** As a locked-out test user, I want my sign-in attempt to be clearly refused so that I know I cannot enter the ordering flow.  
**Business objective:** Represent the PRD's deterministic locked-account behavior distinctly from invalid credentials.

## Description

The `locked_out_user` persona is blocked even with its valid password.

## Acceptance criteria

1. `locked_out_user` with `pizza123` receives `403 Forbidden` from `POST /api/auth/login`.
2. The UI stays on login and displays a visible lockout message.
3. Web and Mobile display `Account locked` for the `403` outcome.
4. A fresh locked-account attempt stores no token and does not establish authenticated client state.

## Decision provenance

RF-006–RF-007 identify the Sprint 1 decisions on the lockout message and client-state outcome. The `403` and remaining on login are PRD-confirmed; AC3–AC4 add project decisions.

## Business rules

- The locked-account outcome is `403`, not the `401` used for invalid credentials.
- HTTP exceptions use structured JSON containing `error`, `status_code`, and `timestamp`.
- The PRD does not define a lockout duration, retry count, or unlock process.

**Supported platforms:** Web, Mobile (Android and iOS), API.  
**Dependencies:** Login flow and deterministic `locked_out_user` persona.  
**Source PRD section:** [§5, §6.1, §8–10.2 (NF-AUTH-003)](../../source/Product_Requirement_Doc.md).
