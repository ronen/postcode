# Decisions

Decision records preserve consequential accepted choices and the reasoning available when those choices were made. They complement the human-maintained [application specification](../app-specification.md), governing [core concepts](../core-concepts.md), [architectural constraints](../architectural-constraints.md), and descriptive architecture documentation rather than replacing them. Do not create a decision record until the decision has been accepted; keep unresolved choices in drafts or discussion.

A decision is accepted only through explicit human agreement. Agents may develop and evaluate alternatives in drafts or discussion, but must not accept a decision themselves. An accepted decision must conform to governing foundation material, the application specification, core concepts, and architectural constraints unless it explicitly changes an affected governing document through the process below. A choice that conflicts with foundation material requires an explicitly authorized foundation revision before it can be accepted. Within its stated scope, an accepted decision is prescriptive and binding on subsequent work until it is superseded.

Use descriptive, unnumbered filenames, such as `keep-analysis-core-independent-of-desktop-ui.md` or `initial-product-slice-architecture.md`. Store decisions globally by subject rather than nesting them under the plan or task where they arose.

A record may contain one decision or a coherent set of related decisions that share context and scope and were evaluated and accepted together. Do not split such a set merely to make each file appear atomic, and do not bundle unrelated choices merely because they arose during the same plan. Give each decision in a bundled record its own unique, descriptive heading. Once accepted, preserve those headings so they remain stable link targets for later supersession.

## When to Record a Decision

Create a record when a choice:

- has meaningful and durable consequences;
- constrains future implementation or operation;
- establishes or changes an important boundary or contract;
- selects among credible alternatives likely to be reconsidered later.

Routine implementation choices do not require decision records.

<a id="governing-document-changes"></a>
## Governing-document changes

[`docs/core-concepts.md`](../core-concepts.md) records the governing current cross-cutting architectural terminology, and [`docs/architectural-constraints.md`](../architectural-constraints.md) records the governing current cross-cutting rules. Decision records preserve why either was adopted or changed. Every semantic change to the core concepts and every substantive change to the architectural constraints requires explicit human agreement and a corresponding accepted decision record. Update the affected governing document and decision log in the same commit so the current statement and its history do not diverge.

