# M2 answer acceptance and terminal partial retention: findings

Record type: findings
Received: 2026-12-10
Reviewer: Claude Opus 5.5 (Claude Code), independent review session with repository write access
Handoff: [M2 answer acceptance and terminal partial retention](2026-12-09-m2-answer-acceptance-handoff.md)
Round: 1
Reviewed target: `9eeca29f2eabffa7c4ea976e880ba9d360a6ebbd` (baseline `ce075c0c185958af67ede1a9c0207b62415f433f`); `src/` and `test/` are identical at `08455b7`, the handoff commit

## Returned findings

### Scope and method

I reviewed the complete diff `ce075c0..9eeca29` (28 files) against the
[answer acceptance and partial retention decision](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention),
the M2 milestone and verification matrix of the
[approved plan](../../../docs/plans/focused-book-organization.md), and the
[engineering guidelines](../../../dev/engineering-guidelines.md). I read
`ledger.ts` `#accept` in full around the changed regions, `partial-retention.ts`,
the `dialog.ts` and `outcomes.ts` repair loops, evaluation reuse in
`evaluation.ts`, the application executor's reporting of reused outcomes, and
every other `ledger.accept` caller (`modules.ts`, `native.ts`, `stub.ts`). I
read the new standalone suite `test/answer-acceptance.test.ts` and checked it
against the matrix rows. I then wrote scratch probes against the built code
(not committed) for the paths I judged least covered.

### Verification performed

- `npm run build`: passed.
- `node --test _build/test/answer-acceptance.test.js _build/test/book-organizing.test.js _build/test/contribution-application.test.js`: 52/52 passed.
- Full `npm test`: 596/596 passed in this environment, including the loopback sign-in tests.
- Probe 1 (dialog evaluation, standalone ledger): a first attempt whose only
  submission has a fulfillment shortfall, followed by a communication failure
  during repair, retains one item. An ordinary retry then runs a new dialog.
  That dialog receives no `prior-partial-content` response. A subsequent
  `fresh` retry receives one.
- Probe 2 (same setup): accepted attempt, then a `fresh` attempt ending in
  `contract-shortfall`, then an ordinary request. The ordinary request reuses
  the shortfall although one qualifying designation remains standing. A further
  `fresh` attempt ending in `invalid-submission`, then an ordinary request: reuse
  still reports the older `contract-shortfall`.

### What I verified as sound

- **Validation precedes shortfall selection.** Fulfillment and coverage gaps are
  collected as `problems`. Every structural (`fail`) and authority (`deny`)
  check in the pool runs before `SubmissionShortfall` is thrown, including
  survey-designation authority, page-situation restrictions, domain checks,
  new-tag description and name resolution. An authority or structural defect
  therefore always wins, and combined failures cannot obtain retention. Nothing
  between the shortfall throw and the commit can fail.
- **Every designation is checked.** The contract check now applies to every
  `add` or `supersede` on a `result` target, not only to supplied first
  answers. It uses `selectedItems`, which follows nested association members
  and skips withdrawn uses. Withdrawals are exempt. An unknown contract is
  structural. The other `ledger.accept` callers (`modules.ts`, `native.ts`)
  declare only entity identification and topic uses, and `stub.ts` goes
  through the same check. I found no designation path that bypasses `#accept`.
- **Submission-wide atomicity.** A shortfall applies no declaration from the
  pool and establishes no proposed Entity, book object or inquiry (including
  answer-free registrations, via `pendingById`). The first test in the
  standalone suite, which puts an unrelated valid owner in a failed pool,
  exercises this, and a rejected replacement leaves its predecessor standing.
- **Reference closure.** `closedContent` excludes items that need withheld
  Entities, book objects, inquiries or same-pool declarations. It also excludes
  items with unresolved evidence or qualification contexts. Exclusions propagate
  transitively through `support`, `dependencies` and typed body references
  (Map iteration visits entries added during the loop). Retained owners lose
  declarations, options, illustrations and inconsistencies. Partial provider
  contributions are re-staged with production-local identities, so the provider
  key remains available to a later complete result.
- **Knowledge boundary and lifetime.** `PartialRetention.deliveries/evidence`
  are captured at submission. `status.ts` uses them for retained owners, while
  the production snapshot keeps actual final exposure. `retain` refuses a closed
  handle or a later accepted submission. `produce` and `conductDialog` both run
  the Session check before fallback retention and close the handle on
  invalidation or interruption, so no late retention happens.
- **Repair fallback.** `SubmissionRepairs` keeps only the most recent eligible
  rejection. An accepted interim submission consumes it, and a later ineligible
  rejection does not displace it. Content is never combined from two attempts.
  The final termination cause is reported independently of `partial`.

### Actionable findings

#### F1 (moderate): a retry after transient-failure retention is not given the retained addresses

