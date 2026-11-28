# ORGANIZE planning discussion

Status: working design notes; non-governing
Started: 2026-11-27

These notes consolidate ideas, rationale, working agreements and open choices. They
are not a dialogue log, approved plan, accepted decision record, or implementation
authorization. Working agreements can be revisited; recommendations are identified
where a choice remains open.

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
first; it also generalizes map nodes beyond PageCompositions.

## Working agreements

- One agent session is responsible for the initial survey. Dialog handshaking and
  artifact-submission granularity are implementation choices.
- The agent uses PostCode's subject-based evidence interface, not unrestricted filesystem
  access. Mechanical discovery establishes references; further evidence is acquired as needed.
- Useful architectural learning can be retained without requiring polished reader-facing
  explanations. Qualified accounts remain available through subject Entity associations.
- Map nodes identify investigations, including prospective investigations. Internal organization
  nodes make supporting work discoverable to future organizing investigations. PageCompositions
  add reader-facing composition properties to the shared map-node concept.
- Prospective treatments use named investigations: entity-overview, architectural-concept
  investigations, and explain of retained content. This follows the PostCode-wide aim of
  stability and familiarity rather than unrestricted free-prose architectural questions.
- The organizer and PageComposition can both establish or revise qualified broader-than
  relationships. PageComposition retains editorial responsibility for its displayed links.
- Organizing requests must be possible in fresh agent sessions using retained state.
  Session reuse is an optional implementation optimization, not a correctness dependency.
- Explain can take selected book-level content as well as architectural content.
- Additional standalone judgment-node kinds are not needed for the initial design.

These settle the direction sufficiently to develop a proposal, not every operation,
subject, content schema, relationship contract, or lifecycle detail.

## Initial survey

### Responsibility and guidance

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

A Map node has a continuing identity tied to an investigation, qualified tags, and
relationships with other map nodes. Its investigation may be unevaluated. A title alone
is insufficient: registration requires a supported question, subjects, parameters and
result requirements.

PageComposition retains its page-specific properties while sharing these organizing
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

## Evidence access and existing discovery mechanisms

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

Both the organizer and PageComposition can establish grounded broader-than relationships,
including for destinations suggested by the underlying investigation. Their assertions
belong to the shared organization. PageComposition need not ask the organizer to approve
a relationship it can already justify.

PageComposition selects, places or omits candidate links. A broader-context link references
the qualified broader-than relationship it presents, including any perspective tags.
A see-also link can present a useful related treatment without asserting broader-than.
The role is contextual, not a globally exclusive classification of the destination.
Returning related candidates does not automatically require a new persistent edge type.

Revision uses the ordinary qualified mechanism, not priority by producer or recency.
After acquiring an existing assertion and relevant grounds, PageComposition or the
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

Accepted artifacts are a candidate recovery boundary: a replacement execution inspects
what was retained and continues the need, without assuming an unacknowledged submission
succeeded. Work not submitted may have to be repeated. Recovery does not prescribe
submission granularity. Restarting an agent within retained application state is distinct
from restoring PostCode after its application Session ends; cross-session persistence
is still outside this item.

### Retained organizing rationale and an optional reader-facing explanation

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
with a PageComposition for the resulting reader-facing treatment of the book's organization.
This separates retaining useful rationale from deciding whether readers would benefit from
an explanation. It does not require publishing every rationale artifact or having ORGANIZE
write polished introductions during its survey.

The rationale accounts could also be represented by internal map nodes, alongside
prospective PageCompositions for explain of those accounts. Both could carry an identified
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

## Questions to resolve in the proposal

- What are the exact initial/later request and result contracts, including coverage,
  partiality, no suitable candidates, limits and failure?
- Which survey inquiries do internal nodes identify when one agent produces multiple
  architectural accounts? What node roles and relationship meanings are initially supported?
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
