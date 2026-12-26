# Attributes and qualified entries

Status: partially superseded
Decided: 2026-12-17
Arising from: [Information model and dependency tracking](../plans/information-model.md)
Scope: Session information structure, establishment, amendment, classification and method authority
Superseded in part:

- [Inquiry and book attributes](#inquiry-and-book-attributes), only the Book relationship row, by [Separate relationship attributes](book-relationship-descriptions.md#separate-relationship-attributes).
- [Domain of an attribute](#domain-of-an-attribute), the exception for Book producers to publish or revise Architecture definitions and entries, by [Publication and revision](independent-architectural-authorship.md#publication).

- [Informands and definitions](#informands-and-definitions), establishment without a registered, contract-bound maintainer, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#maintenance).
- [Informands and definitions](#informands-and-definitions), treating fixed endpoints as structural facts of a separate relationship informand, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Informands and definitions](#informands-and-definitions), the restriction to predefined Book attributes, allowing dynamic organizing briefs on the book, by [Maintenance of Book organization](book-organization-maintenance.md#focus).
- [Informands and definitions](#informands-and-definitions) and [Domain of an attribute](#domain-of-an-attribute), concurrent standing alternatives on one concern and their role in defining the reader's population, preserving the single Domain per attribute, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#one-entry).
- [Informands and definitions](#informands-and-definitions), treatment of an empty listing as the value before assessment, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#attribute-assessment).
- [Entries and declarations](#entries-and-declarations) and [Method authority](#method-authority), retention of inconsistency reports on items and entries and their use to contest a method finding, preserving separate interpretations and method authority, by [Reassessment advisories](reassessment-advisories.md#disagreements).
- [Entries and declarations](#entries-and-declarations) and [Compatible amendment](#compatible-amendment), competing entries and successors for one concern and amendment authority across maintainers, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#one-entry).
- [Inquiry and book attributes](#inquiry-and-book-attributes), first-answer requirements, concurrent designations, current selection of historical members and the interpretation of an empty answers concern, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#attribute-assessment).
- [Inquiry and book attributes](#inquiry-and-book-attributes), node and tag ownership, shared assertions across endpoints, focused selection of the whole arrangement and organizer coverage of assignments, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Method authority](#method-authority), the sufficiency of method authority alone for changing maintained uses, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#mechanical).

Supersedes:

- [Identified things and inquiry results](common-analysis-contributions.md#identified-things-and-inquiry-results), the identifying-description requirement and organization of identification, by [Informands and definitions](#informands-and-definitions).
- [Qualified declarations and exact uses](association-organization-and-exposure.md#qualified-declarations-and-exact-uses), the Entity role and key model, compatibility and permission to revise method findings, by [Entries and declarations](#entries-and-declarations), [Compatible amendment](#compatible-amendment) and [Method authority](#method-authority).
- [Result designation and historical selection](association-organization-and-exposure.md#result-designation-and-historical-selection), only the representation of the answer target and selection, by [Inquiry and book attributes](#inquiry-and-book-attributes).
- [Book objects as association targets and subjects](book-map-and-qualified-access.md#book-objects-as-targets-and-subjects) and [Book objects and identity](book-map-and-qualified-access.md#architecture-overview), only the organization of role-specific uses, by [Inquiry and book attributes](#inquiry-and-book-attributes). Identity, object repertoire and role restrictions continue.

## Context

Two investigators may ask what a queue assumes about threading. If their
answers compete, someone using the first has reason to inspect the second.
Two independently qualified tag assignments to one page have a different
relationship. A later assignment can matter to someone assessing the set
without affecting every user of an individual assignment. Neither a data
shape nor a matching producer-chosen topic tells us which relationship applies.

Keep the immutable contributions and amendment history. Identify what each
contribution answers or belongs to independently of the data it supplies.
[Acquisition](attribute-acquisition.md) and [dependencies](publication-dependencies.md)
give those distinctions operational meaning.

## Decisions

### Informands and definitions

An Entity, identified inquiry or book object includes an **informand**,
its structure of identified attributes. Use the containing identity. Keep
structural facts such as Entity kind, modality, provenance and native
identity, inquiry question and contract, represented inquiry and fixed
relationship endpoints independently of revisable information.

An **attribute** has a stable key within its informand and a fixed definition.
Retain its type, descriptive label, meaning, applicable data restrictions
and establishment provenance. The definition describes the question or
grouping. Put revisable claims in the entries. An **informand schema**
specifies predefined keys and definitions, allowed dynamic extensions,
definition requirements, data shapes and structural compatibility. An
attribute type determines sensitivity to change. A data type determines
what can be supplied.

- A **concern attribute** holds qualified judgments addressing one concern.
  Alternatives can stand together. Using one makes the other alternatives
  relevant.
- A **collection attribute** groups independently qualified members by
  a stated principle. A member and the collection can be used independently.

The **value** consists of all standing entries, retaining distinct identities,
qualification and grounds. **Value data** preserves correspondence and
multiplicity even when two entries select equal data. Either type can have
an empty value. Emptiness says nothing about whether anyone assessed it.

Predefined attributes exist at establishment of each applicable object.
Reserve their keys and record the defining contract and object establishment.
Apply provider definitions only where their structural prerequisites hold.
An Entity may have zero attributes. Establish identity and qualified origin
without requiring a readable identification. Keep native scope checks,
explicit interpreted identity, and the distinction between identity,
correspondence, a navigation handle and a qualified name.

Allow dynamic concern and collection attributes on Entities. Require the
producer to describe the concern or grouping and supply the definition.
The host validates it and allocates a fresh key outside the reserved space.
Record the actual establishing producer separately from each entry's producer.
Neither establishes maintenance authority. Inquiries and book objects use
the predefined attributes below.

Establish a dynamic attribute empty or with initial entries. Resolve local
references across the complete submission pool, including references to
other producers' proposed objects, definitions and entries. Apply existing
identity, replay, repair, closure and atomicity rules. Publish establishments,
declarations and their events together. Rejection installs none. Terminal
[content-only retention](inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)
establishes no proposed identity, definition or declaration. References
requiring any of them cannot survive as dangling references.

A label aids discovery. An unfamiliar label alone is no reason to reject
a valid definition or entry. Several definitions can use “Dependencies” for
build prerequisites, runtime calls or a method's findings. To add another
view of the same question use the existing key. A materially different
meaning requires a new attribute. Never merge by label, retire a definition
on last withdrawal, reassign its key or change its meaning in place.

A mutable definition could silently change the question an earlier entry
answered. A separate key preserves that distinction, at the cost of possible
duplicates when producers overlook an existing question. Requiring a name
at establishment would also force investigators to supply a description
before they have grounds for one.

### Domain of an attribute

Fix the Domain of a definition and its entries at establishment under the
applicable [acceptance contract](investigation-audience-and-domain.md#investigation-designations).
Use the inquiry's resolved Domain for its answers, Book for book-object
attributes and the designated method's contract for predefined Entity
attributes. For dynamic Entity definitions use the accepted output contract.
Require every addition, supersession and withdrawal to satisfy that Domain,
including grounds, and the contract of every displaced entry. Reject a
Book-domain alternative under an Architecture-domain key and the converse.
Check initial entries and later changes alike. Reject definitions whose
required metadata cannot be shown to permitted readers of their entries.

A single Domain gives every permitted reader the same population of
alternatives for a concern. Filtering a mixed attribute by reader would
make its value and the scope of its dependencies vary with the caller.
Separate keys preserve both accounts on one Entity, even with the same
label.

A Book producer may supply an Architecture definition and entries under
a permitted Architectural Survey output contract. Preserve actual
authorship, qualifications and input history while excluding organizing
judgments from architectural grounds. A Book entry may select permitted
Architecture content without reclassifying it. A change to the organizer's
Book inputs can still reach readers through an Architecture entry's
[producing context](publication-dependencies.md#status-and-disclosure).

### Entries and declarations

An **entry** is an immutable, independently addressed qualified contribution
to one attribute. In earlier decisions read *content association* or an
*association use* in this sense. The declaration records the operation.
Addition and supersession establish an entry addressed by its owning
investigram and declaration key. Withdrawal has an exact declaration address
and establishes no entry. Preserve the distinction wherever earlier records
refer to a declaration, its target, or the content itself.

An entry supplies typed data and can select separately retained items,
components or entries as its contract allows. Keep exact references, ownership,
evidence, basis, applicable grounds and qualifications of both the content
and its use. Content can remain unselected and independently addressable.
Rewording a claim requires new content. A new use conveys no stronger
guarantee. Preserve attributable grounds for ordinary additions without
filler. For replacement or withdrawal, require qualified reasons, including
material changes to method, scope or guarantee. Deliver the grounds with
the applicable old and new qualifications. Keep
[qualified inconsistency reports](association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
on exact items or entries. An explicit comparison remains discoverable with
its grounds and applicable restrictions. It neither displaces a target nor
creates a change cause merely by reporting disagreement.

Attaching standing directly to an item would make withdrawal of one use
affect every other use. Separate entries let readers inspect why the same
content serves different purposes, at the cost of tracking which use a
producer selected.

### Inquiry and book attributes

| Informand | Concern attributes | Collection attributes |
| --- | --- | --- |
| Inquiry, identified by Query result | Answers | None |
| PageNode or AccountNode | Organizing description, map label | Tag assignments |
| Book tag | Definition including name and description, map label | None |
| Book relationship | Operative assertion, map label | None |

A map label is revisable display wording. Each attribute's own descriptive
label is fixed. Preserve distinct relationship identities even for the same
pair of endpoints. Keep type, roles or direction, perspectives and grounds
in one assertion shared by both endpoints. Preserve existing book capabilities,
coverage and restrictions on direct and supplied work.

Each answer entry designates exact items and entries under the result
contract. A list-valued answer is still one judgment. Preserve finite
membership, order and roles where meaningful, original producer, selected
historical uses and competing designations. Reject circular designated
membership. A replacement never silently enters an existing selection.
Withdrawing an answer leaves its members' standing alone. Distinguish no
answer yet from no remaining standing answer, attempt fulfillment from
present availability, and both from a captured answer. Preserve ordinary
and explicit inquiry identity, first-answer requirements and
[answer acceptance](inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention).

A [focused assessment](focused-book-organization.md#answers-and-operative-map-content)
selects the whole arrangement it assesses. Omission of an assignment can
express disagreement without withdrawing it. The operative map remains
independent. A broad organizer adding or replacing an assignment still owes
a covering answer selecting it in the same submission. The [dependency
rule](publication-dependencies.md#selection-and-change) distinguishes
selection of entries from acquisition of the set.

Treating individual answers as unrelated collection members would let
readers miss competing answers to the same inquiry. Conversely, treating
an assessment as a copy of the operative map would obscure deliberate
omissions and duplicate revision history. Exact selection preserves what
was assessed even as the map changes.

### Compatible amendment

Addition preserves alternatives. Supersession atomically adds an entry
and displaces the exact earlier entries it names. Withdrawal displaces
without adding. Each target must predate acceptance. Preserve historical
targets, competing supersessions and their grounds. Once displaced an entry
stays displaced, even after withdrawal of its replacement. Explicit
re-adoption is a new authorized use. Omission changes no standing. Neither
standing nor displacement establishes truth.

Apply all three tests to a supersession.

1. Require the same informand and compatible structure for each pair.
   Allow the same attribute or two dynamic Entity concern attributes.
   Require explicit schema compatibility for any other pair. No additional
   cross-collection, cross-book-role or method pair is granted here.
2. Validate the new use against its destination, including data and output
   contracts. Validate eligibility of every old use, including Domain.
3. Enforce the actual producer's permission both to add and to displace
   every target. Check every target of a withdrawal too. One failure
   prevents acceptance of the attempted pool. A separate authorized
   withdrawal and addition can express a move between incompatible targets.

For example, a new judgment about probe scheduling can explicitly replace
one about admission on the same Entity. Preserve the link and reasons.
Each attribute keeps its definition and affects its own consumers. Seeing
the replacement reference gives no continuing interest in probe scheduling.
Prohibiting all such moves would lose the explanatory link. Permitting them
by common label, shape or object alone would undermine contractual roles.

### Method authority

Define the module exports attribute as the mechanical analysis's account of
the module's exports. Only the designated method or its authorized organizing
policy may publish, supersede or withdraw entries there. Apply the same
production rule to all predefined attributes representing specific methods'
findings, including both ends of any compatible move. The schema describes
structure. Enforce authority at host acceptance under the production contract.

| Applicable method and scope | Predefined Entity information |
| --- | --- |
| Module, symbol and group identification | Separate naming concerns labelled `name` with structured name text and origin when named. Preserve explicit anonymity and navigation provenance where applicable |
| Effective module exports | One concern for the method's surface account on its basis |
| Module composition, module placement, group properties and recognition coverage | Distinct concerns by method and scope |
| Individual export claims, dependency relationships and occurrences, containment, artifact placements and documentation associations | Collections by finding family where the method associates individual findings with an Entity |

Require the same exact label and structured name contract for any other
predefined naming attribute supplying names. [Name lookup](attribute-acquisition.md#name-lookup)
excludes explicit anonymity and generated navigation handles.

Preserve target, evaluation basis, population and completeness guarantees.
An empty exports attribute supplies no finding. Distinguish a complete
zero-export finding, partial information and unavailable materialization.
Keep findings without Entity targets accessible through their owners.
Recording documentation mechanically does not establish its claims.

Check host-established producer authority, method, scope, target and selected
finding provenance, including delegation to a shared native organizer. A
mechanical flag, method string, right to claim an identity, label or authorized
peer in the pool cannot confer permission. Equivalent recomputation reuses
the established finding without renewing a displaced use.

This deliberately retires agentic displacement of method findings. The
supported fixed-source producers currently only add. We found no required
workflow for agentic displacement. Preserve [method-specific selection](qualified-answers-over-contributions.md#lens-answers-and-engine-selection)
and exact history even after authorized displacement. An investigator can
publish a separate dynamic interpretation, even under the same label, and
report a qualified inconsistency. A reader of only the mechanical account
may miss the challenge. Accept this cost to keep the account faithful to
the method. Any future maintenance regime must preserve the method, scope
and provenance checks.

## Adoption and conformance

Current acceptance requires identification, organizes by role and topic,
and permits agentic displacement of mechanical uses. The [implementation
plan](../plans/information-model.md#establish-and-amend) replaces those paths
and verifies the provider mapping. Keep current Session capabilities under
their existing limits during reconciliation. Treat prior method findings
as qualified with inspectable displacement history. Do not claim protected
production or accept the new structures through a path bypassing authority,
Domain, reference closure or fulfillment. No persisted-book conversion or
general assignment of maintenance responsibility follows from this decision.