`dialog.ts` lists `prior-partial-content` only when `invocation.fresh` is true.
A communication or configuration failure after an eligible submission retains
content (by design, and tested in "a service failure may preserve earlier
eligible content…"). That outcome is correctly non-reusable, so the next
ordinary request runs a new dialog on the same non-fresh invocation. Probe 1
shows that this dialog gets no retained addresses, so the agent will usually
re-derive and resubmit the same findings. The result is duplicate retained
items under a second owner.

The decision says that later retry after terminal retention "references
retained addresses and must not duplicate already accepted effects". The
implementation applies that to explicit fresh retries but not to this other
supported retry route. The lookup also selects the most recent production with
`partial` for the result even when a later accepted attempt exists for it. That
is harmless for addresses but can point a fresh run at content the inquiry has
since moved past.

Recommendation: offer the listing whenever a new execution starts for a result
whose latest attempt retained partial content, whether fresh or after a
transient failure. Alternatively, get human confirmation that only fresh
retries need it. Add a regression test for the transient-failure route.

#### F2 (low to moderate; needs human direction): precedence among reusable outcomes is asymmetric and no longer documented

`evaluation.ts` now picks reuse reporting as "the first accepted attempt after
the last contract shortfall, otherwise that shortfall, otherwise the first
candidate". Probe 2 shows the consequences:

- After an accepted attempt followed by a fresh `contract-shortfall`, ordinary
  requests report the shortfall. The executor then marks the delivery
  `failed`, although a qualifying standing answer remains and is delivered as
  content. Before M2, the accepted attempt took precedence.
- After a later fresh `invalid-submission`, ordinary requests still report the
  older shortfall, not the latest attempt. An `invalid-submission` after an
  accepted attempt likewise leaves the accepted attempt as the reported
  outcome.

So a later shortfall supersedes an earlier success, but a later structural or
authority failure supersedes nothing. The decision requires reuse of a terminal
shortfall but does not settle its precedence over an earlier accepted attempt
or a later failure. `docs/architecture/contributions.md` removed the earlier
precedence sentence and does not state the new rule. This affects what
application callers see as attempt success for an inquiry that still has a
qualifying answer, for example the survey after a failed fresh revision.

Recommendation: ask the human to choose the intended rule, for example
"latest completed attempt" or "accepted takes precedence; otherwise latest
terminal outcome". Implement it consistently, state it in the architecture
document and test the accepted→fresh-shortfall case through the application
route.

#### F3 (nit): unused extension point on `sessionLedger`

`sessionLedger` gained a `resolveContract` parameter. No caller in `src/` or
`test/` passes it. Unlike `operations`, it is not compared with the contract
resolver of an already cached ledger, so a later caller passing a different
resolver would silently get the cached one. The guidelines ask for extension
points only when they have a concrete use. Remove it, or add the same
already-captured check if a use is intended.

#### F4 (nit): `SubmissionRepairs.finish` assumes a single-production pool

`finish` returns `rejection.retain(submission, failure)[0]!`, while `retain`
concludes every production in the rejected pool. Today both callers submit
single-handle pools, so this is correct. A multi-production caller would get an
arbitrary production back and have the others concluded silently. Select the
result by `handle.id`, or reject multi-handle pools in `finish`.

### Non-defect observations and residual limits

- **Retention is a capability on the exception.** `SubmissionShortfall.retain`
  lets any direct ledger caller retain immediately, without bounded repair or a
  Session check. The repair and Session policies live in `produce` and
  `conductDialog`. I accept this because the ledger has no knowledge of Session
  validity, and today no other caller handles a shortfall. Future direct callers
  (M4 direct execution) should go through `SubmissionRepairs`, not `retain`.
- **Validation runs twice for provider-keyed pools.** The `partialProviderOwners`
  rerun repeats the whole of `#accept` once, only for pools that carry provider
  keys and have a shortfall. The cost is acceptable. The
  `Result contract changed while preparing partial retention` guard relies on
  `coverage` and result-contract callbacks being deterministic, which the
  `LedgerOptions` documentation should state.
- **Fallback outcome kind.** When an agent ends repair (`ended`, `refused` or
  `truncated`) after a shortfall, the outcome is `invalid-submission` with
  `partial` set, and a "Repair ended without a submission" problem is appended.
  That fits "report why the final attempt was not eligible", and it remains
  reusable under the existing policy.
- **Inquiry registration outside submissions (existing behaviour).** The
  dialog's `register-inquiry` tool calls `ledger.registerInquiry`, which
  publishes immediately, outside any submission. Such registrations survive a
  later failed submission. They are not "proposed by the failed submission" in
  the decision's sense, and the behaviour predates M2. I note it only because
  M5 coverage rules may interact with it.
- **Not independently exercised:** live provider behaviour, the OpenAI protocol
  wording change beyond reading it, and M3/M4 behaviour, as the handoff
  excludes them. I did not re-derive every pre-existing fixture revision. I
  sampled the `contribution-results` and `contribution-application` changes and
  found them consistent with their stated semantic cases.

### Engineering guidelines

The implementation fits the existing responsibility split. Ledger validation
classifies failures, `partial-retention.ts` holds closure and repair
bookkeeping, and callers own Session checks. Domain distinctions are explicit:
`SubmissionProblem`, `PartialRetention`, `contract-shortfall` and the
`authority` category. Tests are behaviour-focused and derived from the
decision's cases. The only material guideline departures are F3, a speculative
parameter, and F4, an implicit assumption. Neither offers a way to bypass
validation or publish a withheld identity. I found no supported route that
does either.

### Recommendation for the M2 gate

The core boundary is sound. Every supported designation path enforces its
result contract. Failed submissions apply no declarations or identities.
Authority and structural failures never obtain retention. Retained content is
reference-closed, with the correct knowledge boundary. M2 is sufficient to
proceed to M3 once F1 is corrected (or explicitly waived by the human) and the
human has decided the reuse precedence in F2. F3 and F4 can be fixed with
those changes. Further independent review is needed only if the F2 decision
changes reuse or reporting beyond a local selection rule.
