# US-006 — Session expiration and unauthorized response

**Story ID:** US-006  
**Title:** Session expiration and unauthorized response  
**User story:** As a signed-in customer, I want an expired or invalid token to stop authorizing protected requests so that the app does not continue using an invalid session.  
**Business objective:** Bound authenticated access to a valid JWT.

## Description

The PRD gives the backend a 30-minute JWT expiration target. Project decisions set the exact default expiry boundary and Mobile response. Invalid or expired JWTs produce `401` on protected requests. Web reacts to an API `401`, not a local timer.

## Acceptance criteria

1. In the default backend configuration, the JWT expiry claim is 30 minutes after issuance; the server rejects the token when that claim is reached, without a grace period.
2. A protected endpoint called with an invalid or expired JWT returns `401 Unauthorized`.
3. On an API `401`, the Web client clears auth state and redirects to login.
4. On a protected API `401`, Mobile clears its in-memory token, returns to login, and shows `Session expired`; the screen presents the message.
5. Web does not initiate logout solely because a local timer reaches the token expiry time; its logout-and-redirect transition occurs on an API `401`.

## Decision provenance

RF-013–RF-015 identify the Sprint 1 decisions on the default expiry boundary, response-driven Web handling, and Mobile `401` outcome. The PRD already confirms protected-request `401` and Web clear-and-redirect behavior; AC1, AC4, and AC5 add project decisions.

## Business rules

- Protected endpoints require authorization as identified in the API contract map.
- Mobile-wide clear-and-redirect on a protected API `401` is a project decision (RF-015), not a PRD-confirmed baseline.

**Supported platforms:** API and Web; Mobile for API error propagation.  
**Dependencies:** JWT issuance from US-001 and protected API endpoints.  
**Source PRD section:** [§6.1–6.2, §8–10.1 (NF-AUTH-004)](../../source/Product_Requirement_Doc.md).
