# Book map objects and qualified access

Status: partially superseded
Decided: 2026-11-28
Arising from: [Book organization](../plans/book-organization.md)
Scope: book identities, organizing authority, qualified discovery, page-map delivery and client inspection
Superseded in part:

- [BookMapNode](#bookmapnode), only the requirement that every underlying inquiry has defining subjects and parameters and can be registered without an answer, by [Inquiry identity and establishment](inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment). One node per inquiry and distinct node identity remain binding.
- [AccountNode](#accountnode), only blanket book-account eligibility, by [Investigation contracts](focused-book-organization.md#investigation-contracts).
- [Tags, relationships and editorial authority](#tags-relationships-and-editorial-authority), only the account repertoire, tag-creation capabilities and exclusive page-composition tag control, by [Independent execution and access](focused-book-organization.md#independent-execution-and-access).
- [Book objects as association targets and subjects](#book-objects-as-targets-and-subjects), only the Organizing Rationale subject contract and blanket unordered-subject-set rule, by [Investigation contracts](focused-book-organization.md#investigation-contracts).
- [Integration surface](#integration-surface), only the two-account repertoire and its creation permissions, by [Independent execution and access](focused-book-organization.md#independent-execution-and-access).
- [Reconsideration across relationships and tags](#reconsideration-across-relationships-and-tags), only the absence of acquisition-independent tag-definition dependencies, by [Tag definitions and qualified uses](declared-association-dependencies.md#tag-definitions-and-qualified-uses).
- [Book objects as association targets and subjects](#book-objects-as-targets-and-subjects) and [Book objects and identity](#architecture-overview), only the organization of role-specific uses, by [Inquiry and book attributes](attributes-and-entries.md#inquiry-and-book-attributes). The object repertoire, identity and role restrictions continue.
- [Reconsideration across relationships and tags](#reconsideration-across-relationships-and-tags), only the inherited timing and propagation rules, by [Selection and change](publication-dependencies.md#selection-and-change) and [Timing by route](publication-dependencies.md#timing-by-route). Preserve endpoint, assignment and discovery scopes.
- [Integration surface](#integration-surface), the limitation of independent Architectural Survey execution to validation and future reconsideration, by [Calling another Investigation](nested-evaluation-and-acquisition.md#calling).

- [Book objects and identity](#architecture-overview), [BookMapNode](#bookmapnode), [BookMapTag](#bookmaptag) and [BookMapRelationship](#bookmaprelationship), the shared relationship object and independent authority over node and tag attributes, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Tags, relationships and editorial authority](#tags-relationships-and-editorial-authority) and [Book objects as association targets and subjects](#book-objects-as-targets-and-subjects), editorial authority, relationship subjects, perspective and endpoint ownership, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Qualified map discovery and reconsideration](#map-access), [Shared book-context acquisition](#shared-book-context-acquisition), [Node discovery by tag](#node-discovery-by-tag), [Relationship discovery and acquisition](#relationship-discovery-and-acquisition), [Reconsideration across relationships and tags](#reconsideration-across-relationships-and-tags) and [Coverage and bounded delivery](#coverage-and-bounded-delivery), inventories of shared relationships, discovery dependencies and support through inspection, preserving bounded access, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Book-map Lens and client access](#book-map-lens) and [Client access to book objects](#client-access-to-book-objects), the source, identity and selection of map connections and independent relationship attributes, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Integration surface](#integration-surface), the targeted request, prerequisite, organizing operations and limits on nested evaluation, by [Maintenance of Book organization](book-organization-maintenance.md#book).
- [Rationale and alternatives](#rationale-and-alternatives), the rationale for independent relationship objects, immutable endpoints and exposure to new matches through ordinary discovery, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Adoption and conformance](#adoption-and-conformance), independent establishment and discovery of empty relationship targets, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).

Supersedes:

- [Qualified declarations and exact uses](association-organization-and-exposure.md#qualified-declarations-and-exact-uses), only its restriction of association targets to Entity and Query result, by [Book-object targets and subjects](#book-objects-as-targets-and-subjects). All declaration, qualification, displacement and ownership rules remain in force.

## Context

A useful guide to a project's architecture must connect questions before all their answers have been produced. The organizing agent also needs to retain its own findings and rationale without making every account a human-facing page. Stable map identities and qualified associations allow those roles to coexist while preserving disagreement and exact history.

The book map consists of nodes, tags and relationships. Each node identifies an underlying
investigation; its tags and relationships describe that investigation's place in the book.
Human-facing nodes provide context-link destinations for page composition, while agent-facing
nodes make retained architectural accounts and organizing rationale discoverable within
the map.

The organizing investigations acquire project evidence and retained information, then
contribute accounts and map objects as retained side effects. Book account investigations identify
the questions answered by retained accounts and provide a way to revisit them.

In intended use, page composition consults the resulting map to select context links and,
when needed, requests further organizing help through the page-situation investigation.

Page composition is expected to choose whether and where to
display a link, using qualified relationships and applicable perspectives for broader
context. It can also present useful related destinations as see-also links without
asserting broader-than. This expected use explains the distinction between shared map
relationships and page-local presentation; the display behavior belongs to page composition.

## Decisions

<a id="architecture-overview"></a>
### Book objects and identity

Book objects are identified objects representing the book's organization and composition.
The book map has the following object types.

| Book object type | Meaning |
| --- | --- |
| BookMapNode | A node in the book map; there are two types: PageNode and AccountNode. |
| PageNode | A BookMapNode for a human-facing page; subsequent page composition adds page-composition properties such as component references. |
| AccountNode | A BookMapNode for an agent-facing investigation. It places retained accounts within the book map. |
| BookMapRelationship | An identified map object with two immutable endpoint nodes and qualified assertions describing their relationship. |
| BookMapTag | An identified topic or perspective with qualified name and description, referenced by node tag assignments and relationship perspectives. |

<a id="book-identity-and-revision"></a>
Book objects are [association-target kinds](#book-objects-as-targets-and-subjects) alongside Entity
and Query result. Their associations supply qualified attributes and organizing uses
through the common addition, supersession and withdrawal mechanisms.

The book is scoped by the application Session and configured project, without requiring
a separate Book association target. Implementation can expose a single top-level book
object as the application entry point for book functionality.

<a id="book-attribute-contracts"></a>
Concrete attribute/content contracts implement the revision units described below: a complete
relationship definition, separate incidental attributes where useful, and individual node
tag assignments. Field names and schema layout can be specified during implementation
within these behavioral requirements. TypeScript types, ID allocation, storage layout,
indexes, serialization and tool handshaking are also implementation choices.

#### BookMapNode

Every node identifies a supported investigation with defined subjects, parameters and
result requirements. These identities can be registered without evaluating the investigations.

Within the book, each registered inquiry has at most one BookMapNode. The node is a distinct
association target whose identity is determined by the underlying Query result: the Query
result carries answer designations, while the node carries organizing associations. Reusing
the inquiry, designating another answer or executing a fresh investigation reuses the same
node.

##### PageNode

A PageNode identifies a supported human-facing investigation. Book organizing investigations
create destinations from their supplied repertoire; other parts of the system can introduce
PageNodes too. In particular, page composition is expected to create PageNodes for its own
page and as destinations for navigation links from its page, using any supported human-facing
investigation. A PageNode can be defined before its underlying investigation or page
composition is evaluated.

##### AccountNode

An AccountNode identifies an agent-facing [book account investigation](book-organizing-investigations.md#book-account-investigations).
AccountNodes are created only by book organizing investigations.

#### BookMapTag

Each node tag assignment is a qualified association on the node, referring to an identified
BookMapTag whose associations supply its name and description. Each assignment is its own
qualified use, independently revisable or withdrawable.
Adding or withdrawing one assignment does not replace the node's whole tag set. Standing
alternatives and historical assignments retain their individual qualification and identity.

#### BookMapRelationship

Each BookMapRelationship has its own target identity and two fixed endpoint-node references.
Its other information is supplied through qualified associations. Multiple relationship objects can
connect the same two nodes: fixed endpoints constrain identity but do not uniquely
determine it. The two endpoints are immutable: there is no operation to change either
endpoint of an existing relationship object. Its qualified assertions can be modified or withdrawn.
Connecting different nodes requires explicitly creating another relationship object.

A relationship's operative assertion can be revised or withdrawn independently of other
relationship assertions and node tag assignments. It contains the
relationship type, endpoint roles/direction, applicable perspectives and grounds, with
supporting references and qualifications. Revision replaces that definition as a unit,
so a newly selected type cannot silently combine with separately selected grounds for an
older definition. Incidental attributes such as a label may be associated separately.
Producer provenance and derived standing/reconsideration use the common mechanisms.
Lookup from the opposite endpoint does not reverse the assertion.

Revision can change the relationship type or reverse its direction while preserving the
same relationship object and fixed endpoints. For example, an investigator can correct
"A is broader than B" to "B is broader than A", supplying the revised grounds with that
assertion. Exact references to the earlier assertion retain its earlier meaning. Relationships
intended to coexist remain separately asserted rather than superseding one another.

An endpoint index returns all relationship objects involving a node, including several with the
same endpoint pair. Consumers then acquire the qualified associations on those targets.
This avoids an arbitrary owning endpoint and does not require finding a pair-level
collection before creating a relationship object. Both endpoints expose the same assertions and standing.
Scoped discovery and reconsideration follow the [acquisition contract](#map-access).

Relationship withdrawal uses qualified association withdrawal. An association role asserts the
operative relationship. Withdrawing that use removes that assertion from the current map,
while preserving the target, historical assertion, grounds and other attributes. Another
standing alternative remains visible until explicitly displaced; withdrawing one does not
erase the others. A target with no standing relationship assertion has no current asserted
connection. A surviving label alone does not establish one, and withdrawing a label does
not withdraw the relationship. No special withdrawn type or parallel boolean flag is needed.

A relationship's explanation can also serve as its grounds; distinct explanation and
justification fields are not required merely because both words are useful. A separate
relationship label is optional. The type can supply a general label, while page composition
can author page-local link wording and placement.

<a id="tags-relationships-and-editorial-authority"></a>
### Tags, relationships and editorial authority

Tags have stable identities and qualified names/descriptions. They describe topics or
perspectives of mapped investigations, not classifications imposed on software Entities. Renaming
a tag need not retag nodes. A change in meaning may cause assignments to need reconsideration;
it cannot silently confer the new interpretation on all earlier judgments. The workflow
for reassessing and retagging existing assignments is outside the [book-organization plan](../plans/book-organization.md).

The organizing investigations own creation of the shared tag vocabulary. Page composition
controls its PageNode's tag selection, including whether to use tags recommended by
page-situation. Those recommendations reference retained tag objects and do not themselves
establish assignments on the requesting node.

The initial semantic relationship is **broader-than**, generally or with respect to
particular tags. Grounds explain why one node provides broader context for another. Module ancestry is
a lead, not sufficient grounds. Multiple broader-context destinations and qualified alternatives
can coexist. Questions and supporting accounts can justify relationships before the
destination investigations run.

Both the organizing investigations and page composition may establish or revise grounded relationships,
including destinations suggested by an underlying architecture-domain investigation. They use
the shared qualified revision mechanism, with acquisition of the earlier assertion and
grounds before supersession or withdrawal. Neither producer has automatic priority.

Shared map relationships remain independent of their use on a particular page:
omitting a defensible relationship from one page does not require withdrawing it from
the map. A page-situation investigation can return related candidates without asserting a
generic related-to edge.

<a id="accountnodes-and-pagenodes"></a>
AccountNodes and PageNodes have independent organizing roles;
there need not be a correspondence between them. There is no dedicated
supporting relationship between these node kinds. Where an account does support a
choice of page, ordinary retained grounds and content references can record that support.

<a id="book-objects-as-targets-and-subjects"></a>
### Book objects as association targets and subjects

The association-target model is extended to include BookMapNode (including PageNode
and AccountNode), BookMapTag and BookMapRelationship alongside Entity and Query result.
Their qualified attributes and uses participate in the existing association, revision,
acquisition and reconsideration mechanisms, as described under
[book-object architecture](#book-identity-and-revision).

Book objects are also supported investigation subjects. Organizing Rationale inquiries can
refer directly to nodes, tags and relationships. Subject initialization supplies typed
identity and defining information, including a node's underlying inquiry or a relationship's
fixed endpoints, with ordinary qualified acquisition for attributes and supporting content.
Any supplied qualified information records the same exposure as acquired information.
For the book account investigations' unordered subject sets, subject order is not meaningful
and is canonicalized for inquiry identity.

<a id="map-access"></a>
### Qualified map discovery and reconsideration

Add acquisition scopes for relationship discovery by endpoint or endpoint pair,
node discovery by tag, and registered-question discovery by investigation. Each records
coverage and exposure so relevant additions or withdrawals, including additions after an
empty result, participate in reconsideration. Registered-question behavior is specified in [discovery by registered investigation](investigation-audience-and-domain.md#investigation-discovery).

#### Shared book-context acquisition

Investigators can [discover registered questions by investigation name](investigation-audience-and-domain.md#investigation-discovery)
and acquire their designated answers, including retained Organizing Rationale accounts.

Book-domain investigations can discover nodes and tags, look up nodes by tag, discover
relationships by endpoint, and acquire qualified associations and content for the resulting
objects. These are operations available to investigators, including organization and
page composition, not requirements for additional human-facing investigations. An explicit
investigation of book-domain material can acquire relevant context under its contract.
Architecture-domain investigations do not thereby receive book organization.

Known objects support association inventories, including current-only and all-history
access, and acquisition of exact qualified uses/content. An inventory of references does
not itself deliver the referenced content. Dynamically acquired information is production
history, not an additional identity-bearing request parameter. The [startup context](book-organizing-investigations.md#shared-guidance-and-startup-context)
specifies what is supplied initially versus acquired on demand.

Acquisition records the requested scope and actual delivery for later reconsideration.
No saved live query or automatically maintained result set is required. Computing matches
on request versus maintaining indexes is an implementation choice. New book objects and
discovery scopes extend the existing qualified association and exposure mechanisms.

#### Node discovery by tag

An investigation can look up nodes assigned an identified BookMapTag within
the book, without enumerating every node and inspecting its assignments itself. Lookup
uses tag identity, not display-name equality, and preserves the qualified standing
assignments establishing each match. Several assignments can yield one node while their
separate supporting uses remain available. Unevaluated nodes can match.

The acquired scope tracks relevant later additions and withdrawals, including additions
after an empty result. Withdrawal of the last standing matching assignment removes the
node from current matching membership. Withdrawing one assignment does not remove a match
supported by another, although the changed use remains relevant to consumers that acquired
it. Changing a tag's description does not change its identity or matching membership;
consumers acquire the tag's meaning and its applicable exposure separately.

Single-tag lookup is required. Combinations of tags are not required for the initial
capability. This specific discovery operation does not introduce general acquisition
predicates over relationship attributes.

#### Relationship discovery and acquisition

Relationship objects can be discovered by either endpoint, with lookup using both endpoints also
able to identify the relationships between two known nodes. The operation returns all matching
target identities, including multiple relationship objects between the same nodes. Qualified association
inventory/acquisition then supplies each relationship object's assertions and attributes. A combined
operation may provide these steps conveniently without creating a new organizing claim.

Distinguish the endpoint-target inventory from inventories of current associations on
each target and from acquisition of their content. Fixed endpoints and target identities
persist after relationship withdrawal, so target discovery alone does not establish which
connections are currently asserted.

For a complete account of current relationships involving A, acquire the endpoint-target
scope and the operative relationship-association scope for every returned target, including
empty scopes on targets without current assertions. Acquire the content needed to interpret
or select those assertions. Deliberately examining only some targets yields a narrower
account, not evidence that the others have no relevant connections.

The initial approach uses endpoint-scoped discovery and ordinary association acquisition,
followed by selection using the delivered type, direction and perspective information.
No new acquisition predicates over those attributes are required. Scope tracking can be
conservative about reconsideration; it must not silently miss a previously unselected
relationship that changes meaning. These scopes do not require acquiring the whole book.

#### Reconsideration across relationships and tags

Reconsideration follows actual producer acquisitions and designated uses. Both discovery
and association scopes matter: tracking only previously found relationship objects would miss a
new relationship object, while tracking only the target inventory would miss changed
assertions on an existing object. An initially empty acquired scope still participates in change tracking.

| Later event | Effect on a producer that acquired the relevant information |
| --- | --- |
| A new relationship object involving A is introduced, even from work starting at the other endpoint | A cause through A's endpoint-target inventory, including when it was empty. |
| An existing target receives its first or another standing relationship assertion | A cause through the acquired current-association scope, including an empty scope. |
| An acquired assertion is superseded with a new type, perspective or grounds | Applicable exact-use and scope causes; earlier captured content remains unchanged. |
| The last standing relationship assertion is withdrawn | The current-association scope loses that assertion; the target and history remain available. |
| One standing alternative is withdrawn while another remains | The exact use is displaced and applicable scope changes are tracked; the surviving alternative remains. |
| An unrelated relationship connects C and D | No cause solely through A's endpoint-target inventory. |
| Relevant supporting information actually acquired by the relationship's producer changes | Existing producing-context and transitive exposure rules apply. |

The established delivery/notice timing rules still apply. Bare references and support
citations do not establish exposure to their targets. Acquiring tag descriptions or other
attributes records their actual qualified uses/scopes; unchanged IDs do not conceal changes
to acquired meaning. Human browsing or claim-free assembly does not create producer exposure.

An unevaluated investigation has no answer to reconsider, although its produced organizing
descriptions may have concerns. A composition that acquired changed organization can need
reconsideration without its separate underlying architecture-domain investigation being affected.
A local change must not indiscriminately flag unrelated book work.

Reconsideration identifies causes; it does not withdraw assertions, revise captured maps,
rerun inquiries, refresh pages, resolve disagreements or clear previous causes. A new relationship
object's introduction must participate in scope-change tracking; returning handles alone
does not provide that behavior.

<a id="coverage-and-bounded-delivery"></a>
#### Coverage and bounded delivery

A complete empty inventory establishes no matching entries in its stated scope at the
captured point. An unavailable or incomplete response does not establish absence. Delivery
must disclose the acquired scope, actual coverage and material omissions, distinguishing
references, acquired content and acquired collection scopes.

Continuation preserves a clearly identified captured population rather than silently
mixing changing populations. Page sizes, batching, continuation-token formats and index
mechanics are implementation choices within these requirements.

All-history address inventories preserve their existing semantics: withdrawal does not
remove an address from the historical inventory. Fresh status access can disclose later
standing without rewriting exact earlier selections.

Presentation can further filter the supplied page map while
preserving material qualification. It must not invent edges through hidden paths. New
interpretive groupings or relationships require investigation.

<a id="book-map-lens"></a>
### Book-map Lens and client access

The book-map Lens asks: what is the current qualified organization of this book's pages?
Its subject is the configured project's book, designated by the configured project within
the application Session. The initial contract
returns the page map, with no tag-filter or node-kind parameters:

- all PageNodes, with their underlying
  investigations, answer availability and qualified tag assignments;
- BookMapTags referenced by those assignments or the included relationship perspectives,
  with their qualified names and descriptions;
- BookMapRelationships whose endpoints are both PageNodes, with their fixed endpoints and current qualified assertions,
  including direction, perspectives, grounds and supporting references.

AccountNodes and relationships with an AccountNode endpoint are omitted from the result,
as are tags used only by omitted material or not used in the page map. Filtering does not infer
relationships between PageNodes from paths through omitted AccountNodes.
Investigating whether this leaves substantive connectivity gaps, and designing mechanisms
to address them, is outside the [book-organization plan](../plans/book-organization.md).

The result preserves standing alternatives, relevant status and coverage. A relationship
object without a current assertion does not establish a connection. Full investigation
answers and supporting accounts need not be expanded into the map; references allow their
separate acquisition. Tag lookup remains available to investigators, and presentation can
filter the supplied map.

The Lens produces a captured qualified Projection, not a live mutable view. Exact earlier
Projections remain unchanged; a new Lens application obtains a new current selection.
Complete page-map coverage does not require one eagerly expanded payload: bounded delivery and
continuation follow the [coverage requirements](#coverage-and-bounded-delivery).

#### Client access to book objects

The structured book-map result and object-access APIs are machine-facing application
delivery for clients and page composition. Human renderings of that material, including
trial renderings, are human-facing Presentations subject to the
[human output boundary](../app-specification.md#human-output-boundary). Agent-facing
organizing answers returned to application callers carry no human-readability promise;
rendering them for a human still requires that boundary to be met. When adequate human
explanation requires further investigation, disclose the representation limit rather than
presenting raw content as an adequate explanation.

Book objects and map results exposed to clients have supported, non-mutating application APIs with typed
identities and results. Clients can inspect objects, discover their associations and acquire
selected content with its qualifications and status without navigating ledger or storage
internals. The Lens supplies a coherent map snapshot; object access supports more focused
inspection and acquisition.

Exact captured information remains exact. Obtaining current associations or status requires
an explicit lookup.

#### General client-access principle

The application-boundary principle is that all objects returned to clients which comprise
or contain retained content have supported, non-mutating access APIs. They expose identities,
content, qualifications and applicable status without requiring knowledge of storage
internals, and distinguish exact captured information from explicit current-state lookups.
The [book-organization plan](../plans/book-organization.md) applies this requirement to its new book objects and map results. Auditing or
retrofitting all existing returned objects is separate work.

Conformance of existing client-returned objects has not been assessed. Assessment and any needed remediation are assigned to the backlog entry “Audit retained-content client access.” Completing the book-organization plan does not establish conformance of the existing APIs.

<a id="integration-surface"></a>
### Integration surface

The book-organization integration surface provides these capabilities for application callers and other PostCode components.
Method names, signatures and API packaging are implementation choices.

| Capability | Intended use |
| --- | --- |
| Run book-survey | Application-requested organizing work through the application boundary. |
| Run page-situation for an existing PageNode | Direct application requests and trials; subsidiary work during page composition when page composition is implemented. |
| Register or reuse a PageNode for a supported human-facing inquiry | A shared internal capability for organizing investigations, trial setup and other PostCode components, including future page composition. |
| Establish a BookMapRelationship with fixed endpoints | A shared internal capability for organizing investigations and future page composition. Existing objects can be discovered by endpoints and explicitly selected for reuse. |
| Execute either book account investigation | Internal execution for validation and the future reconsideration mechanism. |
| Obtain the book-map Lens result and inspect returned objects | Client access to the qualified page map through the non-mutating access APIs. |

PageNode registration establishes or reuses the inquiry and its node identity without
evaluating the inquiry. It is a mechanical identity operation: it creates no tag assignments,
relationships or claims of organizing usefulness. Those are separate qualified contributions.

BookMapRelationship establishment likewise creates an identity with fixed endpoints without
asserting a relationship. A producer can discover existing objects by endpoints and select
one to reuse, or establish a new object. Endpoints alone do not determine reuse, since several
relationship objects may connect the same nodes. The operative assertion is supplied or
revised through qualified contributions.

Investigating agents also receive the [discovery and acquisition operations](#map-access)
appropriate to their contracts. Creating BookMapTags belongs to the organizing investigations'
contribution capabilities, not this integration surface. It likewise provides no direct
setters for organizing relationships or assignments.

Retained accounts and organizing associations are revised through the existing qualified
contribution and designation mechanisms, preserving their contracts, authority and production
history; no separate book-organization update API is introduced.

<a id="rationale-and-alternatives"></a>
## Rationale and alternatives

- A node is distinct from its inquiry and immutable answers: placement can evolve without changing the question or rewriting its earlier answers. A one-page-per-retained-account model would force organizing knowledge into human-facing explanations.
- Book objects are distinct from software Entities. Sharing association machinery does not make a tag or page a thing in the software under study.
- Independent relationship objects avoid an arbitrary owning endpoint. A pair-level collection adds a lookup and amendment layer without helping independent revision; endpoint-pair identity would prevent distinct relationships between the same nodes. Immutable endpoints make changing participants an explicit new object, while type and direction remain revisable claims.
- One qualified operative assertion keeps type, roles, perspectives and grounds coherent. Separate attributes for each would permit combinations no producer asserted. Ordinary withdrawal already provides history and alternatives; a withdrawn type or boolean would duplicate that lifecycle.
- The client Lens exposes the page map. AccountNodes help organizing work but do not by themselves offer human destinations. Filtering preserves existing assertions; interpreting a hidden path as a new relationship requires separate investigation.
- Scoped discovery avoids requiring every organizer to acquire the whole book. It supplies exposure to new entries as well as changes to known uses; inspecting only currently matched content would miss new relationships and tags.
- Non-mutating client inspection keeps retained information usable without exposing storage internals or permitting accidental mutation. Creation and qualified revision remain separate capabilities.

<a id="adoption-and-conformance"></a>
## Adoption and conformance

The existing implementation has Entity and Query-result targets, exact qualified uses and exposure tracking, but no book objects, book-map Lens or the new discovery scopes. The [implementation plan](../plans/book-organization.md#milestones) supplies those capabilities before they are advertised. Existing association, identity, provenance and disclosure rules remain binding; no migration exception permits unqualified book state.

The general non-mutating client-access requirement also applies to existing returned objects. Their conformance is unknown. The backlog entry “Audit retained-content client access” assigns assessment and any needed remediation of existing APIs. The [book-organization plan](../plans/book-organization.md) implements and verifies the requirement for new book objects and map results only. Existing qualified-access guarantees remain applicable during that assessment.

The target extension changes only the exclusive target list in the earlier declaration decision. It does not replace Entity identification roles, Query-result designation semantics, compatible-target supersession, atomic acceptance, exact grounds, cross-owner reuse or the absence of newest-wins selection.

Empty relationship targets are valid and discoverable. Implementation may batch establishment and the first qualified assertion to avoid unnecessary empty-object churn, while retaining the independent establishment capability and truthful scope events. No new automatic pair-deduplication rule follows.
