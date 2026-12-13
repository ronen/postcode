# M3 declared association dependencies and membership propagation: findings

Record type: findings
Received: 2026-12-10
Reviewer: Claude Opus 5.5 (Claude Code), independent review session with repository write access
Handoff: [M3 declared association dependencies and membership propagation](2026-12-10-m3-declared-dependencies-handoff.md)
Round: 1
Reviewed target: `aef014d98368afbb86b5f5d8af8da156d92b3c7f` (baseline `cbd8caf2b4855a3de62e023c2428c92ad2563a87`); `src/` and `test/` are identical at `fed2d3b`, the handoff commit

## Returned findings

### Scope and method

I reviewed the complete diff `cbd8caf..aef014d` (14 files). I checked it against the
[declared dependencies decision](../../../docs/decisions/declared-association-dependencies.md),
the M3 milestone and the three M3 rows of the
[plan's verification matrix](../../../docs/plans/focused-book-organization.md#validation-requirements),
the known-change rules in the
[contribution architecture](../../../docs/architecture/contributions.md#exposure-and-reconsideration),
and the [engineering guidelines](../../../dev/engineering-guidelines.md). I read the following
in full or around every changed region:

- `association-causes.ts`;
- the `status.ts` derivation paths (`#derive`, `#membership`, `association`);
- the `ledger.ts` contract resolver and the post-assembly checks;
- `production.ts` `#item`, `member` and `association`;
- the `answer-support.ts` and `answers.ts` capture paths;
- the support-identity normalization.

I read the new suite and the book-foundation addition against the matrix. I then wrote scratch
probes against the built code. They are not committed.

### Verification performed

- `npm run build`: passed.
- `node --test _build/test/association-dependencies.test.js _build/test/book-foundation.test.js _build/test/contribution-exposure.test.js`: 48/48 passed.
- Full `npm test`: 603/603 passed in this environment, including the loopback sign-in tests.
- The traversal diagnostic reproduces as stated: 29 uses and 58 displacement lookups.
- Probe 1 (item disclosure): producer R receives use U, whose item I declares a dependency on
  D. D is then superseded by C, and `R.pending()` reports C by a `declared-dependency` route. R
  then reads I directly as a 1-character excerpt. The delivery returns D's standing
  `{ displaced, displacedBy: [C] }` and records only `association` and `item` deliveries. C's
  grounds text does not appear in any delivery. `R.pending()` is now empty.
- Probe 2 (nested timing and cache order): M is published at p1 with an item depending on D.
  Y is also published at p1 and selects M. D is withdrawn at p2. X selects M at p3. O selects X
  and Y at p4. M and Y report the p2 change. X and O do not, so it does not re-enter O through
  Y. A later withdrawal of M reaches X, Y and O, and O shows both immediate routes. Querying in
  the order M, Y, X, O and in the reverse order gives identical results.
- Probe 3: a producer that reads a dependent item only through `item()` acquires no cause
  when the dependency is later displaced. This bears on observation O1.
- Probe 4: an item that declares a dependency on its own owner's use is accepted. After that
  use is withdrawn, its status reports `displaced` standing and a `declared-dependency`
  membership cause for its own withdrawal (observation O3).

### What I verified as sound

- **Contract surface and validation.** `resolve.dependency` reuses the ordinary association
  resolver, so withholding and domain checks are the same for both. It then records the
  dependency on the item and defers the target check until the pool is assembled. The target
  check compares full target keys, which covers role, topic, object and result. It rejects
  withdrawals and runs as a structural `fail` before shortfall selection, so a wrong target
  cannot obtain partial retention. `resolve.association` alone records no dependency. The
  citation case in the suite confirms that no route arises from it.
- **Partial retention.** A dependency on a withheld same-pool declaration excludes the item
  through the existing `withheld` path. A dependency on an established use survives retention
  with its meaning.
- **No fabricated exposure.** Declaring, creating or selecting a dependency records no
  delivery. Both suites assert empty deliveries for the declaring production.
- **Propagation and timing.** Each edge filters by the receiving use's own publication
  position. A known prior displacement therefore cannot re-enter by a longer path (probe 2).
  Same-production later changes reach earlier published uses. The book test covers this with
  an intermediate submission, and status code has no self-production exemption on these
  routes. Production-level derivation keeps its own self-declaration exemption and noticed
  set, applied separately.
- **Cause identity and routes.** One cause per change per use, with distinct immediate routes
  keyed by their full content. Dependency routes carry the item, association and meaning.
  Support identity normalizes the new `item` reference.
- **Termination and cache.** Visited-set traversal plus once-per-use forwarding terminates on
  cycles, including the 14-layer cyclic fixture. The cache is keyed to `ledger.position`. That
  is the correct invalidation key, because displacements, membership and item dependencies
  change only at acceptance. Entries reached from a cached node are themselves cached, so
  reusing a complete entry without expanding it is sound. Work is linear in edges for each
  call.
- **Producer-concern exclusion.** Membership and dependency routes carry only displacement
  events. The exclusion test separates `producing` and `content[].producing` from membership.
  It also shows that an actual reader still inherits through both owners.
- **Standing, immutability, history.** Standing is untouched. A captured answer re-resolves to
  its snapshot. A historical dependency on an already displaced use is accepted, its
  displacement is disclosed in support, and no replacement is substituted. Answer support
  captures each dependency use with status, grounds and changes.

### Findings

#### F1 — Item delivery treats a reference-only standing as an exact notice of the displacing change (material)

`ProductionHandle.#item` (`src/lib/contributions/production.ts`, around lines 238–246)
returns each dependency's `standing` and records every `standing.displacedBy` address as the
item delivery's `disclosed`. `#derive` (`status.ts`, around line 104) adds those addresses to
the noticed set, so they are known by every route. The reader receives only the change's
address. It does not receive the change's operation, grounds or qualification, and no
`declaration` delivery is recorded.

This conflicts with the established known-change rule. The existing exposure test *"a further
displacement shown only as standing and a reference is not an exact notice of that change"*
(`test/contribution-exposure.test.ts:608`) holds the opposite for the same information shape:
a standing that names C by reference states neither C's operation nor its grounds, so C
remains a cause. The association path keeps that rule. `association()` follows every
`disclosed` change with `#change(...)`, which records a declaration delivery carrying the
grounds. The decision also requires disclosure of the *exact change and qualifications*
([Cause categories and timing](../../../docs/decisions/declared-association-dependencies.md#cause-categories-and-timing)).
The item delivery supplies the dependency use's qualification but not the change's.

Practical consequence (probe 1): a producer with a real pending cause loses it by reading a
dependent item, even as a 1-character excerpt, without ever being told what the change was or
why. In M4–M5, organizers will routinely read tag-assignment items whose dependencies are tag
definitions. A definition change could then silently stop counting as a cause for a production
that actually received the affected use.

The new suite codifies this behavior. In the first test it asserts `informed.pending()` is
empty after the excerpt read. That expectation follows the implementation rather than the
governing rule.

Suggested direction: mirror `association()`. Deliver each disclosed displacement through
`#change` (domain-filtered as there), so the reader receives the operation, grounds and
qualification, and a declaration delivery establishes the knowledge. Alternatively, stop
counting reference-only standing as known. The first option matches the decision's disclosure
requirement and the handoff's "exact prior displacements that were communicated". Either
option requires adjusting the test expectation above, with that justification.

### Non-defect observations

- **O1 — Direct item reads open no dependency route.** A producer that reads a dependent item
  through `item()`, rather than through `member()` or an association delivery, acquires no
  cause when that dependency is later displaced (probe 3). This matches the existing rule that
  item-only delivery "is not exposure to any use of the item". The decision's routes are
  defined from received uses. Together with F1, though, the current design treats the item's
  dependency standing as enough to make a change known, but not enough to make later changes
  causes. Whichever way F1 is resolved, I recommend confirming the intended reading-path
  semantics before M4 relies on organizers reading assignment items directly. If they are
  expected to acquire assignments through `member()` or uses, the present behavior is adequate.
- **O2 — Content-item dependencies are not traversed.** The traversal follows association
  members and the `associationDependencies` of *item members only*. A use selecting item I,
  whose content dependency J declares an association dependency on D, receives nothing when D
  changes. This is consistent with the decision, which keeps content-item dependencies
  distinct and names only nested declared dependencies and membership. M4's assignment and
  perspective contracts declare definitions directly, so it does not affect the next
  milestone. I note it only so that the limit is deliberate.
- **O3 — Self-reaching uses.** As the code comment anticipates and probe 4 confirms, a use whose own item member
  depends on that use reports its own later displacement as a membership cause, in addition
  to its standing. This is harmless and terminates. Whether a contract should permit such a
  reference is a contract-level choice.
- **Nit.** The `disclosed` field is optional on item deliveries but required on association
  deliveries. The likely reason is to keep existing captured delivery shapes unchanged. If so,
  a short comment would make the asymmetry intentional rather than incidental.

### Engineering guidelines

The new `AssociationCauses` boundary isolates one responsibility: displacement propagation
over fixed membership and declared dependencies. It stays separate from actual-exposure
derivation, which fits the single-responsibility guidance. Its cache states its authority and
invalidation rule (`ledger.position`), and that rule is correct.

On processing cost, repeated scans are bounded and measured on a representative adversarial
fixture without speculative thresholds, as the plan requires. Tests use real ledgers. The one
mock counts calls for the cost check.

The material departure is under *Tests and fixtures*. The excerpt-read expectation in F1
reproduces the implementation's assumption instead of deriving the outcome from the
established known-change rule, which the existing exposure suite still asserts. Its practical
consequence is F1 itself. I found no other material departure.

### Unverified areas and residual limits

- I did not exercise book-domain dependencies from an architecture-domain reader beyond code
  reading. Ledger rules prevent architecture items from depending on book uses, and
  displacements must share the displaced use's domain, so I found no leak path.
- I did not measure traversal on realistic M4-scale tag graphs. They do not exist yet.
- I did not run live trials. None are required for M3.

### Recommendation

The general mechanism is sound for its stated purpose. Validation, partial retention, timing,
deduplicated routes, termination, caching and producer-concern exclusion behave as the
decision requires, and I could not break them with targeted probes. I recommend correcting F1
before beginning M4, because M4's organizers are the first heavy readers of dependent items. I
also recommend recording the human's intent on O1. After F1 is corrected, a short further
round focused on `ProductionHandle.#item` and the adjusted test expectations should be
sufficient. The human determines whether the M3 gate is satisfied.
