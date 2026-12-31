# Advisory effects during slice 4: findings

Record type: findings
Received: 2026-12-31
Reviewer: Claude Opus 5.6 (Claude Code), the round-1 reviewer, continuing the session arranged by the human
Handoff: [Advisory effects during slice 4](2026-12-27-advisory-effects-handoff.md)
Round: 2
Reviewed target: `f7cff3498edd7fb9ef89ccbe438a7487a196112c` (corrections in `9fb19285d58c43a594c85268e9685c4c26ddf6f8..f7cff3498edd7fb9ef89ccbe438a7487a196112c`)
Prior findings: [Round 1](2026-12-28-advisory-effects-round-1-claude-findings.md)
Prior reviewed target: `6de852f5f089e5efa9a8db1f9650b42aa9900501`

## Returned findings

### Recommendation

**Continue the coordinated migration.** Round 1 findings 2 to 5 are corrected. Finding 1 is
corrected for investigators that can use the judgment as evidence. It remains for those that can
read it only as guidance, which includes both Book surveys for every Book judgment. Correct that
before the Book contracts switch. I also found a smaller error in what an advisory says its
sender received. Neither problem grants authority or loses accepted advice.

### Round 1 findings

| Finding | Result | What happens now |
| --- | --- | --- |
| 1. Permitted objections refused | Partly corrected | Advice on an entry is accepted after a whole-attribute read or a supporting excerpt. Omitted members and excerpt text are recorded. See finding 1 below. |
| 2. Accepted actions reported as failures | Corrected | Long reports, briefs and registrations return their accepted identity. An omitted definition counts as undelivered. |
| 3. Link inspection hides unassessed nodes | Corrected | Link and tag inspection list unassessed nodes and are not complete while any remain. Matches carry status and qualifications. Continuation keeps the original capture. |
| 4. History implies a causal link | Corrected | The field is now `changesInDisposingAssessment`, next to each objection's own outcome. |
| 5. Smaller limits for the local survey | Corrected | Both surveys get 480 seconds and 128 tool requests by default. |

### Actionable findings

#### 1. A large judgment still cannot be questioned by a reader limited to guidance (medium)

The `assessment` tool falls back to guidance when a judgment cannot serve as support. The
`member` and `entry` tools do not. They always request support, and
[`checkEntry`](../../../src/lib/contributions/execution-journal.ts) (line 330) refuses it. So when
a full read exceeds the 60,000-character response limit, these readers have no other route to a
receipt. I reproduced two cases with an answer of about 71,600 characters.

| Reader | Full read | Excerpt through the entry | Advice |
| --- | --- | --- | --- |
| Local Book Survey, on a settled characterization answer | Too large | Refused | Refused |
| Architecture investigator, after another investigator's objection | Too large | Refused | Refused |

- **Surveys are the main case.** Book judgments are always
  [guidance only](../../../docs/decisions/evidence-and-guidance.md#support) for them, so this is
  permanent. Advising maintainers is a central part of a survey's work.
- **The first objection blocks later ones.** It leaves the judgment unsettled, so nobody else can
  read an excerpt through the entry until the maintainer responds. The same second objection to a
  small judgment succeeds.

A bare `item` excerpt is still delivered in both cases, and correctly does not authorize advice.
Choose the role for `member` and `entry` as the `assessment` tool does, and record the assessment
on a guidance delivery. The updated architecture account says an assessed member excerpt is
enough, which is not yet true for these readers.

#### 2. An advisory can say its sender never received the passage it questions (low to medium)

The receipt covers only the latest read of the entry
([`prepare`](../../../src/lib/contributions/execution-journal.ts), line 513). A sender read an
excerpt of item `x`, then item `z`, through the same entry, and objected to the opening of `x`.
The advisory recorded no excerpts and listed `x` as omitted.

Reading members one at a time is the natural way to examine a large answer. The maintainer is
then told that the sender had not seen the disputed text, and could reasonably dismiss the
objection. The [advisory decision](../../../docs/decisions/reassessment-advisories.md#advisories)
requires showing what the sender received. Combine the reads of that entry made through the same
assessment.

### What held

- An excerpt or a single entry does not authorize an objection to a whole collection. A bare item
  or a discarded read authorizes nothing.
- A fixed examination now records its assessment without becoming supporting evidence.
- Repeating the round 1 probes gave the same results for refusals, active callers, interruption,
  exhausted allowances, repaired and rejected placements, and late notices. Each accepted advisory
  survived exactly once.
- Map and inspection times did not change measurably with the added placement details.

### Observations that need no correction now

- After a whole-attribute read, an objection to one entry lists omissions for every entry in that
  attribute. This is accurate, but could be long for a large collection.
- The other round 1 observations still apply. They concern links moved by withdrawal and addition,
  the `invalid-request` reason, empty history for unknown inquiries and oversized history pages.

### Engineering guidelines

Each correction is a separate commit with tests that describe the required behavior. Compact
acknowledgment and delayed definition delivery now share one path, which removes duplicated
handling. I found no material departure. Survey behavior still depends on operation names, now
through one shared function in the places changed here.

### Method and verification performed

- Read the complete correction diff, including tests and the architecture account, against the
  advisory, evidence and Book decisions.
- `npm run check` passed. `npm test` passed all 835 tests with no skips on Node 26.13.0, using
  installed dependencies.
- Repeated the round 1 probes against the corrected build. Added probes for guidance-only readers,
  a second objection and members read separately.
- Changed no repository file other than this record.

### Not verified

- No live inference was run and no provider request was sent.
- I checked fixed examination, tag inspection and continuation by reading and running the new
  tests, not with separate probes.
- I did not run `npm ci` or test concurrent application requests.

### Gate

Work can continue. Correct finding 1 before the Book contracts switch, and finding 2 with it. Both
are contained, and the required Book migration review can confirm them without another round here.
The human decides whether the gate is satisfied.
