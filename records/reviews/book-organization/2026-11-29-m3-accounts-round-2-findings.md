# M3 book accounts: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M3 book accounts review](2026-11-29-m3-accounts-handoff.md)
Round: 2
Reviewed target: `275a6d56028f073f47d2d14a1187c45eb2063041`
Prior findings: [Round 1](2026-11-29-m3-accounts-round-1-findings.md)
Prior reviewed target: `aeabc71f95066337b8d368009898fd6e7d39a4d9`

## Returned findings

### Scope and method

This round reviews `491a5f1..275a6d5`. `491a5f1` is my round-1 findings record.
`275a6d5` is the single correction commit. It changes:

- `status.ts`, `ledger.ts`, `production.ts`, `model.ts`, `dialog.ts`, `evaluation.ts`,
  `answer-support.ts`, the application `executor.ts` and `identity.ts`;
- `test/book-execution.test.ts`, `test/contribution-application.test.ts` and
  `test/contribution-exposure.test.ts`;
- the architecture document and the capability reference; and
- the new [round-1 corrections record](../../validation/book-organization/m3-round-1-corrections.md).

I read the whole diff and analysed it before reading the corrections record, then
checked the record's claims against my own results. I also searched for every
consumer of `Production.outcome` and every caller of `ProductionHandle.close()`, to
check that the new outcome and termination parameter are handled everywhere.

I reran my round-1 probes P1–P3 against the rebuilt target. I added one new probe, P5,
for the submission knowledge boundary. The probes were in a temporary test file that I
deleted afterwards. I spent no inference. The only repository change I made is this
record.

### Verification performed

- `npm run check` and `npm run build` passed.
- Focused `book-*`/`contribution-*` run: 159 passed, 0 failed.
- `npm test` (loopback permitted): 545 passed, 0 failed.
- Probe reruns:
  - **P1** (a notice after an interim submission, then abandonment): the outcome is
    `incomplete`, and the interim investigram keeps its 1 producing cause. Round-1
    finding 2 is resolved.
  - **P2** (interruption after an interim acceptance, then an ordinary re-evaluation):
    the outcome is `{"kind":"terminated","termination":"interrupted", …"accepted submissions remain retained."}`.
    Re-evaluation gives `reused: false`, and a new dialog ran. Round-1 finding 1 is
    resolved.
  - **P3** (registration only, then interruption): the outcome is `terminated`, and the
    reason now says "after inquiry registration without an accepted submission". It is
    not reused.
  - **P5** (new): the results are under finding 1 below.

### Assessment of the round-1 corrections

**Finding 1 (termination and reuse): resolved.**

- `close()` now carries the actual termination. The dialog's catch path passes
  `interrupted`, `invalidated` or `defect`.
- A separate `terminated` outcome is recorded only for productions in `#continuing`.
  Ordinary dialogs still leave no concluded production when they are interrupted,
  which is unchanged.
- The evaluator's reuse filter and its guard both exclude `terminated`.
- Every consumer of `outcome.kind` either names the kinds it accepts or treats
  anything other than `accepted` as failed. None of them dereferences `failure` on a
  `terminated` outcome.
- Defect text is not copied into the retained reason.
- The six new evaluator cases cover each termination after both registration and
  submission, and they check that a new ordinary execution runs.
- The other caller of `close()` is `produce()` in `outcomes.ts`, which takes the
  default `'defect'`. That is correct for its defect path. It is also unreachable for
  continuing productions, because intermediate submission requires an agentic producer.

**Finding 2 (per-submission knowledge): resolved for every path the dialog can reach.**

- Each accepted submission records `deliveries: handle.deliveries.length`. Only that
  prefix can make a change "known" to the submission's investigrams. Exposure still
  uses the full shared history, as I suggested.
- The boundary is applied consistently: to investigram status, to declaring and
  member-content association status, to inherited causes (`#producing(from)`) and to
  answer-owner support.
- The memo key now includes the boundary.
- `status.production()` and the producer's own pending notices keep the latest
  knowledge, which is appropriate for the running producer.
- The new tests cover a notice at the same ledger position as an acceptance. Using a
  delivery count rather than a position correctly handles that case, which I flagged.

**Finding 3 (public follow-up refusal): resolved.** Agent-facing operations are
refused with `unsupported-subject` and an explicit explanation. The non-module check
is narrowed to `selected-content`. An application-level test confirms that no dialog
starts.

### Actionable findings

#### 1. Rollback below a submission boundary can still shift later knowledge into it (nit; not reachable through the dialog)

The boundary is a delivery count, and `ProductionHandle.discard(checkpoint)` can
still truncate deliveries to a checkpoint taken *before* an interim acceptance. If that
happens, later deliveries fill indices inside the earlier submission's prefix and
count as that submission's knowledge. The same discard also removes exposure that the
accepted work was already produced from.

P5 showed this:

1. Take a checkpoint, acquire an association and an item, and accept an interim
   submission (boundary 3).
2. Discard to the checkpoint and re-acquire the association.
3. Another producer withdraws the association, and the organizer is notified.

The interim investigram then has 0 causes.

I traced `conductDialog` and could not reach this through it:

- `undelivered` is set at dispatch.
- A submit reply adds no deliveries between dispatch and acceptance, so the boundary
  always equals the latest rollback checkpoint.
- `bounded()` and the exports enrichment checkpoint only within one tool.

So this is not a current defect. It is a ledger-level invariant that is not enforced.
Before M3, accepting a submission concluded the handle, so a discard after acceptance
was impossible. The invariant matters now, because M4 adds more callers of continuing
productions.

Suggested direction: make `discard` refuse, or clamp, a checkpoint below the latest
accepted submission's delivery count, and add a direct ledger test. This can be done
at any point. It does not block M4.

### Evaluation of the implementing agent's response

The [corrections record](../../validation/book-organization/m3-round-1-corrections.md)
accurately describes the code I reviewed:

- Its three accepted findings, its description of the mechanisms and its test
  coverage match the diff.
- Its reported totals match my reruns: 545 full-suite tests, and the 19 cases in
  `book-execution.test.js` are part of my 159-test focused run.
- Its claims about the knowledge boundary and the memo key are supported. That
  includes "even when notice delivery and submission have the same ledger position".
- Its statement that defect text is not retained is correct.

It correctly declines to claim live coverage for these deterministic corrections, and
it does not relabel the earlier live evidence. It keeps the weak architectural
supersession, the context cost, and the unexercised live registration and
changed-subject withdrawal as open M4–M5 concerns rather than accepted outcomes. I
agree with that framing.

It does not mention the rollback-below-boundary edge in finding 1 above. Its
description of the boundary as "the submission's delivery prefix" is accurate only
while no discard crosses an acceptance.

The method version bumps (`contributions@7`, `contribution-status@4`) are appropriate
for the changed retained shape and the changed status semantics.

### Unverified areas

- These are deterministic corrections only. No live run exercised the `terminated`
  outcome or the per-submission boundary.
- I still rely on the round-1 reading of the retained live evidence. The round-1
  unverified areas otherwise remain: live registration of new inquiries, the live
  changed-subject withdrawal, and overlapping organizers on one ledger.

### Gate recommendation

The round-1 mechanism defects are resolved. The remaining item is a nit, a
hardening of an invariant that the dialog cannot currently violate. In my assessment
the M3 continuing-production mechanism is ready for M4 to build on.

The weak revision judgment and the context cost remain open M4–M5 obligations. They
are not satisfied by this review.

No further review round is needed for these corrections. If the nit is fixed, the
implementing agent can verify it. This recommendation does not authorize closure or
merging; the human decides whether the accumulated review satisfies the gate.
