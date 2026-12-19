# OmniPizza Sprint 1 — requirements traceability matrix

**Source:** Eight [approved Sprint 1 stories](../../requirements/user-stories/sprint-01/), including the Sprint 1 decisions embedded in their acceptance criteria, with the [PRD](../../requirements/source/Product_Requirement_Doc.md) retained as the original source. RF identifiers below refer to the stories' decision provenance, not to a separate refinement file.  
**Inventory:** All 40 numbered story acceptance criteria (ACs), plus the independent US-004 session-isolation business rule. TC IDs refer to rows in the corresponding story's `.xlsx` workbook under [test-cases/sprint-01](../../test-cases/sprint-01/). Shared Mobile case IDs require separate Android and iOS execution.  
**Status:** Design mapping only. Every case is **Not run**; no execution or automation evidence exists.

| Requirement | Source | Platform | Risk | Case and assertion | Design coverage | Execution / evidence | Gap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| US-001 AC1 | PRD §§5, 6.1; RF-001 | API | R-AUTH | TC-001, TC-002 `200` for eligible personas; TC-003, TC-004 login path | Mapped | Not run / None | — |
| US-001 AC2 | PRD §6.1 | API | R-AUTH | TC-001, TC-002 required payload fields | Mapped | Not run / None | — |
| US-001 AC3 | RF-002 | Web, Android, iOS | R-AUTH | TC-003, TC-004 authenticated catalog | Mapped | Not run / None | — |
| US-001 AC4 | PRD §6.1; RF-003 | API | R-AUTH | TC-005 independent profile request | Mapped | Not run / None | Exact profile fields unspecified; not asserted |
| US-002 AC1 | PRD §6.1; NF-AUTH-001 | API | R-AUTH | TC-006 wrong password `401`; TC-010 in-range wrong password | Mapped | Not run / None | — |
| US-002 AC2 | PRD §6.1; NF-AUTH-002 | API | R-AUTH | TC-007 unknown username `401`; TC-009 in-range unknown username | Mapped | Not run / None | — |
| US-002 AC3 | NF-AUTH-001/002 | Web, Android, iOS | R-AUTH | TC-008 login remains and no token | Mapped | Not run / None | — |
| US-002 AC4 | RF-004 | Web, Android, iOS | R-AUTH | TC-008 exact invalid-credentials message; TC-041 recovery | Mapped | Not run / None | — |
| US-002 AC5 | PRD §7.1; RF-005 | API, Web, Android, iOS | R-VALIDATION | TC-009, TC-010 API boundaries; TC-011 client feedback | Mapped | Not run / None | Exact field-error wording unspecified; not asserted |
| US-003 AC1 | PRD §6.1; NF-AUTH-003 | API | R-AUTH | TC-012 `403` for locked persona | Mapped | Not run / None | — |
| US-003 AC2 | NF-AUTH-003 | Web, Android, iOS | R-AUTH | TC-013 remains on login | Mapped | Not run / None | — |
| US-003 AC3 | RF-006 | Web, Android, iOS | R-AUTH | TC-013 exact lockout message | Mapped | Not run / None | — |
| US-003 AC4 | RF-007 | Web, Android, iOS | R-AUTH | TC-013 no token/auth state | Mapped | Not run / None | — |
| US-004 AC1 | PRD §§3.1–3.2, 6.3 | Web, Android, iOS | R-MARKET | TC-014, TC-015 supported market choices | Mapped | Not run / None | — |
| US-004 AC2 | PRD §§6.3, 6.5, 6.9 | Web, Android, iOS | R-MARKET | TC-016 currency, precision, required market field | Partial | Not run / None | Exact price needs catalog base-price fixture |
| US-004 AC3 | PRD §6.3 | Web, Android, iOS | R-MARKET | TC-015 default mapping; TC-040 headers | Mapped | Not run / None | — |
| US-004 AC4 | PRD §6.3 | Web, Android, iOS | R-MARKET | TC-017 CH DE/FR transition | Mapped | Not run / None | — |
| US-004 AC5 | PRD §§6.3, 6.7 | Web, Android, iOS | R-MARKET | TC-019 local cart cleared | Mapped | Not run / None | — |
| US-004 AC6 | RF-008 | Web, Android, iOS, API session | R-MARKET | TC-014 selection required; TC-015 session association | Mapped | Not run / None | — |
| US-004 AC7 | PRD §6.4; RF-009 | Web, Android, iOS, API | R-MARKET | TC-017, TC-040 client headers; TC-018 absent-header fallback | Mapped | Not run / None | — |
| US-004 AC8 | RF-010 | Web, Android, iOS, API cart | R-SESSION | TC-019, TC-038 backend cart cleared | Mapped | Not run / None | Deterministic cart fixture needed at execution |
| US-004 BR: JWT `sid` isolation | PRD §6.7.1 | API | R-SESSION | TC-020 concurrent logins keep carts separate; TC-043 foreign-session mutation denied | Mapped | Not run / None | Exact session-market response fields not specified; not asserted |
| US-005 AC1 | PRD §6.2 | Web | R-SESSION | TC-021 auth survives reload | Mapped | Not run / None | — |
| US-005 AC2 | PRD §3.1 | Web | R-SESSION | TC-021 stored client categories | Mapped | Not run / None | — |
| US-005 AC3 | RF-012 | Web | R-SESSION | TC-022 version transition | Blocked for setup | Not run / None | Release-key/version switch fixture missing |
| US-005 AC4 | RF-011 | Web | R-SESSION | TC-021 state restored after reload | Mapped | Not run / None | Synthetic last-order setup needed |
| US-006 AC1 | PRD §6.1; RF-013 | API | R-SESSION | TC-023 `exp` and before/at/after boundary | Blocked for setup | Not run / None | Controllable time/token fixture missing |
| US-006 AC2 | PRD §8; NF-AUTH-004 | API | R-SESSION | TC-024 invalid/missing JWT; TC-025, TC-027, TC-034 observed `401` | Mapped | Not run / None | — |
| US-006 AC3 | PRD §§6.2, 9 | Web | R-SESSION | TC-025 `401` clear/redirect; TC-026 follow-on | Mapped | Not run / None | — |
| US-006 AC4 | RF-015 | Android, iOS | R-SESSION | TC-027 clear/login/message | Mapped | Not run / None | — |
| US-006 AC5 | RF-014 | Web | R-SESSION | TC-026 no local-timer transition | Blocked for setup | Not run / None | Controllable clock/no-request observation missing |
| US-007 AC1 | PRD §6.2 | Android, iOS | R-SESSION | TC-028, TC-030 local state cleared | Mapped | Not run / None | — |
| US-007 AC2 | PRD §6.2 | Android, iOS | R-SESSION | TC-028 login flow | Mapped | Not run / None | — |
| US-007 AC3 | RF-016 | Web | R-SESSION | TC-029 full named browser-state clearing | Mapped | Not run / None | Synthetic cart/profile/last-order setup needed |
| US-007 AC4 | RF-017 | Android, iOS, API | R-SESSION | TC-030 no server reset; JWT remains valid | Mapped | Not run / None | Approved request observation needed at execution |
| US-008 AC1 | PRD §6.2 | Android, iOS | R-SESSION | TC-031, TC-032 in-memory versus relaunch | Mapped | Not run / None | — |
| US-008 AC2 | PRD §11.2 | Android, iOS | R-DEEPLINK | TC-033 token bypasses login | Mapped | Not run / None | — |
| US-008 AC3 | PRD §11.2; RF-020 | Android, iOS | R-DEEPLINK | TC-036, TC-037, TC-038 session-related params | Partial by scope | Not run / None | Detailed `lang` and `hydrateCart` effects expressly outside Sprint 1 session scope |
| US-008 AC4 | RF-018 | Android, iOS | R-SESSION | TC-031, TC-032 lifecycle transitions | Mapped | Not run / None | — |
| US-008 AC5 | RF-019 | Android, iOS | R-DEEPLINK | TC-033, TC-034, TC-035, TC-039 token validity and precedence | Mapped | Not run / None | — |
| US-008 AC6 | RF-020 | Android, iOS | R-DEEPLINK | TC-036, TC-037, TC-038, TC-044 reset and market effects | Mapped | Not run / None | — |

**Design count for numbered ACs:** 35 mapped, 2 partial, 3 blocked for execution setup; 0 unmapped among 40 ACs. The additional independent US-004 business-rule row is mapped to TC-020. These are design mappings, **not** test executions or proof of implementation. Automation evidence is None for every row.


## Review revision — 2026-12-19

See [pre-execution review](test-case-review.md). The current inventory has 44 cases. TC-041 additionally maps PRD §10.2 retry behavior, TC-042 maps PRD §7.3 market-header validation, TC-043 extends the US-004 isolation business rule, and TC-044 adds US-008 AC5–AC6 reset plus invalid-token coverage. TC-015 backend market association remains designed but lacks a verified observation contract. The historical 35/2/3 breakdown above combines design and setup classifications and must not be interpreted as execution readiness. Every case remains Not run.