Follow the [development workflow](../../dev/workflow.md#documentation) when changing either governing document. If a governing document and an accepted decision disagree, report the inconsistency rather than silently deciding which source to follow.

The human-maintained [application specification](../app-specification.md) governs intended application behavior and high-level design. Agents prepare its changes only under explicit human direction during design or planning; implementing agents report gaps and contradictions. Consequential changes require accepted decisions and coordinated updates to affected governing documents. A narrower research foundation does not by itself withdraw local application requirements.

## Lifecycle

Each record begins with metadata in this form:

```text
Status: accepted
Decided: YYYY-MM-DD
Arising from:
Scope:
```

Add `Supersedes`, `Superseded in part`, or `Superseded by` only when the field has a value. Do not include empty supersession fields.

Allowed statuses are:

- `accepted` — the currently adopted decision;
- `partially superseded` — one or more identified decisions in the record have been superseded while the remainder stay accepted;
- `superseded` — replaced by a linked later decision.

`Arising from` identifies durable project context, such as an approved plan, task, experiment, or incident. It may also describe a human discussion even when no durable source exists. Do not link to a draft artifact. When a plan and related decisions are promoted together, link the decisions to the approved plan; Git history preserves their shared drafting provenance. `Scope` says where the decision applies, not where it was discussed.

Once accepted, preserve the record as historical evidence. A later reversal gets a new decision record. Link the records through `Supersedes` and `Superseded by`, and update the earlier record's status without rewriting its original context or rationale.

Supersession may be many-to-many. A later record may supersede one or more complete records, specific headed decisions from one or more bundled records, or any combination of them. Under its `Supersedes` field, list every earlier record or specific heading it replaces.

When a later record supersedes only part of a bundled record, set the earlier record's status to `partially superseded`. Under `Superseded in part`, identify each affected decision by its heading and link to the relevant replacement record or heading. Every affected earlier record must point forward through `Superseded by` or `Superseded in part`, and the replacement record must point back through `Supersedes`. Status alone is not sufficient: the mappings must make clear which decisions remain accepted and what replaced each superseded decision.

When the last remaining accepted decision in a partially superseded record is later superseded, change the record's status to `superseded` and retain the complete forward mappings for all of its decisions.

This directory's `README.md` is also the entry point for decisions. Once decision records exist, maintain a concise list of currently accepted decisions here, linking to their records without duplicating their contents.

## Reading earlier decisions

Use the [lifecycle reading rules](investigation-lifecycle-and-outcomes.md#reading) for earlier uses of investigation, Query result, production, evaluation and attempt. Follow the scoped supersession links for changes in definitions, permissions and obligations.

## Accepted decisions

- [Maintenance of attributes and answers](retained-attribute-maintenance.md)
- [Reassessment advisories](reassessment-advisories.md)
- [Evidence and guidance in investigations](evidence-and-guidance.md)
- [Inquiry settlement and equivalent renewal](inquiry-settlement.md)
- [Executing and publishing assessments](assessment-execution.md)
- [Maintenance of Book organization](book-organization-maintenance.md)

- [Investigation lifecycle and outcomes](investigation-lifecycle-and-outcomes.md) — partially superseded, including registration, authorship and publication.
- [Independent architectural authorship](independent-architectural-authorship.md) — partially superseded, including authority, evaluation routes, placement and communication.
- [Authority to introduce Entities](entity-introduction-authority.md)
- [Nested evaluation and acquisition](nested-evaluation-and-acquisition.md) — partially superseded, including ordering, nested reporting, reuse and resumption.
- [Shared request budgets and stopping](shared-request-budgets-and-stopping.md) — partially superseded, including dispatch, interim publication, stopping and reuse.

- [Dependency recognition coverage by module and method](dependency-recognition-coverage.md)

- [Attributes and qualified entries](attributes-and-entries.md) — partially superseded, including attribute responsibility, standing and Book ownership.
- [Attribute discovery and qualified acquisition](attribute-acquisition.md) — partially superseded, including catalogues, assessment selection, startup and delivery roles.
- [Publication inputs and causes for reconsideration](publication-dependencies.md) — partially superseded, including supporting inputs, scope, timing examples and renewal.

- [Inquiry establishment and contract-conforming answers](inquiry-establishment-and-answer-acceptance.md) — partially superseded, including registration, publication and incomplete assessment.
- [Declared association dependencies and answer membership](declared-association-dependencies.md) — partially superseded, including current use and tag-definition selection.
- [Focused book organization investigations](focused-book-organization.md) — partially superseded, including focus identity, independent execution and placement.

- [Book map objects and qualified access](book-map-and-qualified-access.md) — partially superseded, including relationships, map access, discovery and organizing help.
- [Book organizing and account investigations](book-organizing-investigations.md) — partially superseded, including organizing contracts, authority, startup and publication.
- [Survey-answer authority and reuse of existing map pages](book-organizing-authority.md) — partially superseded, including coverage, prerequisites and page editing.
- [Investigation audience, domain and discovery](investigation-audience-and-domain.md) — partially superseded, including classification, discovery and evidence eligibility.

- [Share terminal finalization for Session invalidation and abort](terminal-session-invalidation.md)
- [Retire the investigation CLI while preserving the application](cli-shell-retirement.md) — partially superseded only as to the abort-only scope of terminal finalization.
- [Execution ownership and cancellation](execution-ownership-and-cancellation.md) — partially superseded; resource ownership and unaffected acquisition/validation obligations remain.
- [Precise subject designations and unsuccessful lookup bindings](precise-subject-designations-and-lookup-bindings.md) — partially superseded; precise-ID validation remains while compact alias allocation/acceptance retires.
- [Common qualified analysis contributions](common-analysis-contributions.md) — partially superseded, including inquiry results, publication, access and provenance.
- [Association organization and actual exposure](association-organization-and-exposure.md) — partially superseded, including declarations, exposure, reassessment and disagreement handling.
- [Qualified application answers over retained contributions](qualified-answers-over-contributions.md) — partially superseded, including answer selection, qualification and captured identity.
- [Separate investigation-attempt diagnostics from retained answers](investigation-attempts-and-answer-outcomes.md) — partially superseded, including declaration effects of incomplete assessments.
- [Structured architectural explanation and illustrations](structured-architectural-explanation.md) — partially superseded, including interpretations, guidance and diagram requirements.
- [Validate follow-up capability availability at invocation](follow-up-capability-validation.md)

- [Internal application API independent of interfaces](internal-application-api.md) — partially superseded; see the record’s heading mappings.

- [Research-question-driven observation](research-question-driven-observation.md) — partially superseded; see the record’s heading mappings.
- [Specialize in architectural investigation and retained understanding](specialized-architectural-investigation.md) — partially superseded; see the record’s heading mappings.
- [Human-facing architectural representations](human-facing-architectural-representations.md) — partially superseded; see the record’s heading mappings.
- [Separate research concepts from application specification](application-specification-boundaries.md) — partially superseded; see the record’s heading mappings.
- [Coordinate Views while preserving qualified results](coordinated-views-and-qualified-results.md) — partially superseded; see the record’s heading mappings.
- [Hosted authentication and billing routes](hosted-authentication-and-billing.md)
- [Private investigator reference transport](investigator-reference-transport.md)
- [Generated-output boundary resolution](generated-output-boundaries.md)
- [Graph kernel delegation](graph-kernel-delegation.md)
- [Investigator execution and evidence access](investigator-execution-and-evidence-access.md) — partially superseded; see the record’s heading mappings.
- [Reference lifetime disclosure](reference-lifetime-disclosure.md)
- [Transient analysis sessions](transient-analysis-sessions.md) — partially superseded; see the record’s heading mappings.
- [Initial core-concepts decisions](initial-core-concepts-decisions.md) — partially superseded; see the record’s heading mappings.
- [Identity, evidence, and observation constraints](adopt-identity-evidence-and-observation-constraints.md) — partially superseded; see the record’s heading mappings.
- [Qualification and evaluation constraints](adopt-qualification-and-evaluation-constraints.md)
- [Initial module inventory decisions](initial-module-inventory-decisions.md) — partially superseded; see the record’s heading mappings.
- [Initial projection architecture decisions](initial-projection-architecture-decisions.md) — partially superseded; see the record’s heading mappings.
- [Initial observation recording decisions](initial-observation-recording-decisions.md) — partially superseded; see the record’s heading mappings.
- [Repository organization slice decisions](repository-organization-decisions.md) — partially superseded; see the record’s heading mappings.
- [Module dependency structure decisions](module-dependency-structure-decisions.md) — partially superseded; see the record’s heading mappings.
- [Bounded CommonJS source evidence](bounded-commonjs-source-evidence-decision.md) (replaces the CommonJS decision in the preceding bundle)
- [Module composition property decision](module-composition-property-decision.md)
- [Dependency and organization integration decisions](dependency-organization-integration-decisions.md)
- [Subject-kind standard expansion decision](subject-kind-standard-expansion-decision.md)
- [Lens application, request outcomes and qualified answer identity](lens-application-and-request-outcomes.md) — partially superseded; see the record’s heading mappings.
- [Qualified construction under the request model](qualified-construction-under-the-request-model.md) — partially superseded; see the record’s heading mappings.
- [Unordered collection inspection and explicit embedded empty detail](unordered-collection-inspection.md)
- [Experimental structured outputs during early development](experimental-structured-outputs.md)

## Suggested Contents

The template below is suitable for a single decision.

```markdown
# Decision title

Status: accepted
Decided: YYYY-MM-DD
Arising from:
Scope:

## Context

## Decision

## Rationale

## Alternatives considered

## Consequences

## Follow-up
```

In a bundled record, keep shared context at file level and give each decision its own unique, descriptive `###` heading. Under that stable heading, record the decision, rationale, alternatives considered, and consequences for that decision. This keeps each choice understandable and independently addressable for later supersession. A genuinely bundle-wide alternative may instead be explained once in the shared context when its scope is clear.

Put follow-up under an individual decision when it applies only to that choice. Put shared follow-up after the complete `## Decisions` section when it applies across the bundle. Use both locations when needed, and omit either when there is no applicable follow-up.

For example, a bundled record uses this structure:

```markdown
## Context

## Decisions

### Initial interface

#### Decision

#### Rationale

#### Alternatives considered

#### Consequences

#### Follow-up

### Repository analysis boundary

#### Decision

#### Rationale

#### Alternatives considered

#### Consequences

## Follow-up
```

State uncertainty and tradeoffs directly. A decision record should make the choice understandable without relying on the conversation that produced it.
