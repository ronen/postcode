# ORGANIZE planning discussion

Status: working design notes; non-governing
Started: 2026-11-27

These notes consolidate ideas, rationale, working agreements and open choices. They
are not a dialogue log, approved plan, accepted decision record, or implementation
authorization. Working agreements can be revisited; recommendations are identified
where a choice remains open.

The [ORGANIZE proposal](organize-proposal.md) is now the primary document for iterating
the design. These notes retain supporting rationale and alternatives rather than a
parallel proposal or a chronological record of edits.

Planning terminology distinguishes **later work**, expected or necessary on the primary
development path but outside the current scope, from **future work**, speculative capabilities
that may or may not be pursued. This distinction does not change ordinary temporal references
to later investigation executions or future consumers of retained information.

## Purpose and scope

ORGANIZE develops a justified investigation guide for one configured TypeScript project.
It establishes useful entry points and relationships before page composition exists,
then helps situate particular architectural accounts as organizing needs arise.

The survey learns enough architecture to justify its recommendations without completing
every treatment it recommends. Grounds for recommending an investigation are distinct
from knowing what it will conclude. A shared interface can justify investigating a
common interaction without establishing identical behavior across all implementations.

Page composition, GUI design, automatic page refresh, cross-session persistence/sharing,
and a repository-wide root remain outside this item. The initial survey is bounded;
neither successful execution nor a populated map establishes exhaustive coverage.

