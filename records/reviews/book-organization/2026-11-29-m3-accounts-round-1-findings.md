# M3 book accounts: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M3 book accounts review](2026-11-29-m3-accounts-handoff.md)
Round: 1
Reviewed target: `aeabc71f95066337b8d368009898fd6e7d39a4d9` (baseline `cd2d0e77dd36bc99f8c72957fd198023db072d79`)

## Returned findings

### Scope and method

I reviewed `cd2d0e7..aeabc71`, including the new files. I read the whole source and
test diff:

- `ledger.ts`, `production.ts`, `dialog.ts`, `status.ts`, `evaluation.ts`,
  `outcomes.ts`, `operations.ts`, `model.ts` and `modules.ts`;
- the new `book-accounts.ts` and `book-tools.ts`;
- the hosted `contribution-protocol.ts`; and
- `test/book-execution.test.ts` and the changed hosted and exposure tests.

I also read the surrounding mechanisms needed to judge the change: `investigations.ts`,
`references.ts`, the application executor's follow-up path and the Session lifecycle
in `session.ts`. On the governing side I read the M3 section of the plan and the
organizing-execution section of the organizing decision, along with the relevant
audience/domain text. Finally I read the validation record, `accounts.md` and the
runner.

The handoff commit `3ce2d9f` adds only the handoff, and I treated it as the
assignment. I treated the handoff's claims, the validation record and the earlier
foundation reviews as claims to check, not as proof of correctness.

Where a concern called for it, I wrote temporary deterministic probes against the
built target, in a test file I deleted afterwards. I spent no additional inference.
The only repository change I made is this record.

### Verification performed

- `npm run check` and `npm run build` passed.
- The focused run, `node --test _build/test/book-*.test.js _build/test/contribution-*.test.js`,
  passed 150 tests. The handoff's figure of 58 is for a narrower selection.
- `npm test` (loopback permitted): 536 passed, 0 failed.
- Probes run (the results are under the findings below):
  - P1: an interim organizer submission, then an exact notice of a later displacement
    of one of its inputs, then abandonment.
  - P2: an organizer interrupted through `contributionEvaluation` after an interim
    acceptance, followed by an ordinary (non-fresh) evaluation of the same request.
  - P3: an organizer that only registered an inquiry, then was interrupted.
  - P4: hosted decoding of `register-inquiry` parameters whose names (`tag`, `object`)
    coincide with the newly added reference keys. The values passed through unchanged,
    so there is no finding.

### Actionable findings

#### 1. Interruption, invalidation or a defect is recorded as a reusable investigation failure once an organizer has registered or submitted (important)

`ProductionHandle.close()` now calls `ledger.productionClosed()`. For any production
in `#continuing`, that concludes the production with
`{ kind: 'no-contribution' | 'incomplete', reason: 'ended-without-final-submission', failure: { kind: 'investigation-failure', … } }`.

A production enters `#continuing` on its first interim acceptance. It also enters on its
first `registerInquiry` call, even when nothing has been submitted. The dialog's
catch path calls `handle.close()` for `CommandInterrupted`, `SessionInvalidated` and
unexpected defects, so all three are retained as an ordinary investigation failure.

Probe results:

- P2 retained
  `{"kind":"incomplete","reason":"ended-without-final-submission","failure":{"kind":"investigation-failure",…}}`.
  The following non-fresh `evaluate` of the same organizer request returned
  `reused: true` with outcome `investigation-failure`, and no dialog ran.
- P3 retained `no-contribution` with the same failure. Its reason text also claims
  "accepted interim work remains retained" when nothing was submitted.

`evaluation.ts` treats every non-transient `no-contribution`/`incomplete` outcome as a
reusable completed outcome. Before this change, an interrupted or defective dialog left
no concluded Production, so a later ordinary request ran again. Ordinary
non-organizing dialogs still behave that way; only organizers changed.

Consequences:

- The retained record misstates why execution ended. An interruption or a host
  defect is not an investigation failure.
- Within a live application Session a defect does not dispose the Session. A later
  ordinary request for the same organizing question would therefore reuse the
  misreported failure instead of running. M4's production organizers will sit on
  exactly this path.
- Interruption and invalidation make the application Session terminal, so for those
  two the practical effect today is mainly the false provenance. It still matters for
  inspection, the validation evidence and any internal caller that keeps using the
  ledger.

Retaining accepted interim work and attributing it is correct and should stay. What is
wrong is the terminal classification and its reuse.

Suggested direction:

- Record the actual termination, i.e. interrupted, invalidated or defect, in a form the
  evaluator treats as non-reusable (or as transient).
- Distinguish a registration-only production from one that has interim work, and
  word the reason accordingly.
- Add a test that a defect or interruption after interim acceptance does not become a
  reused outcome.

#### 2. A notice delivered after an interim submission retroactively makes the change "known" to that submission (important)

`ContributionStatus.#derive` suppresses any change that the production was "actually
told of … before it submitted". It does this over the production's whole delivery list,
and investigram status uses the producing production's causes. For a continuing
organizer, that list keeps growing after an interim acceptance. A notice received
later therefore suppresses the cause for an investigram that had already been accepted
without that knowledge, and that was never revised.

P1 showed this directly:

- An organizer acquires an association and accepts an interim investigram.
- Another producer withdraws the association. The interim investigram's status has
  1 producing cause.
- The organizer receives the exact notice and is then abandoned (`incomplete`). The
  interim investigram now has 0 causes.

The interim work is retained as standing and is not marked for reconsideration, even
though nobody reconsidered it. This is the "fictitious history" the handoff asks
about. It also conflicts with the organizing decision. That decision says intermediate
submission preserves "per-producing-investigram exposure", and that a submission
describes work "as of its submission".

