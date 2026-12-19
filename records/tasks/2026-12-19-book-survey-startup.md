# Correct Book Survey startup exposure to its own answers

Status: completed
Opened: 2026-12-19
Closed: 2026-12-19

## Task

# Correct Book Survey startup exposure to its own answers

Fix a startup defect in the existing Book Survey workflow. This is a
standalone implementation task under `dev/task-protocol.md`. No plan is
being activated.

## Observed failure

In a fresh Session, Book Survey starts with a registered inquiry and no
coverage answer. Shared organizer startup automatically reads that inquiry's
empty current answer listing as supporting information. Book Survey then
publishes focused organizing work in an accepted intermediate submission.
When the same execution later publishes its first coverage answer, the
listing changes from zero answers to one. The earlier work immediately
needs reconsideration solely through that startup read.

In the survey delegation experiment this affected one Organizing Focus
answer, three node descriptions and three Node Characterization answers.
The empty listing was delivered at position 4, the organizing work published
at 13 and coverage added at 14. The failure precedes the experiment's
separate change probe. It can be reproduced with ordinary Book Survey
without architectural delegation.

## Required behavior

Treat automatic inspection of the survey's own prior answers as historical
review, including when the listing is empty. On the first execution it is
also fine to omit the redundant lookup. Preserve the distinction between
an empty listing and an answer that establishes an empty result.

Keep prior coverage available for review on a fresh execution or retry,
including coverage retained by an interrupted attempt. Preserve the roles
and scope of actual deliveries. A separate supporting acquisition of
current answers still establishes its ordinary dependencies, including
when the listing is empty. Page Situation still receives current Book
Survey coverage as support.

The relevant contracts are “Delivery roles” in
`docs/decisions/attribute-acquisition.md`, “Shared organizing guidance and
startup context” in `docs/decisions/book-organizing-investigations.md` and
“Timing by route” in `docs/decisions/publication-dependencies.md`.
Start by comparing the prior-answer review and shared organizer startup
paths in `src/lib/contributions/dialog.ts`. Distinguish discovery of the
registered inquiry from acquisition of its answers.

Keep the correction local to startup selection and delivery roles.
Preserve publication cutoffs, change propagation, direct-publication
exemptions and intermediate publication. Leave the governing decisions,
survey authorship and proposed RECONSIDER mechanisms unchanged.

## Verification

Use deterministic tests exercising real startup and publication. Existing
scripted organizer tests in `test/book-execution.test.ts` may help.

- Reproduce the two-publication failure before the fix. Verify afterward
  that startup created no supporting acquisition of the survey's own
  answer listing and that adding coverage creates no cause through that
  route on the earlier entries. Check actual publication inputs and
  derived status.
- In a control, have the survey explicitly acquire the empty current
  answer listing as support before the intermediate publication. The
  later coverage addition must still reach that earlier work.
- Check recovery of retained coverage on retry, historical review on a
  fresh execution and Page Situation's supporting use of survey coverage.
  Reuse existing coverage where sufficient.

Run the relevant repository checks and report the regression and control
results. No live model trial is needed.

## Follow-ups

## Outcome

Book Survey still discovers its registered inquiry at startup. It skips
the redundant initial lookup of its empty answer listing and uses the
existing historical review path for prior coverage. Page Situation still
acquires current survey coverage as support. Explicit acquisitions retain
their ordinary dependencies. Publication and change propagation are
unchanged. No scope deviations or outstanding implementation work remain.

## Verification

- Before the fix, a scripted survey published focused work and then
  coverage. The coverage addition caused reconsideration through the
  automatically acquired empty listing. The explicit control recorded
  two supporting reads.
- After the fix, the publication inputs for the Organizing Focus answer,
  node description and Node Characterization answer showed inquiry
  discovery and no automatic answer lookup. All three remained free of
  causes. With one explicit supporting read of the empty listing, the
  coverage addition reached all three through that scope.
- Ordinary retry and fresh execution received retained interim coverage
  for historical review after communication failure. Separate supporting
  reads retained their direct and indirect effects. Page Situation
  received current coverage as support.
- At 611fd94f, `npm run check` passed and `npm test -- --test-concurrency=2`
  passed all 698 tests with none skipped. No live model trial was run.
- The human confirmed review was complete and authorized closure on
  2026-12-19.
