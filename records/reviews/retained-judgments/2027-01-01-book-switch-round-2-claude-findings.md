# Book migration during slice 4: findings

Record type: findings
Received: 2027-01-01
Reviewer: Claude Opus 5.6 (Claude Code), the round-1 reviewer, continuing the session arranged by the human
Handoff: [Review of the Book migration](2027-01-01-book-switch-handoff.md)
Round: 2
Reviewed target: `cbb2075505a133dc73d2dde90d6a49f3ed1cdac4` (corrections in `5063c040..cbb2075505a133dc73d2dde90d6a49f3ed1cdac4`)
Prior findings: [Round 1](2027-01-01-book-switch-round-1-claude-findings.md)
Prior reviewed target: `07d1f0ea619a4dda2ca1919ed81010272d8e326f`

## Returned findings

### Recommendation

**Ready for integrated review.** All five round-1 findings are corrected, and the live repeats show
the main corrections working. I found two smaller problems in how the host explains citations and
delivery purposes. Neither grants authority or lets an ineligible citation through. Both can be
fixed during the slice without another round of this review.

### Round 1 findings

I reran the relevant round-1 probes and both deliberate breakages against the new target.

| Finding | Result | What happens now |
| --- | --- | --- |
| 1. Discovery scopes missing from the instructions | Corrected | All four Book operations list the six shapes, and an unrecognized scope is refused with the same list. In the live repeats no discovery request failed, and every characterization listed the nodes. |
| 2. Nested reports pointed to a refused route | Corrected | The report and tool description now give the `assessment` request. It worked in my probe and in both live runs where a survey commissioned a characterization. `inventory` is still refused, as intended. |
| 3. Two submission shapes easy to misread | Corrected | Live surveys registered every page without the earlier parameter error. The live focus used the right brief target on its first submission. |
| 4. Archive dropped parts of a link | Corrected | I rendered a real captured map after changing a tag's definition. It showed the link's label and description, and the older definition that was selected. |
| 5. Two behaviors without tests | Corrected | Each deliberate breakage now fails one test, the one written for it. |

### Actionable findings

#### 1. A refused citation is not identified (low to medium)

When a submission cites material the investigator may not use as support, the refusal says "Acquire
cited material as eligible evidence…" but not which citation is at fault
([`assessment-evidence.ts`](../../../src/lib/contributions/assessment-evidence.ts), line 144). A
submission often has several. The retained live logs show the effect:

| Run | Citations on the coverage item | What the survey did after the refusal |
| --- | --- | --- |
| `nested2` | Page answer (received as support) and characterization (guidance only) | Sent the same two again and published no coverage |
| `guidance1` | Page answer (received as support) and characterization (guidance only) | Removed both, losing the valid one |

`nested2` used the older wording and was also told, wrongly, that a direct read was support. That
second cause is fixed. `guidance1` used the current wording, and the survey still could not tell
which citation to remove. The accepted coverage no longer credits the architectural answer it used.

The survey instructions contribute. They say to cite "addresses from the acquired entries" without
saying the entry must have been delivered as support. Two of the three live surveys that read a
characterization then cited it.

Name the cited item, and where it was cited, in the refusal. In the instruction, limit citations to
entries whose `purposes` include `support`.

#### 2. Reading a whole contribution still labels guidance as support (low)

A direct `item` read now reports guidance in both the response and the receipt. Reading the same
item through `contribution` does not match. I read a settled Architectural Survey this way from a
Global Book Survey:

| Read | Response says | Receipt for the item | Citing the item |
| --- | --- | --- | --- |
| `contribution` | `support` | `guidance` | Refused |
| `item` | `guidance` | `guidance` | Refused |
| `member` | `support` | `support` | Accepted |

This is the mismatch that misled `nested2`, on a less common route. The refusal is correct. Report
the items' purpose in the response, or say that citing them needs an entry or member read.

The [architecture account](../../../docs/architecture/contributions.md) also does not yet say that a
direct item read is guidance. Add that with this correction.

### Other observations

- **The direct-read change is shared.** It also applies to architectural investigators, including
  for partial findings from nested work. It agrees with the
  [literal-data rules](../../../docs/decisions/evidence-and-guidance.md#literal-data), and the
  citation check itself did not change. The companion review should know about it.
- **The live record is accurate where I checked it.** Request counts, token totals and the described
  failures match the local logs. The total is 254 requests, within the 256 the human authorized.
- **No live run has yet produced a tag assignment or a link.** In the repeats the focus created no
  tags and the characterizations justified empty selections. The fixture is small, so this may be
  right. Whether investigators choose useful tags and links remains a question for slice 5.
- **A live focus tried to label an account node it does not maintain.** The host refused and the
  repair succeeded. One case does not show a pattern.

### Engineering guidelines

Finding 1 falls short of [preserving information callers need](../../../dev/engineering-guidelines.md#dependencies-and-boundaries):
the check knows which citation failed and discards it. I found no rationale recorded. The
corrections otherwise follow the guidelines. The discovery list and the nested instruction are each
defined once and shared, and the new tests exercise public behavior.

### Verification

On Node 26.13.0 in the worktree at the target, `npm run check` passed and `npm test` passed all 795
tests with no skips. `git diff --check` passed for the corrections, and the changed trial scripts
passed syntax checks.

I ran probes and the deliberate breakages in a temporary copy with scripted agents. The unmodified
copy also passed all 795 tests. I read the implementing agent's live logs under `_verification/`,
which are local and not committed. I sent no provider requests.

### Limits

- I reviewed the corrections and what they affect. I did not repeat the full round-1 review.
- I did not trace the direct-read change through every architectural workflow. The existing tests
  cover it there.
- The live repeats are single runs on one small fixture, so they show that the corrected
  instructions can work, not how reliably.
