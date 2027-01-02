Record type: disposition
Date: 2027-01-02
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Review of the non-Book migration](2027-01-01-non-book-switch-handoff.md)
Findings: [Round 1](2027-01-01-non-book-switch-round-1-claude-findings.md) and [Round 2](2027-01-01-non-book-switch-round-2-claude-findings.md)

# Non-Book migration during slice 4

## Findings and dispositions

1. Accepted. An unknown bundled advice target is a correctable submission
   error. Treating it as a defect lost the investigation and could end
   its caller. `d31991c6` returns the explanation for bounded repair.
   No proposed answer or bundled advice takes effect before acceptance.
2. Accepted. A generic refusal left investigators unable to tell which
   program records to reacquire. `a18e10b7` identifies the record and
   affected item or declaration grounds using retained handles and local
   keys. It also identifies a missing external item or displaced entry.
   Receiving a handle grants no evidence. Unsupplied evidence on new
   content still precludes partial retention from that submission.
3. Accepted. A retained follow-up could disappear from the rendered
   answer. `b3bdcf2a` shows unassigned options on each reading that
   selects their owner. Assigned options stay with their readings.
4. Accepted. `1469e0ee` tests the supporting receipt required to adopt a
   module entry, the absence of an individual export assessment after a
   failed pass and the absence of task coverage for a partial organization
   pass. Each test failed when the corresponding guard was disabled.

## Corrections and verification

The [verification record](../../validation/retained-judgments/supported-contracts.md)
at `901e53c0` covers initial submission and fresh confirmation using
actual export records. Type checking and all 802 offline tests passed
on Node 26.13.0 with no skips. Round 2 independently verified repair
through the hosted protocol, including refusal when evidence was still
missing. All eleven deliberate regressions were detected.

Dialog 60 and wire 35 changed refusal feedback. Production instructions,
submission schemas and eligibility stayed unchanged. The reviewer and
implementer recommend no live repeat. No additional provider requests
were made for these corrections. Slice 4 usage remains 311 of 320.

Round 2 identified no new blocking defect. A wrong-kind or unknown
record reference still gets a general refusal. Combining unread program
records with ineligible retained items can take two repairs when the
default allowance is one. The reviewer suggested describing the record
form of `rejectedCitations` at the next instruction change. Neither round
identified a supported path to the untested internal consistency check
between a mechanical policy and its finding.

## Review rounds

Claude Opus 5.6 requested corrections in
[round 1](2027-01-01-non-book-switch-round-1-claude-findings.md) on
`20ea95d12095c7c7735fa639766e623f7692ccd4`.
[Round 2](2027-01-01-non-book-switch-round-2-claude-findings.md) on
`901e53c0499d24bbc22f86f1fa47360a4b749755` confirmed all four
corrections and recommended integrated review.

## Gate conclusion

The [human response](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
indicates that the non-Book migration gate is satisfied. Both focused
migration reviews are complete. The human is considering a further
Copilot pass before the integrated review, which remains pending.
