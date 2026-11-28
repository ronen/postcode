# Proposed revisions to docs/backlog.md

Add the following entries under “Candidates”. Dates record drafting; update them if promotion uses another date.

<a id="audit-retained-content-client-access"></a>
## Audit retained-content client access

Added: 2026-11-28
Origin: [Book-map client access](decisions/book-map-and-qualified-access.md#adoption-and-conformance)
Area: application boundary, retained-content inspection

Assess all existing client-returned objects that comprise or contain retained content against the non-mutating access principle. Conformance is currently unknown. Identify supported ways to inspect identities, content, qualifications and applicable status without navigating ledger/storage internals; distinguish exact snapshots from explicit current-state lookup. Reconcile gaps while preserving existing qualified-answer and reference-lifetime guarantees.

The book-organization plan supplies conforming APIs for its new objects and map results; it does not perform this broader audit. Scope remediation from the assessed implementation rather than presupposing a facade for every internal type. Do not interpret adoption of the principle as a claim that existing APIs already satisfy it.

<a id="reconsider-book-organization"></a>
## Execute reconsideration and reassess book organization

Added: 2026-11-28
Origin: [Book account investigations](decisions/book-organizing-investigations.md#book-account-investigations)
Area: retained accounts, organizing policy, revision

The existing needs-reconsideration mechanism reports causes and does not execute investigations. Book account investigations are independently implemented and validated, but their expected operational use awaits a mechanism for performing reconsideration. Design the initiation, attribution, resource controls, selection of affected questions and handling of retained alternatives before automating execution.

Coordinate this work with [Reassess contributions and clear specific reconsideration causes](#reconsider-investigrams-after-context-corrections), which owns general reassessment, cause-clearing and initiation policy. This entry adds the book-specific selection and revision of organizing accounts, assignments and relationships rather than a separate reconsideration mechanism.

Assess when revised organizing rationale warrants reassigning tags or revising relationships on existing nodes. This is distinct from merely producing a new rationale account, and subject overlap alone does not establish dependency. Preserve qualified grounds, exact history, unresolved alternatives and visible partiality; rerunning an inquiry must not silently clear concerns or imply that the whole map has been repaired.

<a id="page-map-connectivity"></a>
## Assess page-map connectivity after omitting AccountNodes

Added: 2026-11-28
Origin: [Book-map Lens](decisions/book-map-and-qualified-access.md#book-map-lens)
Area: book navigation, client map usefulness

The client book-map Lens omits AccountNodes and relationships to them. Determine through use whether this leaves substantive gaps in the page map. This assessment and any remedy are deferred beyond the book-organization plan.

Candidate remedies include organizer-authored bridging relationships, a separately derived map or explicitly synthetic navigation links. Assess whether any is needed before choosing a mechanism. Preserve the distinction between a grounded relationship assertion and a convenient path for navigation: the existing Lens does not infer PageNode relationships from paths through omitted nodes.

<a id="book-presentation-extensions"></a>
## Explore book explanations and reading arrangements

Added: 2026-11-28
Origin: book-organization design
Area: human-facing book navigation and presentation

Possible extensions include “About this book” explanations of rationale; investigation-backed chapters, introductions and tables of contents; and concern-specific arrangements selected through organizing and architectural tags. An identified tag meaning “about book organization” could make rationale and explanatory pages discoverable without requiring every architectural destination to carry that tag. An available human-facing investigation could explain an agent-facing account without merging their node identities.

Candidate relationships include prerequisite knowledge and suggested prior reading, preserving their different meanings and audience assumptions. An explain-together investigation, if later provided, might help compare organizing perspectives; its usefulness remains to be established. These are speculative capabilities, not required completions of the organizing mechanism.

<a id="multiple-and-joint-books"></a>
## Explore independent and joint books

Added: 2026-11-28
Origin: book-organization design
Area: Session/project scope and book identity

Consider multiple independent books for independent projects, and separately a joint book sourced by multiple projects—for example to explain how one uses another. The current application has one configured project and one book per Session. Independent books and joint evidence handling require separate scope, identity and continuity design; this candidate does not broaden current Session guarantees.

Coordinate with [Investigate multi-project repositories](#investigate-multi-project-repositories), which concerns discovering and investigating interrelated project populations and their evidence. This entry concerns independent versus joint book organization over such populations; multiple independent books need not belong to one repository. Design shared project/evidence scope together.
