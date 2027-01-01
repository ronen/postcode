# Exact selections and hosted delivery during slice 4: findings

Record type: findings
Received: 2027-01-01
Reviewer: Claude Opus 5.6 (Claude Code), the round-1 reviewer, continuing the session arranged by the human
Handoff: [Exact selections and hosted delivery during slice 4](2026-12-31-exact-selections-handoff.md)
Round: 2
Reviewed target: `5f879a968ac4f1ac7e4aa489466a459367280714` (corrections in `8107c8a5b6932ab405405389bec9b5c61ccb4a11..5f879a968ac4f1ac7e4aa489466a459367280714`)
Prior findings: [Round 1](2026-12-31-exact-selections-round-1-claude-findings.md)
Prior reviewed target: `1c7763b762e6d20fdb92cb6a35370d50533acdf2`

## Returned findings

### Recommendation

**Continue slice 4.** All six round-1 findings are corrected. I found one new low-severity problem:
when the host refuses to let an investigator adopt an answer, it does not say what is missing. That
can be fixed during the slice and needs no further review round of its own.

### Round 1 findings

I reran the round-1 probes against the new target.

| Finding | Result | What happens now |
| --- | --- | --- |
| 1. Reading one interpretation permits adopting the whole answer | Corrected | The delivery names the omitted interpretations. Adoption needs every interpretation and all member content as support. Guidance reads and excerpts do not count. |
| 2. Advisory receipt hides a partial read | Corrected | The receipt lists omitted interpretations separately from omitted members, including when the interpretations share every item. |
| 3. Raw Entity identity in reverse discovery | Corrected | Both `target` positions carry the same usable handle. |
| 4. Current catalogue offered tools it refuses | Corrected | The description and submission schema follow the catalogue. `references` now works in both, as guidance, which also closes the discovery gap. |
| 5. Focus brief outside every interpretation | Corrected | The host adds the brief to each interpretation. Reading one reports the brief as undelivered. |
| 6. No direct recovery of an oversized fixed interpretation | Corrected | `examine-entry` and `examine-member` accept the interpretation and default to it when only one is fixed. The competing grounds stay out. |

Both round-1 observations are also resolved. The architecture account explains why the two diagram
contracts differ, and it separates naming a reading from reading it as support.

### Actionable finding

#### 1. Refusing to adopt an answer does not say what is missing (low)

[`requireEntry`](../../../src/lib/contributions/assessment-evidence.ts) (line 56) returns one message
for every gap: "Acquire the whole answer or all its interpretations with complete selected members as
eligible support." It names neither the entry nor the missing part. I reproduced two cases where that
misleads.

- **Nested answer.** The investigator read an outer answer in full with `content: true`, but not the
  answer nested inside it. The message asks for what it appears to have done already. Reading the
  nested answer as well made the same submission succeed.
- **Oversized member.** An answer has one 80,000-character item. The full read exceeds the
  60,000-character response limit, and the response suggests an excerpt. An excerpt does not satisfy
  the new rule, so no sequence of reads can succeed. The investigator can spend its repairs on
  something impossible. At the round-1 target, receipt of the entry alone was enough.

The strict rule itself is sound. Directly selecting an external item already required its complete
content. `missingSelection` already knows which entry and part failed, so return that in the message.
For a member too large to deliver, say that the answer cannot be adopted whole. State that limit in
the architecture account.

### New behavior checked

| Area | Result |
| --- | --- |
| Support renewed during a dialog | After a separate read of `a`, or of `a` and `b`, renewal delivered the whole answer with both interpretations. Adoption then succeeded, correctly. |
| Several fixed selections of one entry | With `a` and `b` both fixed, a request must name one. With `a` and the whole entry fixed, the whole is available. Unknown keys and items outside the named interpretation were refused. |
| Wrapping an answer in an Entity entry | The ledger refuses this, so it cannot bypass the new check. |
| Handle translation with the new `target` key | I encoded 962 dialog inputs from the test suite. No raw identity leaked and no ordinary text became a handle. |
| Page splits | 55 randomly split reviews matched the unpaged encoding. |
| Interrupted paging | Results match round 1. No partial review authorized publication. |

### Engineering guidelines

Both round-1 departures are resolved. Assessments, advice and Book descriptions now share one
receipt check in [`entry-receipts.ts`](../../../src/lib/contributions/entry-receipts.ts), which keeps
partial and whole reads distinct. The remaining finding is a small case of the guidance to preserve
information callers need to respond to a failure. The new tests cover shared and separate items,
guidance, excerpts and both catalogues.

### Verification

On Node 26.13.0 in the worktree, `npm run check` passed and `npm test` passed all 854 tests with no
failures, skips or cancellations. `git diff --check` passed for
`1c7763b762e6d20fdb92cb6a35370d50533acdf2..5f879a96`.

I read the full correction diff. Probes ran in a temporary copy with scripted agents and a simulated
transport. During the encoding run, the same three trial tests failed there as in round 1, where my
instrumentation broke their child processes. They pass in the worktree.

### Limits

- I sent no live provider requests. Whether a model follows the new reading instructions is untested.
- I did not probe an oversized member inside a nested answer or a Book description.
- The remaining round-1 limits still apply, including the parts of the migration outside this target.
