# Focused book organization investigations

## 1. Purpose and scope

ORGANIZE implemented book-survey and page-situation investigations that develop the
book map, together with independently executable Architectural Survey and Organizing
Rationale investigations whose initial answers organizers can supply. ORG-ROLES
extends that pattern to judgments about tag definitions, node characterization and
relationships. A single organizing execution can still develop a useful map and
supply several initial answers; each judgment also has an identified inquiry that
can assess it separately, without repeating the broader survey.

This proposal develops the [ORG-ROLES work item](../steering/upcoming-work.md#org-roles).
Implementation precedes RECONSIDER: the focused inquiries and their independent
execution are implemented and verified before an operational reconsideration
mechanism invokes them.

The agreed boundary is:

- ORG-ROLES introduces the focused investigations, their initial answers and
  independent execution, and the organizing guidance needed to use them.
- RECONSIDER introduces contract-defined maintenance responsibility, advisory-only
  cross-investigation revision, automatic reassessment and successful
  omission-based withdrawal.

ORG-ROLES does not assign exclusive maintenance ownership or restrict current
cross-investigation revision authority. “Responsibility” in the work item's
intended outcome describes the role these inquiries will serve once RECONSIDER
applies its rules. This work does not add a responsibility field that is recorded
but unenforced.

This proposal records the working design agreed during discussion. It is not
adopted governing material or implementation authorization.

## 2. Why separate the questions

Organizers currently contribute tag definitions, node descriptions and assignments,
and relationship assertions as qualified side effects. Those judgments do not have
corresponding focused inquiries through which they can be assessed independently.
The existing [book account investigations](../docs/decisions/book-organizing-investigations.md#book-account-investigations)
provide that separation for architectural findings and organizing rationale, but
not for these map judgments.

An organizing execution can produce many unrelated judgments. Treating that entire
execution's output as one reassessment unit would make a concern about a single
relationship require revisiting much of the map. Under RECONSIDER's proposed
successful-omission rule, that breadth would also make an incomplete review of
unrelated judgments consequential.

The focused investigations provide smaller units of assessment. They do not divide
the original producer's input history or establish that automatic reassessment will
converge or be affordable. Those are separate integration questions for RECONSIDER.

## 3. Investigation repertoire

The operation identifiers are `tag-definitions`, `node-characterization` and
`relationship-definitions`. The three focused investigations are agent-facing and
book-domain.

| Investigation | Subject and question | Organizing outputs it assesses |
| --- | --- | --- |
| Tag definitions | An explicitly established inquiry with a retained organizing remit: what tags usefully express this distinction or perspective? | One or more related tags and their qualified names, meanings and intended uses |
| Node characterization | One BookMapNode: how should this inquiry be described and tagged in the book? | The node's organizing description and tag assignments |
| Relationship definitions | An explicitly established inquiry with a retained organizing remit: what relationships usefully express this organizing judgment? | One or more relationship objects, their operative assertions and organizing descriptions |

Node-characterization identity uses the operation and stable object subject, following the
normal inquiry identity rules. Its current description and tag selection are
conclusions, not identity parameters. Changing them does not create a different
inquiry.

A tag-definitions inquiry represents one coherent vocabulary judgment. An organizer
may consider several tags sufficiently related to define them together and supply
one answer for that judgment. Independent execution can add a tag, rename or
redefine existing tags, or withdraw one from the vocabulary as the judgment evolves.
A judgment producing a single tag is also valid.

The current tags are outputs, not the subject set identifying the inquiry. Adding
or withdrawing a tag therefore preserves the inquiry's identity. The explicit
establishment mechanism below supplies that identity without a formal tag-group
object or a dummy distinguishing parameter.

A relationship-definitions inquiry likewise represents one coherent organizing judgment
about concrete map connections. Its outputs may include several relationships; it does
not introduce new relationship kinds. Those relationships need not share an endpoint.
For example, introducing an intermediate overview may require adding connections above
and below it and withdrawing displaced assertions as one restructuring judgment. A
judgment producing one relationship is also valid. Its outputs can evolve without
changing the inquiry's identity.

For both tags and relationships, the assessment unit is a collection of things best
defined together by a single judgment. Grouping follows the coherence of that
judgment, not the fact that one execution happened to produce several outputs. It
should not absorb an entire book's vocabulary or map merely to reduce the number
of inquiries. Organizing Rationale can still explain broader decisions spanning
several such judgments.

Each relationship object retains its own immutable endpoints and independently
qualified assertions, including direction, perspectives and grounds. Joint
assessment does not merge relationship identities, make withdrawal implicit or
claim all relationships touching a particular node. Multiple independent objects
can still connect the same endpoints.

Node characterization jointly assesses one node's organizing description and its complete
tag selection. They express how the underlying investigation fits into the book;
assessing them together helps identify mismatches and redundant classifications.
Every tag assignment remains independently qualified and revisable, without one
inquiry per node/tag pair.

Node characterization excludes the underlying investigation's answer, incident
relationships and page-specific authored content. The Tag definitions investigation
excludes assignments that use its tags. The Relationship definitions investigation
excludes endpoint characterization. These are question boundaries, not general
maintenance-authority declarations.

The new inquiries do not automatically receive AccountNodes. Their existence does
not require a second map of the investigations that assess the first map.

### Explicitly established inquiries

Support explicit establishment of an inquiry alongside ordinary identification by
question inputs. An organizer deliberately establishes a new tag-definitions or
relationship-definitions inquiry and receives its stable QueryResult identity.
Later executions select that inquiry
explicitly. They reuse its identity rather than allocating a new inquiry for each
execution or reconstructing a lookup key from its current prose.

The inquiry retains its registered operation, applicable contract and the execution
context needed by that contract. Its operation still defines a named kind of
investigation; explicit establishment does not permit arbitrary executable
questions. The system allocates identity. The creator need not supply a UUID
parameter or invent a unique, immutable title merely to distinguish instances.

Ordinary inquiry registration continues to identify and reuse requests by their
question inputs. Node characterization and the existing account investigations retain
that behavior. Explicit establishment is a deliberate capability used for
tag-definitions and relationship-definitions inquiries, not an automatic way to
bypass ordinary reuse whenever a producer wants another answer.

Organizers can discover existing explicitly established inquiries and select one
for reuse when its remit fits. Identical titles or similar remits do not automatically merge
inquiries. Explicitly establishing a new inquiry and selecting an existing inquiry
are distinct actions. Transport retry and interruption handling must preserve that
distinction without mistaking a retried establishment for an intentional second
inquiry.

### QueryResult title and organizing remit

Extend QueryResult association targets with distinct title and organizing-remit
roles alongside answer designations:

| Association role | Meaning |
| --- | --- |
| Title | A readable name for the inquiry, useful when inspecting or discovering it. It need not be unique. |
| Organizing remit | The organizing concern the inquiry is to address, including the perspective or distinctions it is intended to consider. |
| Answer designation | The qualified assessment answering the inquiry; this retains its existing meaning. |

The organizer supplies an initial title and remit for each explicitly established
inquiry.
These are qualified associations on its QueryResult, not fields copied onto every
tag or relationship and not designated answers. They can be refined through qualified revisions
while preserving inquiry identity, prior values, actual authorship and production
exposure. Neither a new title nor a revised remit silently changes the registered
operation or its contract.

Each execution acquires the current qualified remit and relevant prior answers and
rationale. The remit directs what concern to assess; previous conclusions provide
continuity without requiring the agent to preserve an unjustified initial judgment.
Acquisition records actual dependencies. A later remit revision can make an
assessment based on an earlier remit need reconsideration through the existing
mechanism; it does not rewrite that assessment or trigger automatic execution in
ORG-ROLES. Historical executions retain the remit actually supplied to them.

Consumers can understand the resulting tags and relationships through their own
qualified content without discovering this remit. Organizer discovery and
execution can inspect the title and remit through
qualified acquisition. Conflicting standing descriptions remain qualified
alternatives; a newer title or remit does not silently win by timestamp.

The new roles require a mechanism extension: current QueryResult associations are
answer designations. Answer selection and fulfillment must continue to distinguish
designations from title and remit associations. A title and remit alone do not
constitute an answer or demonstrate that the inquiry has executed. This organizing
metadata is book-domain content and remains subject to the domain access boundary.
This does not require adding titles or remits to all existing inquiries.

## 4. Answers and operative map content

Existing qualified associations remain the operative map. An inquiry's answer must
not create a second authoritative tag list or relationship state that clients have
to reconcile with those associations.

Each designated answer consists of a short qualified assessment and exact
association members selecting the organizing uses that express its conclusion.
The assessment explains the judgment, its grounds and any relevant uncertainties
or alternatives. It need not repeat each association's grounds; it explains why
the outputs form a useful arrangement.

| Investigation | Associations selected into its answer |
| --- | --- |
| Tag definitions | The qualified definitions expressing its proposed vocabulary |
| Node characterization | The node's organizing description and selected tag assignments |
| Relationship definitions | The descriptions and assertions expressing its proposed arrangement |

Use the existing result designation's exact membership rather than a separate structure
containing copies of tag definitions, descriptions or relationship values. Both newly
produced and existing associations can be selected. Selection does not transfer
ownership or establish maintenance responsibility. RECONSIDER's future binding of an
association to a responsible inquiry remains distinct from its inclusion in this answer.

Only associations expressing the assessed arrangement belong in that membership.
Material inspected as evidence or rejected alternatives is not automatically an
answer member; its relevance belongs in support, grounds or the explanatory
assessment.

The same result requirements apply whether an organizer supplies an answer or the
focused inquiry runs directly. Mechanical fulfillment establishes shape and valid
references; live trials assess whether the answer actually addresses the question.

The answer records an exact assessment, not a live map view. If another producer
changes a selected association, the earlier answer retains its exact membership
and can acquire a needs-reconsideration concern. A later designation records a
revised assessment. Clients obtain the current map from the operative associations;
ORG-ROLES does not silently synchronize an answer when the map changes. Current
acquisition, designation membership and qualification semantics remain applicable.

Successful node characterization can conclude that no tag assignments are warranted;
relationship definitions can conclude that no assertion is warranted. Those
conclusions still have a qualified assessment answer, with no members for the
unwarranted assignments or assertions. They are different from an unrun inquiry,
a failed execution or an absent answer. When existing uses should be removed, the execution issues
explicit qualified withdrawals. Omitting them from an answer does not withdraw
them under the current mechanism.

Tag withdrawal uses explicit qualified withdrawal of the tag's definition
associations, without a separate retired-state attribute. The tag's identity,
historical definitions and withdrawal grounds remain available. A tag-definitions
inquiry can successfully conclude that none of its tags remains warranted,
retaining its assessment answer and explicitly withdrawing the applicable
definitions. Initial tag creation still requires a meaningful name and description.

Node tag assignments and relationship perspectives must record their dependency
on the qualified tag definitions they use. A bare tag ID is insufficient. This
requirement also applies when one organizer creates a definition and its uses
together, including within one accepted submission. Implementation must preserve
those dependencies without fabricating an acquisition or a separate production
that did not occur.

Withdrawing a definition makes the uses dependent on it need reconsideration;
it does not automatically withdraw those uses or rewrite historical assessments.
If alternative definitions stand, withdrawing one affects the uses dependent on
that definition without silently withdrawing the alternatives. Ordinary acquisition
scope dependencies remain applicable as well. ORG-ROLES implements and verifies
the dependency and status behavior; automatic execution remains RECONSIDER work.

## 5. Initial answers during organizing work

The book-survey and page-situation investigations establish or select tag-definitions
and relationship-definitions inquiries, register node-characterization inquiries, and
supply their answers while developing the map. They can establish several
assessments in one production; there is no requirement for one agent
execution per tag, node or relationship.

When an organizer establishes a new organizing judgment, it supplies that judgment
as an answer to an identified focused inquiry. Acceptance mechanically requires
coverage of the initial organizing associations by a valid designated answer to an
appropriate focused inquiry. This applies to tag definitions, node descriptions
and assignments, and relationship descriptions and assertions. It does not require
a new inquiry for each association or assign exclusive maintenance responsibility.

Mechanical establishment of a node or relationship identity does not itself assert a map
judgment. The initial coverage rule applies to the listed organizing associations, not
identity establishment or the QueryResult title and remit roles. It does not recursively
require a further focused answer for every assessment or piece of inquiry metadata.

Agent guidance governs whether the inquiry's remit and grouping are substantively
appropriate. Structural coverage and result fulfillment do not establish that the
assessment is a good one.

Subsequent execution of the focused inquiry uses ordinary contributions and answer
designations to add or revise outputs and explicitly withdraw uses. Empty
conclusions and withdrawals need no separate reassessment contract. This initial
coverage rule does not introduce another revision-authority policy: existing
permissions remain until RECONSIDER introduces advisory-only cross-investigation
revision and responsibility binding.

For relationship judgments, the organizer inspects relevant existing inquiries and
their remits. It selects an existing inquiry when the judgment continues that
organizing purpose. Otherwise, it explicitly establishes an inquiry, supplies its
title and remit, and supplies its initial answer and relationship contributions
during the same organizing execution. A new relationship within an existing remit
does not by itself require a new inquiry. The conceptual grouping is the producing
agent's judgment; the system validates identity and contribution contracts, not
whether that grouping is substantively the best one.

Each answer preserves the actual producing execution and its acquired input
history. Registering the focused inquiry does not imply that its own agent ran.
Separate answer identities do not manufacture independent evidence or narrower
production exposure.

Creating new tags must support establishing their identities, qualified definitions
and answer to the tag-definitions inquiry coherently, without first publishing
invalid empty tags. The inquiry may be newly established or already exist; its
initial title and remit are retained as part of establishing useful organizing
context.
The implementation can use submission-local references or another atomic mechanism.
The design does not require a particular dialog handshaking granularity.

Organizers discover and reuse existing focused inquiries and supplied answers;
merely reusing a covered judgment does not require another assessment. For existing
organization lacking focused assessments, the recommendation is to establish them
when current organizing work needs them, rather than introduce an exhaustive sweep
of every object merely to populate the new inquiry family.

All accepted submissions retain the existing interruption behavior: accepted
contributions persist, an unacknowledged submission is not presumed accepted, and
replacement work inspects retained state.

## 6. Independent execution and access

Each focused investigation is implemented and validated in ORG-ROLES, including
independent execution through the internal investigation mechanism using its
identified question and available qualified evidence. Validation directly exercises
that execution; the investigations are not placeholders awaiting RECONSIDER.

As with ORGANIZE's book account investigations, no application workflow introduced
here invokes them independently. Normal organizing work supplies their assessments
during the broader execution. Operational invocation is left to RECONSIDER; no new
public application operation is added for executing them. ORG-ROLES delivers the
internal execution capability to support validation and that later integration.

Startup supplies the inquiry's identity and defining information, including
qualified title and remit for an explicitly established inquiry, plus
bounded acquisition of relevant current attributes and access to additional
evidence. Existing vocabulary, organizing rationale, architectural accounts and
neighboring map structure may be needed; the question is local, but evidence need
not be confined to the subject's own associations. A fresh session must not depend
on the original survey's private conversation history.

The new investigations receive authority to contribute the relevant organizing
descriptions, tag assignments or relationship assertions. They do not receive
blanket organizer creation authority:

- Node characterization uses existing tags; it does not create vocabulary or destinations.
- Tag definitions can create and revise tags within its organizing question. This
  explicitly extends tag-creation capability beyond book-survey and page-situation;
  it does not grant authority to retag nodes or create unrelated vocabulary.
- Relationship definitions can establish relationship objects and revise or
  explicitly withdraw assertions within its organizing remit. It connects existing
  nodes; it cannot change any existing object's fixed endpoints or create destination
  nodes.

Focused investigations do not establish other organizing inquiries when they
discover separate concerns. They can report those concerns for broader organizing
work; automatic dispatch or delegation is not introduced here.

Direct execution can explicitly supersede or withdraw the relevant qualified uses
through the existing mechanism. It preserves alternatives and grounds; production
time does not confer priority. There is no automatic withdrawal of omitted uses.

## 7. Existing account investigations

Architectural Survey continues to answer its architectural question for the
identified subject set. Its existing Entity inventories, acquisition and qualified
revision capabilities remain available. ORG-ROLES does not add an obligation to
find and maintain every Entity association exposing its account, or a new discovery
mechanism for those associations. That question belongs to RECONSIDER integration.

Architectural Survey remains agent-facing and architecture-domain. It does not
receive book-domain rationale as architectural evidence, even when its original
account was produced by a book-domain organizer.

Organizing Rationale remains an independently executable account of the reasons
for organization expressed by its subject objects. It does not become the general
assessor of every object it explains. No change to its identity or core question
is proposed.

## 8. Existing authority and application behavior

ORG-ROLES preserves the following existing authority rules alongside the focused
capabilities described in §6:

- Only book-survey productions change book-survey coverage designations.
- Page-situation suggests existing retained tags for its requesting page; it cannot
  assign those tags indirectly by supplying a node-characterization answer with those
  side effects.
- Organizers may reuse existing outside-repertoire PageNodes. Their new
  human-facing inquiries and destinations remain repertoire-constrained.
- Page composition retains its intended authority over its PageNode's tag selection
  and its qualified relationship revisions. It still cannot create BookMapTags.
- Existing qualified revision remains available to authorized producers. A focused
  inquiry's existence does not make other producers use advisories.

The book-map Lens, client access model and stable object identities remain intact.
AccountNodes and their incident relationships remain omitted from the client map.
No new map node kind or mutable map representation is proposed.

Future page composition can establish or reuse relationship-definitions inquiries
through the same mechanism when supplying its relationship judgments, including
their initial answers. This extends its existing relationship-establishment role
without granting vocabulary-creation authority. Its new organizing judgments
follow the same initial coverage requirement. Coordinate that integration with
PAGE planning.
This is distinct from the revision-authority change proposed for RECONSIDER.

## 9. Example and validation

A survey explicitly establishes a tag-definitions inquiry titled “State ownership,” with
a remit to distinguish useful state-sharing perspectives in the book. It creates a
Shared state tag, PageNodes A and B, and relationship R asserting that A provides
broader context for B under that perspective. R is an output of a separately established
relationship-definitions inquiry, S, with its own title and remit. The survey supplies
answers to the tag-definitions inquiry, both node-characterization inquiries and the
relationship-definitions inquiry in the course of its own execution.

A trial then directly invokes Node characterization(B) with evidence warranting a
different tag selection. The investigation acquires the relevant existing uses,
publishes a qualified assessment, and explicitly revises B's assignments. A's
characterization, the tag definition and R remain standing unless explicitly revised by
an authorized operation. They may acquire needs-reconsideration concerns through actual
dependencies; unchanged standing does not promise unchanged status.

A separate trial invokes inquiry S and exercises both a revised assertion and an
explicitly withdrawn assertion with a successful empty conclusion. A broader case
assesses a coherent arrangement of several relationships without a shared endpoint,
adding and withdrawing assertions while retaining the same inquiry identity.

ORG-ROLES must continue to pass the applicable ORGANIZE validations as well as the
new validations below. The implementation plan should identify the existing
automated checks and live trials to retain or rerun, and explain any that no longer
apply. Where the new contracts deliberately change behavior, adapt the affected
fixtures and expectations while preserving checks of unchanged guarantees. New
focused-investigation validation does not substitute for regression validation of
the broader organizing capability.

Additional validation should establish:

- Organizers can supply answers to the three new investigations without separate
  agent executions, preserving actual authorship, exposure and qualification.
- Acceptance rejects initial organizing judgments without the required focused
  answer coverage, without treating that coverage as maintenance-authority binding.
- Each new investigation executes independently with real guidance and adequate
  startup/acquisition context. Core investigations are not completed as stubs.
- A tag-definitions inquiry can assess several related tags, add one and withdraw
  another without changing inquiry identity or automatically retagging nodes.
- Withdrawing a tag definition marks dependent node assignments and relationship
  perspectives as needing reconsideration while preserving their standing and
  history. Exercise definitions and uses created together, alternative definitions,
  and a successful vocabulary assessment withdrawing all its definitions.
- A relationship-definitions inquiry can jointly assess relationships without a
  shared endpoint, establish new relationship objects and explicitly revise or
  withdraw assertions without changing existing objects' endpoints.
- Explicit establishment distinguishes independent inquiries even with the same
  operation and title; selecting and executing an existing inquiry preserves its
  QueryResult. Ordinary input-based inquiry reuse remains unchanged.
- Qualified title and remit revisions preserve history and inquiry identity.
  Acquired remit changes produce the applicable needs-reconsideration concerns;
  title and remit associations never count as answer designations or fulfillment.
- Independent execution of a focused inquiry revises the selected uses without
  withdrawing unrelated judgments from the same survey or treating omission as
  withdrawal.
- The new assessment contracts distinguish successful empty conclusions from
  missing answers, failed execution and interrupted work.
- The new establishment and output capabilities enforce their narrow authority;
  supplying focused answers cannot bypass existing domain, repertoire or
  requesting-page tag restrictions.

Controlled tests should verify mechanical contracts and authority. Bounded live
trials should exercise the substantive focused judgments and continued map quality.
The plan should define a modest concrete trial set rather than require a broad
benchmark or assume that a successful full survey proves focused execution works.

## 10. RECONSIDER integration and remaining risks

RECONSIDER can subsequently define maintenance scopes corresponding to the focused
questions, bind initial associations to their responsible inquiries, and require
advisories for external additions, revisions and withdrawals. It will also decide review
targets, successful omission handling and automatic invocation. Those rules must cover
additions to an established node characterization, not merely modifications of existing
assignments. That integration must also account for the title and remit associations
themselves; attaching them to an inquiry does not assign maintenance responsibility
under ORG-ROLES.

Architectural-account discovery associations are another RECONSIDER integration
question. An organizer may have created Entity uses exposing an Architectural
Survey account independently of its answer designation. When determining who
maintains those uses, assess whether the account inquiry needs additional guidance,
answer membership or discovery support. Its existing inventory, acquisition and
revision tools may suffice, and the responsibility mechanism may itself supply
the relevant associations. ORG-ROLES does not prescribe a new lookup mechanism or
extend the account investigation's assessment obligations in advance.

Once advisories are implemented, node characterization can propose changes to the
vocabulary when existing tags do not adequately express the node's situation.
Selecting tags for the node remains distinct from defining those tags: proposals
to add, redefine or withdraw vocabulary can be directed to the relevant
tag-definitions inquiry. This does not grant node characterization direct tag-creation
authority or introduce advisories within ORG-ROLES.

The standalone completion claim is narrower: the focused inquiries are implemented,
organizers can supply their answers, and their independent assessment capabilities
are verified. This does not yet solve the survey-wide maintenance problem under
RECONSIDER's proposed rules.

Two risks remain separate from the inquiry decomposition:

- Initial answers may share broad actual survey exposure. No narrower independent
  evidence history follows from naming a focused inquiry.
- Publishing organizing changes can affect collections that acquired accounts or
  rationale depend on. Automatic refresh could therefore cause nested work or
  cycles. Focused inquiries alone do not establish convergence or affordable total
  work.

RECONSIDER must evaluate these with the integrated mechanism. ORG-ROLES trials can
record relevant observations but should not claim to validate machinery that does
not yet exist.

## 11. Anticipated planning package

After proposal review, prepare an implementation plan and an
accepted-decision proposal covering the new investigations, first-answer supply,
explicit inquiry establishment, QueryResult metadata and independent execution.
Coordinate necessary revisions to:

- [Common analysis contributions](../docs/decisions/common-analysis-contributions.md)
  and [association organization and exposure](../docs/decisions/association-organization-and-exposure.md):
  explicitly established inquiry identities and qualified QueryResult title/remit
  roles distinct from result designations, with unchanged provenance and revision
  semantics.
- [Book organizing investigations](../docs/decisions/book-organizing-investigations.md),
  especially supported output contracts, account execution and organizing side
  effects.
- [Book-map and qualified access](../docs/decisions/book-map-and-qualified-access.md),
  where additional internal execution capabilities or narrowly scoped contribution
  authority need recognition, including tag creation by a tag-definitions inquiry
  and the required dependencies of tag uses on qualified definitions.
- [Investigation audience and domain](../docs/decisions/investigation-audience-and-domain.md),
  for any necessary extension to permitted organizer-supplied contracts while
  preserving domain boundaries.
- The application specification, core concepts and architectural constraints where
  their current descriptions or enumerated capabilities need to change.

Preserve the [survey-answer and repertoire authority decision](../docs/decisions/book-organizing-authority.md).
Do not pre-adopt the later page-composition authority change. Update descriptive
architecture, capability documentation and the investigation catalogue as the
corresponding design or implementation is settled. Steering implications are
reported separately.
