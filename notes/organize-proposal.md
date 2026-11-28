# ORGANIZE: Book organization

This is the working proposal for book organization. It consolidates the
[discussion notes](organize-planning-discussion.md) into a design we can refine before
preparing an implementation plan and associated decisions.

<a id="context-and-scope"></a>
## 1. Context and scope

PostCode presents a project's architecture using a book model: a collection of pages
organized through **tags** identifying topics and perspectives, and a **book map**.

Running the PostCode application creates a single book for its configured project within
the application Session. ORGANIZE develops that book; support for multiple books or a
book spanning multiple projects is future work.

ORGANIZE develops the set of tags and the book map as a justified investigation guide. It surveys enough
of the project to recommend worthwhile pages and establish how they fit together,
then supports later organizing needs as individual pages are composed. Its two
*book organizing investigations* are:

- **book-survey:** establish a project-wide organization from the project and available
  retained information.
- **page-situation:** suggest tags, destinations or relationships for a particular
  investigation and organizing need, reusing or extending the map.

The scope includes the book organizing investigations, two book account investigations, and a
Lens for querying the book map. Organizing work retains architectural findings and rationale to support its
judgments. ORGANIZE accepts a supplied human-facing investigation repertoire; choosing
and implementing the application's repertoire belongs to later work.

BOOK will use the map for page composition. ORGANIZE provides the organizing capability
and the live exercise requested for BOOK planning; page composition and graphical
interaction are outside this item. Automatic page refresh, persistence across application
Sessions, changing-source continuity and a repository-wide root are also outside its scope.
Chapters, tables of contents and reading paths are possible future extensions.

<a id="architecture-overview"></a>
## 2. Architecture overview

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

Book objects are identified objects representing the book's organization and composition.
ORGANIZE introduces the following book-map object types.

| Book object type | Meaning |
| --- | --- |
| BookMapNode | A node in the book map; there are two types: PageNode and AccountNode. |
| PageNode | A BookMapNode for a human-facing page; BOOK adds page-composition properties such as component references. |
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

### BookMapNode

Every node identifies a supported investigation with defined subjects, parameters and
result requirements. These identities can be registered without evaluating the investigations.

Within the book, each registered inquiry has at most one BookMapNode. The node is a distinct
association target whose identity is determined by the underlying Query result: the Query
result carries answer designations, while the node carries organizing associations. Reusing
the inquiry, designating another answer or executing a fresh investigation reuses the same
node.

#### PageNode

A PageNode identifies a supported human-facing investigation. Book organizing investigations
create destinations from their supplied repertoire; other parts of the system can introduce
PageNodes too. In particular, page composition is expected to create PageNodes for its own
page and as destinations for navigation links from its page, using any supported human-facing
investigation. A PageNode can be defined before its underlying investigation or page
composition is evaluated.

#### AccountNode

