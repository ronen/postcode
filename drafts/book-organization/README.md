# Book organization planning package

Draft revised after proposal-fidelity review, 2026-11-28. This package follows the reviewed [ORGANIZE proposal](../../notes/organize-proposal.md). It is non-governing and does not authorize implementation or promotion.

Start with the [implementation plan](plans/book-organization.md). The decisions preserve the detailed contracts so the plan can concentrate on delivery and verification:

| Decision | Responsibility |
| --- | --- |
| [Book map and qualified access](decisions/book-map-and-qualified-access.md) | Object identities, relationships, authority, discovery/exposure, client Lens and integration APIs |
| [Book organizing investigations](decisions/book-organizing-investigations.md) | The four questions, shared guidance, retained side effects, prerequisite, execution and injected repertoire |
| [Investigation audience and domain](decisions/investigation-audience-and-domain.md) | Classifications, access boundary and registered-question discovery |

Canonical revisions:

- [Application specification](app-specification-revisions.md)
- [Core concepts](core-concepts-revisions.md)
- [Architectural constraints](architectural-constraints-revisions.md)
- [Backlog](backlog-revisions.md)
- [Earlier association decision](decisions/association-organization-and-exposure-revisions.md) and [producer decision](decisions/common-analysis-contributions-revisions.md)
- [Decision index](decisions/README-revisions.md) and [plan index](plans/README-revisions.md)

<a id="review-attention"></a>
## Review attention

Audience and domain are declared on investigation contracts; retained content has domain classification. This does not add declarations to Lenses or producer mechanisms. The mechanical-Lens classification review item is closed, and no unresolved design annotations remain in the package.

Drafting exposed an interaction with the existing producer decision: it requires a fresh dialog per operation and excludes intermediate agentic submissions. The package supersedes only the exclusion of intermediate submissions for book organizing investigations. Fresh dialogs remain required; conversation reuse and multi-operation dialog grouping remain deferred. Designating an account answer does not execute its inquiry. Only lifecycle metadata in the earlier decisions changes. The association decision’s historical summary row remains intact; its link to the producer decision leads to that decision’s supersession mapping.

The other two optional review points need no open choice: empty relationship targets remain valid, with batching of establishment/assertion optional; architectural-survey receives general shared organizing principles but no retained book judgments. Implementation chooses concrete schemas, indexes, tool granularity and bounds.

The package preserves the general client-access principle and unknown existing conformance through a backlog audit; it does not claim or require a whole-application retrofit in this plan. Further reconsideration, connectivity assessment and speculative book extensions have distinct backlog entries.

<a id="proposal-coverage"></a>
## Proposal coverage

| Reviewed proposal section | Draft destination |
| --- | --- |
| 1. Context/scope | Plan outcome, completion and scope; application specification book organization |
| 2. Architecture | Map decision; core-concept book types and association-target revision |
| 3. Organizing investigations | Investigation decision; plan M3–M4; specification request contracts |
| 4. Retained side effects | Investigation decision; map authority; domain boundary |
| 5. Book account investigations | Investigation decision; plan M3 and semantic validation |
| 6. Repertoire | Investigation decision; plan M4/live exercise/handoff |
| 7. Tags/relationships/authority | Map decision and constraints |
| 8. Map access/reconsideration | Map decision; plan M2; specification Lens/access; connectivity backlog |
| 9. Future extensions | Backlog book explanations/reading arrangements and independent/joint books |
| 10. Mechanism/document changes | Three decisions, governing revisions, M1–M4, client-access audit |
| 11. Validation and BOOK exercise | Plan validation and handoff recommendations |

## Steering implications and promotion

Steering currently assigns entity-overview implementation to ORGANIZE. The reviewed scope instead leaves selection and substantive implementation of the human-facing repertoire to BOOK planning, while supplying a real organizing mechanism and reusable stub-backed trial repertoire. Report that change for separate steering maintenance; this package does not edit steering or the sibling planning worktree.

Promotion requires human approval and adoption dates, merging revision units into the latest canonical documents, complete forward/backward supersession mappings, index/link checks and agreed disposition of exploratory notes. Links inside canonical-shaped documents intentionally name their eventual docs destinations; they can be unresolved in the draft filesystem. This README is a package navigation aid, not a canonical decision or plan.

Separate promotion housekeeping: the CLI-retirement [task](../../records/tasks/2026-11-25-cli-shell-retirement.md) is completed (closed 2026-11-26), while its [plan](../../docs/plans/cli-shell-retirement.md) and the plan index still say approved. Reconcile this pre-existing lifecycle mismatch under human direction when promoting, or handle it separately; it does not add work to the book-organization implementation.
