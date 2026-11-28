# Proposed revisions to docs/core-concepts.md

## Replace “Subject”

### Subject

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

A **Subject** is what a Lens investigates or a claim concerns. It is a role, not another Entity kind. Entities, book objects, collections, architectural relationships, qualified changes, investigrams and exact selected information can be subjects where the method supports them. A configured project can be an inventory subject without denoting an executable entry point or a Workspace. [[Book-object subject extension](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

Subject designation does not establish a captured basis, input binding or correspondence. A question about a module across states preserves those separately identified states; a question about an identified removal preserves its change and supporting evidence. Subjects can concern implemented, hypothetical or intended architecture within the capability's supported modalities. [[Open-ended subjects](decisions/coordinated-views-and-qualified-results.md#keep-subject-open-ended-and-state-designation-explicit)]

An investigation of selected content preserves the exact selected investigram/content/designated answer as its subject, with its originating question/result and applicable standing available separately. It does not silently follow a Query result's latest designation. A selected phrase need not be registered as an Entity. [[Exact prior information](decisions/qualified-answers-over-contributions.md#exact-prior-information-as-a-subject)]

Book-object subjects carry typed identity and defining information, such as a node's underlying inquiry or a relationship's immutable endpoints. Their qualified attributes and support are acquired separately. Book account investigations use unordered subject sets; order does not distinguish their questions. [[Book subjects](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

## Replace “Relationship”

### Relationship

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

An **architectural relationship** is a connection in the system under study, such as containment, dependency, a call or documentation about a subject. A relationship claim asserts a connection with its own Claim context; participants need not all be Entities. Its meaning is distinct from depiction as an edge.

A relationship may be deliberately identified as an Entity for continued reference, while claims about its occurrence, participants and conditions remain qualified content. A mechanical edge does not automatically receive that identity. References between records alone assert no architectural relationship.

**Investigram relationships** organize retained contributions through provenance, exposure and amendment information. **Content associations** assert qualified uses of information for Entities, Query results or book objects. These are different from relationships in the described architecture; shared representation does not merge their meanings. [[Book-object target extension](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

**BookMapRelationships** situate investigations in a book; they do not assert relationships in the software under study. Their fixed endpoint identities are distinct from qualified assertions of type, direction and applicable perspectives. [[Book map](decisions/book-map-and-qualified-access.md#architecture-overview)]

## Replace “Content association”

### Content association

*[decision: [Qualified declarations](decisions/association-organization-and-exposure.md#qualified-declarations-and-exact-uses)]*

A **content association** is a qualified designated use of content for an Entity and information role, a Query result, or a book object and its supported information role. [[Book-object targets](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)] Identification is a recognized Entity role; other topical information uses meaningful local keys, and further understood roles can be added when justified. The protocol may encode generic topical associations without making `topic` a fixed governing role. A result designation targets a Query result. Topic labels are not global identities. Every association has its own address within its owning investigram.

**Association declarations** add a use, supersede exact earlier uses with a new one, or withdraw uses without replacement. They are qualified immutable organizing metadata. They may reference another investigram's content without transferring ownership, evidence or provenance. Displacing one use does not globally invalidate its content or other associations. Derived standing, qualifications and reconsideration are distinct; no last-writer priority or automatic reinstatement is implied.

An association is **standing** (non-displaced) until an accepted supersession or withdrawal targets it; it is then **displaced**. “Equally standing” means non-displaced alternatives without implicit priority, not equal confidence. Displacing a replacement does not reinstate an earlier use. Standing does not establish truth or clear reconsideration.

The extension to book-object targets preserves the [qualified declaration rules](decisions/association-organization-and-exposure.md#qualified-declarations-and-exact-uses): atomic acceptance, eligible references, attributable grounds, compatible-target amendment, cross-owner reuse and exact immutable history. A change of target uses withdrawal plus addition, not cross-target supersession.

## Add after “Investigation and producer”

<a id="investigation-audience-and-domain"></a>
### Investigation audience and domain

*[decision: [Investigation designations](decisions/investigation-audience-and-domain.md#investigation-designations)]*

An investigation contract's **audience** declares its intended use: human-facing or agent-facing. Audience is independent of the caller or production mechanism and does not certify readability. Human-facing delivery remains subject to the human output boundary.

An investigation contract's **domain** distinguishes architecture from book organization. Its declaration fixes the domain or derives it from supported subjects before execution. An architecture-domain inquiry concerns software architecture; a book-domain inquiry concerns organization of its accounts and pages. A supported mixed-content explanatory inquiry is book-domain.

Independently acquirable retained content has a stable domain established by its acceptance contract. It defaults to the producing investigation's resolved domain unless an explicitly permitted output contract specifies otherwise. For mechanical production without a registered inquiry, the acceptance contract supplies the content's domain. Designation, scoping, selection and Projection construction preserve that classification. A book-domain organizer can produce an architecture-domain Architectural Survey account without changing its actual provenance or exposure. An architecture-domain answer excludes book-domain content; a book-domain answer can include architectural content where its contract permits.

Declarations and their grounds take the domain of the contract under which they are accepted, including additions, result designations, supersessions and withdrawals. The Architectural Survey contract permits architecture-domain answer designations and Entity associations, including revisions, even when a book-domain organizer produces them. Their grounds exclude book-organizing judgments; the selected content retains its own domain.

An investigation can produce a new account for another audience without changing the domain of the information explained or relabeling the original account.

## Add after “Content association”, before “Exposure and reconsideration”

<a id="book-map"></a>
### Book map and book objects

*[decision: [Book map objects](decisions/book-map-and-qualified-access.md#architecture-overview)]*

A **book map** situates investigations through nodes, tags and qualified relationships. Its **book objects** are identities in PostCode's organizing model, distinct from software Entities, Query results and immutable answers. They are supported association targets and investigation subjects. The initial book belongs to one application Session and configured project; a separate Book association target is not required.

A **BookMapNode** identifies a supported inquiry with subjects, parameters and result requirements. Within a book, a Query result determines at most one node, which is a distinct association target. Repeated inquiry registration, new answer designation and fresh execution reuse that node. It can exist before evaluation. The two node kinds are:

- **PageNode:** a node for a supported human-facing inquiry, providing a prospective page destination. Subsequent page composition adds page-specific properties; PageNode is not the immutable result of that composition.
- **AccountNode:** a node for an agent-facing book account investigation, created only by book organizing investigations. Retaining an account does not require map placement.

A **BookMapTag** is an identified organizing topic or perspective with qualified names and descriptions. It is referenced by independently qualified node assignments and relationship perspectives. It describes the mapped investigations, not a classification imposed on software Entities.

A **BookMapRelationship** has its own identity and two immutable endpoint-node references. Several objects can share an endpoint pair. A qualified operative assertion contains the type, direction/roles, perspectives and grounds as one revision unit. Its assertions may change or be withdrawn; endpoints cannot. A target without a standing assertion establishes no current connection. Both endpoints expose the same assertions; lookup direction does not reverse their meaning. Exact earlier uses preserve their earlier meaning, including after direction reversal.

<a id="book-investigations"></a>
### Book organizing and account investigations

*[decision: [Book investigations](decisions/book-organizing-investigations.md#book-organizing-investigations)]*

**Book organizing investigations** develop organization: book-survey establishes a project-wide guide, and page-situation addresses a need concerning an existing PageNode. Both are agent-facing and book-domain. Accounts, tags, nodes and relationships are retained side effects, distinct from their designated coverage or situation answers.

**Book account investigations** identify independently revisitable questions whose first answers may be supplied during organizing work. Architectural Survey asks for a qualified architectural account of a nonempty set of established Entities and/or the project; it is agent-facing and architecture-domain. Organizing Rationale asks why organization expressed by a set of book objects is useful; it is agent-facing and book-domain. Each uses an unordered nonempty subject set. Changing that set identifies a different inquiry. They are separately executable investigations, not modes of the organizer or automatic consequences of reconsideration.

## Replace the paragraph beginning “A Projection is an architectural-domain object” under “Projection”

A Projection is an object in PostCode's analysis model, addressable within its Session, identifying its subject, Lens, Lens parameters and session context, with references to selected claims, their captured supporting basis and method context, and relevant Evaluation outcomes. Session membership and a branch designation do not themselves establish that basis. A Projection is distinct from an evaluation attempt and from a rendering of its result. [[Domain terminology](decisions/investigation-audience-and-domain.md#projection-terminology)]