An AccountNode identifies an agent-facing [book account investigation](#book-account-investigations).
AccountNodes are created only by book organizing investigations.

### BookMapTag

Each node tag assignment is a qualified association on the node, referring to an identified
BookMapTag whose associations supply its name and description. Each assignment is its own
qualified use, independently revisable or withdrawable.
Adding or withdrawing one assignment does not replace the node's whole tag set. Standing
alternatives and historical assignments retain their individual qualification and identity.

### BookMapRelationship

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

<a id="book-organizing-investigations"></a>
## 3. Book organizing investigations

Two book organizing investigations develop the book's organization: the book-survey investigation
establishes a useful guide from the project, and the page-situation investigation addresses a
particular organizing need. Their [retained side effects](#retained-side-effects) include
accounts that answer separate [book account investigations](#book-account-investigations).

<a id="shared-guidance-and-startup-context"></a>
### Shared guidance and startup context

The book organizing investigations share relevant guidance with the book account investigations,
including general book-organization principles that help architectural-survey identify
useful responsibilities, boundaries and interactions. Sharing those principles does not grant architecture-domain investigators
access to the particular book's organizing decisions or make those decisions architectural
evidence. Evidence access, contribution responsibilities and stopping conditions follow
each investigation's contract.

Under the [audience and domain declarations](#investigation-designations), the book-survey
and page-situation investigations are agent-facing and book-domain; the architectural-survey investigation is agent-facing
and architecture-domain, and the organizing-rationale investigation is agent-facing and book-domain.

The book-survey and page-situation investigations can register book account investigations and designate retained
accounts as their answers. Book account investigations can also execute independently to revisit
those accounts; they are not mandatory subsequent stages.

An **agent session** is one investigating agent's conversation and working context. The
application **Session** holds the retained project and book state across agent sessions.

Each organizing execution uses a fresh agent session over retained application state,
acquiring context appropriate to its contract. Conversation reuse across organizing requests
remains deferred; correctness cannot depend on private conversation history.

Drafting clarification (2026-11-28): the existing execution decision is changed only to permit
intermediate, explicitly ready, atomically accepted submissions during a book organizing
investigation. Its fresh-dialog rule and deferral of multi-operation dialog grouping remain
in force. Designating organizer-produced accounts as answers to book account inquiries does
not execute those inquiries. This narrows the earlier optional conversation-reuse direction.

After an agent-session interruption, a replacement execution inspects what was retained
and does not assume an unacknowledged submission succeeded.

For source examination, the agent uses PostCode's subject-based evidence interface.
Mechanical discovery supplies
established Entity references; source access returns captured evidence for those subjects.
Module inventory, organization/placement, exports, documentation and dependencies can
guide exploration. Interpretation still establishes architectural responsibilities and
interactions; imports or documentation alone do not prove runtime behavior.

Do not manufacture Entity identities from file names or reuse historical Session handles
in a new Session.

Supply a small explicit orientation and the information most likely to be needed
immediately, with qualified acquisition for the rest. Basic discovery for identity,
richer mechanical analysis and agent-facing delivery are different costs; startup does
not require a full expanded inventory or dependency analysis. Apply the following context
categories according to the investigation's contract; book context is not supplied to
the architectural-survey investigation.

| Context | Initial delivery |
| --- | --- |
| Task and identity | The investigation's objective, applicable book/project identities and basis, and bounds. For a page-situation request, the existing originating PageNode, its underlying inquiry, one or more relevant exact answer designations or content selections, and stated need; for book account investigations, the identified subject set. |
| Shared working guidance | Relevant book-organization principles, investigation responsibilities, available named inquiries and subject/result contracts, contribution and acquisition operations, and stopping/coverage requirements. |
| Mechanical structure | For a book survey, a bounded module hierarchy/organization view with established subject references and explicit coverage; include the whole view when small, otherwise a navigable top level. Other investigations acquire relevant structure when their contract and need warrant it. |
| Tag vocabulary | Current qualified tag names and descriptions when compact; provide explicit bounded delivery and continuation when large. Include an authoritative empty inventory when the vocabulary is empty. |
| Organizing rationale | Discovery of registered organizing-rationale questions, with guidance to acquire relevant current answers before making consequential organizing changes. Supply a small already-retained overall account directly when appropriate; do not synthesize a new unqualified startup summary. |
| Prior work | The registered book-survey inquiry and access to its qualified designated answer containing coverage, limitations and unresolved leads, plus map and architectural-account acquisition routes. |

This favors supplying the compact vocabulary an organizer needs to interpret the map,
while selecting substantive accounts according to the task. Discovery by the registered
organizing-rationale investigation lets the organizer selectively acquire relevant accounts
beyond what was supplied at startup. Supplied information records the same
qualified content and scope exposure as tool acquisition. Startup omission must not imply
that retained context is absent. Defaults and delivery thresholds should be adjusted using
the live trials; startup does not require an expensive expanded mechanical analysis or
automatic execution of the proposed investigations before surveying begins.

#### Resource safeguards

Initiation follows the existing [investigation attribution and resource-authorization rules](../docs/architectural-constraints.md#investigation-initiation-and-request-attribution).
A directly requested book-survey or page-situation investigation runs under that request's
authorization. A page-situation investigation initiated during page composition is
request-scoped subsidiary work attributed to the page request, sharing its resource limits
and cancellation. A startup book-survey must serve an authorized parent request or run
under an authorized autonomous-work policy; application startup alone does not authorize
investigation spending.

Resource limits primarily prevent accidental runaway cost, repeated unproductive work
and operations that fail to terminate. Implementation chooses suitable safeguards and
thresholds, informed by the live trials, with enough headroom for useful work by each
investigation. The intended method is not an exercise in satisfying the investigative
need under a tight token or tool-call budget. Normal stopping follows the task's needs
and diminishing value of further exploration; safeguards bound abnormal or excessive work.

Account for whole-request work, including repeated/reused acquisitions and subsidiary
production, and preserve cancellation. If a safeguard stops execution, disclose the
limit stop, retained partial results and unresolved needs; do not present it as a completed
survey or a supported finding that no suitable context exists. Concrete numerical limits
and enforcement mechanisms belong to implementation rather than this proposal.

<a id="book-survey"></a>
### book-survey

The book-survey investigation establishes a project-wide basis for organizing the book. It looks
across the project's structure and significant architectural concerns to propose useful
pages, shared tags and relationships. This gives page composition an existing map
of context-link candidates, including connections that may not be apparent from the
particular investigation whose page is being composed. Retained architectural accounts
and organizing rationale give later organizing work a basis for extending and revising
that map.

The survey needs enough understanding to justify this organization, while leaving the
human-facing explanations to their own investigations. It produces a useful starting
map with explicit coverage and uncertainty; later page-situation investigations address needs
that arise around particular pages and can develop the organization further.

This is an explicit application-boundary operation. The application invokes it to establish
the qualifying survey answer required by page-situation and, when BOOK is implemented,
page composition. Neither operation lazily initiates the survey. A typical application may
choose to invoke it at startup, but the caller controls that timing.

The operation produces a small qualified designated answer recording survey coverage,
limitations and unresolved leads. Later organizers use [discovery by registered investigation](#investigation-discovery)
to find the book-survey inquiry for the configured project, then ordinary answer acquisition
to obtain its current qualified answer. The answer is book-domain and intended for agents. The accounts, tags, nodes and
relationships remain retained side effects available through the normal acquisition and
map interfaces; the survey answer does not duplicate the map or provide a human-facing
report. The application caller receives the answer with status and applicable attempt
diagnostics under the ordinary application-boundary conventions.

The request identifies the configured project and applicable basis under the ordinary
inquiry-identity rules. Repeating an equivalent request uses ordinary reuse. An explicit
fresh investigation reruns the survey against retained organization, preserving the question's
identity and earlier history. It uses qualified additions and revisions without resetting
the map or automatically displacing earlier answers.

On a fresh run, the survey acquires earlier coverage answers and assesses which remain
applicable. When its new coverage answer accounts for and replaces an earlier one, it
supersedes that designation with qualified grounds, preserving relevant limitations and
unresolved leads. Earlier answers remain standing where their coverage or qualifications
are still independently relevant; a newer execution alone does not establish replacement.

One agent session owns the bounded survey. It can adapt its acquisitions and judgments
as it learns; there is no required outer loop launching one investigation for every
module or lead. The host supplies validated tools, contribution acceptance, qualification,
attribution, cancellation and whole-request resource bounds. Submission handshaking is
an implementation choice.

The agent receives the organizing objective, project identity and basis, available
investigation contracts, evidence and contribution tools, and bounds. Its guidance asks
it to establish useful architectural understanding for organization, including:

- the project's purpose and boundary with its users or surrounding system;
- significant responsibilities and interactions;
- concerns that connect focused pages to broader or complementary pages;
- distinctions beneath superficially similar structures;
- enough coverage awareness to disclose what remains unexplored.

These are perspectives to consider, not a mandatory architecture report. Module hierarchy
provides leads and a coverage check, not the book's required structure. Following a
characteristic interaction or comparing implementations is useful when it answers a real
uncertainty. General guidance must not encode the expected Cockatiel findings.

The agent retains findings and rationale and places useful nodes according to the shared
[retention and placement guidance](#retained-side-effects). It stops when it has a useful bounded guide, further exploration is
unlikely to help, or limits prevent further work; the outcome distinguishes these cases
and reports coverage and unresolved leads. Bounds include reused, repeated and
unproductive acquisitions, not just newly produced accounts.

A qualifying survey answer is a standing designation on the book-survey Query result for
the configured project and basis within the current application Session whose designated
content mechanically fulfills the coverage-answer result contract. Any one such designation
satisfies the prerequisite, including a qualified limited-coverage answer; its limitations
remain applicable. A standing designation that does not fulfill that contract does not
qualify. The coverage-answer designation may be accepted in an intermediate submission.
A standing designation that fulfills the coverage-answer contract qualifies regardless of
how its producing attempt subsequently terminates, or the outcome of a later attempt;
termination is reported separately. Ordinary Session-validity restrictions still apply.

A coverage answer describes the survey as of its submission; subsequent work does not
extend that captured coverage. If continued work materially changes coverage or unresolved
leads, survey guidance should call for an updated answer on normal completion, using
qualified supersession where it accounts for and replaces the earlier answer. An earlier
qualifying designation remains available unless explicitly displaced.

A failed attempt is reported as a hard error. Incidental retained artifacts, such as map
objects without a qualifying coverage-answer designation, do not satisfy the prerequisite.
Attempt diagnostics remain distinct from the qualified survey answer. The request and
status/diagnostic schema follow the existing application-boundary conventions.

The gate applies to page-situation requests and, in BOOK, page composition. Mechanical
PageNode registration, map inspection and independent execution of book account investigations
do not require a qualifying survey. Book-survey
itself can register and organize destinations before producing its coverage answer.

A failed first survey with only incidental map objects and no qualifying coverage answer
does not satisfy the gate. If a qualifying
survey is followed by a failed fresh run and the earlier qualifying designation still stands,
that answer remains usable with its qualifications; the failed attempt is reported separately.
The latest attempt's failure does not by itself withdraw an earlier answer.

<a id="page-situation"></a>
### page-situation

The expected caller of a page-situation request is the page-composition investigation: when the tags or context destinations it finds
in the existing map do not meet the page's needs, it can request organizing help. The
page-situation investigation supplies suitable tags and/or context-link candidates for that
page. This is an expected BOOK integration, not a mandatory call for every page;
BOOK refines the caller workflow.

ORGANIZE exposes page-situation at the application boundary for direct callers and trials.
BOOK will arrange its invocation as subsidiary work within page composition, rather than
as a nested public Session call. A qualifying survey answer is required before execution,
as specified by the [survey prerequisite](#book-survey). If no answer qualifies, the request
returns a distinguishable prerequisite-not-met outcome under the application-boundary
conventions, without starting the page-situation agent or lazily running book-survey.

A page-situation request supplies an existing originating PageNode. Its underlying
human-facing inquiry need not belong to the organizer's supplied repertoire; the node is
an input to organizing work, not a new destination selected by the organizer. Request
validation requires an existing PageNode rather than an unplaced inquiry or an AccountNode.

A page-situation request starts with a particular need, not an obligation to repeat the full
survey. It can seek broader pages, useful related perspectives or contrasts, or
help identifying appropriate tags for the subject page, even when no surrounding
destination is requested. A matching tag is a lead; the candidate's question and available
accounts must fit the need. Tag suggestions concern the page's place in the book,
not a classification of the underlying software Entity.

The page-situation request uses the shared [startup context](#shared-guidance-and-startup-context), adding the
originating PageNode, its underlying investigation's identity and question, the exact relevant
answer material, and the organizing need. The caller can supply one or more exact answer
designations or content selections, including several independently standing answers to the
same inquiry. Each member retains its identity, qualifications and precise references; the
collection is not replaced by a prose summary or a selection of only one member.
Each member must be a designation on the originating inquiry's Query result or an exact
selection within such a designation; request validation rejects members outside that inquiry.
A displaced designation remains a valid exact input. Other supporting material is available
through ordinary acquisition.
Map, rationale, tags and supporting accounts are
available through the same startup/acquisition arrangements as for the survey; there is
no separate duplicated book-context contract for this entry point.

The stated organizing need participates in request identity alongside the originating
inquiry and the exact supplied collection. A request concerning answers A and B is distinct
from one concerning only A. The collection is unordered and deduplicated for identity:
A and B identify the same collection as B and A, or A, B and A. Requests for suitable tags and for broader context are
different questions even when they concern the same page. Free prose expresses the
organizing need; prospective architectural questions still come from the supplied named
repertoire. Equivalent requests use ordinary reuse; an explicit fresh execution revisits
the same question with current acquired information while preserving earlier history.

The agent understands the local account, inspects existing candidates and their grounds,
reuses sufficient destinations, and investigates a specific gap when useful. A local need
can justify looking at a broader project subject. It need not result in new source
acquisition, new tags or any map mutation. New accounts and nodes follow the shared
[retention and placement guidance](#retained-side-effects).

According to the need, the result supplies suggested tags and grounds for their application,
candidate destinations with their underlying questions and answer availability, or useful
relationships. It preserves qualified reasons and supporting references, distinguishing
recommendations from actual tag creation, assignments or relationship assertions. It
reports changes, coverage, remaining uncertainty and the stopping reason. A request for
tags can be satisfied without returning another destination. An unevaluated destination
is a justified suggestion, not an explanation already known to satisfy the reader's need.

Suggested tags always reference existing BookMapTags, including any created during the
request. They recommend using those tags on the requesting PageNode; page-situation does
not apply those assignments itself. Page composition selects the page's tags from the
existing vocabulary and the returned suggestions, using ordinary qualified assignments
and revisions. The organizer can still assign tags when establishing other map nodes.

Finding no suitable candidate within the stated searched scope can be a successful result.
An incomplete search due to resource limits, execution failure and lack of any designated
answer remain distinguishable. Valid partial content and accepted map changes retain their
normal standing even if the attempt does not fulfill the whole request.

ORGANIZE situates pages; it is not a general repair service for inadequate local
architectural answers. Further architecture-domain investigation may be needed to supply missing evidence or explanation.

Implementation must provide typed result and attempt-reporting forms for tag suggestions,
destinations, relationship assertions, changes and coverage, preserving the distinctions
specified above between recommendations and accepted changes, successful empty findings,
qualified limited results and failure. The caller workflow remains for BOOK to refine
using the trial.

<a id="retained-side-effects"></a>
## 4. Retained side effects of book organizing investigations

The book-survey and page-situation investigations develop the book's organization by retaining
architectural findings, organizing rationale, tags, map nodes and relationships. These
contributions support later organizing work and page composition. They are retained as
side effects of the organizing investigation (not its designated answer); a page-situation
result can report or reference them.

The following subsections describe when and why the organizing investigations make these
contributions, and how retained accounts relate to the book account investigations they answer.

<a id="retaining-architectural-survey-accounts"></a>
### Retaining Architectural Survey accounts

Both book-survey and page-situation investigations may need architectural understanding to decide
which pages are worthwhile and how they fit together. Reuse adequate retained
accounts; when new substantive learning is needed, retain qualified Architectural Survey
accounts for selected subjects as independently acquirable content. Associate them with
their relevant Entities and explicit referents so future architecture-domain and organizing
investigations can discover them. Findings may span subjects; an account for every module
is not required.

Architectural Survey accounts are created by the organizer and designated as answers to
the [architectural-survey investigation](#book-account-investigations), under its investigation contract.

<a id="retaining-organizing-rationale-accounts"></a>
### Retaining Organizing Rationale accounts

Individual tag descriptions explain local meaning and purpose, but do not capture the
broader thinking behind the set of tags and how its perspectives fit together. Rationale
accounts retain that thinking, including consequential decisions embodied in nodes and
relationships as well as tags. They explain why the chosen organization is useful, with
its significant tradeoffs, alternatives and qualifications.

Both book-survey and page-situation investigations retain these accounts to preserve reasoning for
later organizing work. The organizing agents create them at their discretion when making
significant organization policy decisions. Their subjects are the book objects defined by
or most closely related to the decision being recorded. The rationale consists of qualified,
revisable judgments, not governing instructions.

Organizing Rationale accounts created by the organizer are designated as answers to the
[organizing-rationale investigation](#book-account-investigations), under its investigation contract.
Later organizers discover them through [registered-investigation lookup](#investigation-discovery).

Subject sets can overlap: a particular book object can participate in several rationale
accounts concerning different combinations of objects.

A later book-survey or page-situation investigation can also revise retained rationale when its
organizing work gives reason to do so, using ordinary qualified revision. Revised content
about the same subject set can answer the same book account investigation. Changing the subject set
identifies a different inquiry, rather than changing the subjects of the existing one;
the earlier inquiry and its history remain addressable. If the new account replaces an
earlier rationale, designate it as an answer to the new inquiry and withdraw the earlier
answer designation, with withdrawal grounds referencing the replacement. Supersession
does not cross Query result targets. Otherwise both accounts can remain standing;
overlapping subjects alone do not imply replacement.

Fresh organizers discover the registered organizing-rationale inquiries and acquire their
current qualified answers. Withdrawn designations and their replacement references remain
available through history; acquiring the withdrawal grounds provides the route to a
replacement account.

Reassessing and retagging existing nodes or revising their relationships to follow revised
rationale may be warranted, but that workflow is explicitly deferred beyond ORGANIZE.
Existing exposure and reconsideration mechanisms can mark affected organizing contributions
as needing reconsideration where they depended
on the revised rationale. Sharing a subject alone does not establish that dependency,
and reconsideration does not automatically repair the map.

<a id="creating-tags"></a>
### Creating tags

Both book-survey and page-situation investigations create tag objects when they identify useful
topics or perspectives for organizing pages and agent-facing accounts. They inspect the
existing vocabulary and reuse tags whose meanings fit. A new tag receives a stable identity
and a qualified name and description explaining its organizing meaning and intended use.
These retained objects provide a shared vocabulary for node assignments, relationship
perspectives and later discovery. Consequential decisions about that vocabulary can be
recorded in organizing rationale. Creating a tag can warrant a rationale account when it
embodies a significant organizing decision; the existing discretionary retention rule applies.

Tag creation belongs to the book-organizing mechanism. Page composition uses existing
BookMapTags and requests organizing help when the vocabulary does not meet its needs;
it does not independently create tags. A page-situation investigation creates any warranted
new tags before returning them as suggestions for the requesting PageNode.

Tag meaning, qualified assignments and revision are described under
[tags, relationships and editorial authority](#tags-relationships-and-editorial-authority).

<a id="placing-accountnodes"></a>
### Placing AccountNodes

Both book-survey and page-situation investigations create or reuse an AccountNode
when a retained account should be discoverable and situated within the book map for future
organizing work. Tags and relationships let
organizers find the account by concern and understand its relevance alongside other work.
This applies to both Architectural Survey and Organizing Rationale accounts. Its book account
investigation gives the node a stable underlying identity and a way to revisit the account.

An AccountNode makes the account part of the organization the organizer can inspect
and revise. Merely retaining useful content does not require giving it a node, and an
independently revisitable account can have a book account investigation without appearing in the map.
Each AccountNode requires its corresponding book account investigation, but creating it does not
require a separate execution when the organizing investigation already supplied the answer.

<a id="defining-pagenodes"></a>
### Defining PageNodes

Both book-survey and page-situation investigations create or reuse a PageNode
when there is a justified destination for the current or future page compositions to offer
as a context link. Either organizing investigation can identify useful broader context,
related perspectives or explanations of retained findings. It selects an investigation
from the [supplied repertoire](#human-facing-investigation-repertoire), identifies its subjects and parameters, and
registers the question against the supplied signature. It defines or reuses a
PageNode attached to that investigation and places it using tags and grounded
relationships.

The organizer grounds its choice of destinations and their situation in the book in its
own investigative work, including architectural evidence it acquires and retained accounts
it reuses. It combines that understanding with the descriptions, supported subjects and
parameter guidance of the available human-facing investigations to make an informed
judgment about which questions are likely to produce useful content. For an unevaluated
destination, both expected usefulness and proposed placement are judgments made before
seeing that investigation's answer, with grounds and qualifications retained accordingly.

When choosing a destination because a retained account is the current answer to an inquiry,
the organizer acquires both its qualified answer designation and the inquiry's current-answer
scope. This records exposure to displacement of that designation and to new answers in the
scope. An exact content reference alone does not record that dependency. Later reconsideration
can flag the produced organizing contributions without changing the destination's exact subject
or automatically replacing its use in the map.

<a id="book-account-investigations"></a>
## 5. Book account investigations

Organizing work produces architectural accounts and rationale worth retaining and
revisiting individually. Book account investigations give those accounts stable question identities
that can underlie map nodes, and a way to reassess each account without repeating the
broader organizing work. The organizer can supply their first answers during that work;
separate execution is needed only when a book account investigation is explicitly run.

ORGANIZE implements and verifies independent execution of both book account investigations,
but no current application workflow invokes them directly. Book organizing investigations
supply their answers during normal organizing work; validation exercises independent execution.
The expected operational consumer is a future mechanism that performs reconsideration.
The existing needs-reconsideration mechanism only flags concerns and does not execute them.

The account investigations are defined now to give retained accounts their question
identities and contracts. They are therefore part of the capability being completed:
implementation and verification include their independent execution, even though normal
operational use of that execution comes later.

Independent execution is an internal investigation capability exercised through validation,
not a new public application-boundary operation. A future reconsideration mechanism can
invoke that capability with the applicable initiation, attribution and resource controls.

Each AccountNode identifies a supported, rerunnable book account investigation.
Its stable Query result supplies the node's underlying identity. The shared
[retention guidance](#retained-side-effects) lets either organizing investigation designate an account as its first
answer while preserving actual production provenance. Inquiry identity and execution
granularity are separate: there is no requirement for one fresh agent session per account.

The book account investigation's contract determines the account's audience and domain
when it is accepted, including when an organizing investigation supplies it. An Architectural
Survey account is accepted as architecture-domain content; an Organizing Rationale account
is accepted as book-domain content. Answer designation must respect that classification
rather than assign or change it. An Architectural Survey account therefore remains available
as architectural evidence even when produced during book-domain organizing work, with its
actual producer and recorded production exposure preserved.

Book account investigations are separate named investigations with their own questions and result
contracts, rather than modes of the book-survey or page-situation investigations:

- **Architectural Survey (architectural-survey):** what is the architectural account for this set of
  subjects? It gives a coherent qualified account of their responsibilities, interactions,
  structural context and uncertainties. Its subjects are established architectural
  Entities and the project-level subject. The organizer can choose one or more subjects
  that warrant a shared account; a grouping is represented by those subjects, without
  requiring a new grouping object or accepting arbitrary prose as a subject.
- **Organizing Rationale (organizing-rationale):** what is the rationale for the organization expressed by this
  set of book objects? Its subjects are the relevant nodes, tags and relationships. The
  organizer records consequential policy and its grounds when making those decisions;
  routine applications need not each produce a separate policy account.

Each inquiry is identified by its named question and unordered set of subjects. Changed
findings preserve that identity; changing the subject set identifies another inquiry.
Several findings or decisions concerning the same set can be addressed in one account.
Direct execution assesses the subjects using available evidence rather than reproducing
old output. A rationale inquiry may find that retained rationale no longer justifies the
current arrangement; it must not invent historical motives. Changes to the arrangement
use ordinary revision mechanisms.

Reconsideration makes a later explicit investigation useful; it is not an automatic
execution trigger.

The book account investigation has both an investigative meaning/guidance and mechanically checked
content/result requirements. The latter govern a designated survey account just as they
govern an answer produced by directly executing the inquiry: required content types,
structure, references, qualifications and other explicitly checkable conditions. Runtime
validation does not establish that the content substantively answers the question.
A mechanically "fulfilled" result does not certify relevance, adequacy or truth.

The organizer is instructed to designate content that addresses the inquiry's subject
and purpose, preserving qualifications and disclosing known shortfalls. That is an agent
judgment, not a runtime semantic acceptance gate. Build-time trials and evaluations can
assess that judgment on exercised cases, as described under validation below.
Structurally valid content can remain retained even when it does not meet the requested
result requirements. Designation alone neither establishes mechanical fulfillment nor
verifies the agent's judgment.

The named questions and subject sets supply stable investigative purposes without hiding
arbitrary free-prose questions behind account keys. Implementation supplies registration
and answer-designation tools that preserve actual production provenance. Registering a
query alone does not attribute or fulfill it. Splitting answer identities also does not split the real production
input history or automatically make reconsideration more narrowly scoped.

Implementation specifies concrete account schemas and mechanical checks for these
contracts, using ordinary qualified-result and failure semantics. The contracts apply
to both organizing investigations and direct execution. They must be available to the
book-survey investigation so it can identify inquiries and designate accounts as their answers,
not only when those accounts are later revisited. Prompt factoring and tool handshaking
follow these behavioral contracts.

<a id="human-facing-investigation-repertoire"></a>
## 6. Human-facing investigation repertoire

[Defining PageNodes](#defining-pagenodes) explains why and when
organizers define PageNodes as destinations for context links. This section
describes the repertoire from which those investigations are selected.

ORGANIZE requires a repertoire of human-facing investigations supplied through build-time
injection. Application assembly and validation runners can provide different sets through
a declaration table or equivalent mechanism. The organizer uses the supplied declarations
to select investigations and register questions.

For example, a repertoire could include the following investigations. These are suggestions
for later work choosing the application's investigations, not required ORGANIZE operations
or signatures.

| Investigation | Use |
| --- | --- |
| `entity-overview` | Explain what a supported subject is, does and how it fits into the system. |
| `architecture-concept` | Investigate a supported named perspective, such as state-dependent behavior, for compatible subjects and result requirements. |
| `explain` | Clarify exact retained architectural or book-organizing content when no more specific investigation fits. The content need not have appeared on a page, but must ground the explanation rather than merely wrap a free-prose question. |

Each entry supplies its signature, supported subjects and parameters, brief meaning and
applicability, and implementation binding. Every entry must have the
[human-facing audience designation](#investigation-designations), enforced by repertoire
validation.

A declaration can describe a single investigation with a steering parameter, including
the available choices, their meanings and guidance on when to use them. For example,
`architecture-concept` could supply its supported concepts and selection guidance.
The organizer uses that information to choose and register parameter values without
requiring separate operations or organizer-specific logic for each concept. Parameter
values remain part of the registered inquiry's identity.

BOOK planning owns selection of its initial repertoire. It can start with stub implementations
whose explanation text identifies them as stubs and reports the question and arguments,
including subjects and parameter values. This supports exercising page composition and
navigation; BOOK planning identifies which substantive implementations it needs.

This scope differs from the current steering expectation that ORGANIZE implements
entity-overview and supplies it to BOOK. ORGANIZE supplies the organizing capability and
map, with the realistic stub-backed repertoire used in its live trial available to BOOK
planning. Selecting and implementing the application's substantive repertoire remains
assigned to BOOK planning rather than an ORGANIZE prerequisite.

<a id="tags-relationships-and-editorial-authority"></a>
## 7. Tags, relationships and editorial authority

Tags have stable identities and qualified names/descriptions. They describe topics or
perspectives of mapped investigations, not classifications imposed on software Entities. Renaming
a tag need not retag nodes. A change in meaning may cause assignments to need reconsideration;
it cannot silently confer the new interpretation on all earlier judgments. The workflow
for reassessing and retagging existing assignments is explicitly deferred beyond ORGANIZE.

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

For subsequent BOOK work, page composition is expected to choose whether and where to
display a link, using qualified relationships and applicable perspectives for broader
context. It can also present useful related destinations as see-also links without
asserting broader-than. This expected use explains the distinction between shared map
relationships and page-local presentation; the display behavior belongs to BOOK.

ORGANIZE's shared relationships remain independent of their use on a particular page:
omitting a defensible relationship from one page does not require withdrawing it from
the map. A page-situation investigation can return related candidates without asserting a
generic related-to edge.

<a id="accountnodes-and-pagenodes"></a>
AccountNodes and PageNodes have independent organizing roles;
there need not be a correspondence between them. ORGANIZE introduces no dedicated
supporting relationship between these node kinds. Where an account does support a
choice of page, ordinary retained grounds and content references can record that support.

<a id="map-access"></a>
## 8. Qualified map access, acquisition and reconsideration

### Book-map Lens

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
to address them, is explicitly deferred beyond ORGANIZE.

The result preserves standing alternatives, relevant status and coverage. A relationship
object without a current assertion does not establish a connection. Full investigation
answers and supporting accounts need not be expanded into the map; references allow their
separate acquisition. Tag lookup remains available to investigators, and presentation can
filter the supplied map.

The Lens produces a captured qualified Projection, not a live mutable view. Exact earlier
Projections remain unchanged; a new Lens application obtains a new current selection.
Complete page-map coverage does not require one eagerly expanded payload: bounded delivery and
continuation follow the coverage requirements below.

### Client access to book objects

The structured book-map result and object-access APIs are machine-facing application
delivery for clients and page composition. Human renderings of that material, including
trial renderings, are human-facing Presentations subject to the
[human output boundary](../docs/app-specification.md#human-output-boundary). Agent-facing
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

### Shared book-context acquisition

Investigators can [discover registered questions by investigation name](#investigation-discovery)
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
history, not an additional identity-bearing request parameter. The [startup context](#shared-guidance-and-startup-context)
specifies what is supplied initially versus acquired on demand.

Acquisition records the requested scope and actual delivery for later reconsideration.
No saved live query or automatically maintained result set is required. Computing matches
on request versus maintaining indexes is an implementation choice. New book objects and
discovery scopes extend the existing qualified association and exposure mechanisms.

### Node discovery by tag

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

### Relationship discovery and acquisition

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

### Reconsideration across relationships and tags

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

### Coverage and bounded delivery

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

<a id="future-extensions"></a>
## 9. Future extensions supported by the direction

"About this book" pages could explain the book's organization and the rationale behind it.
AccountNodes for rationale and PageNodes explaining selected rationale can share
an identified tag meaning "about book organization". Where the supplied repertoire supports
it, explain can supply the underlying investigations for those PageNodes. A future UI could select them
from the tagged map to offer the pages, while organizers inspect the agent-facing accounts.

Chapters or tables of contents could be investigation-backed organizing accounts, including
authored introductions, groupings and reading arrangements. An "about book organization"
tag combined with architectural topic/perspective tags could select a book structure suited
to a current concern. Its destination pages need not themselves carry the organizing
tag. Several arrangements could coexist without a universal hierarchy.

Candidate relationships include **prerequisite for understanding** and **suggested prior
reading**. Preserve the distinction between assumed knowledge and optional helpful reading,
whether through different types or qualifications. Grounds can identify the knowledge and
audience assumptions, allowing a reader who already knows it to skip the destination.
These can support reading paths without a total order.

An `explain-together` investigation, if it exists, could also take book-domain accounts,
for example to explain how organizing
perspectives relate. Its usefulness and separation from explain remain open. These future
ideas do not add chapter, TOC, reading-path or explain-together deliverables to ORGANIZE.

Future work could support multiple independent books for independent projects within one
application. A further possibility is a joint book sourced from multiple projects, for
example when one project uses another, explaining their interaction as well as their
individual architecture. Independent books and a joint book are distinct capabilities;
their project scope and evidence handling would need further design.

<a id="mechanism-changes"></a>
## 10. Changes to the existing mechanism

<a id="integration-surface"></a>
### Integration surface

ORGANIZE provides these capabilities for application callers and other PostCode components.
Method names, signatures and API packaging are implementation choices.

| Capability | Intended use |
| --- | --- |
| Run book-survey | Application-requested organizing work through the application boundary. |
| Run page-situation for an existing PageNode | Direct application requests and trials; subsidiary work during page composition when BOOK is implemented. |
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
history; no separate ORGANIZE update API is introduced.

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

### Non-mutating client access

The application-boundary principle is that all objects returned to clients which comprise
or contain retained content have supported, non-mutating access APIs. They expose identities,
content, qualifications and applicable status without requiring knowledge of storage
internals, and distinguish exact captured information from explicit current-state lookups.
ORGANIZE applies this requirement to its new book objects and map results. Auditing or
retrofitting all existing returned objects is separate work.

Conformance of existing client-returned objects has not been assessed. The planning package
will record that uncertainty in the decision adopting this principle and include a backlog
entry for the audit and any required remediation. The decision will reference that follow-up;
implementing ORGANIZE does not establish conformance of the existing APIs.

### New acquisition scopes

ORGANIZE adds acquisition scopes for relationship discovery by endpoint or endpoint pair,
node discovery by tag, and registered-question discovery by investigation. Each records
coverage and exposure so relevant additions or withdrawals, including additions after an
empty result, participate in reconsideration. Their behavior is specified under
[qualified map access](#map-access) and [discovery by registered investigation](#investigation-discovery).

<a id="investigation-designations"></a>
### Investigation audience and domain

Investigation declarations specify two independent properties:

- **Audience:** human-facing or agent-facing.
- **Domain:** architecture or book.

Audience declares intended use; it does not certify an answer's readability. Human-facing
delivery remains subject to the existing [human output boundary](../docs/app-specification.md#human-output-boundary),
regardless of which actor invokes the investigation.

A declaration specifies either a fixed domain or a rule deriving it from the inquiry's subjects, resolved before
execution. For example, a later explain investigation supporting both domains can derive
its domain from the selected content: architectural content yields an architecture-domain
inquiry, book content yields a book-domain inquiry, and a supported mixed selection yields
a book-domain inquiry. The agent does not choose the domain after producing an answer.

All investigations implemented before adoption of the audience/domain decision, including mechanical investigations, are classified as human-facing and architecture-domain.

#### Retained-content classification

Domain is a stable property of independently acquirable retained content, established by
the contract under which it is accepted. Content defaults to the producing investigation's
resolved domain unless an explicit permitted output contract specifies otherwise. Thus an
organizer can retain an architecture-domain account under the Architectural Survey contract;
its other exploratory items and coverage notes default to book-domain. Book-object attributes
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

### Changes to documents

The planning package carries the corresponding decisions and revisions for these changes:

| Document | Affected material |
| --- | --- |
| Core concepts | Extend Content association and Subject to book objects; define the book map and object types, their identities, investigation audience/domain and retained-content classification; clarify Projection terminology as below. |
| Architectural constraints | Add the domain-access boundary, book-object subject initialization, and the acquisition/exposure requirements for the new discovery scopes. |
| Application specification | Describe one book per Session/configured project, the two organizing application operations, the survey prerequisite, client map access and the general non-mutating client-access principle. |
| Decisions | Record the consequential choices for book objects and relationships, identity and authority, domain classification/access, discovery scopes, organizing contracts and prerequisite, supplied repertoire and client access. |
| Backlog | Arrange assessment and remediation of existing client APIs against the non-mutating-access principle, as specified above. |
| Capability reference and applicable status documentation | Update as implementation delivers the operations, Lens, object access and internal book account execution; distinguish those from unimplemented human-facing investigations and future reconsideration. |

The core-concepts description of a Projection as an "architectural-domain object" uses
domain to distinguish the analysis model from the interface. Revise that wording to
"an object in PostCode's analysis model" so it does not conflict with the architecture/book
domain distinction. This terminology change preserves Projection semantics.

<a id="validation"></a>
## 11. Validation

ORGANIZE is complete when the book-organizing mechanism is implemented and verified,
including execution and evaluation of both book organizing investigations and both book account
investigations. Validation establishes mechanism correctness and provides evidence of
organizing usefulness, including destination selection, registration, identity and grounds.
The book account investigations' independent execution and answer-quality evaluation are
part of this scope, even though their operational use awaits a future reconsideration mechanism.

### Mechanism and answer validation

Mechanism verification should cover registration without evaluation, reuse, qualified
alternatives/revisions, discovery of retained accounts and rationale, empty versus partial
results, fresh-session continuity and scoped reconsideration after relevant additions or
withdrawals. Include an initially empty incoming lookup populated by an assertion from the
opposite endpoint. Inspect relevant work/cost limits; successful schema validation does
not establish useful organization.

Verify survey-answer discovery by a fresh organizer, prerequisite checking with a qualified
limited answer versus failure with incidental retained artifacts, and ordinary survey reuse
versus an explicit fresh run preserving the inquiry identity and earlier history.

Check that page-situation is gated while mechanical PageNode registration and map inspection
are not, and that a survey can establish its own destinations before its answer is designated.
Distinguish a failed first survey from a failed fresh run with an earlier qualifying answer
still standing; preserve that answer's qualifications and report the failed attempt separately.
Also exercise a qualifying coverage designation accepted in an intermediate submission before
its producing attempt fails: it still qualifies while standing, with termination reported
separately and ordinary Session-validity restrictions preserved. When no answer qualifies,
verify a distinct prerequisite-not-met outcome without starting the page-situation agent
or lazily running book-survey.

Exercise fresh surveys that replace earlier coverage answers and ones that retain independently
relevant alternatives, checking that unresolved leads and limitations are accounted for.

Verify direct application-boundary page-situation calls, request identity distinguishing
organizing needs for the same inquiry and answer selection, ordinary reuse and explicit
fresh execution. Check both organizing investigations' agent-facing, book-domain declarations.

Include a controlled page-situation case whose need spans two independently designated
answers. Verify acquisition of both exact inputs with their qualifications and request identity
distinct from the corresponding single-answer request. Check order-independent, deduplicated
identity, rejection of members outside the originating inquiry, and acceptance of displaced
designations as exact inputs. The live breaker trial need not use multiple answers.

Controlled mechanism tests may establish a qualifying survey answer through supported
registration, production and designation mechanisms, using a test producer and a valid coverage
answer. They need not run a live survey for each case or bypass the prerequisite check.
Verify that independent book account execution does not require a qualifying survey.

Verify that every suggested tag resolves to an existing BookMapTag, including tags newly
created by page-situation, and that suggestions do not themselves assign tags to the
requesting PageNode. Tag-creation operations belong to the organizing mechanism rather
than page composition.

Verify that the book-map Lens includes all PageNodes, their tags and relationships between
them, while excluding AccountNodes, relationships to them and tags unused in the page map.
Check that it preserves qualified assignments, relationship alternatives and captured status
without inferring connections through omitted nodes. Exercise
the non-mutating client APIs and distinguish exact retained results from explicit current
lookups. Bounded delivery must preserve the stated map coverage. Verify node reuse across
repeated registration, new answers and fresh execution, with node kind following audience.
Exercise book-object subjects, their baseline context and order-independent subject-set identity.

Exercise the internal PageNode registration capability independently of the survey, checking
reuse and that registration neither evaluates the inquiry nor creates organizing assertions.
Verify mechanical BookMapRelationship establishment without an operative assertion, explicit
reuse of a selected object, and distinct objects sharing the same endpoints.
Verify that page-situation
accepts an existing originating PageNode whose inquiry is outside the supplied destination
repertoire, and rejects requests supplying only an unplaced inquiry or an AccountNode.
Destination selection by organizers must still follow their supplied repertoire.

Exercise different injected human-facing repertoires to verify that selection, guidance
and registration follow the supplied declarations rather than a hard-coded list. Verify
that repertoire validation rejects entries not designated human-facing. Test
runners may provide stub implementations with test-specific names and signatures; no
stub implementation of a proposed real investigation is required. Include an investigation
with guided steering-parameter choices, checking selection from the supplied choices,
registration validation and parameter-sensitive inquiry identity. Record which repertoire
each live trial used and distinguish organizing quality from untested destination answers.

Verify discovery by registered investigation across different subject sets, including
unanswered questions, repeated executions and answers produced by another investigation.
Exercise new registrations and changes to acquired answers under scoped reconsideration.

Verify rationale replacement across changed subject sets through addition on the new inquiry
and withdrawal of the old designation, with replacement references in the withdrawal grounds.
Check discovery of current answers and historical replacement references, and preserve
standing accounts with overlapping subjects when no replacement is asserted.

Verify fixed and subject-derived domains, including human-facing audience and architecture-domain classifications for
investigations implemented before adoption of the audience/domain decision, acceptance under explicit output contracts, and rejection of
incompatible answer designations. Include acceptance of permitted architecture-domain content
in book-domain answers and rejection of book-domain content in architecture-domain answers.
Exercise the domain boundary across supplied context,
mixed contributions, whole-investigram requests, support and referent discovery, association
and answer acquisition, and Lens delivery. Check that permitted selections disclose their
scope and preserve provenance. Registered-question discovery must follow inquiry domain
regardless of the registering or producing investigation.

Build-time evaluation should also assess whether accounts substantively answer their
identified inquiries, using live trials with real projects and/or controlled fixtures
whose relevant facts and expected coverage are understood. Exercise both accounts
designated during the broad survey and answers produced by directly running the book account investigation. Assess relevance, required aspects, support and material omissions, allowing
different defensible explanations rather than requiring exact wording. These evaluations
can reveal inadequate guidance, mismatched designations or poorly defined inquiries;
they provide evidence about the exercised cases, not a runtime guarantee that every
accepted answer is adequate. Include whether Architectural Survey accounts keep architectural
findings distinct from organizing judgments when produced during book-domain work.

### Exercise requested by BOOK

The live Cockatiel trial uses realistic repertoire declarations with meaningful questions,
supported subjects, parameters and selection guidance, backed by stubs that report their
question and arguments if evaluated. The declarations must make the proposed destinations
intelligible for assessing organizing usefulness; no fixed set of investigation names is
required. Retain the declarations and stub bindings with the trial for BOOK planning to
reuse or adjust. Separate mechanism tests can use arbitrary test-specific declarations.

If any destination is evaluated using a stub, the trial record and readable map rendering
identify that destination and its answer as stub-produced. Answer availability in the map
does not by itself establish that a substantive architectural explanation was produced.

The [Cockatiel survey exploration](cockatiel-survey-procedure-exploration.md) and
[context-request exploration](cockatiel-context-request-exploration.md) examined procedural
needs with source inspection and provisional maps. They were informed meta-level exercises,
not autonomous discovery tests or live organizer trials. Historical mechanical deliveries
suggest useful navigation support but do not establish current Cockatiel costs.

To provide the exercise requested for BOOK planning, the implementation must run a live
book survey on a fresh Cockatiel map and a page-situation
request using a breaker investigation answer. That input must be a real retained answer,
which can come from an existing implementation declared human-facing even when candidate
destinations use stubs. The trial setup establishes its PageNode before calling page-situation;
the originating investigation need not be in the supplied destination repertoire.
The page-situation request must be able to use a fresh agent session. Retain the inputs/basis, map before and after, supporting accounts,
candidate questions and grounds, acquisition/work choices, stopping outcomes and missed
connections. Include a readable rendering of the book-map Lens result for BOOK planning
to inspect. Record sparse and unhelpful results honestly. A bulkhead entry is an optional
comparison, not a required expected destination.

Assess architectural usefulness separately from mechanism correctness. Can the guide help
someone discover who supplies a policy's action, what state calls share, and useful contexts
or contrasts for the breaker account? Record the actual named inquiries and subjects found;
do not hard-code the illustrative answers into the survey instructions or success criteria.

### Handoff recommendations for BOOK planning

BOOK planning should include validation that its first substantive destination investigations
deliver the explanations their declarations promise. It should also exercise a broader-context
link whose relationship assertion later reverses direction: the original Projection preserves
the original link, while fresh composition uses current assertions and endpoint roles to
decide whether the destination still supplies broader context.

Supplementary background: [book model](book-model/model.md), [future book capabilities](book-model/future-work.md),
[named-investigations principle](../steering/design-principles.md#named-investigations),
[investigation catalogue](proposed-investigations.md), and
[discussion notes](organize-planning-discussion.md). This proposal states the ORGANIZE
contracts and expected BOOK integration; these background notes preserve context and
alternatives rather than additional requirements.
