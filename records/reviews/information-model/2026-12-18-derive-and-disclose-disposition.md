Record type: disposition
Date: 2026-12-18
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Handoff: [Derive and disclose](2026-12-17-derive-and-disclose-handoff.md)
Findings: [Round 1](2026-12-18-derive-and-disclose-round-1-findings.md), [round 2](2026-12-18-derive-and-disclose-round-2-findings.md)

# Derive and disclose

## Findings and dispositions

- F1 accepted. Disclosure through a later delivery could hide a surviving
  route through an earlier judgment. The dialog now suppresses a repeat
  only after dispatching the exact notice.
- F2 accepted. A permitted change with restricted routes now discloses
  their count without identifying them. The notice includes that count
  in total omissions and prevents a redundant restricted warning.
- F3 accepted. Traversal publishes memo entries after successful completion.
  A failed expansion leaves no partial result for the next read.
- F4 accepted. Delivery and status share component applicability. Route
  types live with the receipts that carry them.
- Q1 settled by [human clarification](../../tasks/2026-12-17-information-model.md#follow-ups)
  in `a481d54b`. Automatically supplied grounds follow the original
  delivery role. Supporting acquisition can carry later changes through
  the displacing producer. Mere notice supplies no grounds, and grounds
  alone do not acquire a replacement or its members.

## Corrections and verification

Round 1 reviewed `361d1a0ce7ff85f20195ef01b16bbb33f5488fe9`.
The correction `675751dadb859a61225a1cbe4b52c80474f21aa2` addressed
F1–F4 and added controlled supersession and withdrawal comparisons.
Type checking, build and all 674 offline tests passed. The
[derivation audit](../../validation/information-model/derive-and-disclose.md)
records the comparisons and remaining trial questions.

Round 2 independently checked that correction, reproduced all four
regression failures on the original implementation, confirmed both
grounds comparisons preserved behavior, and passed all 674 tests on
the corrected implementation. No actionable findings remained.

## Gate conclusion

The human confirmed review sufficiency and directed work to proceed.
The task remains active for complete-system verification. Live inference
requires separate authorization. Assess the breadth and usefulness of
warnings through grounds and the cost of restricted disclosure in trials.
