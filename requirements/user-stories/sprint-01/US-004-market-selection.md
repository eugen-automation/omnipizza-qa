# US-004 — Market selection at login

**Story ID:** US-004  
**Title:** Market selection at login  
**User story:** As a customer, I want to select my market when signing in so that the ordering flow uses that market's language, currency, pricing, and checkout fields.  
**Business objective:** Support the PRD's multi-market ordering experience.

## Description

Web and Mobile offer market selection at login. The supported markets are `MX`, `US`, `CH`, and `JP`.

## Acceptance criteria

1. Market selection at login supports `MX`, `US`, `CH`, and `JP` on Web and Mobile.
2. The selected market influences currency/pricing, required checkout fields, and default language.
3. Default languages map as `MX → es`, `US → en`, `CH → de`, `JP → ja`.
4. Switzerland supports a `DE/FR` language toggle after login.
5. Changing market clears the cart in the Web and Mobile stores.
6. A customer must select a market before submitting login; no market is preselected. After successful authentication, the selected market is associated with the JWT `sid` session.
7. On catalog requests, Web and Mobile send the current market language in `X-Language`; the CH DE/FR toggle updates that value. A direct API catalog request without `X-Language` still defaults to `en`.
8. Changing market also clears that JWT `sid` session's backend cart before checkout can hydrate from it.

## Decision provenance

RF-008–RF-010 identify the Sprint 1 decisions on selection timing, client language headers, and backend-cart clearing. AC1–AC5 and the API's absent-header default are PRD-confirmed; AC6–AC8 add project decisions.

## Business rules

- Supported markets are limited to `MX`, `US`, `CH`, and `JP` in the PRD.
- Cart state and market are keyed by the login JWT's `sid` claim, not username; concurrent logins for one user have isolated carts.
- No market is preselected; selection precedes login submission (project decision RF-008). The market is associated with the new JWT `sid` after successful authentication.

**Supported platforms:** Web, Mobile (Android and iOS), API for country/market data.  
**Dependencies:** Login flow; country configuration API and authenticated market/session behavior described in the PRD.  
**Source PRD section:** [§3.1–3.3, §6.3–6.4, §6.7, §6.7.1, §8](../../source/Product_Requirement_Doc.md).
