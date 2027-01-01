Record type: handoff
Prepared: 2026-12-26
Task: [Maintenance and revision of retained judgments](../../tasks/2026-12-26-retained-judgments.md)
Review gate: Identity and standing before assessment publication
Review target: `c8cafb3def1ee823dce4a9e02ac10b5b3d0e9aa6`
Baseline or diff range: `5570a3581c5bc24cc3757547e613ca62a1385976..c8cafb3def1ee823dce4a9e02ac10b5b3d0e9aa6`
Branch: `codex/retained-judgments`
Worktree: `../app-worktrees/retained-judgments`
Pull request: [#23](https://github.com/ronen/postcode/pull/23)

# Identity and standing before assessment publication

## Review assignment and boundaries

Independently inspect the implementation and evidence at this commit.
Decide whether it is safe to build advisory targeting, whole-inquiry
review and settlement on the registered identities and historical
selections. A wrong binding or a partial publication would compromise
all three. This is an [intermediate review](../../../dev/task-protocol.md#independent-review).
Treat the handoff and prior checks as context only.

## Governing context

Use [slice 1 and the isolation requirement](../../../docs/plans/retained-judgments.md#delivery),
the applicable [controls](../../../docs/plans/retained-judgments.md#validation),
[application specification](../../../docs/app-specification.md#immutable-results-and-interpretation-history),
[core concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md).
Read the six [decisions](../../../docs/plans/retained-judgments.md#contracts)
together. Concentrate on [exclusive maintenance and mechanical work](../../../docs/decisions/retained-attribute-maintenance.md#maintenance)
and [explicit referents](../../../docs/decisions/evidence-and-guidance.md#referents).

## Result under review

The [architecture account](../../../docs/architecture/contributions.md)
describes the controlled Session boundary. Check compatibility with
supported callers. The first controls use the contribution ledger,
application selection and direct access, and the real TypeScript
dependency evaluation. They cover answer requirements, dynamic and native
bindings, exact entry transitions, selection and reverse discovery.

The controlled contracts reject Book object creation until slice 2
can supply the required bindings. Mechanical selection currently
identifies per-subject evidence on a shared evaluation. Complete
assessments, including empty values, remain to be published. Further
work includes assessment and report identities, advisories, eligibility,
confirmation, status and renewal, the supported switch including diagram
and Book contracts, live trials and integrated review.

## Verification already performed

With Node 26.13.0, `npm run check` passed and `npm test` passed all
775 tests on the stable review checkout. An earlier sandbox run failed
three loopback tests. All 20 authentication tests passed with listener
access. A subsequent full run that overlapped commits reported Session
invalidation in subject resolution and work attribution. Both inspect a
fixture in the changing repository. Neither failure recurred on the
unchanged target. No checks or validation rules were relaxed.

See the [observations and exact sample](../../validation/retained-judgments/identity-and-standing.md).
The producers were controlled. No production agent instructions changed
and no live inference ran.

## Review focus and reproduction

Run `npm ci`, `npm run check` and `npm test` with the checkout stable and
local loopback available. After building, focus on
`node --test _build/test/retained-judgments.test.js _build/test/dependencies.test.js`.

- Try mixing old permissions into the controlled catalog and using them
  at acceptance. Check actual producer authority for every target,
  including local references, grant swaps, historical entries and
  attempted supply through named output contracts.
- Check atomicity with malformed data late in the pool. Vary ordering,
  competing successors, omission, cross-maintainer moves, stale
  displacements and replay. Check the responsibility set against
  registration and the exact support captured by application selection.
- Compare empty project collections with the excluded augmentation
  owner. Check role separation between the provider, organizing policy
  and each registered inquiry. Verify what remains after withdrawal.
- Look for restricted disclosure through owner or item handles,
  component matches and continuations. Check displaced membership,
  later additions and incidental references. Verify that discovery
  alone records no supporting input.
- Assess the applicable [engineering guidelines](../../../dev/engineering-guidelines.md).
  Explain the practical consequence of each material departure and
  whether rationale and human direction support it.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access use the [findings template](../../../dev/templates/review-findings.md)
and commit only `YYYY-MM-DD-identity-and-standing-round-1-<reviewer>-findings.md`
in this directory. Include the required metadata and preserve the report
under `## Returned findings`. Increment the round for later targets.
Without write access return the report to the human. Leave implementation,
governing material, task status and the active record unchanged.

## Review gate

Recommend whether to proceed to slice 2 or correct and review again.
Pause for human-arranged independent review and direction. Material
corrections warrant another round. This checkpoint cannot close the
task or authorize integration.
