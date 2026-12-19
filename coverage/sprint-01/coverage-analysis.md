# OmniPizza Sprint 1 — coverage, priorities and gaps

**Scope and provenance:** [US-001–US-008](../../requirements/user-stories/sprint-01/), whose acceptance criteria include the Sprint 1 project decisions, and the [original PRD](../../requirements/source/Product_Requirement_Doc.md). RF identifiers in this analysis refer to the stories' decision provenance, not to a separate refinement file. The [40 numbered ACs](./traceability-matrix.md) are the design-coverage denominator. The [test-case suite](../../test-cases/sprint-01/) contains 44 case IDs in eight `.xlsx` workbooks, one per story/ticket; shared Android/iOS cases require distinct executions. No application tests or implementation were inspected. No case has been executed.

## Coverage analysis

| Measure | Result | Meaning |
| --- | ---: | --- |
| Numbered Sprint 1 ACs | 40 | Eight approved stories; excludes out-of-scope PRD features |
| ACs with mapped designed assertions | 35 | An oracle and case are present; this does not mean Pass |
| ACs partially mapped | 2 | US-004 AC2 and US-008 AC3, with specific exclusions below |
| ACs blocked for execution setup | 3 | US-005 AC3 and US-006 AC1/AC5 have defined outcomes but lack controllable fixtures |
| ACs with no case mapping | 0 | All numbered story ACs appear in the matrix |
| Executed cases / verified outcomes | 0 / 0 | All cases are Not run; no Pass or Fail is claimed |

Designed coverage spans API authentication and protected requests; Web login, storage, market, expiry, and logout; and matching Android/iOS login, market, session, logout, and deep-link behavior. The matrix does not imply parity has been verified. No existing test inventory was reviewed, so overlap with any existing suite is unknown.

## Applied test-design techniques

| Technique | Application | Representative cases |
| --- | --- | --- |
| Equivalence partitioning | Eligible, invalid-password, unknown-user, locked-user, invalid-token, and absent-header classes | TC-001/002, TC-006/007, TC-012, TC-018, TC-024 |
| Boundary value analysis | Username lengths 2/3/50/51; password lengths 5/6/100/101; JWT just before/at/after `exp` | TC-009/010, TC-023 |
| Decision tables | Credential outcome, market-to-language/field mapping, and deep-link reset/token combinations | TC-008, TC-015/016/040, TC-036/037/039 |
| State transitions | Login, `401`, reload, market change, logout, app lifecycle, and deep-link entry | TC-003/004, TC-019, TC-021/022, TC-025–TC-039 |
| Risk-based selection | Auth rejection, session isolation, stale cart and token precedence are earlier execution priorities | TC-006–TC-013, TC-019/020, TC-024/027, TC-034/039 |
| Error guessing | Plausible session leakage and wrong-token precedence are checked only where a confirmed or project-decision oracle exists | TC-020, TC-035/039 |

### Credential decision table

| Username class | Password class | Persona state | Expected API outcome | Source / cases |
| --- | --- | --- | --- | --- |
| PRD eligible persona | Correct and in range | Not locked | `200` token payload | US-001 AC1–AC2; TC-001/002 |
| Known persona | Incorrect and in range | Not locked | `401` | US-002 AC1; TC-006/010 |
| Unknown username in range | Any in-range password | Not a defined persona | `401` | US-002 AC2; TC-007/009 |
| `locked_out_user` | Its correct PRD password | Locked | `403` | US-003 AC1; TC-012 |
| Either field outside its length limit | Any | Not evaluated as credentials | `400` | US-002 AC5; TC-009/010 |

This table does not assert a priority when **both** a locked identity and invalid-length input are submitted together; no Sprint 1 AC specifies that combination.

### Market decision table

| Market | Default language | Currency | Market-specific required field | Cases |
| --- | --- | --- | --- | --- |
| MX | es | MXN | `colonia` | TC-015/016/040 |
| US | en | USD | `zip_code` | TC-015/016/040 |
| CH | de; DE/FR toggle | CHF | `plz` | TC-015/016/017 |
| JP | ja | JPY | `prefectura` | TC-015/016/040 |

The language and field mappings come from PRD §§6.3 and 6.9. Exact catalog amounts are **not** derivable without a base pizza price/size/topping fixture, even though currency conversion and precision are specified.

## Risk-based execution priorities

These are proposed **execution order**, not numeric defect probabilities. Impact is a design judgment from the stated business consequence; likelihood and any composite risk score are **Unknown** because no incident or run history was supplied.

