# Planning handoff: reconsidering a flagged judgment

PostCode’s existing `needs-reconsideration` flag identifies a judgment that may need another look and exposes the causes. The proposed capability lets a caller request a bounded reassessment for a specific cause. The result explains which supporting judgments it relied on, what changed or still holds and what remains in doubt.

## Starting point

PostCode already derives cause-bearing concerns from recorded producer exposure, including acquired scopes, and from designated membership. A cause identifies a reason to look again. Whether it matters to the judgment requires assessment. A fresh investigation can supply evidence for that assessment, but running it does not settle an earlier concern. Earlier contributions and exact answer snapshots retain their meaning as current standing changes. [Accepted exposure and reconsideration decision](../docs/decisions/association-organization-and-exposure.md#exposure-and-reconsideration) · [Implemented behavior](../docs/architecture/contributions.md#exposure-and-reconsideration)

## Decisions for planning

- **What is being reassessed?** Identify the target and cause precisely enough to distinguish, for example, a concern about the production of an account from one about a particular use of its content. Decide what a caller can request directly and how a coordinating investigation can request the same work with attributable execution and resource use.
- **Which support needs attention first?** Follow the recorded dependencies relevant to the concern backward. Where a supporting judgment is itself in doubt, reassess it and use the actual outcome when returning to the original judgment. Exposure is evidence of what was available to a producer. It leaves open how much that input mattered.
- **How should investigations within one request be scheduled?** A depth-first walk can discover prerequisites on demand and reuse completed results. A bottom-up schedule can identify shared prerequisites up front and run each investigation when its inputs are ready. Consider a diamond in which B and C both depend on D. When can both use one reassessment of D, and what if B's work changes an input to D before C uses the result? Compare the approaches against this case and the stopping case below.
- **What does the outcome establish?** Work through revision, a reasoned finding that the earlier judgment still holds, and an unresolved or partial result. How do later callers inspect the grounds and the effect on that specific concern? Preserve independent causes, standing alternatives and exact historical results. Revising an organizing rationale, for example, leaves a separate question about whether a particular tag assignment still holds. [General reassessment backlog](../docs/backlog.md#reconsider-investigrams-after-context-corrections) · [Book organization cases](../docs/backlog.md#reconsider-book-organization)
- **When does the flag clear?** The current flag is derived. What retained result establishes that a particular cause has been addressed for this judgment? Its current flag should clear when the last applicable cause is resolved, including when reassessment confirms the judgment still holds. An independent or newly raised cause keeps the flag raised. Earlier snapshots and the grounds for resolution should remain inspectable. [Derived status](../docs/architecture/contributions.md#contributions-and-declarations)
- **Where does the request stop?** Choose bounds and a truthful result when new information appears, resources run short or a prerequisite remains unresolved. Other judgments may acquire concerns through the existing mechanism. Executing reassessment forward across those dependents and scheduling background work are deferred.

## A case that tests termination

A depends on B, and B depends on C. A change to C raises a concern about B that reaches A.

1. A request to reassess A follows the dependency back to B. It reassesses B against C₁ and addresses the original concern.
2. A uses that B. In the course of reassessing A, the investigation produces C₂, a change relevant to B. B now has a fresh cause for concern.
3. The request can return. Its result identifies the B that A used, the C₁ that B used, the concern addressed and the new concern arising from C₂. The caller can decide whether another pass is worthwhile.

The dependency chain was acyclic. Requiring every prerequisite to be clear at return could nevertheless make the request revisit B and A indefinitely, with a genuinely new cause on each pass.

## Verification

Existing Architectural Survey or Organizing Rationale accounts offer concrete material for acceptance cases. For example, if a judgment still holds despite a changed input, can the caller see why one concern was resolved while another remains open? [Book account investigations](../docs/decisions/book-organizing-investigations.md#book-account-investigations)
