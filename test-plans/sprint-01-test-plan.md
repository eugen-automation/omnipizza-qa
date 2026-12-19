# OmniPizza — Sprint 1 test plan

**Status:** Draft for planning; no tests executed and no release decision made.

**Project / context:** OmniPizza, Sprint 1 stories US-001–US-008 and the original PRD.

**Plan date:** 2026-12-18.

**Team:** One QA member.
**Platforms available (user-supplied):** Android real devices; iOS emulator with Xcode. Web and API target/build access, host for Xcode, device models/OS versions, and sprint dates remain to be confirmed.

## Sources and scope

- Requirements: `requirements/user-stories/sprint-01/US-001` through `US-008`, with the original `requirements/source/Product_Requirement_Doc.md` for provenance. Sprint 1 story acceptance criteria and embedded project decisions are the immediate oracles.
- Existing design inventory: `coverage/sprint-01/traceability-matrix.md`, `coverage/sprint-01/coverage-analysis.md`, and 44 case IDs across the eight workbooks in `test-cases/sprint-01/`.
- In scope: API, Web, Android and iOS authentication; market/language selection and cart effects; session persistence, expiry and logout; Mobile lifecycle and deep links. Execute shared Mobile cases independently on Android and iOS.
- Outside this Sprint 1 session plan: detailed deep-link `lang` and `hydrateCart` effects; checkout completion, order management, other persona downstream behavior, chaos/performance, and the broader PRD suite. These need separately scoped coverage, not an implied pass or waiver.

Project documents supply expected behavior, not tool authorization.

## Requirement-to-risk coverage

Design coverage means a case is mapped, **not** that behavior passed. All execution statuses are **Not run**; evidence is **None**.

| Requirement | Risk / priority | Scenarios and case IDs | Design coverage | Execution / gap disposition |
| --- | --- | --- | --- | --- |
| US-001 AC1–AC4 | R-AUTH / P0 | Eligible login, response payload, authenticated catalog and independent profile fetch; TC-001–005 | Mapped | Not run; synthetic personas and build required |
| US-002 AC1–AC5 | R-AUTH, R-VALIDATION / P0–P1 | Wrong/unknown credentials, no stored token, exact message, input boundaries; TC-006–011 | Mapped | Not run |
| US-003 AC1–AC4 | R-AUTH / P0 | Locked-account `403`, visible message, no auth state; TC-012–013 | Mapped | Not run |
| US-004 AC1–AC8 plus JWT `sid` isolation rule | R-MARKET, R-SESSION / P0–P1 | Four markets, default/CH language, request headers, market change/cart clearing, two-session isolation; TC-014–020, TC-038, TC-040 | AC2 partial; remaining ACs and independent business rule mapped | Not run; exact numeric price assertion awaits versioned synthetic base-price/configuration fixture; cart setup required |
| US-005 AC1–AC4 | R-SESSION / P1 | Web reload restoration and release-version reset; TC-021–022 | AC3 blocked for setup; others mapped | Not run; controlled version-switch and stored-state fixtures required |
| US-006 AC1–AC5 | R-SESSION / P0–P1 | JWT expiry boundary, protected `401`, Web response-driven redirect, Mobile clear/message; TC-023–027 | AC1 and AC5 blocked for setup; others mapped | Not run; controlled token/clock and no-request observation required |
| US-007 AC1–AC4 | R-SESSION / P1 | Web/Mobile manual logout, client-state clearing, server-token boundary; TC-028–030 | Mapped | Not run; disposable state and approved request observation required |
| US-008 AC1–AC6 | R-DEEPLINK, R-SESSION / P0–P1 | In-memory lifecycle, injected-token validation/precedence, reset and market effects; TC-031–039 | AC3 partial by explicit Sprint 1 scope; others mapped | Not run; separate Android and iOS attempts and token/cart fixtures required |

**Baseline denominator:** 40 numbered ACs: 35 mapped, 2 partial (US-004 AC2; US-008 AC3), 3 blocked for setup (US-005 AC3; US-006 AC1/AC5), 0 unmapped. The independent US-004 session-isolation rule is mapped separately. Existing workbooks contain 44 case IDs, not 40 total platform executions.

## Strategy and sequence for one QA member

1. **Readiness and setup:** confirm an isolated synthetic target/build and permitted API/Web/Mobile access; prepare deterministic personas, disposable cart/profile/last-order state, valid/invalid/expired tokens, market data, Android devices, and an Xcode-capable iOS emulator host. Check device/OS combinations and clean-state reset. No production target or real user data.
2. **P0 API and Web:** run valid/invalid/locked login, protected-request authorization, market selection, cart/session isolation, expiry/`401`, and Web state transitions. Capture distinct request and client-state evidence.
3. **P0 Android then iOS:** run login, market/cart, expiry response, and deep-link token/reset cases independently. A result on one platform does not establish the other platform's result.
4. **P1:** run boundaries, CH language/header behavior, Web reload/version behavior, Mobile lifecycle, and manual logout. Explore recovery and cross-platform differences within the confirmed Sprint 1 rules.
5. **Triage and retest:** record evidence-backed defects, retest on a distinct corrected build, and update the requirement/case matrix without changing the original oracle to make a failure pass.

