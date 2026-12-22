Record type: handoff
Prepared: 2026-12-21
Task: [Independent architectural authorship and nested investigations](../../tasks/2026-12-21-nested-investigations.md)
Review gate: Coordinate one bounded request
Review target: `4493f5aa0ae259e44f693525d4c9c8132a76dc93`
Baseline or diff range: `43bd90d15589c98b8deef577b2f71d79f33e3658..4493f5aa0ae259e44f693525d4c9c8132a76dc93`
Branch: `codex/nested-investigations`
Worktree: `../app-worktrees/nested-investigations`
Pull request: [#22](https://github.com/ronen/postcode/pull/22)

# Coordinate one bounded request

## Review assignment and boundaries

Independently inspect the implementation, evidence and tests at the
target. Assess whether coordination is ready for the organizer and
authorship transition. Suspension crosses the Session lifetime,
publication timing, disclosure and resource limits. An error here could
make a later hosted comparison misleading. This is an intermediate
[task protocol](../../../dev/task-protocol.md#independent-review) review.
The handoff and prior successful runs do not establish correctness.

## Governing context

Use [milestone 1](../../../docs/plans/nested-investigations.md#coordination)
and the relevant [controlled cases](../../../docs/plans/nested-investigations.md#controlled).
Check the [application specification](../../../docs/app-specification.md),
[core concepts](../../../docs/core-concepts.md) and
[constraints](../../../docs/architectural-constraints.md#investigator-access).
Read the decisions on [lifecycle and outcomes](../../../docs/decisions/investigation-lifecycle-and-outcomes.md),
[nested evaluation and acquisition](../../../docs/decisions/nested-evaluation-and-acquisition.md),
[shared budgets and stopping](../../../docs/decisions/shared-request-budgets-and-stopping.md),
[independent authorship](../../../docs/decisions/independent-architectural-authorship.md),
[publication dependencies](../../../docs/decisions/publication-dependencies.md)
and [terminal invalidation](../../../docs/decisions/terminal-session-invalidation.md).

## Result under review

The [coordination account](../../../docs/architecture/contributions.md#request-coordination)
maps the existing identities, reports and deliveries to the lifecycle
terms. Check the terminology independently from behavior. The Session
captures evaluation bindings and budgets possible work at admission.
Nested requests use the existing contribution evaluator and publication
mechanism. Reuse, new execution and refusal are distinct, as are report
dispatch and acquisition of answers or partial findings. The originating
request owns the allowance and terminal accounting.

The default application still has no nested route. Controlled assembly
supplies the evaluation repertoires. Organizer architectural supply and
the hosted protocol are unchanged at this target. Milestone 2 must change
both organizers and enforce independent authorship together, adapt the
validation runner and complete continuity and authority testing. Live
verification, cross-trial cost and quality comparisons and suitability
assessment remain open. The numerical defaults are provisional. The
mechanism bounds repetition by completed siblings without detecting
recurrence or reserving resources for the parent.

## Verification already performed

I compared the source and test trees with the decisions' baseline
`84794a6a`. They were unchanged at the starting commit. I ran
`npm ci --no-audit --no-fund`, `npm run check`, focused coordination
tests, `npm test -- --test-concurrency=2` and `git diff --check`.
The stable full run passed 725 tests including 27 coordination cases
on Node v26.11.0. An earlier run overlapped staging new files. A Session
invalidated and a fresh-process comparison showed the new files changing
from untracked to tracked. The isolated Book tests and the full rerun
on the stable checkout passed. Keep repository inputs stable during
verification. The tests used controlled participants without hosted
inference.

## Review focus and reproduction

Build with `npm run build` and run
`node --test _build/test/nested-investigations.test.js`. Probe missing
cases as warranted. In particular, check the following.

- Follow possible prerequisites and unresolved choices through admission.
  Check that empty repertoires, direct execution, follow-ups and mechanical
  requests retain the right safeguards. Look for any discrepancy between
  authorized and advertised work.
- Try a subject-dependent Domain, unauthorized reuse and a fresh active
  ancestor with an older compatible outcome. Confirm refusal precedes
  registration and reuse. Inspect caller attribution and filtered paths.
- Compare the full producer diagnostics with the waiting agent's report.
  Trace exact deliveries through changes in a batch, partial recovery,
  omitted responses and outstanding causes. Check that inventory alone,
  including an empty listing, has the appropriate effect on publications.
- Exercise individual versus shared stops, optional service failure,
  repeated reuse, low remainders, deadline ordering, invalidation,
  interruption, defects and finalizer failures at depth. Check clocks,
  calls, tool and character accounting, surviving publications and reuse
  across direct and nested requests. Try ordinary retries of both
  organizers with no child.
- Assess the applicable [engineering guidelines](../../../dev/engineering-guidelines.md).
  Explain the practical consequence of any material departure and assess
  whether its rationale and human direction support it.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md)
and commit only the findings record in this directory as
`YYYY-MM-DD-coordination-round-1-<reviewer>-findings.md`. Use the next
round number for subsequent targets. Preserve the report under
`## Returned findings` with required metadata. Without write access,
return the findings to the human. Do not change the implementation,
governing material, task record or task status.

## Review gate

Recommend whether to proceed or correct and review again. Pause before
enabling agent calls pending human-arranged review and direction.
Material corrections warrant another round. This assignment cannot
close the task or authorize merging. Final integrated review remains
required.
