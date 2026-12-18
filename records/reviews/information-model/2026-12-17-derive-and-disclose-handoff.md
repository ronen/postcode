Record type: handoff
Prepared: 2026-12-17
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Review gate: Derive and disclose
Review target: `361d1a0ce7ff85f20195ef01b16bbb33f5488fe9`
Baseline or diff range: `b05dba6fc96737ee9c1ebc03d3c5f4ed51213bd9..361d1a0ce7ff85f20195ef01b16bbb33f5488fe9`
Branch: `codex/information-model`
Worktree: `../app-worktrees/information-model`
Pull request: [#18](https://github.com/ronen/postcode/pull/18)

# Publication timing, propagation, termination and access

## Review assignment and boundaries

Independently inspect the implementation and evidence at the target.
The [plan](../../../docs/plans/information-model.md#derive-and-disclose)
requires intermediate review before drawing conclusions from integrated
trials. Determine whether these rules and their disclosures are ready
for the complete-system milestone. The [previous disposition](2026-12-17-discover-and-deliver-disposition.md)
covers acquisition and delivery. Verify how the new code uses those
receipts. Treat prior reviews, this handoff and reported tests as pointers
to evidence. Use offline checks only. Leave implementation, governing
material, task status and the active task record unchanged.

## Governing context

- [Publication dependencies](../../../docs/decisions/publication-dependencies.md),
  [attribute acquisition](../../../docs/decisions/attribute-acquisition.md),
  [attributes and entries](../../../docs/decisions/attributes-and-entries.md)
  and [controlled comparisons](../../../docs/plans/information-model.md#controlled-comparisons)
- [Investigation audience and Domain](../../../docs/decisions/investigation-audience-and-domain.md),
  [focused Book organization](../../../docs/decisions/focused-book-organization.md),
  [qualified answers](../../../docs/decisions/qualified-answers-over-contributions.md)
  and [reference transport](../../../docs/decisions/investigator-reference-transport.md)
- [Core concepts](../../../docs/core-concepts.md),
  [architectural constraints](../../../docs/architectural-constraints.md),
  [application specification](../../../docs/app-specification.md) and
  [task clarifications](../../tasks/2026-12-17-information-model.md#follow-ups)

## Result under review

The ledger supplies each publication's receipt prefix. Status follows
selected entries, standing alternatives, inventories, catalogue and
discovery changes, and contract-defined current references. Access paths
include pending notices, acquisition, frozen answers and inspection,
exports, maps and trial presentation. Read the [derivation audit](../../validation/information-model/derive-and-disclose.md)
for comparisons and limits, particularly the prospective mechanical
continuation. Continuing organizers use actual intermediate acceptance.
The task leaves mechanical revision authority unchanged.

The integrated milestone still covers transitional adapter retirement,
the full operation and protocol audit, live verification subject to
separate authorization, and independent integrated review. Flag any
current bypass or incorrect disclosure found in this implementation.

## Verification already performed

The implementing agent ran `npm run check`, `npm run build` and
`node --test --test-concurrency=2 _build/test/*.test.js` with 667 passes.
After strengthening two Book comparisons, the focused run below covered
the updated tests and passed all 190 cases. No live inference was used.

## Review focus and reproduction

1. Reconstruct A, F and N and the empty catalogue example with and
   without C. Try a peer in the pool, late exact disclosure, listing,
   interrupted submission and partial retention. Check whether knowledge
   suppresses precisely the direct effects at that publication.
2. Compare selected and omitted alternatives, collection members and
   full populations before and after removal. Test one original change
   on multiple paths, including a direct route that should be excluded.
   Check tag definitions, relationship perspectives and supplied versus
   direct characterizations. Inspect the surviving route on each answer.
3. Vary traversal order and repeated reads around cycles, diamonds,
   acceptance and registration. Look for incorrect cache sharing,
   unbounded recursion, repeated work or unstable cause identity.
4. Trace literal, fixed, historical and independent supporting inputs
   through the receipts, pending warnings, status and detached captures.
   Check provenance, selected components, inconsistency endpoints and
   displacement support without inadvertent replacement acquisition.
5. Attempt to disclose a restricted Book change through an accessible
   judgment or an unseen alternative. Check routes, notices, affected
   addresses, omitted counts, hosted references and work histories.
6. Assess compliance with the [engineering guidelines](../../../dev/engineering-guidelines.md).
   Explain the practical consequence of any material departure and
   whether the rationale and human direction support it.

After building, reproduce the focused checks with

```sh
node --test --test-concurrency=2 \
  _build/test/publication-dependencies.test.js _build/test/association-dependencies.test.js \
  _build/test/attribute-acquisition.test.js _build/test/contribution-exposure.test.js \
  _build/test/contribution-dialog.test.js _build/test/contribution-hosted.test.js \
  _build/test/contribution-modules.test.js _build/test/book-foundation.test.js \
  _build/test/book-execution.test.js _build/test/book-organizing.test.js
```

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md)
to create `records/reviews/information-model/YYYY-MM-DD-derive-and-disclose-round-1-findings.md`.
Record the reviewer, handoff, round, target, scope, method, verification,
limits, observations, actionable findings and recommendation. Preserve
the report under `## Returned findings`. Commit only that findings file.
Without write access return findings to the human. For a further round,
increment the round number, link the prior findings and identify the
previous target, current target and intervening changes.

## Review gate

The human arranges independent review and determines sufficiency.
Recommend whether to proceed to Exercise the complete system. Identify
questions requiring human direction separately. Material corrections
may require further review under this assignment.