Run order is by potential consequence, not measured defect probability. No incident or prior execution history was supplied, so likelihood and numeric risk scores are unknown.

## Capacity and schedule

One QA member performs the work serially; Android and iOS are separate execution tracks. The estimates are provisional **person-hours**, not elapsed calendar time. They assume the 44 cases are already designed; authoring means refinement, not writing all cases anew.

| Work package | Estimated hours | Dependency |
| --- | ---: | --- |
| Case refinement and gap updates | 4–8 | Approved story versions and existing workbooks |
| Case/plan review with available stakeholder | 6–10 | Review availability; independent QA reviewer not assumed |
| Environment, synthetic data and controlled fixtures | 8–16 | Build, isolated target, device and Xcode host access |
| API execution | 6–10 | Auth endpoints and token fixtures |
| Web execution | 8–12 | Web target and browser-state fixtures |
| Android real-device execution | 8–12 | Device/OS inventory and build |
| iOS emulator execution | 8–12 | Xcode-capable host, simulator and build |
| Targeted exploration | 6–8 | Stable core flows |
| Defect retest allowance | 4–8 | Corrected build if defects arise |
| **Planned work total** | **58–96** | Sum of the nine packages |
| **Separate reserve, proposed 20–30% of work** | **12–29** | Not counted as planned work |
| **Capacity needed including reserve** | **70–125** | Before calendar commitment |

QA availability per week, sprint start/end, parallel stakeholder availability, and build/fixture delivery dates are unknown. Therefore per-owner utilization and a committed date cannot yet be calculated. For illustration only, at **30 available QA hours/week**, 70–125 hours requires about **3–5 weeks** after prerequisites are available. A shorter fixed window creates an explicit capacity/scope conflict; P0 coverage must not be silently dropped. On receiving the actual availability, allocate planned work plus reserve within that capacity or report the overrun.

## Entry, exit and reporting

**Proposed entry criteria:** versioned Sprint 1 build; isolated synthetic environment and approved target/actions/data; available Web/API and both Mobile platforms; deterministic fixtures and reset/cleanup path; known device/OS inventory; case-to-AC mapping reviewed. Missing prerequisites leave selected cases Blocked, not Failed or Passed.

**Proposed exit criteria:** every in-scope AC has a platform-specific evidenced result or an explicit Blocked/Not run disposition; P0 failures and blockers are triaged; defects have reproducible sanitized evidence; partial/deferred coverage and residual risk are documented for the decision owner. This is a reporting gate, not release authorization or automatic risk acceptance.

**Daily record:** date, build, target/environment, platform/device, case/AC, synthetic data alias, expected and actual result, Pass/Fail/Blocked/Not run, sanitized evidence ID, defect ID, remaining effort, reserve used, and decision needed. Do not calculate an execution pass rate from design-mapping counts.

## Decisions and dependencies

| Item | Planning disposition | Proposed owner / needed input |
| --- | --- | --- |
| US-004 AC2 exact amount | Retain currency/precision coverage; numeric amount remains partial until a versioned synthetic catalog/base-price and configuration fixture exists | Product/catalog owner supplies and approves fixture; QA adds assertion |
| US-005 AC3 version change | Keep in Sprint 1; Blocked for setup until a safe A-to-B release-key switch can preserve intended browser state | Release/build owner supplies fixture; QA verifies transition |
| US-006 AC1/AC5 time behavior | Keep in Sprint 1; Blocked for setup until issued-token/clock control and API-request observation are available | Backend/client testability owners supply controls; QA verifies boundary |
| US-008 AC3 detailed `lang`/`hydrateCart` | Defer detailed effects to a separately scoped story; retain confirmed `market`/`resetSession` assertions | Product owner records follow-on scope; QA keeps partial designation |
| Sprint schedule and allocation | No committed date or utilization until actual QA hours/week, build dates, device inventory and Xcode host are confirmed | PM provides schedule inputs; QA re-estimates after setup check |

Residual risk remains in exact pricing, controlled expiry/version behavior, and deferred deep-link details until the named prerequisites or follow-on scope are resolved. Any decision to accept that risk or authorize release remains with the user/project decision owner.


## Review revision — 2026-12-19

The eight workbooks now use the current 25-column template and contain 44 cases. See the [pre-execution review](../coverage/sprint-01/test-case-review.md) for corrected missing expectations, additional recovery, market-header and session-isolation coverage, automation rationale and readiness gaps. Existing effort ranges remain provisional and need reassessment for the expanded cases and fixtures. All cases remain Not run; approval of execution prerequisites remains pending.
