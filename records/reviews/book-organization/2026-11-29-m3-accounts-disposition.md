Record type: disposition
Date: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Handoff: [M3 book accounts review](2026-11-29-m3-accounts-handoff.md)
Findings: [Round 1](2026-11-29-m3-accounts-round-1-findings.md), [Round 2](2026-11-29-m3-accounts-round-2-findings.md), [Round 3](2026-11-29-m3-accounts-round-3-findings.md)

# M3 book accounts: disposition

## Findings and dispositions

All actionable findings are accepted and resolved.

| Finding | Disposition |
| --- | --- |
| Round 1, finding 1: interruption, invalidation and defects become reusable investigation failures | Accepted. Exceptional termination is retained separately, with its actual classification, and excluded from completed-outcome reuse. Registration-only termination does not claim an accepted submission. Round 2 confirmed resolution. |
| Round 1, finding 2: later notices clear earlier submissions' reconsideration causes | Accepted. Each submission records a delivery-count knowledge boundary. Only disclosures within that prefix can suppress its causes; conservative shared production exposure remains. The boundary applies to inherited causes, association status and captured answer support. Round 2 confirmed resolution for every dialog-reachable path. |
| Round 1, finding 3: public follow-ups misleadingly reach account validation | Accepted. The public boundary explicitly refuses agent-facing operations and names the supported selected-content signature. The application regression confirms refusal without a new dialog. Round 2 confirmed resolution. |
| Round 2, finding 1: direct rollback can cross an accepted submission boundary | Accepted. Atomic acceptance now protects the handle's delivery prefix and program evidence. Discard refuses a checkpoint that would remove either, before changing history. Report-only acceptance also advances the boundary. Discard to the accepted boundary remains valid for later undispatched input. Round 3 independently confirmed resolution. |

The last finding was not reachable through the existing dialog and was classified
by the reviewer as non-blocking invariant hardening. It is now enforced at the
handle boundary rather than depending on dialog sequencing.

## Corrections and verification

The round-1 corrections are commit
`275a6d56028f073f47d2d14a1187c45eb2063041`, with detailed
[correction evidence](../../validation/book-organization/m3-round-1-corrections.md).
The reviewer independently reran type checking, build, 159 focused tests and the
545-test full suite, and repeated the termination and knowledge-boundary probes.

The round-2 correction adds a direct ledger regression that failed before the fix
because discard did not refuse the earlier checkpoint. It now verifies rejection
without mutation, protection of program evidence even at an unchanged delivery
count, valid rollback to the accepted boundary, later notices remaining outside
earlier knowledge, and boundary advancement after report-only acceptance.
The correction is commit `8c537f285597a7c64624c652833e3b371734ab1f`.
Implementing-agent verification: `npm run check` and `npm run build` passed;
all 20 book-execution cases passed; `npm test` with loopback available passed
546 tests with zero failures, skips or cancellations (approximately 76 seconds).
Whitespace and disposition-link checks passed. Those checks were implementing-agent
verification. The subsequent third independent review reran check/build and all
546 tests, reproduced the regression's pre-fix failure, confirmed rejection of
rollback across acceptance, and exercised a real dialog limit stop after interim
acceptance without violating the protected boundary.

No prompt, tool/schema instruction or account guidance changed in either correction
round. No further live inference was performed, and the original live artifacts
retain their actual method versions. These corrections enforce the existing accepted
submission boundary; they do not establish new investigative-quality guarantees.

## Review rounds

1. Round 1 reviewed `aeabc71f95066337b8d368009898fd6e7d39a4d9` against
   `cd2d0e77dd36bc99f8c72957fd198023db072d79`. It identified two blocking lifecycle
   defects and one minor public-refusal issue.
2. Round 2 reviewed `275a6d56028f073f47d2d14a1187c45eb2063041` after the corrections.
   It confirmed all three prior findings resolved, identified the direct rollback
   invariant, and recommended that M3 was ready for M4. It explicitly said no further
   review round was needed and that the implementing agent could verify the minor
   invariant correction.
3. Round 3 reviewed `b4a8fcc`, including implementation correction
   `8c537f285597a7c64624c652833e3b371734ab1f` and this disposition. It confirmed the
   remaining invariant correction, found no actionable issues, and again recommended
   that M3 was ready for M4. It also confirmed that the disposition accurately
   preserved the findings, corrections and remaining obligations.

The weak architectural supersession and high context cost remain M4–M5 obligations,
not accepted final outcomes. Live registration of new inquiries, live changed-subject
withdrawal and overlapping organizers remain outside the exercised live evidence.
The full Cockatiel survey and page-situation exercise remain outstanding.
Future M4 dialog-sequencing changes must preserve the relationship between accepted
input boundaries and the last dispatched rollback checkpoint; round 3 verified the
current relationship and recorded no defect in it.

## Gate conclusion

The three-round review cycle is clean, with no actionable findings in round 3.
The reviewer recommends proceeding, but the human has not yet
accepted the M3 gate. Human direction is required on proceeding to M4 or arranging
further review. The task remains active; M4–M5 and final integrated review remain
outstanding. Nothing in this disposition authorizes task closure or merging.
