# Compare organizer-authored and delegated Architectural Surveys

Status: completed
Opened: 2026-12-19
Closed: 2026-12-19

## Task

# Compare organizer-authored and delegated Architectural Surveys

Run a small design experiment to inform RECONSIDER planning. Should Book
Survey continue to supply Architectural Survey answers itself, or should
it identify worthwhile architectural questions, request independent
Architectural Surveys and use their answers to organize the book?

This is a standalone experimental task under `dev/task-protocol.md`. No
implementation plan is being activated. The deliverable is evidence and
a recommendation. Keep experimental machinery isolated from production.
Leave application behavior, governing documents and planning material unchanged.

## Why this matters

Currently an organizer can retain architectural understanding it develops
while organizing the book. One execution can supply several accounts cheaply,
but each inherits the producer's supporting acquisitions through publication.
Even changes to Book information can reach an Architecture reader who cannot
inspect the cause.

Delegation might give each account more focused evidence and simplify the
rules for separating Book and Architecture judgments. It might also duplicate
work or fragment a coherent survey into many small investigations. The key
question is whether the organizer actually does less detailed architectural
work when it can delegate early.

See `docs/decisions/book-organizing-investigations.md` under “Retaining
Architectural Survey accounts” and “Book account investigations”,
`docs/decisions/publication-dependencies.md` and the organizer and restricted
change trials in `records/validation/information-model/complete-system.md`.

## Comparison

Start with one matched pair of live Book Surveys on the public Cockatiel
fixture at `80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e`. Use fresh Sessions
with the same project setup, empty book, destination repertoire, organizing
goal, model, effort and comparable operating limits. Run both on the same
PostCode revision. Earlier trials provide context. Useful starting points
are `scripts/book-organization/run-organizing-trial.mjs` and the internal
account execution in `scripts/book-organization/run-account-trial.mjs`.

- **Current workflow.** Use ordinary Book Survey instructions and capabilities.
  Let the organizer decide what architectural work merits retention.
- **Delegated workflow.** Let Book Survey explore the architecture, choose
  subjects and groupings, reuse available accounts and request Architectural
  Surveys as needed during its work. Only Architecture investigations publish
  Architecture judgments in this variant, including architectural entries on
  Entities. Keep the organizer's ordinary Book responsibilities, including
  supplying Organizing Focus and Node Characterization answers.

Give the organizer a practical way to obtain each requested account and
continue its work in light of the result. Use the existing Architectural
Survey contract, real independent investigation and normal qualified
acquisition wherever possible. Keep the organizer's choice of questions
observable. Preselecting all the surveys would prevent testing that choice.

Allow an optional architectural lead with a request. This stands in for an
advisory before initial assessment. Keep Book material out of it. Ask the
recipient to address the suggestion, check the relevant evidence itself
and explain what it concluded. Record the lead and response separately from
supporting evidence. No general advisory, request-guidance or recursive
reassessment mechanism is needed. Document any simulation and its effects
on the comparison.

## Evaluation

- Trace when the organizer delegated, what it had already examined and what
  the Architectural Survey examined again. Distinguish necessary checking
  from avoidable duplication. Did the organizer make effective use of the
  answers? Did it overlook important questions or choose poor groupings?
- Have independent evaluators assess the architectural accounts and resulting
  book organization against the same questions, concealing the workflow
  where practical. Check accuracy, relevant omissions, uncertainty, coherent
  coverage and usefulness for finding explanations. Ask for concrete evidence
  and preserve disagreement. Distinguish a shorter investigation from one
  that simply produced less useful work.
- Compare actual supporting acquisitions and dependency paths for representative
  accounts, especially shared exploratory inputs and Book inputs. Where useful,
  probe a controlled change after capturing the results. Distinguish observed
  warnings from inferred future reassessment work.
- Compare total work across each workflow, including delegated executions,
  requests, tokens, elapsed time, repairs and failures. Report evaluator work
  separately.

Follow `dev/workflow.md` for live inference. Estimate and set a finite shared
request cap before starting, including evaluator calls, repairs and retries.
Use the configured integration, protect credentials and keep raw exchanges
private. Check the experimental handoff and actual authorship before relying
on the results. If the first pair fails to exercise the distinction, consider
one focused follow-up within the allowance. Report inconclusive evidence
honestly. Bring any substantial expansion back for discussion.

## Handoff

Commit a concise report and sufficient sanitized evidence under
`records/validation/`. Include the setup, instruction differences, how to
reproduce the comparison, representative decisions and dependencies, costs,
limitations and a recommendation for RECONSIDER. Identify which evidence
checks delegation could simplify and which would remain for supplied Book
judgments. Explain what the trial cannot establish. Leave the policy choice
to planning.

## Follow-ups

On accepting the experiment and authorizing closure

> all's good, you can close the task

## Outcome

Completed the [matched Cockatiel experiment](../validation/survey-delegation/README.md)
and preserved its method, sanitized trace and source checks. The delegated
organizer requested one project survey on turn two and read no source itself.
Its independent investigator read 16 files. The ordinary organizer read nine.
Delegation kept Book inputs out of the architectural account, but total work
rose from eight to 19 inference calls and elapsed time rose by 42%.

The report recommends independent authorship for reusable Architectural
Surveys when avoiding hidden editorial dependencies justifies that cost.
Both evaluators preferred the independent account's depth and the ordinary
guide's mechanism-specific navigation. One pair cannot establish typical
costs, fragmentation, reader success or future reassessment savings.
The policy choice remains with planning. The experiment required no scope
change and left production behavior and governing and planning material unchanged.

## Verification

- Both Book Surveys and the independent Architectural Survey fulfilled their
  contracts. The two evaluations brought total use to 29 of 100 allowed
  requests. One coverage submission required repair. No provider retries
  or failures occurred.
- Checked the handoff, actual producers, evidence receipts and publication
  boundaries. Adding a new Organizing Focus triggered one restricted warning
  for the ordinary account's Architecture reader and none for the independent
  account's reader. Book judgments remained sensitive in both Sessions.
- Checked evaluator disagreement against the retry loop. Cancellation during
  backoff can still be followed by another invocation.
- The build and all 80 focused tests passed. Checked the published evidence
  for private material, reconciled usage totals and verified local links.
  The human accepted the results and authorized closure.