The current test `continuing submissions retain one actual evolving input history…`
asserts this suppression at the production level, which is reasonable for the
production's final submission. Nothing tests it at the level of individual earlier
submissions.

Exposure acquired after an interim submission also adds causes to that submission.
That direction is conservative over-attribution and is consistent with the adopted
"one actual production history" model. Retroactive knowledge is the opposite
direction: it hides causes, so it is not conservative.

Suggested direction:

- Record each submission's delivery index, not only its ledger position, because a
  later notice can carry the same position.
- When deriving status for an investigram from a continuing production, count as
  "known" only the deliveries made up to that investigram's submission.
- Whether later exposure should also be cut off per submission is a design choice for
  the human. Hiding causes through later notices is a defect under the stated rule.

#### 3. Minor: misleading refusal for account operations named in follow-up options (nit)

The account operations now sit in `applicationCatalog.operations`. The executor's
follow-up check accepts any non-module operation with a content, designation or
investigram subject.

An option naming `architectural-survey` or `organizing-rationale` is therefore not
refused as unsupported. It reaches `normalizeInquiry`, which then rejects the subject
with `invalid-parameters: Unsupported investigation subject`. So these internal
operations do not become executable public options, which is the property the handoff
asks about, but the refusal reads as if the option were well formed apart from a bad
parameter.

Consider refusing agent-facing operations explicitly at the follow-up boundary, for
example with `unsupported-subject` or a dedicated reason, and adding a regression test.
That way the guarantee does not depend on the current subject signatures.

### Non-defect observations

**Atomicity and attribution.**

- Interim acceptance validates the whole submission before any mutation.
- A reused key is refused before staging, and the existing test confirms that a refused
  key leaves no partial state.
- `#conclude` removes the production from `#continuing` before closing the handle, so
  a production cannot be concluded twice.
- A late reply after interruption is refused, which the existing test confirms.
- Interim acceptances survive the undispatched-exposure rollback in the catch path,
  because acceptance creates no deliveries.
- Registrations carry the producing production's identity.
- Captured snapshots stay frozen while the running view evolves; the existing test
  shows this, and I found nothing contradicting it.

**Registration side effects are not rolled back.** If a `register-inquiry` response is
later discarded by `bounded()` or by rollback after interruption, its registration
(question, PageNode, `#continuing` entry) is not undone. The agent may never see it.
I consider this acceptable: registration is idempotent identity, attributed and
discoverable on recovery. It interacts with finding 1, though, because the
`#continuing` entry alone changes how termination is recorded.

**Memo invalidation.** `status.invalidate()` clears the whole memo on every delivery,
every discard and every acceptance. That is correct, including for inherited causes
from a running source production, but coarse. For large organizer sessions it may
become a cost to measure in M4. It is not a defect now.

**Domain and authority.**

- Organizer registration is limited to the `book-organizer` authority.
- Output contracts are limited to the declared `outputs`.
- Account investigators cannot register inquiries or submit interim work, which is
  tested.
- Cross-target supersession is refused, and replacing a changed subject set by
  withdrawal with support is tested.
- Architecture-domain discovery withholds book objects.
- Any human-facing inquiry in the ledger's catalog can currently be registered. That
  includes the executable public operations, which is acceptable until M4 injects the
  real repertoire.

**Hosted translation.** Receipt local keys stay literal while retained identities are
translated, and book-object identities are translated in both directions. Prose and
grounds are untouched. `continue` must be a boolean, and a malformed submission
becomes an ordinary repairable rejection. These match the tests and my reading.

**Retained accounts.**

- The independent Architectural Survey is substantive and well qualified. It handles
  the README contradiction correctly.
- The independent Organizing Rationale correctly separates recorded choices from
  present interpretation and invents no motives.
- I agree with the implementing agent's semantic concern. The organizer's
  architectural supersession displaces a fuller, directly evidenced account with a
  terser restatement. It drops some content (for example, that the implementations
  remain independently exported), and it carries the documentation conflict only
  second-hand. Its grounds ("confirms … stating … more directly") do not justify
  displacement rather than supplementation.
- The organizer's rationale replacement is well grounded. Note that the "material
  changes" it cites are the organizer's own interim edits, and that it calls the
  survey "updated" when that update is the weak replacement above.
- Neither point is a mechanism defect.

**Cost.** About 336,000 provider tokens for one controlled organizer on four modules
(568,000 for the run). This does not block starting M4, but M4 must address it
explicitly, as the plan already assigns.

**Documentation.** The validation record and the architecture text keep the
controlled-trial, selected-evidence and no-destination-evaluated limitations.

### Unverified areas

- In the live run, the organizer did not register a new inquiry or perform a
  changed-subject-set withdrawal: it reused existing questions. Live coverage of
  registering a new inquiry, and of the withdrawal path, rests on deterministic tests
  only.
- I did not repeat the live runs. Claims about live behavior rest on the retained
  evidence, which I read but did not replay.
- I did not inspect `execution.json` or `retained.json` in full. I relied on
  `accounts.md` and spot reading.
- Concurrent use of one ledger by overlapping organizers is outside M3 and was not
  examined.

### Gate recommendation

Resolve findings 1 and 2 before building the M4 production organizers on this
lifecycle. Both are in the continuing-production mechanism that M4 depends on: one
records the wrong termination and then reuses it, the other suppresses reconsideration
causes. Each has a contained fix with a deterministic test.

Finding 3 is a nit and can be handled at any point. The semantic weakness of revision
judgment and the context cost are not M3 mechanism defects, but M4–M5 must address
them as already planned.

After corrections for 1 and 2, a short further round under this handoff is warranted,
focused on termination classification and per-submission status. This recommendation
does not authorize closure or merging; the human decides on the gate.
