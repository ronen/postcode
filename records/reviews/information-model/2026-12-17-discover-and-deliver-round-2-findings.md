# Discover and deliver: round 2 findings

Record type: findings
Received: 2026-12-17
Reviewer: Claude Code (Claude Opus 5.5), independent session arranged by the human
Handoff: [2026-12-17-discover-and-deliver-handoff.md](2026-12-17-discover-and-deliver-handoff.md)
Round: 2
Reviewed target: `2a708a9b83ebb5d46a59b87e5d6c33d96e07c907` (corrections reviewed as `9a8610f5..2a708a9b`; original scope `0951e880a7cfec9f3478e6be05acf0f199ec20df..2a708a9b83ebb5d46a59b87e5d6c33d96e07c907`)
Prior findings: [2026-12-17-discover-and-deliver-round-1-findings.md](2026-12-17-discover-and-deliver-round-1-findings.md)
Prior reviewed target: `13a4d33853585a4bba897469288c95ad8382415f`

## Returned findings

### Changes presented

A single commit, `2a708a9b`, follows the round 1 record. It:

- adds recovery by parts for an oversized fixed whole contribution. The
  new requests are `examine-parts`, `examine-declaration`,
  `examine-definition` and `examine-metadata`, and the unavailable
  response carries `recovery`;
- moves acquisition pages from the ledger to each production handle,
  where they are released on close;
- makes status take its receipts from `publicationInputs`;
- removes `withheld` from paged inventories and adds `domain`;
- bumps the dialog method to `@37` and the wire protocol to `@17`;
- updates the tests, the audit and the architecture notes.

### Method and verification

I read the whole correction diff, covering source, tests, audit and
architecture notes, and checked it against the round 1 findings and the
governing delivery-role and publication-input decisions. All checks were
offline, at `2a708a9b`, on Node v26.13.0.

- `npm run check` exited 0 and `npm run build` succeeded.
- `git diff --check 9a8610f5 2a708a9b` was clean.
- The full suite, `node --test --test-concurrency=2 _build/test/*.test.js`,
  gave 648 passed, 0 failed, 0 skipped and 0 cancelled.
- The focused reproduction in the handoff gave 159 passed and 0 failed.
- I wrote two new probe scripts outside the repository, described below.

### Disposition of round 1 findings

1. **Decomposition recovery of the fixed whole contribution: resolved.**
   I rebuilt my round 1 probe as probe 3. A large contribution A has two
   items, an attribute it defines, a withdrawal and an inconsistency
   report, and its producer acquired entry E0. In the probe:
   - The startup response is `unavailable` and lists every part in
     `recovery`: both items, the withdrawal, the definition and the
     report. The listing is complete.
   - An agent that uses only those delivered requests gets
     `item`, `declaration`, `definition` and `metadata` receipts. All of
     them carry `fixed-examination`.
   - After E0 is superseded, A has one producing cause and the
     decomposition answer has none. In round 1 the answer had one
     inherited cause.
   - Each of these attempts to widen the selection was refused and
     recorded no receipt:
     - `examine-metadata` and `examine-parts` on another contribution;
     - `examine-declaration` on an unrelated entry;
     - `examine-definition` on an attribute not defined by A;
     - `examine-parts` with an invented cursor.

   Probe 4 covered paging. Recovery for 41 parts paged across exchanges
   delivered all 41, with no repeats or gaps and no receipts. A cursor
   issued to another production for the same population was refused.

   The fixed population is now recorded only when the fixed
   `contribution` request is delivered or returns `recovery`. An
   ordinary `contribution` request is still support, so the agent cannot
   make an owner fixed. The new tests cover:
   - whole delivery, recovery by parts and an extra ordinary read, with
     the expected cause in each case;
   - hosted private handles through a continuation;
   - refusals outside the owner;
   - an address too large to send. It is disclosed as omitted, and the
     next part stays reachable.
2. **Two derivations of the publication boundary: resolved.**
   `ContributionStatus.#producing` now uses
   `ledger.publicationInputs(id)` for both the receipts and the
   publication position. The memo key changed to the delivery count. It
   is still cleared on every record and discard, and the
   continuing-submission test continues to check those invalidations.
   The test now compares the boundary's deliveries and evidence with the
   captured interim submission. A partial-retention test checks an empty
   boundary and the absence of causes. Status still makes no use of the
   evidence boundary. That is a matter for the next checkpoint, as
   before.
3. **Lifetime of frozen pages: resolved.**
   - Pages now belong to each `ProductionHandle`.
   - A population is stored only when there is a continuation.
   - Pages are cleared in `close()`. Every conclusion path in the ledger
     calls `handle.close()`: acceptance, abandonment, partial retention
     and termination of a continuing production.
   - The population identity is still shared, so equal captures agree.
     Continuations depend on the production. Tests check that another
     production's cursor is refused and that a closed handle refuses
     further use.
4. **Two meanings of `withheld`: resolved.** Paged inventories omit it
   and state `domain`. The unpaged form keeps the Domain-exclusion count,
   and `DeliveredInventory` documents the difference.

### New findings

None.

### Non-defect observations

- **Access refusal gives no recovery addresses.** If the whole fixed
  contribution is refused for access, for example a mixed owner seen by
  an Architecture reader, the response has no recovery list and
  `parts()` refuses too. This follows the rule that a whole selection
  must not silently filter a mixed owner. The book-foundation test checks
  it and the architecture notes state it. The agent's only remaining
  route is ordinary support acquisition. I see this as consistent with
  the decision, not a gap.
- **An address too large to send cannot be recovered.** An individual
  part address over the response bound is disclosed as omitted. Because
  address keys come from the producer, this seems acceptable as a
  disclosed limit.
- **Carried from round 1, for the timing review.** The own-change
  exemption (`origin.production === self && origin.position <= publishedAt`)
  still applies on every route. Timing rule 5 belongs to Derive and
  disclose. Its independent review should check this.

### Unverified areas and limits

- I did not rerun the measurement script and did not call a live
  provider.
- My checks of the hosted codec handling of `recovery` and
  `examine-parts` come from the new test and the protocol change. I did
  not write a separate wire probe.
- The round 1 limits on Architectural Survey, Page Situation and name
  lookup still apply. These corrections did not touch those paths.

### Recommendation

The review cycle is clean for this assignment. I recommend proceeding to
Derive and disclose. The human decides whether the accumulated review is
sufficient for this gate. The later independent review of timing and
propagation, and the final integrated review, remain open.
