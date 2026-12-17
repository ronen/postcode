Record type: handoff
Prepared: 2026-12-17
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Review gate: Discover and deliver
Review target: `13a4d33853585a4bba897469288c95ad8382415f`
Baseline or diff range: `0951e880a7cfec9f3478e6be05acf0f199ec20df..13a4d33853585a4bba897469288c95ad8382415f`
Branch: `codex/information-model`
Worktree: `../app-worktrees/information-model`
Pull request: [#18](https://github.com/ronen/postcode/pull/18)

# Attribute discovery and qualified delivery

## Review assignment and boundaries

Independently inspect the implementation and evidence at the target. Check
whether the actual receipts are a sound basis for deriving publication
dependencies. The [task protocol](../../../dev/task-protocol.md#intermediate-review)
calls for intermediate review where it materially reduces risk. Errors in
visibility, recovery or the publication cutoff could make a later status
calculation appear correct against inaccurate inputs.

This is a separate assignment after the [establishment and amendment
disposition](2026-12-17-establish-and-amend-disposition.md). Use offline
checks only. Leave implementation, task record, status and governing
material unchanged.

## Governing context

- [Discover and deliver](../../../docs/plans/information-model.md#discover-and-deliver)
  and [controlled comparisons](../../../docs/plans/information-model.md#visibility-and-discovery)
- [Attribute discovery and qualified acquisition](../../../docs/decisions/attribute-acquisition.md),
  [attributes and entries](../../../docs/decisions/attributes-and-entries.md)
  and [publication inputs](../../../docs/decisions/publication-dependencies.md#publication-inputs)
- [Reference transport](../../../docs/decisions/investigator-reference-transport.md),
  [core concepts](../../../docs/core-concepts.md),
  [architectural constraints](../../../docs/architectural-constraints.md)
  and [application specification](../../../docs/app-specification.md)

## Result under review

Entity startup and on-demand tools use visible attribute catalogues and
qualified entries. The host assigns purposes, constrains historical and
fixed recovery, captures bounded listings and preserves publication inputs
through continuing execution and partial retention. The hosted schema,
reference codec, application selectors and work reporting changed together.

The [delivery audit](../../validation/information-model/discover-and-deliver.md)
records the claims to test. Internal topic and identification adapters
remain for older comparisons until integrated retirement. Identify any
supported production path that still depends on them. The current
status calculation is transitional. Full alternative sensitivity,
literal content, route-specific timing, propagation and downstream
disclosures belong to the following checkpoint. No live inference
or integrated review has taken place for this implementation.

## Verification already performed

The implementing agent ran `npm run check`, `npm run build` and
`node --test --test-concurrency=2 _build/test/*.test.js` with 644 passes
and no skips. The exports measurement used three scripted dialogs. The
hosted adapter ran with a simulated provider. These observations and
the previous review do not establish correctness for this assignment.

## Review focus and reproduction

1. Trace actual dispatched responses to work reports, production histories
   and publication cutoffs. Compare identical initial selections in two
   roles, a repeated request, a withheld response, a repair, and an
   intermediate submission followed by further acquisition and failure.
2. Attempt to enlarge historical or fixed selection through a citation,
   unselected sibling, new answer, another inquiry or a caller-supplied
   role. Check recovery of omitted material, selected components and
   nested Page Situation routes. Verify independent access as support.
3. Compare direct and organizer-supplied Architectural Survey answers.
   Try restricted keys, continuations, names, mixed owners, grounds and
   warnings. Check the exact positions and omissions on frozen pages.
4. Follow a hosted submission through retention, a new conversation and
   client inspection. Check member, designation, notice and repair shapes,
   literal fields, private handles and source-output limits. Verify
   method and basis selection for mechanical answers and evidence.
5. Assess the [engineering guidelines](../../../dev/engineering-guidelines.md).
   For any material departure, explain the practical consequence and
   whether the rationale and human direction support it.

After building, a focused reproduction is

```sh
node --test --test-concurrency=2 \
  _build/test/attribute-acquisition.test.js _build/test/contribution-dialog.test.js \
  _build/test/contribution-hosted.test.js _build/test/contribution-application.test.js \
  _build/test/book-foundation.test.js _build/test/book-execution.test.js \
  _build/test/book-organizing.test.js _build/test/answer-acceptance.test.js
```

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository write
access, use the [findings template](../../../dev/templates/review-findings.md)
and create `records/reviews/information-model/YYYY-MM-DD-discover-and-deliver-round-1-findings.md`.
Include the exact target, scope, reviewer, method, verification, limits
and recommendation. Preserve the report under `## Returned findings`.
Commit only that record. Without write access return the report to the
human. For later rounds increment the round, link prior findings and
identify the prior and current targets and changes.

## Review gate

The human arranges the review and determines sufficiency. Recommend
whether to proceed to Derive and disclose. Report consequential questions
separately from actionable defects. Further review of material corrections
uses this assignment. The later independent review of timing and
propagation and the final integrated review remain open.
