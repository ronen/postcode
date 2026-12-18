Record type: handoff
Prepared: 2026-12-18
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Review gate: Final integrated review
Review target: `4b321f399dab4b01e767f95ee49f8f56552456b1`
Baseline or diff range: `f43678fe458c323d5c67728998e8a56096c1228d..4b321f399dab4b01e767f95ee49f8f56552456b1`
Branch: `codex/information-model`
Worktree: `../app-worktrees/information-model`
Pull request: [#18](https://github.com/ronen/postcode/pull/18)

# Information model across the unchanged-input Session

## Assignment and boundaries

Independently review the whole implementation and relevant evidence against
the [approved plan](../../../docs/plans/information-model.md), including
the complete-system exit criteria. Inspect the code, histories and tests
yourself. The handoff, prior checks and intermediate dispositions are
pointers to evidence. Assess readiness for human disposition and closure.
Use offline verification only. Leave implementation, governing material,
task status and the task record unchanged.

## Governing context

- [Application specification](../../../docs/app-specification.md),
  [core concepts](../../../docs/core-concepts.md) and
  [architectural constraints](../../../docs/architectural-constraints.md).
- [Attributes and entries](../../../docs/decisions/attributes-and-entries.md),
  [attribute acquisition](../../../docs/decisions/attribute-acquisition.md),
  [publication dependencies](../../../docs/decisions/publication-dependencies.md)
  and the [human clarifications](../../tasks/2026-12-17-information-model.md#follow-ups).
- [Domain boundaries](../../../docs/decisions/investigation-audience-and-domain.md),
  [inquiry and answer acceptance](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md),
  [qualified answers](../../../docs/decisions/qualified-answers-over-contributions.md),
  [reference transport](../../../docs/decisions/investigator-reference-transport.md),
  [focused assessments](../../../docs/decisions/focused-book-organization.md)
  and [revision authority](../../../docs/decisions/focused-answer-revision-authority.md).

## Result and prior verification

Producers establish and amend qualified information on explicit attributes.
The host checks both ends of revision and preserves method authority. Dialogs
acquire catalogues, entries and exact selections with host-assigned purposes.
Publication-specific support, current references and standing alternatives
determine reconsideration. Fresh views, notices and captured answers expose
different positions and access limits. The final milestone removed implicit
Entity targets and topic selectors. The internal Book and client interfaces
retain their supported address forms.

See the [establishment](2026-12-17-establish-and-amend-disposition.md),
[delivery](2026-12-17-discover-and-deliver-disposition.md) and
[derivation](2026-12-18-derive-and-disclose-disposition.md) dispositions.
The [complete-system report](../../validation/information-model/complete-system.md)
links the controlled comparisons and [hosted receipts](../../validation/information-model/hosted-receipts.json).
The implementing agent ran 435 focused tests, the final 34 exposure and
hosted tests, type checking, the full 675-test suite and diff checks.
Six Cockatiel Sessions used 91 of 180 authorized requests, including two
submission repairs. No further inference is requested.

## Review focus and reproduction

1. Follow a mechanical finding, overlapping interpretation, authorized
   reselection and forbidden displacement through acceptance, lookup,
   recomputation, exact history and presentation. Look for weakened tests,
   partial leaks, stale selectors and protocol aliases.
2. Follow delivery across startup, paging, omission and recovery, repair,
   partial retention, fixed subjects and independent supporting reads.
   Compare knowledge at each publication with later disclosures. Check
   cycles, traversal order, costs and cache lifetime across acceptance.
3. Inspect the four causes on each new guided characterization, the direct
   assessment's three changes through automatic grounds, and the restricted
   comparison before and after displacement. Distinguish a missing or
   invented dependency from a conforming warning of questionable use.
   Check unseen alternatives, withheld route counts, notice timing and
   independent acquisitions without granting access to private evidence.
4. Evaluate the evidence for continuing automatic catalogue acquisition,
   including the two missed crowded accounts and directed recovery.
   Check claims against receipt roles and actual authorship. Distinguish
   live judgment from controlled causality and end-of-operation status
   from the state at an earlier intermediate acceptance.
5. Assess the relevant [engineering guidelines](../../../dev/engineering-guidelines.md).
   Explain the practical consequences of any material departures and
   whether their rationale and human direction support them.

With worktree dependencies installed, a focused starting point is

```sh
npm run build
node --test --test-concurrency=2 _build/test/contribution-attributes.test.js \
  _build/test/contribution-modules.test.js _build/test/attribute-acquisition.test.js \
  _build/test/contribution-hosted.test.js _build/test/contribution-exposure.test.js \
  _build/test/publication-dependencies.test.js _build/test/association-dependencies.test.js \
  _build/test/book-execution.test.js _build/test/book-foundation.test.js \
  _build/test/book-organizing.test.js _build/test/book-presentation.test.js
npm run check
npm test
```

Authentication fixtures need local loopback. Report any unavailable checks.
The full suite uses controlled transport.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository write
access use the [findings template](../../../dev/templates/review-findings.md)
to create `records/reviews/information-model/YYYY-MM-DD-integrated-round-1-findings.md`.
Supply all required metadata, including reviewer, handoff, round, actual
target and scope, method, verification and limits. Preserve the report
under `## Returned findings`. Commit only that record. Without write access,
return the findings to the human. For later rounds use this same assignment,
increment the round number and identify earlier findings, targets and changes.

## Review gate

The human arranges independent review, decides sufficiency and resolves
consequential findings. Material corrections may require another round.
Keep the task active through review. The [closure questions](../../../docs/plans/information-model.md#open-questions)
include catalogue scope and future planning priorities. Maintenance authority,
recursive reassessment, evidence eligibility and advisory handling remain
outside this implementation.
