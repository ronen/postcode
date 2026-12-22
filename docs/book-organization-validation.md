# Book organization validation runners

These development clients exercise the internal application and evaluator. They are
not an investigation CLI, page composer or persistence interface. Build first with
`npm run build`; normal tests use controlled agents and need no credentials. Live
trials use the configured hosted route and its transmission authorization described
in [hosted investigation](hosted-investigation.md).

Keep the host awake during live trials. On some systems, sleep can consume
an individual or shared elapsed-time allowance without further calls and
interrupt work before publication. See the [observed stop](../records/validation/nested-investigations/README.md#elapsed-stop).

## Direct organizing trial

Run `node scripts/book-organization/run-organizing-trial.mjs /absolute/spec.json`.
The JSON specification requires `id`, an absolute TypeScript `project` config path,
a new absolute `output` directory, and an absolute `budget` ledger path. Initialize
the ledger as `{ "ceiling": 120, "requests": [] }`, choosing the finite ceiling from
the actual planned workload and retry allowance. It reserves before each provider
request and counts failures. Do not reset a partially consumed ledger to retry.

Optional fields:

- `stages`: ordered names `survey`, `local`, `situation`, `fresh-survey`. The default
  is survey/local/situation; situation needs the real retained local result from
  this same running Session.
- `localRequest`: a supported direct request. The default summarizes the small
  assessment fixture's counter; the representative trial requests state behavior
  of Cockatiel's circuit-breaker-policy module.
- `destinationOperations`: additional declared operations. `repertoire` supplies
  their `{ operation, implementation }` bindings. The reusable realistic declarations
  are in `scripts/book-organization/representative-repertoire.json`; set
  `destinationOperations` to that object and add each key to `repertoire` with
  `implementation: "stub"` for the trial.
- `existingPages`: optional valid inquiry requests registered mechanically before
  the first stage. Omit this for a fresh-map survey.
- `situationNeed`: the identity-bearing organizing need. The default asks for suitable
  tags and broader or contrasting context without naming expected destinations.

Opening creates no inference. Each stage captures its request, map before/after,
result, host work and exact accepted uses. Ordinary repeat calls assert reuse without
provider requests. Final question discovery follows all continuation pages. Each
new execution opens a separate conversation. Inspect `<stage>-nested.json`
for exact independent answer and partial-item support, including reused
answers. Compare the stage's attributed work with acquired inputs to distinguish
an execution report from a delivered finding. The archive groups startup by
attempt. The trial request cap counts calls across all attempts in addition to
the application's per-request and individual limits. Raw exchanges, inputs and attempts are
recorded for audit, including rejected submissions and failed stage outputs; the
runner stops on an unsuccessful stage. Outputs contain machine-facing source
support and are not automatically suitable human presentations.

Use a dedicated project checkout. Finish dependency installation before opening;
do not edit the project or its repository inputs during the Session. For repeatable
basis capture, record the Git revision, tracked-file hashes, working-tree state,
TypeScript configuration and installed dependency lock before and after. Changing
an input invalidates the Session; it cannot be resumed from serialized references.

## Direct account trial

Run `node scripts/book-organization/run-account-trial.mjs /absolute/spec.json`.
It uses the same required specification fields. The `architecture` stage runs
Architectural Survey. Optional `architectureModule` selects one captured module.
The `focus` and `node` stages run Organizing Focus and Node Characterization
on their supplied first answers. Two prospective page questions, two provisional
tag definitions, one assignment and a tentative broader-than relationship form
the controlled initial map. The `focus-again` and `node-again` stages reassess
the same inquiries after the first pair of independent executions. With
`cancellationPage: true`, a third prospective page asks specifically about
cancellation and signal ownership. The node trial characterizes that page. An optional `focusBrief` supplies the
initial organizing concern when testing a specific editorial objective.
With `alternativePlacement: true`, a second standing characterization selects a
State assignment for the same node. Compare the exact membership of later answers
with both alternatives and check any explicit displacements. For a controlled
two-audience comparison, `placementContext` may supply `stateDefinition`
and the initial `primary` and `alternative` Node Characterization bodies.
The archived spec preserves these editorial inputs separately from the hosted
investigator’s actual submission.
The `organizer` stage requests an independent project Architectural Survey,
inspects the result and supplies Book work only. Use the organizing runner
to exercise the actual Book Survey and Page Situation operations. The
`legacy` stage exercises module functionality.

The account runner retains questions, exact contributions, outcomes, fulfillments
and program evidence. Check outcomes and semantic adequacy independently: the
runner records even a failed or unfulfilled attempt. Both live clients hold one
exclusive request-budget lease, so runs sharing a budget execute sequentially.

## Human-facing trial output

`scripts/book-organization/render.mjs` arranges supplied retained maps and accounts
as HTML. It performs no discovery or source acquisition. The Presentation preserves
alternative assertions, qualifications, grounds and reconsideration, distinguishes
prospective and stub answers, and marks unsupported content with a representation
limit. Source bodies are excluded. Its exposed-field inventory supports a semantic
audit of actual prose, including descriptions, grounds, qualifications and diagnostics;
escaping markup alone does not establish that prose is intelligible without source
literacy. A trial must assess that boundary and its semantic quality before publishing
the readable result. This is not replacement research observation or feedback tooling.

Shared producing-account qualifications appear once with links from their uses.
Their whole-account scope may differ from an individual organizing assertion;
item/declaration qualifications and grounds remain local. Captured reconsideration
status stays beside each capture and is not deduplicated with the shared qualification.

After a run completes, archive and render it with
`node scripts/book-organization/archive-trial.mjs raw-directory artifact-directory basis.json`.
The optional fourth argument is a plain-text implementing-agent assessment, shown
separately from the retained answers. The basis file records the repository, commit
and tracked-file hashes. The archive preserves actual provider versions, requests,
tool calls, unavailable/invalid responses, work reports, captured maps, exact answer
support and accepted account content. It excludes credentials and encrypted reasoning.
Mechanical ledger records unrelated to the selected direct-account support are
explicitly omitted; the archive cannot restore a Session. `presentation-basis.json`
preserves the captured navigation labels used in rendering. `exposed-fields.json`
records the emitted prose for audit. The real state answer uses the established
qualified diagram Presentation, producing a separate SVG and text rendering.

The [integrated Cockatiel assessment](../records/validation/book-organization/m5-integrated.md)
includes the initial semantic failure, corrected run, costs, maps and direct accounts.

See the [capability reference](capability-reference.md#direct-book-organizing) and
[implemented architecture](architecture/book-organization.md) for runtime boundaries.

The [focused integration report](../records/validation/focused-book-organization/m6-integrated.md)
links the subsequent survey, situation and direct reassessment archives, along
with their request counts, limitations and client checks.

The [nested investigations assessment](../records/validation/nested-investigations/README.md)
traces both organizers from the request report to separately acquired
findings and subsequent Book work. Its [procedure](../records/validation/nested-investigations/method.md)
covers the three-stub sequence, oversized prior, reader probes and direct
account client. Use the [selected captures](../records/validation/nested-investigations/samples.json)
to compare what an organizer received with what it published.
