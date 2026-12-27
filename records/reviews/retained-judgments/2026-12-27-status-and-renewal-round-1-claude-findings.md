# Status and renewal before the coordinated switch: findings

Record type: findings
Received: 2026-12-27
Reviewer: Claude Opus 5.6 (Claude Code), independent agent session arranged by the human
Handoff: [Status and renewal before the coordinated switch](2026-12-27-status-and-renewal-handoff.md)
Round: 1
Reviewed target: `9488bcd65ce8a4c4777ee9141702b58ea943bf9e` (diff range `eb4d3cea739072123f18e70e41984138fc938c80..9488bcd65ce8a4c4777ee9141702b58ea943bf9e`)

## Returned findings

### Recommendation

**Correct findings 1 to 4 and review them again before the coordinated switch.** The
settlement calculation itself held up. Given the recorded support, I found no case where
it reported settled work that its rules make unsettled. The problems are in the dialog
around it. One lets an investigator discharge a change it was never told about. Another
is a regression from slice 2.

The controlled Book application behaves as the worked case describes. Finding 5 is the
only defect I found that is specific to it. The dialog findings affect it too.

### Actionable findings

#### 1. A reassessing investigator is not told that its support changed (high)

When a source changes the scope, grounds or limitations of a value without replacing an
entry, its consumer correctly becomes unsettled with `support-changed`. The fresh run
that should address this gets no sign of it. The review material
([`assessment.ts:154`](../../../src/lib/contributions/assessment.ts)) contains the prior
assessment, definitions, entries, cited items and advisories, but no local obligations.
Causes attached to entries cover replaced entries only, and an empty value has no entries.

I ran a chain of three inquiries, each relying on the one before without citing it. The
first weakened its guarantee. The second was asked afresh and submitted "Nothing new was
reported". The host accepted this without repair. Both the second and third inquiries
then reported settled. No input to the second mentioned the change.

