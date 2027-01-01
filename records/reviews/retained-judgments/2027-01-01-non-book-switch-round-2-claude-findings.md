# Non-Book migration during slice 4: round 2 findings

Record type: findings
Received: 2027-01-01
Reviewer: Claude Opus 5.6 (Claude Code), in the session that produced round 1
Handoff: [Review of the non-Book migration](2027-01-01-non-book-switch-handoff.md)
Round: 2
Reviewed target: `901e53c0499d24bbc22f86f1fa47360a4b749755` (corrections `48de020cebc81afde7661d77a6af06922b1fa08b..901e53c0499d24bbc22f86f1fa47360a4b749755`)
Prior findings: [Round 1](2027-01-01-non-book-switch-round-1-claude-findings.md)
Prior reviewed target: `20ea95d12095c7c7735fa639766e623f7692ccd4`

## Returned findings

### Recommendation

**Ready for integrated review.** All four round-1 findings are corrected, and I found no new defect
that needs correction first. The observations below are optional.

I see no need for a live repeat. The corrections change what the host says when it refuses a
submission. They leave the instructions, submission schema and eligibility rules alone. The human
decides whether to spend any of the nine remaining requests.

### Round-1 findings

| Finding | Status | What I checked |
| --- | --- | --- |
| 1. A mistyped advice target aborts the request | Corrected | All three failing cases, run again through the production application and hosted protocol, are refused once and then accepted. About 1,600 single-field corruptions of a submission produced no exception that escapes repair. |
| 2. Refused program evidence is not identified | Corrected | See below. |
| 3. An unlisted option disappears | Corrected | An unlisted option now appears on each interpretation that uses its owner. Listed options stay with their own interpretation. Every member must belong to an interpretation, so no owner can be left out. |
| 4. Three guards have no test | Corrected | I disabled each guard again. Each now fails a test. |

For finding 2, I had a hosted investigator cite six records, then return to the question having
reacquired only one. The refusal named the other five, on both the item and its grounds, using the
same handles as the review. I tried three repairs:

- inspecting the named records, then confirming;
- reading exports again, then confirming;
- reading exports again, then replacing the answer.

All three were accepted. When the investigator repaired nothing, publication was still refused, so
naming a record does not make it count as read. The two rarer messages noted in round 1 now name
their entry or item.

### Observations

None of these blocks the gate.

- **A reference that is not a program record is still not named.** Citing a made-up handle, or a
  module's entity handle, as evidence returns only "Unknown program evidence reference". For a new
  citation the earlier message at least said that evidence must be program material. The scripted
  repair succeeded, and I found neither message for a new citation in the live logs.
- **The instructions describe only half of `rejectedCitations`.** They explain `citedItem` but not
  the new `record` form. The refusal text and field names make it understandable. Add it when the
  instructions next change for another reason.
- **Two kinds of citation mistake take two repairs.** From reading the code, unread program records
  on a new answer are reported before ineligible retained items are checked. With the default single
  repair, an answer containing both would fail. This was already so before the corrections.
- **One internal check remains untested.** Round 1 noted a consistency check between a mechanical
  policy and its finding. I still know of no supported path that reaches it.

### Engineering guidelines

The corrections resolve the departures reported in round 1. The advice fix extends an existing
error conversion into one shared helper instead of adding a second. Citations to items and records
are distinct forms of one type. The new tests mostly exercise public behavior. The organization
case calls the coverage function directly, which is reasonable because it needs a controlled
partial result. I found no material departure.

### Verification

On Node 26.13.0 in the worktree at the target, `npm run check` passed and `npm test` passed all 802
tests with no skips. `git diff --check` passed for the corrections, and the changed trial script
passed a syntax check.

In a temporary copy I disabled the three guards and undid or weakened the corrections in eight
ways, one at a time. The eight most relevant test files, 175 tests, caught all eleven. I also reran
the round-1 probes for eligibility and mechanical coverage, with the same results as before.

The new section of the [live record](../../validation/retained-judgments/supported-contracts.md)
matches what I observed. I sent no provider requests.

### Limits

- I reviewed the corrections and what they affect. I did not repeat the full round-1 review.
- Hosted checks used scripted replies. They show that the refusals contain enough to recover, not
  how reliably a model would do so.
- The corrections are in code shared with Book investigations. I relied on the existing tests there.
