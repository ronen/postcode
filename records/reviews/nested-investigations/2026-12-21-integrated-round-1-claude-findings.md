# Independent architectural authorship and nested investigations: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.6 (Claude Code session, human-arranged independent review)
Handoff: [Independent architectural authorship and nested investigations](2026-12-21-integrated-handoff.md)
Round: 1
Reviewed target: `4bc0a8dfdea5e0738c0298b318fbba6585512d14`

## Returned findings

### Recommendation

Correct F1 and F2 before closing the task. F1 is a gap in delivered
behavior: a dispute filed the way the live organizer filed it cannot be
found by later investigators who read the disputed answers. F2 corrects
the evidence record. I found no defect in request coordination, shared
spending, stopping, reuse or publication authority, and the recorded
measurements support the human decision to proceed. A further round can be
limited to the F1 correction.

### Scope and method

I reviewed `43bd90d1..4bc0a8df`. HEAD `6bdf5124` differs only in the
handoff. I read the plan, main governing decisions, both earlier
dispositions, coordination round 4, organizer round 2, the source changes, the nested
investigation tests and the validation record. I recomputed the published
totals from `trace.json` and ran controlled probes outside the repository
against the build. I used no hosted inference and changed nothing in the
repository except this record.

### Verification performed

- `npm run check` passed. `npm test -- --test-concurrency=2` passed all
  749 tests on Node v26.13.0. See the observation below about that flag.
- `git diff --check` was clean. No file under `foundation/`, `dev/`,
  `steering/` or `notes/` changed, nor did the specification or core
  concepts. `src`, `scripts` and `test` are unchanged since `aff8f07b`,
  the commit used for the hosted trials.
- Session probes with the default catalog:
  - Invalidation while the caller was suspended ended both attempts as
    `invalidated`, and both conversations closed.
  - A shared stop after child acceptance left the child reusable. An
    ordinary retry ran the organizer again, reused the child and
    succeeded. A third request reused that outcome with no calls.
  - Nested requests with a prose scope, an undeclared parameter, a
    subject role, an extra field, an unknown result contract or no
    subjects were all declined as `invalid-request`. An unlisted target
    was declined as `outside-repertoire`. Registering a prose scope failed.
- Trace arithmetic. Calls, tools, tokens, wall time and shared spending
  match the assessment's table, including 136 calls, 540 tools and
  6,967,263 input tokens. The file overlaps, the Book-only change counts
  and the registration and execution increments also match.

### Actionable findings

#### F1. A dispute filed on content items is invisible to later investigators (medium)

