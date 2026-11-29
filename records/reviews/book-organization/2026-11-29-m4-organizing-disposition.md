# M4 direct organizing operations: disposition

Record type: disposition
Date: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Handoff: [M4 direct organizing operations review](2026-11-29-m4-organizing-handoff.md)
Findings: [Round 1](2026-11-29-m4-organizing-round-1-findings.md), [Round 2](2026-11-29-m4-organizing-round-2-findings.md)

## Findings and dispositions

1. **Survey-result authority — accepted and resolved.** The human reserved additions,
   supersessions and withdrawals on survey results to book-survey productions.
   Atomic acceptance enforces this per declaration, resolving withdrawal targets
   from displaced uses. Other book operations cannot open or close the survey gate
   through those designations. Interim coverage, fulfillment and failed-attempt
   qualification remain unchanged.
2. **Existing outside-repertoire pages — accepted and resolved.** The human allowed
   reuse of existing map pages while restricting new destinations. Organizers can
   reuse, recommend and relate existing PageNodes outside the repertoire. New inquiry
   registration and new PageNode creation remain restricted; an unplaced inquiry is
   insufficient. Equivalent registration reuses an existing node without mutation.
3. **Organizing report — accepted and resolved.** Accepted declarations carry their
   operation and exact targets, including resolved withdrawal targets. Registrations
   carry their subjects. Callers can distinguish an answer designation from map
   changes without another lookup; producer-reported changes remain separate.
4. **Self-destination — accepted and resolved.** Page-situation refuses its own
   requesting page as a recommended destination regardless of repertoire membership.

Round 2 independently confirmed all four resolutions and reported no actionable
findings. The [accepted authority decision](../../../docs/decisions/book-organizing-authority.md)
and task follow-up preserve the human's consequential choices. Neither the original
handoff nor either findings record has been edited.

## Corrections and verification

- `3f0bbdb`: declaration/registration reporting and self-destination refusal.
- `2454fa3`: human authority direction recorded before affected implementation.
- `b372177`: survey-result authority, existing-page reuse, accepted decision,
  regressions, organizing guidance version 21 and contribution acceptance version 9.
- `94f34b0` and `b3b43e6`: focused verification evidence, including the corrected
  disclosure of one local-answer submission repair.

The implementing-agent [correction validation record](../../validation/book-organization/m4-review-1.md)
preserves type checking, all 562 passing tests, and the actual 21-request live trial
within a 40-request cap. Both organizing stages completed without repair. The local
answer required one rejected-evidence submission repair, counted in the same run.
Page-situation recommended the existing outside-repertoire state page, disclosed its
lack of an answer, left the requesting page untagged, and left survey coverage intact.
Exact instructions, tool declarations, usage and retained results are available in
that record's linked artifacts.

The round-2 reviewer independently reran type checking, build, diff checks, all
562 tests and the relevant authority/input probes. The reviewer checked the actual
version-21 instructions and orientation tool declaration against the evidence and
reconciled its 21 request reservations with 21 HTTP 200 responses. The reviewer did
not reproduce live inference. No implementation or instruction changes were needed
in response to round 2; this disposition requires documentation/link checks only.

## Review rounds

1. Round 1 reviewed `6fca2301ddcbd0cbcbdabdfda010201b159c1384` from baseline
   `0ecec9d80a69526847159a585ceb90e99f5ec34d`. It identified two authority questions
   requiring human direction and two minor corrections.
2. Round 2 reviewed `b3b43e6b0ef522eb1f673864753498bd7fb614af`, including corrections
   `da95ee7..b3b43e6`. It confirmed all four findings resolved consistently with the
   human's direction, found no new defects, and recommended human acceptance of M4.

The remaining limits are unchanged: there is no organizing-specific Session
invalidation test; vocabulary startup may consume a substantial acquisition budget;
orientation over a large flat group has not been exercised live; and representative
semantic quality and cost remain for M5. These are retained verification limits,
not claims of completed representative evaluation. M5's Cockatiel survey and
page-situation exercise and the final integrated review remain outstanding.

## Gate conclusion

The two-round M4 review cycle is clean. On 2026-11-29 the human accepted the gate:
“M4 is accepted, proceed to M5”. The active task record and commit `51cc6e6` preserve
that direction. M5 may proceed. The task remains active; final integrated review,
task closure and merging are not authorized by this intermediate acceptance.
