# Investigation audience, domain and discovery

Status: partially superseded
Decided: 2026-11-28
Arising from: [Book organization](../plans/book-organization.md)
Scope: declarations, retained-content classification, evidence access and registered-question discovery
Superseded in part:

- [Discovery by registered investigation](#investigation-discovery), only the assumption of subject/parameter-based identity for every inquiry, by [Inquiry identity and establishment](inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment).
- [Discovery by registered investigation](#investigation-discovery), only the Organizing Rationale example; discovery follows Organizing Focus after its replacement, by [Title and organizing brief in the answer](focused-book-organization.md#title-and-organizing-brief-in-the-answer).
- [Retained-content classification](#retained-content-classification), the output-contract exception to the producing Domain for content, declarations and grounds, by [Publication and revision](independent-architectural-authorship.md#publication).
- [Domain-aware acquisition](#domain-aware-acquisition), the permission for organizers to publish architectural accounts despite Book access and any implication of mixed authorship by one producer, by [Publication and revision](independent-architectural-authorship.md#publication).
- [Rationale and alternatives](#rationale-and-alternatives), only the defense of organizer-authored Architecture findings and the assumption of such authorship in the discovery example, by [Publication and revision](independent-architectural-authorship.md#publication).

- [Investigation audience and domain](#investigation-designations), [Retained-content classification](#retained-content-classification) and [Domain-aware acquisition](#domain-aware-acquisition), sufficiency of audience and Domain alone to classify permitted deliveries, adding Mechanism and Book function, by [Evidence and guidance in investigations](evidence-and-guidance.md#support).
- [Discovery by registered investigation](#investigation-discovery), discovery as supporting acquisition and examples relying on organizer-supplied answers, by [Evidence and guidance in investigations](evidence-and-guidance.md#inventories).

## Context

Book organization produces both judgments about a book and reusable architectural findings. Future architectural investigations must be able to find those findings without receiving editorial judgments as software evidence. Classifying solely by the producing operation would hide the findings; reclassifying on answer designation would let any use relabel content.

## Decisions

<a id="investigation-designations"></a>
### Investigation audience and domain

Investigation contracts declare two independent properties:

- **Audience:** human-facing or agent-facing.
- **Domain:** architecture or book.

These declarations apply to investigation contracts, not to Lenses or producer mechanisms as separate classified objects. A mechanical capability offered as a registered investigation declares its audience and domain through that contract.

Audience declares intended use; it does not certify an answer's readability. Human-facing
delivery remains subject to the existing [human output boundary](../app-specification.md#human-output-boundary),
regardless of which actor invokes the investigation.

A declaration specifies either a fixed domain or a rule deriving it from the inquiry's subjects, resolved before
execution. For example, a later explain investigation supporting both domains can derive
its domain from the selected content: architectural content yields an architecture-domain
inquiry, book content yields a book-domain inquiry, and a supported mixed selection yields
a book-domain inquiry. The agent does not choose the domain after producing an answer.

All investigations implemented before adoption of this decision, including mechanical investigations, are classified as human-facing and architecture-domain.

#### Retained-content classification

Domain is a stable property of independently acquirable retained content, established by
the contract under which it is accepted. Content defaults to the producing investigation's
resolved domain unless an explicit permitted output contract specifies otherwise. Thus an
organizer can retain an architecture-domain account under the Architectural Survey contract;
its other exploratory items and coverage notes default to book-domain. For mechanically produced content without a registered inquiry, the acceptance contract supplies its domain. Book-object attributes
and operative relationship assertions are book-domain.

Declarations and their grounds take the domain of the contract under which they are
accepted, including additions, result designations, supersessions and withdrawals.
The Architectural Survey contract permits architecture-domain answer designations and
Entity associations for its accounts, including qualified revisions, even when a
book-domain organizer produces them. Their grounds must satisfy that architectural
contract and exclude book-organizing judgments. Designating or associating content does
not change the content's domain.

Answer designation checks compatibility with the inquiry's domain and content requirements;
it does not reclassify retained content. An architecture-domain answer cannot include
book-domain content. A book-domain answer may include architecture-domain content where
its result contract permits, with each selected item's domain preserved. An architecture-domain
item can therefore participate in answers to inquiries in either domain without relabeling.
Selecting, scoping or projecting retained content preserves its domain.

#### Domain-aware acquisition

Architecture-domain investigations must not be given access to retained book-domain content.
The boundary applies to supplied context and every acquisition route, including whole-investigram
subjects, support references, explicit-referent discovery, association and answer acquisition,
concern and cause disclosure (including displacement grounds), and information delivered
through Lenses. Architectural and organizing items from a mixed
contribution remain independently acquirable. A mixed collection can supply an explicitly
scoped permitted selection, but cannot be delivered wholesale to an architecture-domain
investigator or silently presented as complete after filtering. Whether items occupy separate
investigrams is an implementation choice.

Mechanical provenance may identify the actual producer without delivering its book-domain
accounts. Domain filtering must preserve truthful provenance and qualifications.
When book-domain cause details are withheld, disclose that the concern exists and the
bounds of the disclosure without delivering the restricted details or recording withheld
content as acquired.

This is a contract and access boundary, not a runtime guarantee about the meaning of prose.
Organizers must keep organizing judgments out of Architectural Survey accounts and their
architecture-domain declarations and grounds. Their access
to book-domain information does not itself disqualify their architectural accounts; actual
production exposure remains recorded. Build-time trials assess whether the accounts preserve
the intended distinction.

#### Audience changes

An investigation can produce a new account for a different audience, such as a human-facing
explanation of an agent-facing account. The original account retains its designation, and
changing the audience does not change the domain of the information being explained:
a human-facing explanation of book-domain content remains book-domain.

<a id="investigation-discovery"></a>
### Discovery by registered investigation

Investigators can discover registered questions for a named investigation within the
current Session and configured-project scope. Discovery returns each stable Query result
identity with the question's subjects and parameters. Repeated executions do not duplicate
that question in the result. Questions without designated answers remain discoverable;
discovery does not evaluate them.

Ordinary answer acquisition supplies the current qualified designations and their content.
Discovery follows the investigation being answered, regardless of which investigation
actually produced an answer. Organizing Rationale accounts produced by book-survey or
page-situation are therefore discoverable through organizing-rationale.

Discovery follows the registered inquiry's resolved domain. An architecture-domain question
remains discoverable to architecture-domain investigators when an organizer registered it;
this exposes the question, not its book placement or organizing rationale. Registration is
not evidence that a suggested architectural interpretation is correct.

Discovery scopes and answer acquisition participate in the existing coverage, exposure
and reconsideration mechanisms: new registrations affect acquired discovery scopes, while
new, revised or withdrawn answers affect acquired answer scopes and uses. The investigation's
domain-access restrictions apply throughout.

<a id="projection-terminology"></a>
### Projection terminology

A Projection is an object in PostCode's analysis model. This replaces the earlier phrase “architectural-domain object,” whose purpose was to distinguish the analysis model from the interface. It does not restrict Projections to the architecture domain or change their capture, qualification or identity semantics.

<a id="rationale-and-alternatives"></a>
## Rationale and alternatives

Audience and domain answer different questions: who an investigation is intended to serve, and whether its subject matter is software architecture or the book. Collapsing them would prevent both agent-facing architectural findings and human-facing explanations of book rationale.

Classifying at acceptance under an explicit contract allows an organizer to supply architectural findings while preserving actual producer exposure. It is an access boundary, not a claim that runtime machinery can establish the meaning or truth of prose. A blanket taint rule based on every input seen by an organizer would defeat this use; omitting actual exposure would misstate provenance.

Inquiry-domain discovery preserves useful architectural questions even when registered by an organizer. Discovery by actual producer would hide accounts designated during a broad survey. Registering a question is not architectural evidence and does not make its answer available or correct.

An architecture-domain answer excludes book content; a book-domain answer can incorporate permitted architectural material without relabeling it. A symmetric same-domain-only rule would unnecessarily prevent book work from reusing architectural evidence.

<a id="adoption-and-conformance"></a>
## Adoption and conformance

The implementation does not yet declare audience/domain, classify retained items or enforce the book-content access boundary. The [plan](../plans/book-organization.md#milestones) adds these before book content is available through supported investigations. Existing architecture-only behavior keeps its current evidence and human-output obligations.

The new question-discovery scope and its reconsideration behavior are implemented with the other discovery scopes. No content-format contract, humanification operation or new human-facing explanation family is adopted here.
