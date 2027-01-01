Record type: disposition
Date: 2027-01-01
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Exact selections and hosted delivery during slice 4](2026-12-31-exact-selections-handoff.md)

# Exact selections and hosted delivery during slice 4

## Findings and dispositions

Accepted all six findings from [round 1](2026-12-31-exact-selections-round-1-claude-findings.md)
on `1c7763b7`. Commit `5f879a96` corrected them together.

1. Require supporting receipt of every interpretation and complete members for whole-answer adoption. Shared content alone leaves other grounds unread.
2. Show omitted readings separately from omitted members in advisory receipts so a maintainer can tell which explanations were considered.
3. Translate Entity targets in reverse discovery so both address positions supply usable handles.
4. Offer reverse discovery as guidance in both catalogues and advertise the remaining tools according to actual availability.
5. Include the required standing brief in every focus reading so membership remains covered and each framing is explicit.
6. Recover a fixed reading by its key or the sole selection. Keep sibling grounds outside the recovery.

The architecture account distinguishes current support from fixed examination
and explains why the Lens separates affirmative and negative findings while
the explicit diagram request checks for a model in each reading.

[Round 2](2027-01-01-exact-selections-round-2-claude-findings.md) on
`5f879a96` confirmed the six corrections. Accepted the remaining finding.
A generic refusal could waste a repair on the outer entry or an excerpt.
Commit `f6505887` supplies exact missing addresses and explains when a
required item precludes whole adoption. A large aggregate can still be
read in parts.

## Verification and gate conclusion

Type checking, the offline suite and whitespace checks passed after both
rounds, with 854 and 858 tests respectively. No live requests were sent.
The reviewer recommended local verification of the last correction.
The human [authorized continuation](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
after round 2. This satisfies the intermediate gate. The Book, non-Book
and integrated reviews remain outstanding.
