Record type: handoff
Prepared: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Review gate: Intermediate M4 direct organizing operations review before M5
Review target: `6fca2301ddcbd0cbcbdabdfda010201b159c1384`
Baseline: `0ecec9d80a69526847159a585ceb90e99f5ec34d`
Branch: `codex/book-organization`
Worktree: `../app-worktrees/book-organization` relative to the primary checkout
Pull request: [#16](https://github.com/ronen/postcode/pull/16)

# M4 direct organizing operations review

## Assignment and boundaries

Independently inspect the baseline-to-target implementation, including new files,
the retained validation evidence and surrounding mechanisms needed to judge it.
Recommend whether the direct organizing boundary is ready for M5. The
[task protocol](../../../dev/task-protocol.md#intermediate-review) calls for review
when complexity warrants it; this checkpoint introduces public organizing requests,
a prerequisite gate, new structured input, destination authority and startup
acquisition over M3's continuing-production mechanism. Human acceptance of the
[M3 gate](2026-11-29-m3-accounts-disposition.md) authorized this work.

Do not treat this handoff, implementing-agent test results, earlier reviews or
mechanical fulfillment as proof of correctness or investigative quality. The later
handoff commit is assignment material, not part of the implementation target.
Do not modify implementation, governing material, task status or the active task
record. Only the findings record below is authorized for this assignment. The human
arranges review and decides whether the gate is sufficient; no reviewer recommendation
alone authorizes M5, closure or merging.

## Governing context

- [Approved plan](../../../docs/plans/book-organization.md), especially M4 and the
  M5 integrated evaluation still remaining.
- [Book organizing and account investigations](../../../docs/decisions/book-organizing-investigations.md).
- [Book map and qualified access](../../../docs/decisions/book-map-and-qualified-access.md).
- [Investigation audience, domain and discovery](../../../docs/decisions/investigation-audience-and-domain.md).
- [Core concepts](../../../docs/core-concepts.md),
  [architectural constraints](../../../docs/architectural-constraints.md),
  [application specification](../../../docs/app-specification.md), and
  [adopted foundation](../../../foundation/README.md).
- [Engineering guidelines](../../../dev/engineering-guidelines.md),
  [implementation conventions](../../../docs/implementation-conventions.md),
  [review workflow](../../../dev/review.md), and the active task record above.

## Result under review

The application executes `book-survey` and `page-situation` through ordinary request
coordination. It validates the existing PageNode and every exact answer designation
or selected item/component, permits displaced inputs, and normalizes order/duplicates
before identity allocation. Need text and precise selection routes remain part of
identity. A qualifying standing survey alternative is required before a page-situation
agent opens; the host does not lazily survey. Intermediate coverage survives a later
failed attempt independently of the attempt report.

Captured repertoires provide human-facing declarations, parameter guidance and
executable dialog/stub bindings. Registration does not execute destinations. Runtime
acceptance restricts newly selected destinations and relationship endpoints to the
repertoire while allowing the outside-repertoire origin as input. Page-situation
cannot add, supersede or withdraw the requesting page's tag assignments. Its typed
suggestions are separate from accepted changes and current destination availability.

A bounded qualified orientation supplies the small configured module hierarchy or
a navigable top level, with no required exports/dependency expansion. Startup uses
the existing acquisition/exposure machinery, scoped vocabulary and account discovery,
explicit omission and continuation, and the common dialog bounds. Caller-supplied
bounds override organizer defaults. Application opening alone performs no inference.

The default repertoire is empty; eventual substantive repertoire selection and page
composition remain separate work. Accounts remain independently executable internal
capabilities. M5 still owes the full Cockatiel survey/page-situation assessment,
readable representative maps and final integrated review. No persistence, automatic
reconsideration executor or subsidiary page-composition invocation is introduced.

## Implementing-agent verification

- `npm run check`, build and `git diff --check` passed.
- Final `npm test`: **559 passed**, zero failed, skipped or cancelled, about 78 seconds.
  Authentication cases used loopback access. New application cases use isolated Git
  fixtures after concurrent checkout changes correctly invalidated a shared test Session.
- Eleven organizer regressions cover identity, gating, incomplete/failed outcomes,
  interruption, two repertoires, executable stubs, tagged-origin restrictions,
  relation endpoints, bounded vocabulary and continuation. Hosted tests cover exact
  selection/recommendation translation; evidence tests cover small/large orientation.
- [M4 validation](../../validation/book-organization/m4-organizing.md) records all
  focused live configurations, adjustments and limitations. The final isolated run
  completed survey, local functionality, page-situation and a fresh survey. Ordinary
  repeats made no provider calls. The fresh survey returned the standing coverage
  answer with no declarations, registrations or displacement. The requesting page
  remained untagged, and its five suggested destinations remained unevaluated.
- The finite cap was 70 HTTP requests; 67 were reserved across tuning and final runs,
  including an invalidated run. Actual methods, instructions, source digests and usage
  are in [execution evidence](../../validation/book-organization/m4-organizing/execution.json).
  [Retained evidence](../../validation/book-organization/m4-organizing/retained.json)
  uses explicit deduplication tables whose reconstruction was checked against raw API
  captures. [Readable results](../../validation/book-organization/m4-organizing/results.md)
  preserve content and map distinctions for semantic inspection.

These are implementing-agent checks. Repeat appropriate checks independently; no live
inference is required merely to reproduce the controlled tests. Any proposed new live
trial should follow the finite-request accounting and instruction-verification rules.

## Review focus and reproduction

1. Validate the gate from exact standing designations, not latest attempt success,
   incidental map objects, aggregate alternative fulfillment or invocation registration.
   Inspect failed fresh attempts, interim acceptance, withdrawal and Session invalidation.
2. Probe exact input identity and acquisition: foreign/unplaced/non-PageNode input,
   out-of-inquiry or out-of-designation content, component validity, displaced input,
   A+B versus B+A/A+B+A and A alone, changed need text and exact selection routes.
3. Check declaration capture before project opening, parameter choices, executable
   bindings, organizer-advertised choices, PageNode creation/registration, candidate
   results and relationship endpoints. Try bypasses through existing objects and
   distinguish the outside-repertoire origin from a selected destination.
4. Probe origin tag authority for add/supersede/withdraw, same-submission new tags,
   other-node assignments and atomic rejection. Inspect host-reported accepted work
   versus the producer's recommendation/change prose and current answer availability.
5. Verify bounded startup, paging and qualification for large/empty/unavailable
   populations, actual exposure versus withheld content, and repeated/reused work.
   Preserve M3's accepted-input floor and dispatched rollback checkpoint during stops.
6. Inspect request attribution, lifecycle exclusion, cancellation, invalidation,
   no-inference opening, ordinary reuse and fresh execution. Confirm failed/limited/
   empty/no-answer outcomes remain distinct in typed application output.
7. Assess the actual live accounts and map against the captured source. The final
   fresh run exercises restraint but does not establish all future revision quality.
   Context cost is still material and variable: the final richer survey used 486,850
   reported tokens over twelve calls. Do not treat the smaller tuned survey as a
   general efficiency guarantee or this fixture as Cockatiel evidence.

Suggested reproduction: `npm run check`, `npm run build`, focused compiled book,
hosted and evidence tests, then `npm test` with loopback available. The new tests are
in `test/book-organizing.test.ts`, `test/contribution-hosted.test.ts` and
`test/evidence-access.test.ts`. The public live runner is
`scripts/book-organization/run-organizing-trial.mjs`; it requires explicit fixture,
output and finite budget files plus configured credentials.

## Findings return and gate

Use `2026-11-29-m4-organizing-round-1-findings.md` in this directory for the first
round and increment the round under this same handoff for re-review. Follow the
[findings template](../../../dev/templates/review-findings.md), recording the exact
target, scope, method, checks, actionable findings, residual/unverified areas and
recommendation. With repository write access, commit only that findings record;
modify nothing else. Without write access, return the findings to the human.

Implementation pauses here for human-arranged independent review. Corrections and
further rounds remain under this assignment while its scope is unchanged. Human
acceptance of the accumulated M4 gate is required before M5. The task remains active;
this intermediate checkpoint does not authorize closing or merging it.
