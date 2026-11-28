# Cockatiel: exploring the survey procedure

Status: planning exploration; non-governing
Date: 2026-11-27

Retained through [book-organization implementation](../docs/plans/book-organization.md)
to help assess which survey choices and architectural connections the implemented organizer
finds or misses. Revisit this note when the plan concludes. Its provisional contracts and
open choices record the exploration; the accepted decisions linked from the plan govern implementation.

This is a manual, meta-level exploration of what an organizing survey would find and
need to do. It is not an evaluation of autonomous discovery, an implemented ORGANIZE
trial, or a claim that the suggested treatments have been generated. Prior Cockatiel
discussion helps identify useful questions and contrasts for this exercise.

The question is how a bounded survey could acquire enough architectural understanding
to recommend and organize named investigations, leaving useful qualified accounts
without preparing every reader-facing treatment.

## Basis and inspection boundary

Source: [Cockatiel at 80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e](https://github.com/connor4312/cockatiel/tree/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e),
the revision identified by the earlier PostCode trials. A new disposable checkout was
used; all 53 file hashes in the Cockatiel entry of the
[retained manifest](../records/validation/module-investigation/pass-05/manifest.json)
matched. No dependencies were installed and no Cockatiel code or tests were executed.
These observations are source-reading interpretations and documentary assertions,
not runtime observations or mechanically established PostCode accounts.

The filesystem listing contained 49 TypeScript files under `src`, including 20 test
files and one benchmark. This is a filesystem count, not a compiler-established project
population. The configuration and package metadata were read, but TypeScript program
construction was not performed. Documentation and package metadata are contextual
artifacts, not automatically part of a module population.

The scan covered package/configuration information, the source inventory and public
entry, README opening/example/interface/wrapping passages and headings, selected Policy
contracts/factories/composition, complete BulkheadPolicy and Executor files, retry's
execution body, breaker fields/initialization/execution and half-open admission, and
backoff/breaker interfaces. Other policy implementations were inspected only through
imports; test inspection was limited to a search identifying relevant wrapping cases.
No behavioral conclusions below rest on those test names. Full breaker transitions,
timeout/fallback behavior, strategy implementations, and cancellation edge cases were
left for further work.

## What the inspection sequence teaches us

| Step and organizing need | Material inspected | What it contributes; what it cannot establish |
| --- | --- | --- |
| Establish the subject and likely public concerns | Configuration, package metadata, source inventory, public exports, README opening and headings | A library purpose asserted by its documentation; identifiable policies, strategy families, events and errors; leads beyond the familiar breaker. The entry module is not itself an explanatory project overview. |
| Understand the common application boundary | Policy interface, factory and wrapping implementation, README usage example | A concrete basis for an account of application-supplied work and policy instances. The directory hierarchy alone would not reveal this interaction. |
| Follow one implementation and a meaningful contrast | Bulkhead execution/queue, retry execution, breaker admission | Evidence about instance state, per-call progress, admission and execution. Similar public interfaces do not imply the same mechanism. |
| Follow a shared collaborator only far enough to understand its role | Executor implementation | It classifies supplied work's outcomes and emits events on the inspected invocation path. An import or member of this type does not establish that every policy executes work through it. |
| Check additional leads against their actual contracts | Backoff and breaker interfaces; retry and breaker uses | Delay selection and failure-threshold decisions are distinct supporting concerns. There is enough basis to register some future investigations without studying every strategy implementation. |
| Stop with an explicit remaining-work list | No further source acquisition | Enough material to illustrate survey accounts, prospective treatments and cross-cutting relationships. No claim of complete architectural coverage or a settled universal stopping rule. |

This suggests selecting the next inspection by the organizing uncertainty it could
resolve. A second implementation can be useful because it tests a proposed generalization,
not merely because it is next in a module list. The inventory and hierarchy help keep
track of unexamined areas, while contracts and interactions supply other paths.

## Architectural findings worth retaining

The identifiers below label proposed survey content in this note. They are not actual
investigram identifiers or registered PostCode subjects.

### S1: Application-supplied work through policy instances

The common policy contract accepts work supplied by the caller and returns its eventual
outcome. The wrapping implementation composes policy instances around that supplied work.
The README's example creates policies outside its request handler and supplies work on
each request. Together these provide a bounded architectural account of the library/application
boundary. The example illustrates one usage arrangement, not every application using Cockatiel.

Basis: [Policy contract](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/Policy.ts#L60-L102),
[wrapping implementation](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/Policy.ts#L383-L400),
[documented usage](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/readme.md#L13-L46).

Candidate Entity associations: the policy-contract/composition module and the inspected
participating policy modules, under a meaningful interaction or usage role. Precise
roles and whether finer interface/function Entities are supported remain design choices.
This is not a book tag assignment.

### S2: Instance-wide coordination differs from per-call progress

Bulkhead holds its active count and waiting queue on the instance; queued entries retain
the supplied work and the means to settle each caller's outcome. Circuit breaker holds
its current circuit state on the instance and uses it when deciding whether to execute,
reject, or wait for a recovery decision. Retry's inspected execution body keeps its
attempt count and progressing backoff within that call. This contrast supports useful
questions about shared state without asserting that every policy has the same sharing model.

Basis: [BulkheadPolicy](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/BulkheadPolicy.ts#L9-L110),
[breaker instance state](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L115-L125),
[breaker execution](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L255-L342),
[retry execution](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/RetryPolicy.ts#L101-L134).

Candidate Entity associations: the three policy modules, with explicit referents and
separately selectable findings so later consumers can acquire the relevant part.
This is not a complete state model or an assessment of every concurrent interleaving.

### S3: A shared helper does not imply a universal execution path

Retry and the inspected breaker paths invoke ExecuteWrapper, which applies configured
outcome filters. Bulkhead has an executor member and exposes its event listeners, but
its inspected execution path invokes the supplied work directly. This is a concrete
reason to check uses rather than infer runtime responsibilities from an import graph.
It does not establish a complete event contract or a diagnosed library defect.

Basis: the execution sources above and
[ExecuteWrapper](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/common/Executor.ts#L30-L78).

Candidate Entity associations: Executor and the inspected policies, with a qualification
restricting the observation to those paths. Outcome classification can warrant its own
treatment without becoming an ancestor of every policy treatment.

### S4: Supporting strategies cross policy boundaries

Retry uses backoff to choose delays between attempts; circuit breaker accepts a constant
or supplied backoff factory for recovery timing. The separate breaker contract reports
success/failure to decide whether the circuit should open. These are distinct questions:
how to choose a delay, and how to decide that failures warrant opening. The survey can
recognize the distinction from the contracts and their consumers without answering how
each concrete strategy works.

Basis: [backoff contract](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/backoff/Backoff.ts),
[breaker contract](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/breaker/Breaker.ts),
[breaker initialization](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L176-L211),
and retry execution above.

## From findings to prospective treatments

These are intended registrations under the proposed repertoire, not claims that the
current application supports every operation or subject. Reader labels below paraphrase
named inquiries; they are not arbitrary questions substituted for those inquiries.

| Named investigation and subject | Possible reader label | What can justify registration before evaluating it |
| --- | --- | --- |
| `entity-overview` of the configured project | Cockatiel and its main concerns | Declared purpose and the exported policy/strategy families. Project-subject support must be implemented. |
| `entity-overview` of Policy, BulkheadPolicy, CircuitBreakerPolicy, RetryPolicy, Backoff, or Breaker modules | Overview of the selected subject | Public contracts and the bounded source observations establish useful identifiable subjects. These are separate destinations, not a requirement to evaluate every one during the survey. |
| `architecture-concept` with state-behavior for BulkheadPolicy or CircuitBreakerPolicy | Admission and state-dependent behavior | S2 identifies state bearers and consequences worth pursuing. The proposed concept-family mapping remains to be implemented; existing state-behavior is a starting capability. |
| `explain` of S1 | How application work passes through policies | The selected account identifies an interaction spanning several modules; a single module overview need not carry the whole treatment. |
| `explain` of S2 | What is shared between policy calls | The selected contrast supplies the architectural subject, rather than just a free-prose request. Further explanation must preserve its sampled scope. |
| `explain` of S3 or S4 | Outcome classification, or the distinct supporting strategies | Retained findings can provide subjects for narrower treatments without inventing another named inquiry. These are optional candidates, not a commitment to author all of them. |

Timeout and fallback remain legitimate overview candidates from their exported identity
and documented purpose, with weaker survey coverage recorded. Registering them does not
establish detailed knowledge of their behavior. The scan does not establish which
architectural concepts beyond state-behavior must be implemented for the initial trial.

## Organizing choices the procedure must be able to express

An organizer could propose shared tags such as application interaction, execution
admission, shared state, or delay strategies. Their descriptions and assignments would
be qualified organizing judgments. These examples are not an adopted tag vocabulary.

S1 gives a reason to try a common context destination from both breaker and bulkhead:
each receives application-supplied work through the policy contract. S2 offers a different
perspective about coordination among calls. Those grounds do not establish that every
prospective explanation is broader than every local treatment, or that two destinations
with a shared tag must be linked. Exact broader-than assertions should state the aspect
in which the broader treatment helps. Some useful connections may instead be related
treatments, and the initial relationship repertoire remains a design choice.

The survey inquiries producing S1–S4 could have internal nodes so future organizing work
can rediscover their accounts. Their questions/subjects still need explicit contracts;
this experiment does not choose one generic survey operation or one operation per finding.
An internal-node link remains distinct from a reader-facing broader-context link and from
evidence supporting an architectural claim.

## Candidate survey procedure

1. Establish project scope, available module/organization information, and qualified
   contextual artifacts such as declared purpose and public usage. Do not require a
   completed entity-overview as the entry point.
2. Maintain a bounded list of leads. For each proposed acquisition, identify the
   organizing uncertainty it may resolve: a public concern, an important relationship,
   a possible generalization, or a missing region of the current account.
3. Acquire retained accounts or inspect appropriate source/mechanical evidence. Follow
   relationships across modules when the question demands it. Use a contrasting case
   where a proposed shared account would otherwise rest on one implementation.
4. Retain substantive architectural findings with their scope, basis and referents;
   associate them with relevant Entities. Separately record the organizing uses of
   those findings, including prospective nodes, tags and relationship grounds.
5. Register supported named investigations when there is enough basis to recommend
   them. Additional work during surveying should earn its cost by improving the
   organization, not merely by completing a destination's future answer.
6. Stop with a qualified map, retained accounts and explicit remaining leads. Record
   whether useful organizing context was obtained, further work had low expected value,
   or a bound interrupted unresolved work. Bound all iterations, including reused or
   unproductive acquisitions. Exact thresholds remain to be designed.

The manual scan illustrates why a procedure needs these choices; it does not validate
the proposed loop or select its budgets. A later bottom-up request could reuse S1 and S2
and inspect a more specific gap. That request was not run here.

## Design implications and remaining questions

- Module population, public exports/documentation and selective relationship inspection
  were useful inputs. This pass found no necessity to implement dependency-landscape
  first; it did not compare starting accounts or prove the landscape unnecessary.
- A literal per-module survey report would split S1 and S2 awkwardly. Survey subjects
  or outputs need room for relationships and multi-subject accounts, even if acquisition
  starts from individual modules.
- Retained content provides concrete explain subjects for cross-cutting treatments.
  This supports trying the named repertoire before adding free-prose questions; no
  generated reader-facing explanations were assessed here.
- The most useful next design choice is the **survey's inquiry contract**: what its
  subjects can be and what it should return about responsibilities, relationships and
  further leads. Its output need not be a polished overview or a mandatory fixed list
  of architectural aspects.
- We still need an actual configured-project acquisition path, bounded coordinator,
  qualified survey/organization production, registration, and live retained trials.
  This planning note is not a substitute for those implementation deliverables.

## Comparison with retained PostCode mechanical deliveries

The human asked whether recorded mechanical results for Cockatiel would have changed
the scan, what they cost, and whether their Entity identities would still be useful
even if the investigative choices stayed the same.

The [pass-05 Cockatiel exchanges](../records/validation/module-investigation/pass-05/cockatiel-m5/exchanges.jsonl)
retain actual mechanical tool deliveries alongside source and interpreted accounts.
They concern the same pinned Cockatiel source; the application/protocol predates the
common-contribution migration, so these are historical specimens of information, not
the current wire contract or reusable references for a new Session. The
[manifest](../records/validation/module-investigation/pass-05/manifest.json) gives the basis.
These are selected deliveries from an Executor-led investigation, not a complete
initial survey output or full-project graph examined in this comparison.

Inspection of tool responses found module identification, effective exports and symbol
references, group containment and module placement, source/documentation artifact
references, and incoming/outgoing dependency findings with supporting occurrences.
The second JSONL exchange contains the initial batch of inspect, prior-investigation,
exports, dependencies and dependents results. Across the archive, the agent also
requested source and membership information. No model reasoning was used as evidence
for this comparison.

Concrete differences from the manual scan:

- Executor's incoming dependencies identify its policy consumers and its test module.
  This would replace the manual import search and help select a contrasting consumer;
  it does not show whether a particular method is called along the execution path.
- Executor's outgoing dependencies identify Policy and Event. This would provide
  direct navigation references for following the supporting contracts and collaborator.
- Effective export results identify ExecuteWrapper, FailureOrSuccess and returnOrThrow,
  with symbol identities and type/value roles. These would replace part of the manual
  declaration scan and clarify selectable subjects, not explain their behavior.
- Placement information connects the subject to `common`, `src` and the root, with
  documentation artifact references. This would replace reconstructing containment
  from paths, while still requiring judgment about which documentation applies.

The retrospective assessment is that these results would probably change acquisition
and navigation more than the principal survey questions. Direct source reads are still
needed for the sampled runtime-path and state-scope interpretations. This comparison
does not demonstrate that the same map would result from a mechanical-first survey.

Current code confirms a separate integration benefit. `recordModuleEvaluation` calls
`contributeModuleFindings`, which establishes common module Entities and their qualified
identification associations using provider-native identity. Organization and symbol
findings have corresponding mappings. Existing evidence tools take exact subject
references: source acquisition uses a module or organization-artifact reference rather
than unrestricted paths. The manual shell scan bypassed that boundary. An agent should
reuse these Entities for associations and node subjects instead of inventing another
module Entity from a matching filename. Historical Session references cannot simply
be imported into a fresh run.

No isolated, representative current Cockatiel timing was established by the inspected
archive. Mechanical does not mean cost-free, but it also does not mean another hosted
agent investigation. Current evaluation separates basic discovery from requested
expansions and dependency evaluation, and has reuse paths. The historical
[M3 measurement](../records/validation/structured-architectural-accounts/m3-mechanical-measurement.md)
distinguishes discovery from much more expensive expanded answer construction on a
741-module PostCode workload; its timings must not be treated as current Cockatiel costs.

Candidate planning direction: establish/reuse the minimal qualified module population
needed for identity and bounded navigation; let the survey acquire exports, organization,
dependencies and captured source as useful. Avoid assuming that it must render or receive
all expanded mechanical answers first. Minimal discovery, incremental richer analysis,
and agent-facing delivery each have costs to measure if they materially affect the plan.
This is a recommendation, not an agreed initial payload or performance guarantee.
