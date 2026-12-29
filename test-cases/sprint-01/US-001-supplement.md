# US-001 • Sprint 01 • revision 1

Baseline 720b294. Preserve TC-001 through TC-005. Apply these refinements when preparing execution. R-AUTH covers denied entry, malformed payload and identity mix-ups.

| Scope | Expected observations and controls |
| --- | --- |
| AC1–2, RF-001, PRD §§5, 6.1, 8 | TC-001 standard_user. TC-002 record problem_user, performance_glitch_user and error_user separately. Each fresh POST requires 200, all four fields, matching username and a nonempty token. Confirm usable JWT through an approved authenticated operation before concluding token validity. Never record tokens. Missing individual outcomes prohibit aggregate Pass. |
| AC3, RF-002, US-004 AC6 | TC-003 Web and TC-004 Android and iOS separately. Start signed out, select US, submit standard persona. Check catalog and confirmed independent signed-in signal for that persona. Confirm signal before execution. Dispose owned state. |
| AC4, PRD §§6.1, 8 | TC-005 use the newly issued standard token in a separate client with no ambient session. Expect 200 plus metadata for the issuing identity using confirmed field mapping. Wrong identity fails even on 200. Discard both contexts. |

## US-001-PROFILE-INDEPENDENCE · AC4 · RF-003 · proposed P0

Run separately on Web, Android and iOS. Begin with a fresh signed-out fixture and approved response control. Hold only GET /api/auth/profile responses if requested. Select US and submit standard_user using PRD §5 fixture. Record login success, authenticated catalog and profile response order without capturing payloads. Catalog and signed-in signal must occur before any profile response. No profile request is acceptable. An unsupported control or ambiguous observation blocks the check. A timeout alone does not establish dependency. Release the hold in cleanup, remove controls and dispose owned state.

Optional regression US-001-PERSONA-ISOLATION remains Not Run outside the selected scope. With two independent eligible sessions, request profiles in reverse order and verify each against its issuing persona. Discard both sessions.