# US-007 — Logout

**Story ID:** US-007  
**Title:** Logout  
**User story:** As a signed-in customer, I want to log out on Web or Mobile so that the app returns to login without retaining my active client session.  
**Business objective:** End the active client session on both platforms and clear the state defined for each.

## Description

The PRD explicitly defines Mobile logout behavior and Web automatic logout on API `401`. The manual Web logout outcome and Mobile server-session boundary are Sprint 1 project decisions.

## Acceptance criteria

1. Mobile logout clears token, cart, and last-order state.
2. Mobile logout returns to the login flow.
3. Manual Web logout clears browser-stored auth, country, cart, profile, and last order, then returns to login.
4. Mobile manual logout does not call a server session-reset endpoint or revoke the issued JWT; the token remains subject to normal expiration.

## Decision provenance

RF-016–RF-017 identify the Sprint 1 decisions to include manual Web logout and define Mobile logout as client-only. AC1–AC2 are PRD-confirmed; AC3–AC4 are project decisions. Web automatic logout on API `401` remains in US-006.

## Business rules

- The PRD does not specify backend token revocation, server-session deletion, or Web manual-logout state clearing; the project decisions above define the Sprint 1 behavior.
- Web automatic logout on an API `401` is covered by US-006; it is not a Mobile manual-logout criterion.

**Supported platforms:** Web, Mobile (Android and iOS).  
**Dependencies:** An active client session; Web browser storage and Mobile in-memory state.  
**Source PRD section:** [§6.2, §9, §11.4](../../source/Product_Requirement_Doc.md).
