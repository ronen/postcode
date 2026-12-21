Record type: disposition
Date: 2026-12-21
Task: [Independent architectural authorship and nested investigations](../../tasks/2026-12-21-nested-investigations.md)
Handoff: [Independent Architectural Survey for both organizers](2026-12-21-organizers-handoff.md)

# Independent Architectural Survey for both organizers

## Findings and dispositions

Accepted round 1 finding F1. A Book producer could introduce an Entity
whose kind conveyed a prose lead to an independent Architectural Survey.
The human reserved Entity introduction for Architecture producers while
preserving authorized mechanical identification. A Book investigator
can choose a group of established modules, annotate them and place
accounts. The architectural investigator decides whether to identify
a mechanism as a new Entity.

Round 2 verified the fix and found no remaining issues. Round 3 reported
no open issues and marked the earlier repair-retention issue resolved.
Copilot's reminder to assess evidence quality, cost, lost work and warning
usefulness applies to the planned live comparison.

## Corrections and verification

`5a3f390c` recorded the human direction. `830216bc` recorded the
[decision](../../../docs/decisions/entity-introduction-authority.md)
and matching constraint. `b7c3e2ae` enforces the resolved Domain per
producer in atomic acceptance and selects instructions and hosted
schemas accordingly.

The original probe failed at the unauthorized submission after correction.
Type checking, 214 focused tests and the full 749-test suite passed.
Round 2 independently passed 749 tests and confirmed atomic rejection,
permitted Book references and mechanical identification. The scripted
trial checks in the handoff leave hosted behavior and usefulness for
milestone 3.

## Review rounds

| Findings | Reviewed target |
| --- | --- |
| [1, Claude](2026-12-21-organizers-round-1-claude-findings.md) | `2f1effb66bdefc8b0952f5fdea50ef6cb6ef5a12` |
| [2, Claude](2026-12-21-organizers-round-2-claude-findings.md) | `b7c3e2ae8d0e7b327b606f41568a48abbc453e8e` |
| [3, Copilot](2026-12-21-organizers-round-3-copilot-findings.md) | `13d02948e4208fb8c3f8733d22f53d86ad600c65` |

## Gate conclusion

The human determined that this review gate is satisfied and directed
work to proceed to milestone 3. The task remains active. Final integrated
review and human confirmation remain required.
