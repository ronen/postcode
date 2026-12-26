# Investigation lifecycle and outcomes

Status: partially superseded
Decided: 2026-12-21
Arising from: [Independent architectural authorship and nested investigations](../plans/nested-investigations.md)
Scope: Terminology for investigative work, continuing identities, execution and request reporting
Superseded in part:

- [Investigation and Inquiry](#identity), inquiry registration, focus identity and authority to supply answers for another inquiry, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#maintenance).
- [Request and execution](#outcomes) and [Reading earlier decisions](#reading), intermediate judgments surviving failure and the example of answering another inquiry in the same execution, by [Executing and publishing assessments](assessment-execution.md#execution).

Supersedes:

- [Identified things and inquiry results](common-analysis-contributions.md#identified-things-and-inquiry-results), the separate Query result definition and its relation to invocation history, by [Investigation and Inquiry](#identity).
- [Production and execution](common-analysis-contributions.md#production-and-execution), the definition of Investigation as the activity and the unscoped use of evaluation outcome for one run, by [Request and execution](#outcomes).
- [Distinguish claim content, evidence, qualification, and evaluation](initial-core-concepts-decisions.md#distinguish-claim-content-evidence-qualification-and-evaluation), only the unspecialized names for the attempt to materialize requested information and its outcome, by [Request and execution](#outcomes).

## Why these distinctions matter

[Core concepts](../core-concepts.md#investigator) previously defined an
investigation as an inquiry. [Production and execution](common-analysis-contributions.md#production-and-execution)
defined it as the activity of obtaining qualified information. Several
runs can address one question. One run can answer several questions.
Several runs, or none, can serve a single request. A single success flag or an identity allocated
per dialog would lose those distinctions.

<a id="identity"></a>
## Investigation and Inquiry

Use **Investigation** for the reusable procedure. Its contract specifies
what it can do, including its audience and how to determine Domain.
An **Inquiry** is a continuing identified application of that procedure.
It includes the informand retaining its answers. The contract can fix
Domain or derive it from subjects. Resolve Domain for the particular
inquiry. Discover inquiries by Investigation, even when another producer
supplied an answer. A book node represents one such inquiry.

Fold **Query result** into **Inquiry**. They name one continuing identity.
Preserve ordinary identity by operation, effective subjects, parameters, selected context
and result requirements, including exact selections where applicable.
Preserve explicit establishment and identity reuse. Two Organizing Focus
inquiries with identical briefs can be distinct. Revising a brief preserves
the established inquiry.

An inquiry persists even when its answers attribute is empty. Each answer
designation is a qualified entry selecting exact material. Several can
stand together. Keep individual entry standing, displacement, grounds,
membership, original production and exact history. The inquiry, each
designation and a captured Projection remain distinct.

Preserve [establishment and retry semantics](inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment)
and [inquiry attributes](attributes-and-entries.md#inquiry-and-book-attributes).
An invocation records a particular request context. Reuse need not
create one. An explicit fresh execution has its own invocation without
changing identity. Nothing here requires a new retained object.

<a id="outcomes"></a>
## Request and execution

| Term | Meaning |
| --- | --- |
| Investigation | A reusable procedure for answering a kind of question. Its contract specifies its capabilities and classification rules. |
| Inquiry | A continuing identified application of an Investigation. It includes the informand retaining the inquiry's answers. |
| Request Evaluation | PostCode's attempt to obtain requested information through applicable analyses, reuse and executions, including subsidiary work. |
| Request Evaluation Outcome | What happened overall, including applicability, availability, materialization, resource use and reasons for stopping or failure. |
| Inquiry Execution | One run of an Investigation addressing an Inquiry. |
| Inquiry Execution Outcome | What happened in that run, distinct from the overall outcome, the standing of any answer and the truth of its claims. |

Use Evaluation and Execution where the scope is clear. *Investigation
operation* can clarify the procedural meaning on introduction. Ordinary
prose can also use *investigation* for the investigative work performed.
An investigating agent conducts a dialog. A producer supplies contributions
for acceptance. An execution can produce zero or more immutable investigrams.
Earlier accepted submissions can outlive an unsuccessful execution.

Architectural Survey is an Investigation. Its application to a particular
unordered subject set identifies an Inquiry under the applicable contract.
Running it twice for that inquiry gives two Inquiry Executions. Reusing an
outcome adds none. Book Survey and a newly executed Architectural Survey
have different execution outcomes in one Request Evaluation. A Node
Characterization answer supplied by that Book Survey has a distinct
inquiry and shares the Book Survey execution's publication history.

Preserve the distinction between resolving a request and evaluating it.
Resolution can itself require Evaluation to obtain qualified prerequisites.
Distinguish established emptiness from absence of a result and actual
production from its later use. Analysis content retains the guarantees
of the method that produced it.

A **nested request report** tells a waiting caller what happened to its
request within the one Request Evaluation. It can report refusal, reuse
or a new execution and its outcome. It is distinct from both the overall
Request Evaluation Outcome and the record of any one execution.

<a id="reading"></a>
## Reading earlier decisions

Use the following reading wherever the sense is clear, subject to each
record's supersession links.

- Read *investigation* as Investigation for a procedure or contract,
  Inquiry for an identified question and Inquiry Execution for a run.
  Read *Query result* as the stable identity of the Inquiry.
- Read *production* as the producer's work. Where it records a run for
  an inquiry, use the execution mapping above. Keep invocation history,
  actual producer and answered inquiry distinct.
- Read *evaluation* and *attempt* according to what the passage describes.
  The overall result of a request belongs to Request Evaluation.
  Inputs, submissions, usage and termination of a particular run belong
  to Inquiry Execution. Preserve diagnostics for work that never started.

For example, read the [inquiry row](attributes-and-entries.md#inquiry-and-book-attributes)
and [node identity](book-map-and-qualified-access.md#bookmapnode) as using
the same continuing Inquiry. The [registration scope](investigation-audience-and-domain.md#investigation-discovery)
contains inquiries for a named Investigation, each under its own resolved
Domain. A supplied answer has the publication history of the producing
execution. The [attempt reporting rules](investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning)
apply to the original run even when a later request reuses it. Retain
[initiation and parent attribution](research-question-driven-observation.md#investigation-attribution)
for work that informs resolution as well as work on a settled application.

An investigation context of Views and their lineage retains its
[existing meaning](../core-concepts.md#investigation-context). A reading
rule changes no permissions, obligations, retry policies or prerequisites.
Follow specific successor decisions for those changes. Report a remaining
ambiguity that affects behavior before relying on it.

<a id="mapping"></a>
## Implementation mapping and conformance

At `84794a6a` the [retained types](../../src/lib/contributions/model.ts)
and [outcome selection](../../src/lib/contributions/evaluation.ts) use
earlier names. Read those names by role.

| Existing representation | How to read it |
| --- | --- |
| `QueryResult` | The continuing inquiry's stable identity. Its origin links to the defining request. |
| `Invocation` | A particular request context in the inquiry's history. Registration can precede execution. A fresh invocation can address the same inquiry. |
| `Production` | A record of producer work, deliveries, submissions and outcome. For a run addressing an inquiry it records that execution. A configuration failure can be recorded without opening an agent. Mechanical production can lack a registered inquiry. |
| [`AttemptReport`](../../src/lib/investigation/contracts.ts) | Progress, termination, deliveries and usage for a particular agent dialog. Reuse creates no new dialog report. |
| Request reporting | Links the originating request, actual work, reuse and stops. It can account for refusal before execution without inventing a run. |

Preserve mechanical methods and actual producer boundaries. Keep
`needs-reconsideration` and current code names. Additional history for
reassessment and renames need separate work. Terminology alone establishes
no support for new execution paths. [Coordination](../plans/nested-investigations.md#coordination)
and [integration](../plans/nested-investigations.md#integration) reconcile
operational reporting and explanatory documentation and record any
remaining gaps.
