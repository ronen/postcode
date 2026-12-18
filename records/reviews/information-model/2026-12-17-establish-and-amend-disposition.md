Record type: disposition
Date: 2026-12-17
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Handoff: [Establish and amend](2026-12-17-establish-and-amend-handoff.md)
Findings: [Round 1](2026-12-17-establish-and-amend-round-1-findings.md), [round 2](2026-12-17-establish-and-amend-round-2-findings.md)

# Establish and amend

## Findings and dispositions

1. Accepted. General topic inventory could include interpretations of
   exports. The dialog now selects current entries on the precise method
   key for both inline delivery and omission. Explicit dynamic topics
   project to their allocated keys. General legacy inventory remains for
   the discovery migration.
2. Accepted. A legacy identification reusing the method item entered
   method selection. As corrected in round 2, the explicit dynamic example
   in round 1 did not demonstrate this defect. The corrected selector
   requires the predefined name key and the finding's producer.

The human [clarified controlled revision](../../tasks/2026-12-17-information-model.md#follow-ups).
Retain withdrawal and exact reselection. Newly supplied replacement
findings require a future provider need. No authority was added.

## Corrections and verification

`eecd1f8` corrected both selectors and `ce7176d` updated the offline
trial's version check. Following `08429b9`, `3d61dc0` compared competing
revisions of distinct compiler claims and reselection of a separately
accepted controlled partial surface. See the [evidence and limits](../../validation/information-model/establish-and-amend.md).
Type checking, build, diff checks and 631 offline tests passed.

Round 2 found no actionable defects. In this checkout both checked-in
dialog cases exercised omission. A separate offline probe using the
smaller assignment module required inline delivery for the ordinary
case and omission for the oversized case. Both passed. The checked-in
fixture still permits pagination differences.

## Review rounds

- [Round 1](2026-12-17-establish-and-amend-round-1-findings.md) reviewed
  `473689eea757daf2f5b6a504f676f2e5443b1f6a`.
- [Round 2](2026-12-17-establish-and-amend-round-2-findings.md) reviewed
  `3d61dc04326c8a8c0cb02986eb257aa01a80928a` and independently confirmed
  both corrections and the full offline suite.

## Gate conclusion

The human confirmed that review was sufficient and directed implementation
to proceed. The establishment and amendment gate is satisfied. The task
remains active for discovery, delivery and the later milestones.
