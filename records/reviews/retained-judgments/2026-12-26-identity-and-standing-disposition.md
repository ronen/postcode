Record type: disposition
Date: 2026-12-26
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Identity and standing before assessment publication](2026-12-26-identity-and-standing-handoff.md)

# Identity and standing before assessment publication

## Findings and dispositions

Accepted all four findings from [round 1](2026-12-26-identity-and-standing-round-1-claude-findings.md)
on `c8cafb3def1ee823dce4a9e02ac10b5b3d0e9aa6`.

1. A rejected page registration leaked its inquiry. Check prerequisites before registration.
2. An occupied concern could prevent retention of another provider finding. Preserve the finding on its own basis independently of the organizing use.
3. Interim withdrawal could survive abandonment. Require final publication in maintained Sessions.
4. A stale collection replacement could fork a successor. Require the standing successor in the displacement set.

## Corrections and verification

`aead8a1b` corrected 1, 3 and 4. `29530019` corrected 2.
[Round 2](2026-12-26-identity-and-standing-round-2-claude-findings.md) on
`ea7c8240554e6c340f487bceccbad8608ced6d72` verified all four corrections
and found no new actionable defect. Both runs of the corrected code passed
type checking and 784 tests. Eight cases were run before correction by the
implementer. The reviewer also ran the subsequently added ninth case against
the earlier source and saw all nine fail. Provider retries used controlled
outcomes. Supported contracts and live instructions were unchanged.

## Gate conclusion

The human confirmed the slice 1 gate and authorized slice 2 in the
[task follow-up](../../tasks/2026-12-26-retained-judgments.md#follow-ups).
The mechanical maintainer keeps the partial-to-full policy. The delegated
re-adoption probe exposed a distinction to enforce in slice 2. Exercise
controlled revision through the responsible inquiry with ordinary assessment
checks. Preserve separate finding and policy attribution and reject
independent delegated revision in maintained Sessions.
