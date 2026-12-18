# Derive and disclose: round 1 findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude Code (Claude Opus 5.5), independent session arranged by the human
Handoff: [2026-12-17-derive-and-disclose-handoff.md](2026-12-17-derive-and-disclose-handoff.md)
Round: 1
Reviewed target: `361d1a0ce7ff85f20195ef01b16bbb33f5488fe9` (scope `b05dba6fc96737ee9c1ebc03d3c5f4ed51213bd9..361d1a0ce7ff85f20195ef01b16bbb33f5488fe9`)

## Returned findings

### Scope and method

I reviewed the whole diff, 31 files. I read the source changes in
`status.ts`, `association-causes.ts`, `production.ts`, `dialog.ts`,
`ledger.ts`, `model.ts`, `answer-support.ts`, `answers.ts`,
`support-identity.ts`, `exports/content.ts` and the trial and support
scripts line by line. I checked them against the [publication dependencies](../../../docs/decisions/publication-dependencies.md)
decision, the delivery table in [attribute acquisition](../../../docs/decisions/attribute-acquisition.md#selecting-values-and-history),
the plan's [Derive and disclose](../../../docs/plans/information-model.md#derive-and-disclose)
checkpoint and the [engineering guidelines](../../../dev/engineering-guidelines.md).
I read the [derivation audit](../../validation/information-model/derive-and-disclose.md)
and the new and changed test cases, and the added architecture notes
in `docs/architecture/contributions.md`. I skimmed `book-organization.md`
only.

I wrote and ran two offline probe scripts against the built target.
They used the existing test helpers (`_build/test/contribution-helpers.js`).
No live inference was used. The probes are described under the findings
they support.

### Verification performed

On Node 26.13.0, at a worktree whose only difference from the target is
the handoff file:

- `npm run check` and `npm run build` passed.
- The ten-file focused command in the handoff passed 190 of 190 tests.
- `node --test --test-concurrency=2 _build/test/*.test.js` passed 668 of
  668, with no skips. That is one more test than the audit's 667. The
  continuing-catalogue case was added after the implementer's full run,
  so this run covers the gap the audit discloses.

### Assessment of the core derivation

Timing, propagation and termination in `AssociationCauses.derive` and
`ContributionStatus` match the decision on every route I traced:

- **Publication boundary.** `publicationInputs` slices receipts to the
  submission boundary for continuing productions. For partial retention
  it uses the chosen candidate's checkpoint. The memo key
  `publication:<production>:<position>` is unique under those rules:
  successive submissions have distinct positions, and partially retained
  owners share one boundary.
- **Knowledge.** Exact disclosure and the producer's own changes are
  filtered only in `#inputs`' `direct` callback. `follow` is passed
  through unfiltered, so notice and self-production suppress precisely
  the direct effects (rules 2–5). Later own changes reach earlier
  publications because the self test is bounded by `publishedAt`. Peers in
  one pool are distinguished by production id.
- **Edge timing.** Each edge filters on the original change's position
  (`after < position ≤ through`). The filter is independent of the path,
  so forwarding each cause once per node and keeping every immediate
  route is sound. Applying timing before deduplication holds.
- **Selections.** Exact selection follows the displacement, membership
  and publication of the selected entry even after displacement. Concern
  alternatives follow only while standing, and a removal is counted once.
  Additions start at the alternative's own publication. Inventories
  follow standing members for current-only scope and additions only for
  all-history scope.
- **Termination and caching.** The traversal is iterative, with no
  recursion. Memoized nodes (publication prefixes and entry membership)
  depend only on immutable state at one ledger position. Open productions
  are evaluated as unkeyed roots. The cache is replaced when the position
  advances. I found no ledger mutation that changes derived status
  without advancing the position, and no re-entry from the ledger into
  status. Removing `status.invalidate()` is therefore justified.
- **Literal data.** `answers.ts`, `answer-support.ts` and item delivery
  now carry provenance without the content owner's producing causes. The
  trial render and arrangement scripts no longer read `status.content`.

### Actionable findings

#### F1 (moderate): a known change's surviving route is never sent as a dialog notice

`dialog.ts:602–603` drops every pending cause whose change appears in
`disclosedChanges(handle.deliveries)`. That set includes changes disclosed
in another delivery's `causes`, `disclosed` or exact address, not only
notices already sent. Under the decision, such knowledge removes only the
direct route. A route through a judgment acquired earlier survives
(rule 5). `status.ts` implements that correctly. But the dialog then never
tells the producer about the surviving route before publication.

Probe: producer P acquires entry C, whose producer had acquired E. Another
producer withdraws E. P then acquires entry X, which was also based on E,
so the withdrawal arrives as one of X's disclosed causes. Afterwards
`P.pending()` still holds the withdrawal with route
`through-entry C`, and `disclosedChanges(P.deliveries)` contains it. The
dialog filter therefore yields zero notices, here and at every later
exchange.

Consequence: P's publication carries a warning routed through C that P
was never shown. The dialog instructions at `dialog.ts:181` say "A change
you know about can still affect a judgment you received earlier". The
decision's rationale is that knowing E changed leaves open whether C
still holds. In both cases the producer is expected to learn which
earlier judgment is affected. The window is real in a dialog: a peer's
acceptance and P's next acquisition can both fall between two exchanges.
The [Dialog notices](../../validation/information-model/derive-and-disclose.md)
comparison covers only a change first learned by notice.

Suggested direction: suppress a pending cause only when an exact notice
of it has already been delivered. Alternatively, suppress it when every
current route was already disclosed. Add a comparison where the change
is first learned through a delivery's disclosed causes.

#### F2 (low): restricted routes of a permitted cause disappear without a count

`ProductionHandle.#visible` (`production.ts:251–262`) keeps a permitted
change but silently filters its restricted routes. Neither the
association delivery's `withheld` count (`production.ts:355`) nor the
notice's `omittedRoutes` (`dialog.ts:605`), which counts only the
24-route truncation, records this omission. An Architecture reader can
therefore see a cause with one visible route and no indication that it
also reaches the reader through Book work. The decision asks for
disclosure of "the existence and bounds" of restricted material without
identities or paths. Counting withheld routes per cause would satisfy
that without exposing them. If the omission is intended, the
architecture notes should say so.

#### F3 (nit): a memo entry is published before it is complete

`association-causes.ts:35` inserts a node's map into the
position-scoped memo before expansion and propagation complete. If
`expand` throws partway (for example `UnknownReference` from
`ledger.association`), later reads at the same ledger position silently
reuse a partial result. I found no path that throws on a valid ledger,
so the risk is low. Under the guideline on explicit cache rules, either
memoize only after the event loop completes or discard this call's
entries on exception.

#### F4 (nit): engineering-guideline alignment

- The component applicability rule is written twice:
  `status.ts:135` and `production.ts:289`. It is a classification that
  should change in one place.
- `model.ts` now imports `CauseRoute` from `status.ts` (`NoticeRoutes`).
  `association-causes.ts` imports it as well, while `status.ts` imports
  `association-causes.ts`. These are type-only, so the cycles are
  harmless at run time, but the core model now depends on a derived-status
  module. Moving `CauseRoute` to the model or a small shared types module
  would keep the dependency direction.

Neither item has a practical consequence now. I found no material
departure from the guidelines. The tests use real ledgers and public
read paths. Expected results come from the decision's examples rather
than from the implementation.

### Question requiring human direction

**Q1: Does displacement context make the replacement's producing
context a support dependency?** This behavior predates the target.
Delivering any displaced entry also records the displacing declaration
(`ProductionHandle.#change`), and that delivery is unavoidable. The
`declaration` case at `status.ts:218` then follows the declaring
investigram's full publication inputs with an `inherited` route.

Probe: reader R acquires displaced entry A, which A2 superseded. A2's
producer had acquired S. Once S is withdrawn, R has a pending cause
`inherited from A2`, although R never acquired A2 as a judgment.

The architecture notes say "Qualified declaration grounds have their own
producing context". The decision says "Access to the history of a
replacement alone creates no new dependency on it." For a withdrawal the
grounds are a separate judgment. For a supersession the declaring
investigram is the replacement's producer, so every reader of the old
entry inherits that producer's whole exploration. The rule now
propagates transitively through the whole graph, so the effect is larger
than under the earlier one-step inheritance. I did not treat it as a
defect, because the governing text does not settle whether forced
displacement grounds count as support.

### Observations

- `notifyRestricted` evaluates one pending derivation per supporting
  delivery, at every exchange. Memoized sub-nodes keep this cheap in the
  fixtures. In a long dialog the cost grows roughly as the number of
  deliveries times the number of exchanges. This should be measured in
  the integrated trials.
- When an alternative is added after the reader's delivery, the reader's
  cause is the addition. Earlier causes on that alternative's own
  publication are not forwarded, because the edge starts at its
  publication. I read this as consistent with rule 1.
- The prospective mechanical N comparison is a read-only calculation
  that combines F's receipts with a later acquisition. The audit states
  this plainly. It tests the timing rule, not a continuing mechanical
  provider.

### Unverified areas and limits

- No live provider or wire exchange was run. I checked the dialog notice
  path by reading the code and the F1 probe, not end to end.
- I did not audit the inspection, projection and map presentation
  versions beyond confirming that they compile and pass.
- The cost observation comes from reading the code. I made no
  measurements beyond the passing suite.

### Recommendation

The timing, propagation, termination and caching rules are ready for the
complete-system milestone. F1 is a disclosure defect on the dialog notice
path that is small and in scope. I recommend correcting it, with a
regression comparison, before or at the start of Exercise the complete
system. That correction does not by itself require another full review
round. F2 should be resolved or explicitly accepted. F3 and F4 are
optional. Q1 needs human direction before integrated trials are used to
judge the warning rate, because it determines which readers receive
warnings through displaced entries.
