Record type: handoff
Prepared: 2026-12-21
Task: [Independent architectural authorship and nested investigations](../../tasks/2026-12-21-nested-investigations.md)
Review gate: Change both organizers and enforce authorship together
Review target: `2f1effb66bdefc8b0952f5fdea50ef6cb6ef5a12`
Baseline or diff range: `a95c6a836593f6c84253809b96b2c32d319aed91..2f1effb66bdefc8b0952f5fdea50ef6cb6ef5a12`
Branch: `codex/nested-investigations`
Worktree: `../app-worktrees/nested-investigations`
Pull request: [#22](https://github.com/ronen/postcode/pull/22)

# Independent Architectural Survey for both organizers

## Review assignment and boundaries

Independently inspect the implementation, tests and evidence at the target.
Recommend whether the organizer and publication changes are ready for live
comparison. The same actions can register an inquiry, invoke a producer,
publish a Book judgment or deliver information. A permission or attribution
error could invalidate the comparison. This is an intermediate review under
the [task protocol](../../../dev/task-protocol.md#independent-review).
Verify the behavior directly. Prior reviews, the handoff and passing tests
cannot establish correctness.

The range starts at the [coordination disposition](2026-12-21-coordination-disposition.md).
Follow interactions with that mechanism where needed. The full task began
from `43bd90d15589c98b8deef577b2f71d79f33e3658`. Leave hosted trials,
comparative assessment and final integrated review for milestone 3.

## Governing context

Use [milestone 2](../../../docs/plans/nested-investigations.md#organizers),
[continuity requirements](../../../docs/plans/nested-investigations.md#continuity)
and [controlled cases](../../../docs/plans/nested-investigations.md#controlled).
Check the [application specification](../../../docs/app-specification.md),
[core concepts](../../../docs/core-concepts.md) and
[architectural constraints](../../../docs/architectural-constraints.md).
Read the decisions on [independent authorship](../../../docs/decisions/independent-architectural-authorship.md),
[nested evaluation and acquisition](../../../docs/decisions/nested-evaluation-and-acquisition.md),
[shared budgets and stopping](../../../docs/decisions/shared-request-budgets-and-stopping.md),
[lifecycle and outcomes](../../../docs/decisions/investigation-lifecycle-and-outcomes.md),
[publication dependencies](../../../docs/decisions/publication-dependencies.md),
[organizer authority](../../../docs/decisions/book-organizing-authority.md)
and [focused Book answers](../../../docs/decisions/focused-book-organization.md).

## Result under review

Book Survey and Page Situation may request only Architectural Survey.
The independent investigator receives its own inquiry, conversation and
acquisitions. The organizer receives an operational report and can acquire
current entries and partial findings separately. Registration, placement
and focused Book supply retain their own authority checks. Page Situation
still checks retained qualifying coverage without running a prerequisite.
The [coordination description](../../../docs/architecture/contributions.md#request-coordination)
and [Book architecture](../../../docs/architecture/book-organization.md)
describe the implemented boundaries.

Acceptance checks the producer's resolved Domain across the pool. A Book
report comparing two architectural answers yields a metadata withholding
indication to an Architecture reader without manufacturing a cause.
Controlled historical fixtures replay earlier mixed ownership and inputs
at the read boundary to exercise restricted disclosure. New work cannot
create that history through a Book producer.

## Verification already performed

On Node v26.11.0 I ran `npm run check`, `npm run build`, focused tests,
`npm test -- --test-concurrency=2` and `git diff --check`. The final suite
passed 743 tests. An earlier run exposed an order assumption in the new
multi-Entity fixture. The fixture now associates the shared account with
both Entities. The discovery and bundled registration cases passed four
consecutive runs in separate processes.

I checked the three Book trial scripts with `node --check` and exercised
the survey and controlled organizer stages and archiving with local
scripted replacements for the hosted participant and transport. Each
archive distinguished the two startups. The survey capture retained
the independent account's exact support. These checks used no hosted
inference and cannot establish provider behavior, quality or cost.

## Review focus and reproduction

After `npm run build`, run
`node --test _build/test/{book-execution,book-foundation,book-organizing,contribution-hosted,inquiry-establishment,nested-investigations}.test.js`
in a shell with brace expansion. Keep repository inputs stable during
tests. Probe other paths as warranted.

- Trace both real organizers through admission, startup, tool schemas,
  wire references, refusal, ordinary and fresh work, cancellation and
  reuse. Check for leakage of Book context into Architecture, including
  through diagnostics. Compare reports with exact delivered inputs.
- Try unauthorized registration, content, definitions, grounds, entries,
  designation, supersession and withdrawal. Include local references,
  mixed pools, named outputs and partial retention. Check each displaced
  use and verify that independently accepted work survives rejection.
- Follow discovery by Entity and by inquiry. Compare registration effects
  for readers and nonreaders. Check historical restricted causes and the
  visibility of Book comparisons without creating dependencies.
- Recheck focused supply, exact coverage, placement, destination limits,
  page assignments, ordinary retries and retained coverage. Inspect the
  [validation runners](../../../docs/book-organization-validation.md)
  for lost evidence, incorrect usage or special permissions.
- Assess the [engineering guidelines](../../../dev/engineering-guidelines.md).
  For any material departure, explain its practical consequence and
  whether the rationale and human direction support it.

## Findings return

Follow the [review workflow](../../../dev/review.md). With repository
write access, use the [findings template](../../../dev/templates/review-findings.md)
and commit only `YYYY-MM-DD-organizers-round-1-<reviewer>-findings.md`
in this directory. Include the required metadata and preserve the report
under `## Returned findings`. Use successive round numbers for later
targets. Without write access, return findings to the human. Leave
implementation, governing material, task record and task status untouched.

## Review gate

Pause before live comparison for human-arranged review and direction.
Recommend proceeding or making corrections and reviewing again. Material
corrections warrant another round. Final integrated review and human
confirmation remain required before closure or merge.