If the consumer cites the source, the citation check forces it to reacquire the source.
Uncited reliance has no such protection. The new assessment simply loses the route. The
[review step](../../../docs/decisions/assessment-execution.md#execution) requires
"applicable causes". The live trial could not reveal this, because the client gave F the
address of A's current account on each run.

Supply the inquiry's local obligations with the review, naming each changed input, the
assessment received and the current one. Consider whether the assessment should have to
address each of them, as it does advisories.

#### 2. Later actions in a batch run after support is lost (medium, regression)

Slice 2 checked support before each request in a batch. `640fc852` removed that check
([`dialog.ts:854`](../../../src/lib/contributions/dialog.ts)). Support is now checked only
before the next exchange. I ran the same batches against both builds.

| Batch, after acquiring A as support | Slice 2 | This target |
| --- | --- | --- |
| Advise A, then evaluate another inquiry | Stops, nothing launched | Evaluation launched, then stops |
| Advise A, then evaluate A | Stops, nothing launched | Evaluation launched, caller continues and publishes |
| Two evaluations, the first leaving A unsettled | One launched | Both launched |

The [refresh rules](../../../docs/decisions/assessment-execution.md#refresh) say that an
advisory still stops the caller "even if the caller intended to request that execution
next". The plan's [ordering control](../../../docs/plans/retained-judgments.md#validation)
expects a stop before the evaluation can run. The cost is a full nested run on a request
that should have ended. No test covers this order.

Restoring the old line is not enough, since it would also stop on changes that can now be
refreshed. Check for lost support before each action. Where support changed but is
settled, end the batch and deliver the refresh first.

#### 3. Some inventory changes end the run with a failure that is then reused (medium)

Two situations end as `investigation-failure`. That kind is
[reusable](../../../src/lib/contributions/outcomes.ts), so the next ordinary request
returns the same failure without running. Both reproduce through the evaluator.

- **Larger inventories.** Refresh requests one default page and throws if it is incomplete
  ([`execution-journal.ts:302`](../../../src/lib/contributions/execution-journal.ts)). An
  investigator can read a catalogue of more than 40 definitions as support across pages. One
  addition then ends its run. The limit is 32 definitions for a catalogue and 100 entries
  for discovery listings. The [recapture rule](../../../docs/decisions/assessment-execution.md#recapture)
  calls for delivery "with coverage and continuation".
- **Changes during submission.** If a catalogue changes while the investigator is composing
  its submission, acceptance throws `Reacquire changed supporting inventory`. A revised and
  settled value in the same position stops with `assessment-changed`, which is at least not
  reused. The [validation step](../../../docs/decisions/assessment-execution.md#execution)
  says to pause, supply what is missing and allow reconsideration.

Deliver the first refreshed page with its continuation. At acceptance, return to the
refresh path when settled replacements exist. Where a stop is unavoidable, use a kind that
is not reused.

#### 4. An optional read that was never delivered can stop the caller (medium)

An investigator requested A's assessment and a nested evaluation in one batch. The nested
work left A unsettled. The caller stopped with `requires-reassessment-of-support`, though
it had not yet received A. The recorded failure cites acquisition 3, and the execution
retains only one delivery, so the reason cannot be traced.

The [pending response rule](../../../docs/decisions/assessment-execution.md#refresh) says
to withhold the result, explain that it is unavailable and record no exposure. The
behavior predates this slice, but this slice owns resumption, and the handoff asks about
pending delivery. Apply the refresh check to dispatched deliveries only, and withdraw
pending ones that lost eligibility. The checkpoint for undispatched work already exists.

#### 5. A focus can take placement lookups as support (low to medium, Book application)

The new `support-discovery` request accepts every discovery scope. For a focus,
`nodes-by-tag` is recorded as support and lists assignments maintained by Node
Characterization. The [placement rules](../../../docs/decisions/book-organization-maintenance.md#relationships)
make these lookups guidance that does not track later matches, and the
[evidence table](../../../docs/decisions/evidence-and-guidance.md#support) gives a focus
node judgments as guidance only.

In a controlled run a focus read the lookup and settled. When a page then used its tag,
the focus became unsettled, and so did that page's own characterization. Every new
placement would repeat this. Force guidance for `nodes-by-tag` and `relationships`, as the
code already does for survey vocabulary.

#### 6. The support check recalculates the whole graph for every input (low)

Each eligibility check derives settlement for everything reachable, and acquisition,
refresh and acceptance repeat it per input. I timed one publication in synthetic Sessions.

| Session | Slice 2 | This target |
| --- | ---: | ---: |
| 80 inquiries, each relying on 3 others | 1.3 ms | 6.5 ms |
| 80 inquiries, each relying on all earlier ones | 34 ms | 657 ms |
| 160 inquiries, each relying on all earlier ones | not run | 5,870 ms |

The sparse case is harmless and the dense ones are extreme. The plan does expect
supporting bases to become more connected. Calculating settlement once per ledger position
and set of active inquiries would remove the repetition.

### What held up

These rest on reading the code and on the existing tests, which I read and ran. My own
probes added the set and member reads.

- **Renewal.** Equivalent confirmation, citation changes, a member versus its collection,
  addition followed by withdrawal, empty values, registrations, catalogues, families and
  history all behaved as decided. Captured receipts and earlier selections stayed fixed.
- **Attribution.** Selections resolve credit through the applicable assessment and keep the
  earlier credit in earlier captures.
- **Complete review.** Omitting a page blocks publication. By reading, an objection that
  arrives between pages is delivered afterwards and needs its own disposition. Exhausting
  the budget leaves the earlier assessment in force.
- **Withdrawal policy.** After withdrawal, later partial and full results and their replays
  are retained without restoring the use. Re-adoption requires a complete assessment.
  Initial publication and the partial-to-full replacement of a standing use still work. I
  found no way around this.
- **Disclosure.** By reading, inspection, report links and status paths respect the Domain
  boundary. The existing test refuses a Book report source to Architecture.

### Live evidence

The token and request totals in the [validation record](../../validation/retained-judgments/status-and-renewal.md)
are consistent with each other. The raw exchanges are not in the repository, so I could not
check the described judgments, repairs or deliveries. The record is candid about its limits.

The trial shows one real confirmation with changed credit and one avoided run. It says
little about whether an investigator would notice a change or find its replacement unaided,
because the client supplied each address and the instructions required updated credit.
Slice 4 should include a reassessment without those hints, after finding 1 is corrected.
The overlapping "Counter isolation" concern opened by K also deserves attention there. A
single maintainer per concern does not prevent two inquiries from opening similar ones.

### Observations that need no correction now

- A selection captured while a source is being reassessed reports `active` work and gets a
  different identity. It returns to the earlier identity if that attempt fails. Decide
  before the switch whether clients should see this temporary state.
- `book.inquiry` is on the shared application interface but always rejects in supported
  Sessions. It should not be advertised before the switch.
- The projection identity includes local obligations with their raw Session identifiers,
  while neighboring fields normalize theirs.

### Engineering guidelines

`settlement.ts` has one clear responsibility and derives status without storing a second
copy. Original receipts stay separate from the applicable basis. Finding 6 departs from the
processing cost guideline, and I found no recorded rationale for it. The practical effect
is small at present sizes. `refresh` in the execution journal now handles four kinds of
delivery, successor lookup and failure policy in one method, and findings 3 and 4 both
arise there or at its call. Separating "what changed" from "how to deliver it" would make
those corrections easier to test. I found no other material departure.

### Method and verification performed

- Read the full source diff, the new tests, the trial client, the validation record and the
  governing passages behind each finding.
- At the reviewed source, `npm run check` passed and `npm test` passed all 814 tests on Node
  26.13.0 with installed dependencies.
- In a separate copy of the exact target, `npm ci`, the type check and the build succeeded,
  and the focused command passed all 82 tests.
- Built the slice 2 target `eb4d3cea` outside the repository and ran the batch, submission
  and timing probes against both builds.
- Findings 1 to 5 were reproduced with scripted investigators through the dialog, the
  evaluator or the ledger. No repository file other than this record was changed.

### Not verified

- No live inference was run, and the trial's raw output was unavailable.
- The 100-entry limit in finding 3 is from reading. I reproduced the catalogue limit only.
- I did not test real concurrent application requests. The submission changes were injected
  during a scripted exchange.
- I did not repeat the capacity measurements beyond the existing test.

### Gate

Finding 1 can turn an unexamined change into a settled status, which is the risk this gate
is meant to exclude. Findings 2 to 4 concern the dialog that every contract will share
after the switch, so they are cheaper to correct now. Finding 5 is contained and can be
corrected with them. Finding 6 can wait. The human decides whether the gate is satisfied.