An inconsistency report can target content items or entries. The adopted
[inconsistency rule](../../../docs/decisions/association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
requires it to be discoverable from its targets in both cases. Only entry
targets work for investigators.

- `ProductionHandle.association` reports inconsistencies through
  `status.association`, which looks up entry targets only
  (`src/lib/contributions/status.ts:239`).
- `ProductionHandle.#item` and `#owner` never look up reports on the item
  or its owner (`src/lib/contributions/production.ts:252` and `:281`).
- The client path does include them
  (`src/lib/contributions/answer-support.ts:93`), so `session.book.acquire`
  shows a report that no agent can find by reading its target.

**Reproduction.** A Book Survey obtained two independent Architectural
Survey answers and filed one report comparing them. A later fresh Book
Survey read both answers using `entry` with content, `item`, `member`,
`contribution` and `designations`.

| Report targets | Later Book reader | Architecture reader of the entries | Client `book.acquire` |
| --- | --- | --- | --- |
| Items | No mention in any of the ten responses | No withholding note | Report listed |
| Entries | Report listed on every read that delivers the entry | "Book-domain metadata withheld." | Report listed |

**Why it matters here.** The live organizer chose items for
`abort-wait-disagreement`. Both answers still stand, including the false
cancellation guarantee. A later organizer reading the false answer gets
no sign that it is disputed. The report is the organizer's only structured
way to record a dispute on the disputed material, because it cannot revise
architecture or tell the investigator. The organizer guidance offers
"items or entries" without mentioning the difference
(`src/lib/contributions/book-tools.ts:33`).

The delivery gap predates this change, but this change relies on the
mechanism. [Book organization](../../../docs/architecture/book-organization.md)
now says a report on two architectural answers "is available to Book
readers from either target". The regression test covers entry targets only.
The [controls record](../../validation/nested-investigations/controls.md)
notices that neither association lists the live report and treats this as
a disclosure detail. It does not say that the report cannot be discovered.

**Suggested correction.** Deliver reports on an item wherever that item is
delivered, filtered by Domain, with the existing withholding note for
Architecture readers. Consider listing them on an entry that selects the
item too, since an organizer may read an entry without its content. Add an
item-target case to the existing test, and preserve the rule that a report
creates no cause or warning. Steering organizers to entries would be a
partial mitigation and would leave the adopted item case unmet. Update the
controls record to state the consequence.

#### F2. The "unexplained" clock gap was the host sleeping (low, evidence)

The assessment records 19,614.5 seconds for the stopped Node
Characterization and calls the local time gap unexplained. The power log
on the machine holding this worktree shows one idle sleep of 19,610
seconds, ending shortly before the evidence commit. The interval falls
between the model-change commit and that commit. The match in duration and
window makes sleep the very likely cause. I inferred this from the log and
did not reproduce it.

Record this cause in the assessment. It also has an operational
consequence worth documenting. The guards use `performance.now()`, which
evidently advanced during the sleep. The shared request clock uses the
same source. A laptop that sleeps during an organizer request can
therefore exhaust the 1,200-second allowance and lose unpublished work,
with no runaway spending involved. Counting waits is the adopted rule, so
I suggest no change to the clock. Keeping the host awake belongs in the
trial procedure.

### The two concerns in the handoff

- **Duplicated exploration.** The overlap is as reported: 5 of 5, 4 of 4,
  6 of 6 and 1 of 2 organizer files were also read by the child. The trace
  lists files per execution, not per call. It therefore cannot separate
  reads that helped choose subjects from reads that repeated the child's
  work after its account arrived. That split is the measurement needed
  before changing guidance. Recording the call number with each file
  delivery would supply it.
- **Low-value warnings.** The evidence supports the stated distinction.
  Registering the bulkhead question affected neither retry reader.
  Investigating it added five changes to each. Those came from mechanical
  additions on retry reached through a broad Entity inventory, so scope
  breadth is the likely thing to examine. These are real dependencies, and
  I agree with leaving them for later planning.

### Observations (not defects)

- **Free-text destination parameters can carry a lead.** A destination
  parameter without `choices` accepts any nonblank text. In a probe with
  such a custom destination, Book Survey registered it with a prose lead.
  The nested Architectural Survey then read that text through ordinary
  question discovery. No default or representative destination allows this,
  because their parameters are closed lists, and the investigator must look
  up that question scope. It is still the same kind of route that the
  Entity decision closed. Decide whether Architecture-domain destinations
  must declare choices before adding one with open text.
- **The concurrency flag has no effect.** `npm test -- --test-concurrency=2`
  places the flag after the test files, where Node ignores it. Six
  one-second files took 2.1 seconds with a limit of 1 placed last and 12.6
  seconds with it placed first. The suite passed at default concurrency,
  so the result stands. The recorded command does not limit load.
- **The shared ceiling was not tested by live work.** The largest covered
  requests used about 22% of calls, 25% of tools, 28% of characters and 23%
  of elapsed time. The values are generous for this project. Their
  behavior at exhaustion rests on controlled tests, as the assessment says.
- **Support for the comparison.** The cost comparison discloses the change
  of model and scope and draws no causal conclusion. The correction of the
  false guarantee occurred with the prior visible and a directed need. The
  record says so and does not claim blind rediscovery.

### Engineering guidelines

I found no material departure in the new code. Coordination is one module
with a clear responsibility, the budget has one owner, and admission and
execution share follow-up eligibility. Refusals, stops and defects stay
distinct. Tests use real Sessions and derive expectations from the
decisions. F1's test gap is the exception: the test covers one of the two
endpoint kinds that the rule and the submission shape allow.

### Unverified areas and residual limits

- Hosted inference, hosted schema behavior and the raw trial captures. I
  checked the published trace and samples for consistency, not against the
  original exchanges.
- The trial and archive scripts, which I read but did not run.
- The Cockatiel source claims and the runtime abort probe.
- Reassessment after the specific live Focus revision, as already
  disclosed.
- Whether the benefits justify the operating cost, which the human left
  open.

This review does not close the task or authorize merging.
