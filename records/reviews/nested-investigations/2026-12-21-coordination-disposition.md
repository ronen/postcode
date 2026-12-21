Record type: disposition
Date: 2026-12-21
Task: [Independent architectural authorship and nested investigations](../../tasks/2026-12-21-nested-investigations.md)
Handoff: [Coordinate one bounded request](2026-12-21-coordination-handoff.md)

# Coordinate one bounded request

## Findings and dispositions

Accepted all seven first-round findings.

- F1. A deadline that passes after completion cannot erase a returned result. Final Session validation still applies.
- F2. Attribute stops before dispatch and during execution to the nested request, including actual registration and attempt identities, to explain what occurred without inventing an execution.
- F3. Count startup toward shared spending while keeping the individual guard independent of the route, because outcomes can be reused across routes.
- F4. Share follow-up eligibility across admission, instructions and execution. Document the prerequisite assumption for milestone 2 because only controlled catalogs declare possible prerequisite work.
- F5. Charge received replies in full and prefer shared exhaustion at simultaneous limits so the outcome remains nonreusable. The earlier elapsed deadline governs.
- F6. Distinguish admission from nested checks and document request and execution outcomes, usage and stops.
- F7. Reject impossible fixed-Domain bindings at capture. Subject-dependent authority still requires a runtime check.

Accepted round 3 comment [5002936117](https://github.com/ronen/postcode/pull/22#discussion_r5002936117).
A shared stop during repair preserves eligible earlier content after cancellation and validity checks. The stop remains nonreusable and declarations remain unapplied. Rounds 2 and 4 returned no actionable findings.

## Corrections and verification

`f001081b` addressed round 1. Type checking, 34 coordination tests and the full 732-test suite passed. The round 2 reviewer reported two input-stability failures on an initial run. Both passed in isolation and the full rerun passed.

`0edcb583` addressed round 3. Four regressions failed before correction and passed afterward. Type checking, 48 focused tests and all 736 tests passed. Round 4 confirmed the correction and the coverage prerequisite. Hosted behavior, live usefulness and costs remain for later milestones.

## Review rounds

| Findings | Reviewed target |
| --- | --- |
| [1, Claude](2026-12-21-coordination-round-1-claude-findings.md) | `4493f5aa0ae259e44f693525d4c9c8132a76dc93` |
| [2, Claude](2026-12-21-coordination-round-2-claude-findings.md) | `f001081b19a12ff3fc60263b683958b0729ef6ec` |
| [3, Copilot](2026-12-21-coordination-round-3-copilot-findings.md) | `84c6fa0d08bd48847dad625b060e81ac4c7fe62c` |
| [4, Claude](2026-12-21-coordination-round-4-claude-findings.md) | `0edcb583512c9754da42734c3fec3b714df0bd81` |

## Gate conclusion

The human determined that the coordination review gate is satisfied and directed work to proceed to milestone 2. The task remains active and final integrated review is still required.
