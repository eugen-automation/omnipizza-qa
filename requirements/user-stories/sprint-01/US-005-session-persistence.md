# US-005 — Web session persistence

**Story ID:** US-005  
**Title:** Web session persistence  
**User story:** As a signed-in Web customer, I want my authentication state to survive a page reload so that I can continue my ordering flow.  
**Business objective:** Maintain continuity across Web reloads.

## Description

The Web client persists authentication and other client state in browser storage. Its auth state survives reloads; a release key/version change may reset it to avoid stale sessions.

## Acceptance criteria

1. Web authentication state persists across page reloads.
2. Web client state persisted in browser storage includes auth, country, cart, profile, and last order.
3. On a Web release key/version change, stored auth state is cleared and the client returns to login; this rule does not clear other stored client data.
4. After a page reload, Web restores auth, country, cart, profile, and last order from browser storage while the token is valid.

## Decision provenance

RF-011–RF-012 identify the Sprint 1 decisions on restoration after reload and the mandatory release-version reset. AC3–AC4 are project decisions; Web auth persistence across reloads and the listed browser-stored data are PRD-confirmed.

## Business rules

- The PRD says auth *can* be reset on a release key/version change. Sprint 1 requires it on each such change (project decision RF-012).
- Mobile persistence is addressed separately in US-008.

**Supported platforms:** Web.  
**Dependencies:** Successful authentication (US-001) and Web browser storage.  
**Source PRD section:** [§3.1, §6.2](../../source/Product_Requirement_Doc.md).
