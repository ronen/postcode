# M3 declared association dependencies and membership propagation: round 2 findings

Record type: findings
Received: 2026-12-10
Reviewer: Claude Opus 5.5 (Claude Code), independent review session with repository write access
Handoff: [M3 declared association dependencies and membership propagation](2026-12-10-m3-declared-dependencies-handoff.md)
Round: 2
Reviewed target: `8683a9c278231624a7700bda85536723923745f4` (correction range `57faddb..8683a9c`; full M3 range `cbd8caf..8683a9c`)
Prior findings: [Round 1 findings](2026-12-10-m3-declared-dependencies-round-1-findings.md)
Prior reviewed target: `aef014d98368afbb86b5f5d8af8da156d92b3c7f`

## Returned findings

### Scope and method

This round covers the correction commit `8683a9c`, "Deliver qualified displacement grounds
with dependent items". It changes nine files. I read:

- `ProductionHandle.#item` and its callers, `item()`, `member()` and `association({ content })`;
- the noticed-set derivation in `status.ts`;
- the `Delivery` model change;
- the revised paragraph in `docs/architecture/contributions.md`;
- the adjusted and new tests.

I also checked how the delivered value reaches an agent. `dialog.ts` returns the whole
`DeliveredItem` as the tool response under the response-size bound. The OpenAI protocol schema
describes requests only. I re-ran the round-1 probes against the rebuilt target. I did not
re-review the parts of the M3 range that the correction leaves unchanged. My round-1
assessment of them still applies.

### Verification performed

- `npm run build`: passed.
- `node --test _build/test/association-dependencies.test.js _build/test/book-foundation.test.js _build/test/contribution-exposure.test.js`: 49/49 passed.
- Full `npm test`: 602/604 passed. The two failures were caused by my own concurrent write.
  I created this findings file in the worktree while the suite was running.
  - `book-application`, "direct application book access…", failed with "Session invalidated:
    relevant inputs changed".
  - `dependency-projections`, "graph and composition results reproduce across fresh
    processes", failed on a differing `analysis-inputs` hash between processes.
  - Re-running both files with the worktree quiescent passed 14/14. I attribute both failures
    to the review environment, not the target.
- Round-1 probe 1, rerun: the reader's pending `declared-dependency` cause is still cleared by
  a 1-character excerpt read. The reason is now correct. The delivery history is
  `association`, `item`, `declaration`, and the returned `dependencyDisplacements` carries the
  change's operation (`supersede`) and its grounds text. Knowledge now comes from an actual
  declaration delivery, not from a reference in the standing.
- Round-1 probe 3, rerun: a direct `item()` reader still acquires no cause from a later
  displacement of the dependency. This is now the documented behavior (see O1 below).

### Disposition of round-1 findings, as verified

- **F1 — resolved.** The item delivery no longer records `disclosed` addresses. The status
  derivation no longer treats item deliveries as disclosing them. Instead, each distinct
  displacing change named in a dependency's standing is delivered through `#change`, the same
  helper `association()` uses for its disclosed displacements. The reader therefore receives
  the operation, grounds, declaration qualification and owner qualification, and a
  `declaration` delivery is recorded. Specific points I checked:
  - Changes are deduplicated across the item's dependencies. The new test exercises one
    supersession displacing two dependencies.
  - The domain filter cannot drop a change in practice. A displacement must share the
    displaced use's domain, and the dependency's domain is already access-checked before
    anything is recorded. An architecture reader of a book item is refused with no
    deliveries, as the book test confirms.
  - A further change named only in the delivered replacement's standing remains pending. The
    new test asserts this, which matches the established rule at
    `test/contribution-exposure.test.ts:608`.
  - Discarding the item delivery also discards the declaration deliveries. The test covers
    this through `checkpoint`/`discard`, and the dialog's oversize path uses the same
    mechanism, so a response withheld for size records neither.
  - The test expectation I flagged in round 1 was changed with that justification. The
    excerpt read now asserts the grounds and the extra `declaration` delivery.
  - The status and dialog method versions were bumped for the changed delivery and known-change
    behavior.
- **O1 — addressed in documentation.** The architecture paragraph now states that tracking
  future changes requires acquiring the association, or reading the item through that
  membership. The new test asserts that a bare `item()` reader gets no cause while a
  `member()` reader does. This is a reasonable reading of the existing exposure rules.
  Whether the human has confirmed it as intended for M4 belongs in the disposition.
- **O2, O3 — unchanged, as expected.** Neither required a change.
- **Nit — resolved.** The optional `disclosed` field on item deliveries is gone.

### New findings

None.

### Non-defect observations

- `#item` records the item delivery before it calls `#change`, and public `item()` is not
  wrapped in `#atomic`. A failure partway through could therefore leave the item delivery
  recorded without its grounds. I found no way for that to happen. The domain filter runs
  first, the production is already confirmed open, and the declaration exists by
  construction. No change is needed. I note it only in case `#change` later gains a check that
  can fail.
- An agent that reads the same dependent item repeatedly receives the same displacement
  grounds each time. This matches `association()` and only affects response size.

### Engineering guidelines

The correction reuses the existing `#change` delivery instead of adding a parallel disclosure
representation. That removes the inconsistency between the two disclosure paths, in line with
the guidance to share logic that expresses the same responsibility. The changed test
expectations are derived from the governing known-change rule, not from the implementation.
I found no material departure.

### Unverified areas and residual limits

- I did not run live dialog trials. I verified the agent-facing path by reading the code: the
  tool response is the whole delivered value.
- My round-1 limits on M4-scale traversal measurement still apply.

### Recommendation

The correction resolves F1 and introduces no new defect I could find. I have no remaining
actionable findings for the M3 dependency and timing semantics. I consider the reviewed
target adequate for the M3 gate. The human determines whether the gate is satisfied, and
whether O1's documented reading-path semantics are the intended basis for M4.
