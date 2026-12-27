# Status and renewal before the coordinated switch: findings

Record type: findings
Received: 2026-12-27
Reviewer: Claude Opus 5.6 (Claude Code), the round-1 reviewer, continuing the session arranged by the human
Handoff: [Status and renewal before the coordinated switch](2026-12-27-status-and-renewal-handoff.md)
Round: 2
Reviewed target: `b0381791c67f9ae4bb21314a1538b148ee1f5201` (corrections in `0ca4edf8e460cdf9dac3feb16fea14c3e09b08bb..b0381791c67f9ae4bb21314a1538b148ee1f5201`)
Prior findings: [Round 1](2026-12-27-status-and-renewal-round-1-claude-findings.md)
Prior reviewed target: `9488bcd65ce8a4c4777ee9141702b58ea943bf9e`

## Returned findings

### Recommendation

**Work can proceed to the coordinated switch.** All six round 1 findings are corrected. I
found two smaller problems in the corrected dialog. Neither produces a false settled
status or an unjustified publication. Both have contained fixes that the implementing
agent can verify without another review round. Correct them before the supported contracts
use this dialog.

### Round 1 findings

I repeated each round 1 reproduction against the corrected build.

| Finding | Result | What happens now |
| --- | --- | --- |
| 1. Changed support not disclosed at review | Corrected | Review names each changed input, the assessment received and the current one. A change during review, paging or submission brings updated material before acceptance. |
| 2. Later actions run after support is lost | Corrected | The caller stops before the next evaluation in all three batches. A settled replacement ends the batch and is delivered. |
| 3. Inventory changes fail and are reused | Corrected | The first new page arrives with a continuation and replaces all the earlier pages. A stop while a refresh is outstanding is not reused. |
| 4. Undelivered read stops the caller | Corrected, except for the case in finding 1 below | The response is withheld, its work is kept and the other responses survive. |
| 5. Placement lookups as support | Corrected | Tag and relationship lookups are guidance for every maintained inquiry. A new placement no longer unsettles the focus or the page. |
| 6. Repeated settlement calculation | Corrected | The last publication among 80 densely connected inquiries fell from about 650 ms to 16 ms. |

The review does not require the investigator to address each changed input. Round 1 left
that open. Disclosure meets the "applicable causes" requirement, and a reaffirmation that
does not reacquire the source correctly loses that route.

### Actionable findings

#### 1. A new unsettled value in an inventory gives the wrong outcome (low to medium)

An inventory with role `any` requires every value in its scope to be settled. The check for
lost support examines only the inquiries behind the values already received. If nested work
adds a value and leaves it unsettled, the check passes. The refresh then throws
`Inventory requires settled values`
([`execution-journal.ts`](../../../src/lib/contributions/execution-journal.ts), `refresh`).

I reproduced this with an Entity inventory and a nested evaluation that added a concern and
left it with an outstanding advisory.

- **Inventory not yet delivered.** The caller ends as `investigation-failure` after one
  exchange. The [pending response rule](../../../docs/decisions/assessment-execution.md#refresh)
  calls for withholding the result and continuing. This is the part of round 1 finding 4
  that remains.
- **Inventory already delivered.** Stopping is right. The outcome should be
  `requires-reassessment-of-support` and identify the unsettled inquiry. The generic failure
  hides which work is needed.

The failure is no longer reused, so an ordinary retry runs again. Include the inquiries
behind the inventory's current scope in both checks, and test both cases.

#### 2. The investigator is not told that its submission was set aside (low)

When an input changes during submission, the host correctly declines to accept yet and
starts another exchange. That exchange has an empty `responses` list. If only the review
changed, it also has no refresh or notice. The investigator sees a second copy of the review
and nothing that says its submission was not published. The instructions also tell it to
"Publish once" and never mention `review.changes`
([`dialog.ts:261`](../../../src/lib/contributions/dialog.ts)).

A live investigator could reasonably conclude that it has finished. Ending there gives an
`investigation-failure` and loses the work. Scripted tests always resubmit, so they cannot
show this. Interrupted batches already return an explanation. Return a similar one here, and
add an instruction to consider `review.changes`.

### Observations that need no correction now

- `review.changes` carries the original input's `acquisition` number, which refers to the
  earlier execution. The instructions use acquisition numbers for the current one. The
  explanation added for finding 2 could say so.
- The live trial has not been repeated since these corrections. The slice 4 live work should
  include a reassessment that depends on `review.changes`, without supplied addresses.
- The round 1 observations about temporary `active` status, the public `book.inquiry` method
  and raw identifiers in projection identity still apply. Their place is slice 4.

### Mechanism and Book application

**Mechanism.** The shared settlement graph is discarded when the ledger position or the
active inquiries change. I compared it with a fresh derivation across 1,600 randomized
states and found no difference. The shorter eligibility check agreed with full status in
every one of those states. Withholding a response preserves the positions, receipts and
program evidence of its neighbors.

**Book application.** The only change specific to it is the placement rule, which now
matches the decision. The new test exercises it through a focus dialog. The exports
withdrawal policy was not touched.

### Engineering guidelines

The correction separates detecting changes, finding successors, building replacements and
delivering refreshes. This answers the round 1 concern about `refresh`. `SettlementGraph`
owns the shared calculation, and its invalidation has one owner in the execution journal.
`dialog.ts` gains a little more mutable state (`refreshing` and `pendingWork`). That state is
local to one execution and I found no fault in it. I found no material departure.

### Method and verification performed

- Read the complete correction diff, including tests and the architecture document, and
  compared it with the refresh, review and placement decisions.
- `npm run check` passed. `npm test` passed all 821 tests on Node 26.13.0 with installed
  dependencies.
- Repeated the round 1 probes and compared timing with the round 1 target.
- Added probes for changes during paged review and submission, repeated changes on every
  submission (bounded by the call limit), inventories that gain settled and unsettled
  values, and randomized settlement states.
- No repository file other than this record was changed.

### Not verified

- No live inference was run. The practical effect of finding 2 on a live investigator is a
  judgment from the exchange contents.
- I did not repeat `npm ci` for this target. I did not test real concurrent application
  requests.
- Withholding a program evidence response together with a retained export surface was
  reviewed by reading only.

### Gate

The risk that led me to advise against proceeding, a change that could be discharged
without being disclosed, is closed. The two remaining findings are contained. The human
decides whether the gate is satisfied.