Starting material: [upcoming work](../steering/upcoming-work.md#organize), the
[book-model handoff](book-model/README.md), and notes/organize-design-handoff.md in the
sibling book-planning worktree, read on 2026-11-27. The latter and related discussion
include provisional material not present on this branch. The working direction here
departs from the handoff's assumption that a reader-facing entity-overview must be run
first; it also generalizes map nodes beyond PageNodes.

## Working agreements

- One agent session is responsible for the initial survey. Dialog handshaking and
  artifact-submission granularity are implementation choices.
- The agent uses PostCode's subject-based evidence interface, not unrestricted filesystem
  access. Mechanical discovery establishes references; further evidence is acquired as needed.
- Useful architectural learning can be retained without requiring polished reader-facing
  explanations. Qualified accounts remain available through subject Entity associations.
- Map nodes identify investigations, including prospective investigations. Internal organization
  nodes make supporting work discoverable to future organizing investigations. PageNodes
  add reader-facing composition properties to the shared map-node concept.
- Prospective treatments use named investigations: entity-overview, architectural-concept
  investigations, and explain of retained content. This follows the PostCode-wide aim of
  stability and familiarity rather than unrestricted free-prose architectural questions.
- The organizer and page composition can both establish or revise qualified broader-than
  relationships. Page composition retains editorial responsibility for its displayed links.
- Organizing requests must be possible in fresh agent sessions using retained state.
  Session reuse is an optional implementation optimization, not a correctness dependency.
- Explain can take selected book-level content as well as architectural content.
- Additional standalone judgment-node kinds are not needed for the initial design.

These settle the direction sufficiently to develop a proposal, not every operation,
subject, content schema, relationship contract, or lifecycle detail.

## Initial survey

The book-survey investigation retains a small designated answer for coverage, limitations
and unresolved leads. This replaces the earlier status-only direction: later organizers
need a known place to discover what the survey examined and left unexplored. Discovery by
registered investigation finds the book-survey inquiry; ordinary answer acquisition supplies
its qualified coverage account. Accounts and
map objects remain side effects, without duplication in the survey answer. A current
qualifying answer satisfies the survey prerequisite within the configured project,
basis and application Session, including limited coverage; failure with incidental retained
artifacts does not. Equivalent requests use ordinary reuse, while explicit fresh execution
preserves the inquiry identity and earlier history without automatically displacing answers.

### Responsibility and guidance

Organizing investigations follow the existing initiation and resource-authorization rules.
Direct calls run under their request's authorization. Page-situation work initiated during
page composition is subsidiary work attributed to the page request, sharing its resource
limits and cancellation. Startup surveying must serve an authorized parent request or an
authorized autonomous-work policy; startup alone does not authorize spending. This applies
the existing mechanism without adding another authorization workflow.

One agent session owns the bounded survey and adapts its choices as it learns. Iteration
through tool calls does not require an outer coordinator to launch a new investigation
for every subject or lead. The manual exploration did not demonstrate a need for that
outer loop. Host responsibilities still include validated acquisition and acceptance,
qualification, attribution, cancellation and whole-request limits.

Candidate task framing:

> Survey the project to propose an initial organization for a reference book about its
> architecture. Identify worthwhile treatments using the available named investigations,
> and establish enough architectural understanding to explain why those treatments and
> their relationships are useful. You need not complete the treatments you recommend.

Guidance should identify useful perspectives without imposing a mandatory report outline:
project purpose and external boundary, significant responsibilities, collaborations,
broader contexts for local concerns, and distinctions beneath superficially similar
structures. Module organization supplies leads and a coverage check; it does not dictate
the book's structure.

Following a characteristic interaction or checking a contrasting implementation are
useful tactics when they resolve a particular uncertainty. They are not required steps
regardless of available evidence. Cockatiel's expected findings must not be embedded as
outcomes in general survey instructions.

The agent needs the actual investigation catalogue, subject constraints, available
retained context, tool/content contracts and resource bounds. Names alone do not explain
what a prospective treatment can investigate. Outputs should distinguish architectural
findings from organizing judgments and disclose coverage, remaining leads and why work
stopped. Bounds must include reused and unproductive acquisitions, not only new findings.

### Retaining architectural learning

The deliverable is organization; architectural learning is supporting work. Reuse
existing accounts where adequate. Retain substantive new architectural findings needed
to justify the map as independently accessible qualified content. This does not require
an account for every visited module, a complete overview, or a record of every exploratory
thought. Findings about relationships may span several subjects, and one subject may
have several complementary accounts.

| Material | Meaning and use |
| --- | --- |
| Architectural account | Findings about the software, available to later architectural investigations through Entity associations and explicit referents. |
| Organizing judgment | A qualified use of those findings to recommend treatments, assign tags, or establish graph relationships. |
| Reader-facing treatment | The answer to its own named investigation, potentially using survey accounts as supporting knowledge or as the exact subject of explain. |

Architectural investigations normally receive repository evidence and architectural
accounts, not book tags or graph structure. Explicit investigation of selected page
content remains the handoff's exception. Calling an organizing judgment an Entity
attribute does not turn it into architectural knowledge. Accounts must be independently
acquirable even if one survey execution produces both kinds of material; acquiring an
entire mixed contribution could otherwise cross that boundary.

Separate survey operations remain possible if independently reusable inquiries,
specialized methods, context size, or recovery needs justify them. Neither a separate
organization-facing overview nor progressive fulfillment of later reader-facing questions
is required by the working direction. Progressive fulfillment remains future work.

## Map nodes and their investigations

The integration surface includes the two application-facing organizing operations, internal
book account execution, internal PageNode registration, and client map/access capabilities.
PageNode registration is a mechanical identity operation shared by organizers, trial setup
and future page composition. It establishes or reuses a supported human-facing inquiry and
its node without evaluation, tags, relationships or organizing claims. Tag creation remains
an organizing contribution capability. Retained accounts and organizing associations use
the existing qualified contribution/designation mechanism for revisions, not a separate
ORGANIZE update API. See the [integration surface](organize-proposal.md#integration-surface).

The internal surface also supports BookMapRelationship establishment: a mechanical identity
operation fixing endpoints without asserting the relationship. Organizers and future page
composition can discover existing objects and select one to reuse or establish a new object.
Endpoint equality does not establish identity; several relationships can share endpoints.
Qualified contributions supply or revise each object's operative assertion.

PageNode names the persistent human-facing map object, paired with AccountNode. It replaces
the book model's PageComposition name, which could be mistaken for the result of a
page-composition execution. Page composition remains the investigation and activity that
supplies qualified attributes for that object. BOOK should carry this object rename into
its model and contracts.

Each registered inquiry has at most one BookMapNode within the book. Its stable Query result
determines the node's identity, but the two are distinct targets: answer designations belong
to the Query result and organizing associations to the node. New answers and fresh executions
do not create another node. Human-facing inquiries use PageNodes; agent-facing book
account inquiries use AccountNodes. Page composition can register supported inquiries and create or reuse PageNodes
for its own page and justified destinations, while tag creation remains exclusive to the
organizing mechanism. Page composition can use any supported human-facing investigation;
the supplied repertoire restricts organizers' destination selection. Page-situation requires
an existing originating PageNode, whose inquiry may be outside that repertoire. It does not
create a missing originating node; requests supplying an unplaced inquiry or an AccountNode
are rejected. Direct trial setup establishes the originating PageNode before requesting
organizing help. AccountNodes identify agent-facing book account investigations and are
created only by book organizing investigations. Book objects can themselves be investigation subjects,
with typed identity and defining information supplied initially and qualified attributes
available through acquisition. Book account subject sets have order-independent identity.

The current proposal assumes that running PostCode creates one book for the configured
project within the application Session. No separately identified Book association target
is needed; a top-level application API object can still provide the entry point for book
functionality. Multiple independent books for independent projects are a future-work
candidate. A joint book sourced from related projects, explaining how they work together,
is a further distinct candidate.

The client book-map Lens returns PageNodes, their referenced tags and relationships whose
endpoints are both PageNodes. It omits AccountNodes, relationships to them and tags unused
in the page map; organizing investigators retain full-map acquisition access. Filtering
does not infer connections through hidden nodes. Node tag assignments are associations on
nodes referencing tag objects; relationship perspectives are part of the relationship
assertions. Full underlying answers and supporting accounts can be acquired separately. Page-map coverage permits
bounded delivery and continuation; it does not require an eagerly expanded payload.

Keep an eye on whether excluding AccountNodes and relationships to them leaves connectivity
gaps that make the client map less useful. Investigating those gaps and mechanisms to address
them is explicitly deferred beyond ORGANIZE. The retained full maps can support later
assessment of whether paths through omitted nodes would help client navigation; this is not
an additional ORGANIZE trial requirement. If this proves consequential, candidates include having
organizers retain explicit bridging relationships between PageNodes, having the Lens produce
a derived map with bridges, or having the application API synthesize navigational links
across AccountNodes. No approach is selected. A path through an AccountNode does not by
itself establish a semantic relationship such as broader-than; any bridging mechanism must
define what the returned connection means and preserve its grounds and qualifications.
The current proposal continues to omit these paths without inferring replacement relationships.

All client-returned objects comprising or containing retained content should have supported,
non-mutating access APIs. ORGANIZE applies this to its new book objects and map results;
auditing or retrofitting existing objects is separate work. Clients can inspect identities,
associations, content and qualifications without reaching into storage internals. Exact
captured results remain exact, with explicit lookups for current associations or status.

A Map node has a continuing identity tied to an investigation, qualified tags, and
relationships with other map nodes. Its investigation may be unevaluated. A title alone
is insufficient: registration requires a supported question, subjects, parameters and
result requirements.

PageNode retains its page-specific properties while sharing these organizing
properties. Internal organization nodes need not have page compositions and must be
distinguishable from treatments offered to readers. "Internal organization node" is the
interim term, replacing "survey node"; choose the final name when preparing the proposal.
The exact role/type representation remains open; conceptual specialization does not dictate TypeScript
inheritance or storage structure, or duplicate nodes for the same investigation.

Both internal organization nodes and page composition situate underlying investigations
in the book. This does not require a separate execution to create every node: broader
survey work may establish several nodes and relationships. An investigation's answer,
its organizing description, and a particular immutable contribution are distinct things.

The graph and Entity associations serve complementary consumers. Architectural
investigators discover accounts through Entities; organizing investigators can also
discover survey work through internal nodes, tags and graph relationships. The graph
is not intended to replace subject-based architectural discovery.

A reader-facing book map could exclude internal nodes. Lens selection versus Presentation
filtering is open. Filtering must preserve relevant qualification and must not invent
relationships between visible nodes merely because a hidden path connects them.

Chapters are a possible future node kind. A book-level investigation could produce a
grouping and authored introduction, so chapters need not contradict investigation-backed
node identity. No chapter contract, generic node-extension mechanism, or standalone
judgment-node kind is required now. Existing tags, relationship grounds and organizing
content can retain judgments without automatically turning each judgment into a node.

Chapters and tables of contents could extend the same approach into an overall book-like
structure that can be focused on a current concern. Organizing artifacts could carry both
the "about book organization" tag and architectural topic/perspective tags. A UI could
select relevant chapter or TOC accounts and present the treatments they organize; those
destination treatments need not themselves carry the "about book organization" tag.
Multiple qualified arrangements could coexist rather than requiring one universal hierarchy.

Tags select relevant organizing material; they do not alone establish chapter membership,
reading order, or the coherence of a newly assembled TOC. A display of retained structure
can be selected and filtered, while a newly judged grouping or reading path calls for
organizing investigation. In particular, broader-than does not automatically mean chapter
membership or reading precedence. This connects the future chapter and purpose-focused
organization ideas without adding them to ORGANIZE's initial deliverables.

Candidate relationships alongside broader-than include "prerequisite for understanding"
and "suggested prior reading". They express a grounded reading dependency or recommendation,
not containment or greater breadth. A prerequisite concerns understanding assumed by a
treatment; suggested prior reading can offer a helpful route without claiming necessity.
One relationship with a strength qualification versus separate types remains open.
Grounds can identify the relevant knowledge, audience assumptions or perspective, so a
reader already familiar with that knowledge need not follow the suggested destination.
Such edges can support chapter/TOC reading paths without requiring one total order or
making every introductory treatment a prerequisite. These remain candidates for the
future reading-structure capability, not additions to the initial broader-than contract.

Retained organizing accounts could themselves have internal organization nodes, as explored
below. Their underlying investigations could concern book organization as well as software
architecture. Each would still be an investigation-backed node, not a new kind of node for
an unsupported standalone judgment.

## Prospective treatment repertoire

BOOK planning owns selection of the initial human-facing repertoire and identifies the
substantive implementations it needs. It can begin with stubs whose explanation text
identifies their stub status and reports their question and arguments, including subjects
and parameter values. ORGANIZE's live Cockatiel trial uses realistic declarations backed
by such stubs, retaining them for BOOK to reuse or adjust. Meaningful declarations support
judging the proposed destinations even though stub answers do not establish architectural
answer quality. Mechanism tests can use arbitrary test-specific names and signatures.

This deliberately departs from the steering expectation that ORGANIZE implements
entity-overview first and BOOK receives that implementation. The organizing capability and
map remain ORGANIZE deliverables; BOOK planning owns the substantive repertoire dependency.
The steering implication is reported here without editing the maintained steering document.

The [named-investigations principle](../steering/design-principles.md#named-investigations)
aims for stable, familiar investigative actions throughout PostCode. ORGANIZE works
within that repertoire; it does not introduce an arbitrary-question service.

| Candidate treatment | Planning boundary |
| --- | --- |
| Entity-overview | An introductory account of what a subject is, does, and how it fits into the system. Exact subjects and expected scope remain to be designed, including the project root. |
| Architecture-concept | A supported architectural perspective applied to suitable subjects. Initial concepts, subject cardinality and result forms remain open; existing module state-behavior is one starting capability. |
| Explain | Clarify exact retained content, including survey findings not previously offered as a reader-facing treatment and book-level organizing content. The content must identify the subject promised by the destination. |

Explain provides flexibility without free-prose question parameters. A preliminary
account of application/policy interaction can be a useful subject without already being
the finished explanation. A bare suggestion to investigate something is not automatically
an adequate substitute for that architectural subject.

Explain's subject remains the exact retained selection. Revising the survey account
does not silently retarget an existing explain investigation. How later organizing work
offers revised treatments while preserving earlier ones needs to be addressed.

Current implementation supports module functionality and state-behavior, and clarification,
decomposition and examination of selected content. Project/group overview and the generic
concept family are not delivered merely because the book examples name them. Existing
follow-up options carry a delegated question but have owner/key-specific identity; this
is not an adopted route for adding unrestricted questions or semantic deduplication.

### Reader-facing designation and guidance for later work

ORGANIZE adds a declared reader-facing property to investigation definitions and requires
every entry in its injected reader-facing repertoire to carry that designation. Other
uses of the property are left to later work.

- BOOK could require PageNode's underlying investigation to be designated
  reader-facing.
- An explain investigation, or a distinct operation if later design warrants one, could
  turn an exact internal account into a reader-facing explanation while preserving its
  qualifications and provenance. ORGANIZE does not decide between explain and a separate
  humanify operation or implement that behavior.
- Audience and evidence access are separate concerns: for example, a reader-facing
  explanation of organizing rationale would still concern book-level information.
  The proposal now defines independent audience and domain declarations and a content-level
  domain boundary; extending explain to book-domain subjects remains later work.

The current operation definition in [dialog.ts](../src/lib/contributions/dialog.ts) and
its catalog extension in [operations.ts](../src/lib/contributions/operations.ts) have no
explicit audience property. Existing human-output obligations do not themselves supply
an investigation-level designation. The designation states intended use rather than
mechanically certifying the readability of every answer.

### Output formats: guidance for later work

Consider instructing investigations to produce human-facing prose in Markdown. This offers
headings, lists, emphasis and other useful text structure without requiring a richer
semantic prose model. It is a candidate approach for later work, not an ORGANIZE formatting
requirement. Markdown labels or captions within diagrams are another possibility where
the relevant renderer supports them; diagrams retain their own content contracts.

An investigation's result contract could require a particular text format or declare
acceptable formats and let the agent choose among them. The selected format should be
explicit to consumers. Audience and output format are separate properties: human-facing
text could require Markdown while agent-facing results might use plain text, Markdown or
structured JSON, with or without a domain-specific schema as appropriate to the consumer.
Agent choice would remain within the formats the contract and consumers support.

Experiments could compare these representations for agent-facing accounts using downstream
investigation usefulness, preservation of qualifications and references, validity and
acquisition cost. No format is selected as generally best for agent consumption. JSON
syntax alone does not supply shared semantic meaning, and Markdown text structure does
not replace the typed architectural content needed for diagrams or semantic acquisition.

The current [prose content contract](../src/lib/contributions/catalog.ts) retains a text
field without an explicit format discriminator. The precise recorded candidate for
semantically structured prose was not located in the searched steering, notes and backlog;
the adopted [structured explanation decision](../docs/decisions/structured-architectural-explanation.md)
already distinguishes prose from specialized semantic content. Later work should relate
the Markdown proposal to any broader prose-structure proposal before treating it as a
replacement.

## Evidence access and existing discovery mechanisms

Domain is fixed for retained content by its acceptance contract, before answer designation.
Content defaults to the producing investigation's domain unless an explicit permitted output
contract provides otherwise. Architectural Survey accounts produced by an organizer use
their architecture-domain contract; other organizing content remains book-domain. Designation
checks compatibility and cannot relabel an item. Architecture-domain content can participate in
book-domain answers where the result contract permits; book-domain content cannot be included
in architecture-domain answers. This replaces the earlier overly strict prohibition on one
item participating in answers to inquiries in both domains. This allows the organizer to retain
architectural learning without pretending that it had no access to book organization.
Actual production exposure remains recorded; trials assess whether architectural accounts
exclude organizing judgments.

All existing investigations are architecture-domain. Declarations can specify a fixed domain
or derive it from subjects before execution, allowing a later explain operation to support
architectural, book and supported mixed selections. Mixed selections are book-domain.
The access boundary covers indirect discovery and whole-contribution acquisition as well
as direct item reads. Mechanical provenance can name a book-domain producer without
delivering its organizing accounts. Registered architectural questions remain discoverable
regardless of who registered them, without exposing their placement or rationale; registration
does not establish architectural truth. The [proposal](organize-proposal.md#investigation-designations)
defines these rules and their validation requirements.

Rationale startup discovery uses registered questions for the organizing-rationale
investigation, followed by ordinary designated-answer acquisition. This new general
capability discovers the inquiry being answered, not the operation that produced its
answer. It covers accounts with different subject sets and does not require map nodes.
It replaces the proposed conventional topic under a common organizing target, whose
target object had not been defined. No special rationale topic key or Book object is
needed solely for this lookup. An optional map tag for "About this book" remains a
separate idea for future work.

The survey uses PostCode's existing subject-based evidence interface. Module discovery
establishes common Entities and qualified identifications; organization and symbol
findings have corresponding identity mappings. Source access takes established module
or artifact references and returns captured evidence. Survey contributions and destination
subjects should reuse those identities rather than recreate Entities from filenames.

Available mechanical accounts include module population, organization/placement, exports
and documentation, and direct dependencies/structure. They provide qualified structural
facts and navigation. They do not by themselves establish responsibilities, runtime
interactions, book tags or broader-than relationships. Documentation remains an assertion.
Unavailable or partial findings must not become claims of absence.

No mandatory initial inventory/organization payload is selected. Minimal discovery for
identity, richer analysis and agent-facing delivery are different operations and costs.
The agent can acquire further mechanical information as needed without receiving every
expanded answer first. Source-led interpretation and mechanical acquisition coexist.

Existing association inventories already allow an investigator to list an Entity's
current or historical associations, inspect declarations, then acquire selected content.
The list contains addresses rather than descriptive summaries. Entity initialization
supplies identification content; broader inventories are requested. Explicit referents
also enable discovery of content associated elsewhere, without semantic search. Handles
alone do not constitute content delivery.

An entity-overview instruction can therefore ask for relevant retained architectural
accounts associated with its subject. No book-specific context parameter is required
for that route. Other subject forms, including project scopes, need explicit coverage
checks rather than assuming every SubjectRef has Entity-style acquisition.

## Later organizing requests

Page-situation accepts one or more exact answer designations or content selections for the
originating inquiry. A need can span independently standing answers; all supplied members
retain exact identity and qualifications, and the supplied collection participates in request
identity. A controlled validation case distinguishes a joint request from a single-answer
request without requiring the live breaker trial to use multiple answers.

Every supplied member must be a designation of the originating inquiry or an exact selection
within one. Displaced designations remain eligible; unrelated members are rejected. Identity
treats the collection as unordered and deduplicated. Other supporting material is acquired
through the ordinary evidence interface.

The survey gate applies to page-situation and future page composition, not mechanical
PageNode registration, map inspection or independent book account execution. Controlled tests
can establish a valid qualifying survey answer through supported contribution mechanisms
using a test producer, without running a live survey or bypassing the gate. Surveying can establish its own destinations before
designating its coverage answer. A failed first survey does not qualify through incidental
artifacts. A failed fresh survey leaves an earlier qualifying answer usable if its designation
still stands, with qualifications preserved and the failed attempt reported separately.

Page-situation recommends existing BookMapTags for the requesting PageNode, leaving its
tag selection and assignments to page composition. When new tags are warranted, the
organizer creates them before returning their identities; a significant vocabulary decision
can also warrant an Organizing Rationale account under the discretionary retention rule.
Only the book-organizing mechanism creates tags. Page composition selects from retained
tags and requests organizing help when needed. Organizers can still assign tags to other
nodes they establish during the request.

The organizing need is identity-bearing, alongside the originating inquiry and exact answer
selection. Equivalent requests reuse ordinary results; explicit fresh execution revisits the
same question. ORGANIZE supplies a public application-boundary page-situation operation for
direct use and trials. BOOK will arrange subsidiary invocation within page composition,
without nested public Session calls. Both book-survey and page-situation are agent-facing
and book-domain. Free prose describing an organizing need does not add an unrestricted
architectural-question operation.

The current direction is to support missing organizing context, including useful related
perspectives and contrasts as well as broader treatments. A matching tag is only a lead;
the candidate's question and available accounts must fit the actual need.

Candidate request inputs are an identified underlying investigation, its exact relevant
answer or selection, and an explanation of the organizing need. The agent can acquire
the current map and retained survey work rather than receiving everything inline.

The procedure suggested by the worked cases is:

1. Understand the local account and what context is missing.
2. Inspect existing destinations, their questions, relationships and relevant accounts.
3. Reuse sufficient candidates; otherwise investigate the specific gap, potentially
   following a broader project lead when useful.
4. Return qualified candidates, their grounds, and any actual organizing changes,
   with coverage and stopping information.

A successful request may return existing unevaluated destinations without changing the
map or obtaining new architectural findings. Ordinary lookup can sometimes suffice
without invoking the organizer. The normal caller workflow remains to be selected.

Candidate results should distinguish available answers from unevaluated questions,
relevance grounds from asserted graph edges, and no suitable candidates within the
searched scope from an unresolved resource-limited search or execution failure. New
tags or nodes are not required evidence of success. A candidate's future explanation
has not already satisfied the need merely because it was recommended.

“Missing context” should not silently make ORGANIZE a general-purpose answer-repair
service. Situating a treatment among larger or neighboring concerns is organizing work;
an inadequate explanation of the treatment's own subject may instead need further
architectural investigation or a disclosed limitation. Additional-detail responsibilities
from the book model remain distinct.

## Relationship authorship, page links and revision

Relationship-object identity fixes the two endpoints, not the assertion's type or direction.
A qualified revision may change either, including reversing broader-than, with corresponding
grounds. Exact earlier selections preserve the old assertion. Relationships intended to
coexist are separately asserted rather than treated as replacements.

Both the organizer and page composition can establish grounded broader-than relationships,
including for destinations suggested by the underlying investigation. Their assertions
belong to the shared organization. Page composition need not ask the organizer to approve
a relationship it can already justify.

Page composition selects, places or omits candidate links. A broader-context link references
the qualified broader-than relationship it presents, including any perspective tags.
A see-also link can present a useful related treatment without asserting broader-than.
The role is contextual, not a globally exclusive classification of the destination.
Returning related candidates does not automatically require a new persistent edge type.

Revision uses the ordinary qualified mechanism, not priority by producer or recency.
After acquiring an existing assertion and relevant grounds, page composition or the
organizer can supersede or withdraw it with reasons, including narrowing its perspective.
If the relationship is defensible but not useful on a particular page, composition can
omit the link without changing the shared claim. Placement under a heading alone cannot
establish or negate a graph relationship.

## Qualification, reconsideration and representation

Node identity must survive changes to the current organizing description. Earlier
investigrams and exact Projections remain immutable; new contributions and qualified
selection change what is current. A node's organizing description is not an answer to
its underlying architectural investigation.

Representation remains open. Identified node targets could carry structured descriptions
through associations, or structured organization results could contain records keyed by
stable node identities. Whole-description replacement and member-level relationship
updates are alternatives to assess against the actual workflow. Neither a target nor
a structured schema automatically establishes production dependencies.

Reconsideration follows actual acquisitions and qualified uses. Relevant examples include
a survey's current-answer scope, a node's relationship lookup, and an initially empty
incoming-relationship lookup later affected by an assertion from the opposite endpoint.
New graph references alone do not establish exposure. An unevaluated treatment has no
produced answer yet to reconsider. Status does not automatically rerun investigations
or clear concerns, and local changes should not indiscriminately flag the entire graph.

Alternative supporting-context mechanisms remain unselected: recommendations attached
to a registered investigation, or supporting attributes attached to a book node. The
existing Entity association route currently supplies the main architectural discovery
path. Explicit request context participates in investigation identity; dynamically
acquired supporting information is production history. These must not be conflated.

## Guidance reuse and agent continuity

Recommendation under discussion: use shared organizing guidance with distinct objectives
for initial surveying and later requests. Initial work seeks useful project-wide entry
points; later work seeks context for a specified need and should not automatically
repeat the full survey. Prompt factoring is an implementation detail, but the differing
scope and stopping conditions are part of the behavioral contract.

Working agreement: each organizing request must be possible in a fresh agent session
over retained book state. Conversation reuse is an optional implementation optimization.
A long-lived agent could save acquisition work and preserve useful context, but must
handle context growth and changes made by other producers; correctness cannot depend
on private conversation history.

A fresh agent could receive a bounded orientation and acquire the remainder:

- Stable guidance, investigation contracts, project basis, current request and bounds.
- Current tag meanings, node questions/roles, relationships and their grounds/status.
- Relevant survey accounts, coverage limits and unresolved leads.
- Consequential organizing rationale needed to continue the book coherently.

Tags and edges alone may not preserve why an organization was chosen. Retain useful
judgments, not every prior thought or complete conversation transcript; the rationale
artifact proposal below supplies a possible form. An interpretive briefing would require
qualified production; claim-free selection must not silently author a new synthesis.
Continuity does not promise identical judgments from fresh agents.

For implementation consideration after an agent-session interruption, accepted artifacts
are a candidate recovery boundary: a replacement execution inspects
what was retained and continues the need, without assuming an unacknowledged submission
succeeded. Work not submitted may have to be repeated. Recovery does not prescribe
submission granularity. Restarting an agent within retained application state is distinct
from restoring PostCode after its application Session ends; cross-session persistence
is still outside this item.

### Retained organizing rationale and an optional reader-facing explanation

When revised rationale changes its subject set, it answers a different inquiry. If it
replaces an earlier account, designate the new answer and withdraw the earlier designation,
with withdrawal grounds referencing the replacement. Supersession remains within one
Query result target. Overlap alone does not imply replacement, so both accounts can remain
standing when appropriate. Registered-investigation discovery and current-answer acquisition
supply the current accounts; historical designations and withdrawal grounds preserve the
route from an earlier account to its replacement.

Proposal under discussion: retain consequential organizing rationale as explicit qualified
investigation content, available for reference, acquisition and revision through the usual
mechanisms. Tag descriptions can explain a particular tag's meaning and purpose; broader
content can explain choices spanning tags, such as complementary organizing perspectives,
why a simple hierarchy was insufficient, or why a tempting alternative was not used.
Local descriptions could refer to that account instead of duplicating it.

Such content could be an output of the organizing investigation already doing the work;
retaining it need not require an additional investigation execution or a new map-node kind.
It records revisable judgments and their grounds, not governing instructions for future
organizers. Exact earlier accounts remain available when current rationale changes.

A simple discovery proposal is a conventional association topic such as
`book-organization-rationale`, with guidance to retain rationale under that key and
query it when an organizer starts. The existing contribution interface supports exact
topic-key inventories for a known Entity, with current-only or all-history selection,
followed by acquisition of the listed content. It does not provide a global keyword
search across retained information. The book design must choose a known organizing
target and support this scoped lookup there; current Entity lookup does not itself
implement book-level targets. This is a small explicit retrieval convention, not a
need for semantic search or a bespoke rationale store. Acquired inventory scopes also
provide the existing route for reconsideration when matching associations change.

An interesting account could optionally become the subject of an explain investigation,
with a PageNode for the resulting reader-facing treatment of the book's organization.
This separates retaining useful rationale from deciding whether readers would benefit from
an explanation. It does not require publishing every rationale artifact or having ORGANIZE
write polished introductions during its survey.

The rationale accounts could also be represented by internal map nodes, alongside
prospective PageNodes for explain of those accounts. Both could carry an identified
book-organization tag meaning "about book organization". A map filtered by that tag could
support an optional "about this book" UI, selecting reader-facing destinations while
organizers can also inspect the internal accounts. Topic and reader-facing status remain
independent; an unevaluated explain destination does not yet supply a finished explanation.
This proposes reuse of the map and treatment mechanisms, not a separate metadata-book
system or a GUI deliverable for ORGANIZE.

An internal node would identify the investigation behind a rationale account; every
individual decision within that account need not become a separate node. The question
of identities for accounts produced together by one organizing session remains open.
The identified book tag and the conventional association topic used for startup lookup
are distinct mechanisms. Tagged map lookup might provide the organizer's discovery route
instead, once the tag's identity is discoverable; whether it replaces or complements
direct rationale lookup is still to be selected. Do not require matching a tag's display
name to carry that identity.

Explain's applicability to selected book-level content is agreed. This is an explicit
investigation of that material, not an architectural investigation receiving organizing
judgments as evidence about the software. The proposed
input boundary must therefore cover selected organizing content, including content not
already exposed on a page; the handoff currently names selected page content as its exception.
As with explain of survey content, changing the current rationale does not retarget an
investigation of an exact earlier selection or automatically refresh its explanation.

The same subject breadth may apply to the proposed explain-together investigation.
One possible use is explaining how two organizing perspectives relate, using their tag
descriptions or rationale accounts. This remains a possible application, not an established
requirement or a reason to add an ORGANIZE deliverable. Whether explain-together is a
distinct investigation or an intent within explain remains open in the shared catalogue.

## Exploration and implementation evidence

BOOK's integration review supports the repertoire scope transfer. BOOK will validate that
substantive destination investigations deliver the promised explanations, which the stub-backed
ORGANIZE trial cannot establish. BOOK should also exercise link selection after relationship
direction reversal, preserving the original Projection while fresh composition interprets the
current qualified assertions and endpoint roles. The steering ownership update remains
separately human-directed.

ORGANIZE's completion goal is an implemented and verified book-organizing mechanism,
including both book organizing investigations and both independently executable book account
investigations. Direct execution and answer-quality evaluation remain in scope; they can
be separate implementation milestones but are not deferred to subsequent work.

No current application workflow directly executes book account investigations. Their expected
operational consumer is a future mechanism that performs reconsideration; the present
mechanism only flags concerns. ORGANIZE still verifies their independent execution while
book organizing investigations supply their answers during normal organizing work. Independent execution is an internal
investigation capability used by validation, not a new public application-boundary operation.
Trial records and readable map renderings identify any destinations evaluated with stubs,
so answer availability is not mistaken for a substantive explanation.

- [Survey-procedure exploration](cockatiel-survey-procedure-exploration.md): manual
  inspection of the pinned Cockatiel revision, with all 53 manifest file hashes verified.
  It identifies accounts of application-supplied work, shared versus per-call state,
  differing mechanisms behind a shared interface, and supporting strategies. These
  motivate relationship-focused survey work and explain subjects spanning modules.
- The same note compares historical Cockatiel mechanical deliveries with that scan.
  They could replace manual import/export/placement navigation, but source interpretation
  remains necessary. No representative current Cockatiel timing was established, and
  historical Session references cannot be reused directly in a new Session.
- [Context-request exploration](cockatiel-context-request-exploration.md): one case reuses
  existing survey accounts; another investigates admission versus cancellation. It exposes
  relevant-but-not-necessarily-broader candidates and successful work without map mutation.
- These are meta-level explorations of procedural needs, not autonomous-discovery tests,
  implemented-organizer trials, or generated page-composition results. Prior knowledge
  was useful input. They suggest designs without validating their quality or cost.
- Current ledger registration is separate from execution. The public application Session
  rejects overlapping operations. Any child investigation coordination must respect the
  application boundary; one surveying agent does not itself require nested public calls.

The implementation must still run and retain a live Cockatiel initial survey and later
breaker context request, including sparse/unhelpful findings, map before/after, candidate
grounds and missed connections. The bulkhead comparison is optional. Mechanism checks
and judgments about architectural usefulness remain separate.

<a id="implementation-findings"></a>
### Implementation findings for plan preparation

These findings were inspected during proposal development on 2026-11-27. Recheck them
against the implementation baseline when preparing the plan; they are implementation
leads rather than additional design requirements.

- The [contribution model](../src/lib/contributions/model.ts) separates a production's
  actual invocation and input history, retained item addresses, and designated answers.
  One production can retain multiple investigrams/items without unique questions or
  answer designations. A composite answer can select several items.
- [Ledger registration and acceptance](../src/lib/contributions/ledger.ts) allow registering
  a Query result without running its inquiry, then designating content produced by another
  invocation as its answer. Newly submitted and previously retained content can be selected.
  The target Query result must already exist. Actual producer provenance is unchanged.
- Additional result designations are permitted, but a production's own `report.answer`
  must refer to its invocation's Query result. Do not confuse designating other answers
  with reporting that those inquiries were separately executed.
- [Result tests](../test/contribution-results.test.ts) exercise redesignating an earlier
  summary question during examination, retaining undesignated content, and rejecting
  another question's designation in the attempt's own reported answer.
- The [dialog tools](../src/lib/contributions/dialog.ts) provide acquisition but no general
  agent-facing query-registration operation. The organizer needs suitable coordination
  and tool support; registration alone does not make a new operation executable.
- [Result-contract checks](../src/lib/contributions/outcomes.ts) inspect selected content
  types and explicit mechanically checkable requirements. [Content contracts](../src/lib/contributions/catalog.ts)
  check shape/reference integrity and define meaning; neither establishes substantive
  adequacy. Evaluate that separately with live trials and fixtures.
- Entity topic lookup, exact acquisition and exposure tracking provide reuse points.
  Book-level targets, graph lookup scopes and the proposed operation repertoire still
  need implementation. Public Session operations reject overlap; subsidiary work needs
  coordination inside the application boundary, not nested public calls.
- Current filtered acquisition is limited to [selection scopes](../src/lib/contributions/model.ts):
  an Entity's identification associations, all associations, one/all topic keys, or a
  Query result's designations, with current-only/all-history selection. The acquired rule
  is retained, and [status derivation](../src/lib/contributions/status.ts) matches later
  additions and applicable withdrawals; this is more than filtering one snapshot.
  There is no general content predicate or maintained join over changing attributes such
  as "links whose current relationship type is broader-than". That would be new scope
  behavior. Scope tracking derives reconsideration, not automatic delivery or rerunning.
- Splitting query identities does not split actual production input histories. Preserve
  truthful exposure attribution when defining the survey's submission granularity.

The focused-inquiry direction is now settled in the proposal. These findings explain why
it can reuse existing designation support while still requiring organizer-specific work.
The final plan should carry actionable gaps and constraints; decision background should
retain only facts material to the chosen model and its conformance.

## Questions to resolve in the proposal

- What are the exact initial/later request and result contracts, including coverage,
  partiality, no suitable candidates, limits and failure?
- What are the precise focused-inquiry contracts for internal nodes? What node roles
  and relationship meanings are initially supported?
- Which entity-overview subjects and architectural concepts are needed for executable
  prospective treatments? How are revised exact-content explain destinations handled?
- What initial evidence/context is supplied, and what is acquired on demand? What
  resource bounds and performance checks are proportionate?
- What qualified acquisition scopes and update behavior must the map expose, including
  relevant new incoming relationships and tag-meaning changes?
- What retained rationale and startup acquisitions are needed for fresh organizing sessions
  and recovery within the supported application lifetime?

Detailed representation and handshaking can follow the behavioral requirements. Wider
reorganization, automatic reassessment and page refresh need not be introduced to answer
these questions. Record consequential model changes in the eventual planning package;
these notes do not revise governing documents or the handoff themselves.

## Maintaining the planning material

Follow the [planning sequence](../dev/planning.md): discussion, a consolidated proposal
when directed, review, then a draft package and approval/promotion. Keep these notes
organized around the current ideas and reasons; retain useful alternatives with their
status, rather than accumulating a conversational chronology. Git preserves earlier text.

Reconcile the shared [proposed-investigations catalogue](proposed-investigations.md) when
the proposal becomes coherent, rather than editing it after every discussion point.
Correct it earlier only when a material error would mislead other planning work.
