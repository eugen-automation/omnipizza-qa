# Sprint 1 pre-execution case review

Reviewed on 2026-12-19 against the eight approved Sprint 1 stories, their decision provenance, the original PRD, and the updated toolkit case-design and automation-layer guidance.

## Disposition

The revised inventory contains 44 case IDs in eight workbooks using the 25-column template. TC-001–TC-040 are retained. TC-041–TC-044 add distinct, sourced coverage. All execution statuses are Not run. Execution readiness is pending approval of the isolated target, build, fixtures and observation methods. Design status Ready indicates a sourced, reviewable case and does not grant execution approval.

This is an author self-review. Independent stakeholder review and visual inspection in Excel remain pending.

## Findings and corrections

| Severity | Location | Finding | Disposition |
| --- | --- | --- | --- |
| Critical | TC-003, TC-008, TC-016, TC-025, TC-030, TC-033 | Expected-result cells were empty, preventing a reliable verdict | Restored observable, numbered expectations from the approved stories and PRD |
| Important | API cases | Platform cells were blank and API scope appeared only in comments | Set Platform to Shared and Interface to API |
| Important | TC-005 | Setup referenced a prior case action | Replaced with independent fresh-token setup |
| Important | TC-008, TC-011 | Required market-selection setup was absent | Added US selection before submission |
| Important | TC-011 | UI length coverage sampled lower violations only | Added upper-limit violations while keeping exhaustive API boundaries in TC-009/010 |
| Important | TC-015 | Backend session-market association was claimed without an observable contract | Kept sourced oracle, made the observation gap explicit, set Draft and deferred automation |
| Important | TC-035/036 | Final state alone cannot prove validation/reset ordering | Retained ordering requirements and flagged required sequence observation |
| Important | TC-022/023/026 | Known version/time fixture gaps affect execution readiness | Kept Draft with explicit setup gaps and deferred automation |
| Important | TC-016 | Exact pricing has no supplied base-price fixture | Kept currency/precision and field checks; exact amounts remain a coverage gap |
| Suggestion | All cases | Automation choice lacked feasibility and failure-detection rationale | Added category, interface, design status, preferred/feasible targets, decision and rationale |

## Added cases

| Case | Source | Distinct coverage |
| --- | --- | --- |
| TC-041 | PRD §10.2; US-001/002/003 | Correct credentials and retry after rejection without restarting |
| TC-042 | PRD §§6.4, 7.3, 8; US-004 | Missing and unsupported catalog market headers |
| TC-043 | PRD §6.7.1; US-004 isolation rule | Foreign-session cart deletion returns 404 and preserves the owner's item |
| TC-044 | US-008 AC5–AC6; RF-019–RF-020 | Reset plus invalid injected token clears old state and denies target entry |

## Six-perspective review

| Perspective | Coverage | Remaining limitation |
| --- | --- | --- |
| Happy path | TC-001–005, TC-015, TC-033 | Build and synthetic data setup pending |
| Business rules | TC-009/010, TC-014–023, TC-028–040 | Exact pricing and session-market observation gaps |
| Security/misuse | TC-006–013, TC-020, TC-023–030, TC-034–039, TC-043/044 | Token/state/sequence fixtures pending |
| Negative/error | TC-006–014, TC-024–027, TC-034/039, TC-041/042/044 | Exact unspecified messages remain unspecified |
| Edges | Length endpoints, expiry before/at/after, reset/token combinations | Controlled clock and version transition missing |
| UI state | Authenticated catalog, rejected login, conditional market choice, empty checkout, redirects | Generic loading-state timing and copy have no Sprint 1 oracle |

## Execution handoff

Resolve the following before selecting affected cases for execution.

- Confirm approved isolated build, Web/API targets, Android/iOS versions, data ownership and permitted actions.
- Supply safe reset/cleanup, populated cart/profile/last-order fixtures and valid/invalid token fixtures.
- Supply server/client clock and release-version controls for TC-022/023/026.
- Define session-market observation for TC-015 and sequence observation for TC-035/036/044.
- Confirm locator identity, request observation and internal-state observation without raw internal artifacts.
- Run shared Mobile cases separately on Android and iOS and each parameter row independently.
- Record actual results and evidence per attempt. Missing prerequisites produce a Blocked disposition when selected for execution.

Detailed lang/hydrateCart effects remain outside Sprint 1 session scope. Independent review approval and risk acceptance are pending.