| Priority | Risk ID | Potential consequence | First case IDs | Why this order |
| --- | --- | --- | --- | --- |
| P0 | R-AUTH | Unauthorized or locked identity gains access, or valid users cannot enter | TC-001, TC-003/004, TC-006–TC-008, TC-012/013 | Authentication is the entry and access boundary |
| P0 | R-SESSION | Expired/invalid session remains active or state crosses sessions | TC-019/020, TC-023–TC-025, TC-027–TC-029 | Session integrity affects protected journeys and stored data |
| P0 | R-DEEPLINK | Invalid or wrong Mobile token enters an unintended screen/identity | TC-034/035/036/039 | Deep-link token injection bypasses ordinary login navigation |
| P0 | R-MARKET | Wrong market affects price, required fields, or stale cart | TC-014–TC-016, TC-019, TC-038 | Market is selected before ordering and changes downstream behavior |
| P1 | R-VALIDATION | Out-of-range credentials are mishandled or lack usable feedback | TC-009–TC-011 | Boundary failures affect sign-in recovery but not the approved happy path |
| P1 | R-SESSION / R-MARKET / R-DEEPLINK | Version, lifecycle, localization, and reset edge behavior regresses | TC-017/018, TC-021/022, TC-026, TC-030–TC-033, TC-037/040 | Run after entry and access boundaries, with platform-specific fixtures |

P0/P1 are planning labels for this suite, not risk acceptance or release authorization. No P2 case was assigned because each selected scenario affects Sprint 1 authentication, market, or session behavior.

## Blocked or not fully testable yet

| Requirement | Case | What is defined | Missing prerequisite / limitation |
| --- | --- | --- | --- |
| US-005 AC3 | TC-022 | Auth clears and login appears on Web release-key/version change; other stored data remains | Safe, observable way to present version A then B while preserving the intended browser state |
| US-006 AC1 | TC-023 | Default JWT `exp` is 30 minutes after issuance; at/after `exp` is rejected | Controllable clock or issued-token fixture and a known issuance timestamp for precise boundary checks |
| US-006 AC5 | TC-026 | Web has no proactive local-timer logout; API `401` still clears auth | Client clock control and evidence that no API request occurred during observation |
| US-004 AC2 | TC-016 | Currency, precision, and market-specific required fields are defined | Exact price assertion needs an approved base pizza/configuration value; current case asserts currency/precision, not an invented amount |
| US-008 AC3 | TC-036–TC-038 | Mobile deep-link parameters exist; session effects of `market` and `resetSession` are decided | Detailed `lang` and `hydrateCart` behavior is explicitly outside this Sprint 1 session story |

All **live execution** remains Not run. The toolkit's [execution safety gate](../../../AI/policies/execution-safety.md) requires an approved isolated synthetic target, scoped actions and data, and filtered evidence before any live browser/API/Mobile run. A CLI, emulator, or test case alone does not satisfy that gate. This is an execution prerequisite, not a missing expected result.

## Remaining coverage gaps and handoff

- **Exact pricing:** Supply a versioned synthetic catalog/base-price and configuration fixture before asserting numeric market amounts in TC-016. Do not infer prices from conversion rates alone.
- **Controlled state:** Supply disposable cart, profile, and last-order fixtures for TC-019/021/028/029/036/038; keep Web and backend state distinguishable.
- **Timing and release transition:** Supply an expiry clock/token fixture and a release-version switch fixture for TC-022/023/026. These are setup gaps, not Product-rule gaps.
- **Session market observability:** TC-020 proves cross-session cart isolation, but the PRD does not specify `GET /api/session` response fields, so exact stored-market payload assertion is not designed. If that contract is needed, source it before adding an assertion.
- **Scope exclusions:** Detailed `lang`/`hydrateCart` deep-link effects, tab closure/browser restart persistence, other personas' downstream chaos behavior, checkout completion, and order management are not part of these Sprint 1 session cases. Their omission is not a claimed application defect.
- **Execution records:** When authorized to run, record separate Web, Android, iOS, and API attempts with build, environment, synthetic data, expected/actual results, and sanitized evidence. Until then, every case remains **Not run**.


## Review revision — 2026-12-19

The eight workbooks now use the current 25-column template and contain 44 cases. See the [pre-execution review](test-case-review.md) for corrected missing expectations, additional recovery, market-header and session-isolation coverage, automation rationale and readiness gaps. Existing effort ranges remain provisional and need reassessment for the expanded cases and fixtures. All cases remain Not run; approval of execution prerequisites remains pending.
