Record type: disposition
Date: 2026-12-31
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Handoff: [Advisory effects during slice 4](2026-12-27-advisory-effects-handoff.md)

# Advisory effects during slice 4

## Findings and dispositions

Accepted all five findings from [round 1](2026-12-28-advisory-effects-round-1-claude-findings.md)
on `6de852f5`.

1. Permit objections based on an exact use received through a whole assessment or a member excerpt. Disclose excerpt text and omitted members. Preserve the requirement to receive the collection assessment for a collection objection (`89b02965`).
2. Acknowledge accepted actions even when the echoed material is too large. Only a delivered definition qualifies for subsequent advice (`f0d8e688`).
3. Include unassessed nodes and qualify placement results so a map lookup cannot overstate its coverage (`0b265cbf`).
4. Identify changes in the disposing assessment separately from each advisory's outcome. A change need not result from that advisory (`b7d19f04`).
5. Apply the same organizing allowances to both surveys (`9f861c26`).

[Round 2](2026-12-31-advisory-effects-round-2-claude-findings.md) on
`f7cff349` confirmed findings 2–5 and identified two remaining receipt
problems. Accepted both.

1. Classify optional entry and member reads by the same eligibility rule as assessment reads. Guidance can establish receipt for surveys and subsequent objectors without creating support (`d5e641d5`).
2. Combine separate reads of the same use through the same assessment in the sending execution. Preserve each delivery range, the greatest excerpt coverage and actual omissions (`00a3cfae`).

## Verification and gate conclusion

Type checking and the offline suite passed after both rounds, with 835
and 837 tests respectively. The new tests reproduced the guidance and
separate-read failures before correction. No live requests were sent.
The reviewer recommended checking the corrections again in the Book
migration review. The human [authorized continuation](../../tasks/2026-12-26-retained-judgments.md#follow-ups)
after round 2. This satisfies the intermediate gate. The Book, non-Book
and integrated reviews remain outstanding.
