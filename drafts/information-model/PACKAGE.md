# Information model planning package

Draft for review · 17 December 2026 · Based on the [reviewed proposal](../../notes/information-model-proposal.md) at `12142a1`.

Start with the [implementation plan](plans/information-model.md). Read the
[application changes](app-specification-revisions.md), [definitions](core-concepts-revisions.md)
and [constraints](architectural-constraints-revisions.md) alongside two passes
through the decisions.

1. [Attributes and qualified entries](decisions/attributes-and-entries.md)
   and [discovery and acquisition](decisions/attribute-acquisition.md).
   Check the information an investigator can establish, find, receive and
   revise. Pay particular attention to mechanical production authority,
   replacement across attributes and the cost of discovering names.
2. [Publication inputs and reconsideration](decisions/publication-dependencies.md)
   and the [controlled comparisons](plans/information-model.md#controlled-comparisons).
   Trace one change through several paths. Check which receipts can be
   established, which routes survive and which details can be disclosed.

## Changes since proposal review

- The [Domain rule](decisions/attributes-and-entries.md#domain-of-an-attribute)
  is a new choice for human review. Require one acceptance Domain per
  attribute. Distinguish an inadmissible alternative from a permitted
  alternative omitted for space and from a restricted cause reaching a
  permitted alternative. Check the [access cases](plans/information-model.md#visibility-and-discovery)
  against mixed organizer outputs.
- The [characterization comparison](plans/information-model.md#supplied-and-direct-characterization)
  now includes direct execution with prior answers for review and a
  standing-address inventory for support.
- The [live trials](plans/information-model.md#live-verification) retain
  historical usage for comparison. The implementation agent estimates
  requests and sets a finite cap under the verification workflow.
  The [handoff](plans/information-model.md#learning-and-handoff) separates
  later currentness and evidence questions from the scope of these trials.

## Focus for re-review

Check the [operation roles](decisions/attribute-acquisition.md#delivery-roles)
and [fixed selections](plans/information-model.md#fixed-selections-and-independent-support),
the rationale for [publication inputs](decisions/publication-dependencies.md#publication-inputs)
and [propagation](decisions/publication-dependencies.md#selection-and-change),
and the [status bearers](decisions/publication-dependencies.md#status-and-disclosure).
Compare [predefined names](decisions/attributes-and-entries.md#method-authority)
with [lookup](decisions/attribute-acquisition.md#name-lookup). The
[learning criteria](plans/information-model.md#learning-and-handoff) cover
restricted, immediate and disappearing warnings. The [open questions](plans/information-model.md#open-questions)
identify decisions to revisit at closure.

## Reconciliation

The three decisions identify the earlier provisions they replace. Seven
corresponding decision revision files change only lifecycle metadata.
Review the continuing provisions alongside the new decisions. In particular,
the existing acceptance and partial-retention rules, content-type contracts,
Audience and Domain boundary and focused revision permissions continue.
The [backlog revisions](backlog-revisions.md) retain four related candidates
with updated premises. See the [documentation](README-revisions.md),
[plan](plans/README-revisions.md) and [decision](decisions/README-revisions.md)
index changes.

This guide stays with the draft. The other files use intended canonical
paths relative to `docs/`. Check those links in the combined tree.
Set decision dates and lifecycle statuses only on human-directed promotion.
The proposal remains separate for comparison. No implementation or
canonical change is authorized by this package.
