# Project Documentation

This directory contains the human-maintained application specification, governing core concepts and architectural constraints, plans, accepted decisions, supported-capability documentation, and descriptions of the implemented application. See the [repository documentation map](../README.md#documentation-map) for material elsewhere in the repository.

For supported questions and actions, begin with the [capability reference](capability-reference.md); for authentication commands, use the [CLI reference](cli-reference.md). Optional hosted inference has a separate [setup and transmission disclosure](hosted-investigation.md).

## Documentation Types

### Plans

[`plans/`](plans/) contains future-work plans explicitly approved by the human. Plans may evolve while approved or active and do not authorize implementation by themselves. Proposed plans and revisions remain under [`drafts/`](../drafts/) or in ignored underscore workspaces until approved.

The [CLI shell retirement plan](plans/cli-shell-retirement.md) coordinates removal
of the investigation CLI and preservation of direct application/validation access.
The [retirement decision](decisions/cli-shell-retirement.md#adoption) identifies the
conformance transition and the separately backlogged research-support gap.

The [focused book organization plan](plans/focused-book-organization.md) coordinates explicit inquiry establishment, contract-conforming answers with terminal partial-content retention, declared association dependencies and focused organizing assessments. It records conformance gaps and verification before the new guarantees can be advertised.

The [information model plan](plans/information-model.md) covers attribute structure, production authority, discovery and dependency tracking. The [integrated assessment](../records/validation/information-model/complete-system.md) describes discovery limits, the breadth of reconsideration warnings and the cost of the trials.

The [nested investigations plan](plans/nested-investigations.md) covers independent architectural authorship, evaluation requested by a running investigator and resource limits shared across the request. It includes the transition from organizer-authored architectural accounts.

The [retained judgments plan](plans/retained-judgments.md) covers maintenance, advisories, confirmation, renewal and the change to independently maintained Book organization. It identifies the [gaps before the coordinated switch](plans/retained-judgments.md#contracts) and the trials for explicit bottom-up reassessment. See the [integrated evaluation](../records/validation/retained-judgments/integrated-evaluation.md) for the live results, controlled comparisons and remaining gaps.

<a id="application-specification"></a>
### Application specification

[`app-specification.md`](app-specification.md) governs intended application behavior, UX, semantic contracts, and high-level architecture within the research foundation. It does not claim full implementation or authorize work. It is human-maintained: agents prepare changes only under explicit human direction during design or planning. Implementing agents report gaps or contradictions rather than changing it during implementation. Consequential changes require accepted decisions.

<a id="capability-reference"></a>
### Capability reference

[`capability-reference.md`](capability-reference.md) describes supported internal investigations and qualified content, their meanings, applicability, and limitations. The project status gives a concise overview and significant limits; this reference gives per-action meanings, applicability, and limitations. The CLI reference supplies authentication syntax and documents the retired investigation interface. It does not prioritize particular Lenses as architecture or turn research candidates into delivered capabilities.

<a id="core-concepts"></a>
### Core concepts

[`core-concepts.md`](core-concepts.md) states PostCode's governing cross-cutting architectural terminology and the relationships necessary to define it. It records what the terms mean now; accepted decision records preserve why the concepts were adopted or changed. Semantic changes require explicit human agreement and a corresponding accepted decision record.

### Architectural constraints

[`architectural-constraints.md`](architectural-constraints.md) states the current binding, cross-cutting rules that implementations must preserve. It provides a concise operational source for those rules; accepted decision records preserve why they were adopted or changed. Substantive changes require explicit human agreement and a corresponding accepted decision record.

<a id="architecture"></a>
### Architecture

Architecture documentation is a selective, descriptive map of how the current system works, not an exhaustive inventory of the implementation or a source of prescriptive requirements. It describes major boundaries, responsibilities, data flows, and operational constraints. Intended high-level responsibilities and guarantees belong in the application specification and governing architectural documents; scoped implementation proposals belong in plans and decisions. Neither belongs here as if already implemented.

[`architecture/README.md`](architecture/README.md) provides an overview of the implemented system and links to detailed architectural accounts. Follow the [architecture documentation guidance](../dev/workflow.md#descriptive-architecture) when maintaining these documents.

<a id="implementation-conventions"></a>
### Implementation conventions

[`implementation-conventions.md`](implementation-conventions.md) records repeatable application-level engineering practices within the application specification and governing architecture. These conventions may evolve with authorized implementation work, but cannot introduce consequential product behavior, conceptual semantics, architectural boundaries, guarantees, or lifecycle policy in place of an accepted decision or governing architectural constraint.

<a id="decisions"></a>
### Decisions

[`decisions/`](decisions/) preserves consequential choices explicitly accepted by the human, together with their context, rationale, and consequences. Accepted decisions are prescriptive and binding within their stated scope unless superseded; they authorize and explain substantive changes to the governing application specification, core concepts, and architectural constraints, while architecture documentation describes the resulting implemented shape.

### Backlog

[`backlog.md`](backlog.md) records worthwhile work and concerns that are not part of an active plan or authorized task. Backlog entries are candidates rather than commitments. Substantial entries should be promoted into plans before implementation.
