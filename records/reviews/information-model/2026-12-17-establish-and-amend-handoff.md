Record type: handoff
Prepared: 2026-12-17
Task: [Information model and dependency tracking](../../tasks/2026-12-17-information-model.md)
Review gate: Establish and amend
Review target: `473689eea757daf2f5b6a504f676f2e5443b1f6a`
Baseline or diff range: `f43678fe458c323d5c67728998e8a56096c1228d..473689eea757daf2f5b6a504f676f2e5443b1f6a`
Branch: `codex/information-model`
Worktree: `../app-worktrees/information-model`
Pull request: [#18](https://github.com/ronen/postcode/pull/18)

# Establishment, amendment and production authority

## Review assignment and boundaries

Independently inspect the implementation and relevant evidence at the
specified target. Test the claims in this handoff and the provider audit.
Recommend whether acceptance and production authority are ready for wider
integration. Report actionable defects, residual risks and any design
questions separately. Leave the implementation, governing material, task
record and status unchanged. Use offline checks only.

## Governing context

- [Establish and amend](../../../docs/plans/information-model.md#establish-and-amend)
  and [attributes and entries](../../../docs/decisions/attributes-and-entries.md)
- [Task clarifications](../../tasks/2026-12-17-information-model.md#follow-ups)
  on the independently revisable relationship description and grouping
  recognition coverage by module and method
- [Application specification](../../../docs/app-specification.md),
  [core concepts](../../../docs/core-concepts.md) and
  [constraints](../../../docs/architectural-constraints.md)
- [Answer acceptance](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md),
  [Domain boundary](../../../docs/decisions/investigation-audience-and-domain.md),
  [focused organization](../../../docs/decisions/focused-book-organization.md)
  and [qualified answers](../../../docs/decisions/qualified-answers-over-contributions.md)

## Result under review

The ledger establishes predefined and dynamic attributes, validates entries
and amendments across a production pool, and retains definitions and exact
historical membership. Host adapters publish qualified findings with separate
organizing uses. The [audit](../../validation/information-model/establish-and-amend.md)
maps producers, targets and references and describes controlled evidence.

The application has one dependency recognition method. Controlled revision
policies exercise permissions absent from the built-in producers. The
relationship description follows the human clarification where the decision
table omits it. Governing text remains unchanged.

Legacy role and topic publications each introduce a fresh concern. The old
selectors can still group interpretations by label, including in dialog
evidence. Check that the transition preserves authority and mechanical
selection. Discovery, delivery, wire migration, dependency derivation,
disclosure, integrated comparisons and hosted evaluation remain ahead.
This review covers no claim of complete warning behavior.

## Verification already performed

The implementing agent ran `npm run check`, `npm run build`,
`node --test --test-concurrency=2 _build/test/*.test.js` and
`git diff --check f43678f` on Node v26.11.0. All 628 offline tests
passed with no skips or cancellations. Authentication tests needed local
loopback access outside the sandbox. No live inference was performed.
These checks provide implementation evidence for independent assessment.

## Review focus and reproduction

1. Try forward and cross-producer references, duplicate and unknown keys,
   rejection followed by repair, replay and terminal retention. Check for
   partial installation, leaked Domain information or broken owner access.
2. Trace unnamed identity through a qualified answer. Check same-label
   definitions, typed values, compatibility in both directions, exact
   designation membership and displacement of multiple prior entries.
   Include organizer-supplied Architecture work and separate Book accounts.
3. Challenge the separation of native identity, provider publication and
   revision authority. Vary the handle, peer, method, scope, selected item
   and policy. Inspect the actual retained evaluation, including empty
   export surfaces and the grouping of multiple coverage records. Test
   equivalent recomputation after withdrawal and independent interpretations
   reusing the same item.
4. Assess the relevant [engineering guidelines](../../../dev/engineering-guidelines.md).
   For each material departure explain the practical consequence and
   whether its rationale and human direction support it.

Run `npm run check` and `npm run build`. One focused reproduction is

```sh
node --test --test-concurrency=2 \
  _build/test/contribution-attributes.test.js _build/test/contributions.test.js \
  _build/test/contribution-modules.test.js _build/test/contribution-native.test.js \
  _build/test/contribution-native-identity.test.js _build/test/answer-acceptance.test.js \
  _build/test/book-foundation.test.js
```

## Findings return

Follow the [independent review workflow](../../../dev/review.md). With
repository write access, use the [findings template](../../../dev/templates/review-findings.md)
and create `records/reviews/information-model/YYYY-MM-DD-establish-and-amend-round-1-findings.md`.
Include required metadata, exact target and scope, method, verification,
limits and recommendation. Preserve the report under `## Returned findings`.
Commit only that record and change nothing else. Without write access,
return the report to the human. For further rounds increment the round,
link prior findings and identify both prior and new targets and changes.

## Review gate

Pause before wider integration. The human arranges independent review and
determines sufficiency. Material corrections should receive another round
under this assignment. Passing this checkpoint leaves the task active and
the later review gates in force.
