# Focused book organization investigations

## 1. Purpose and scope

ORG-ROLES refines book organization into independently answerable questions about
tags, node placement and relationships. A book-survey or page-situation execution
can still develop a useful map and supply several initial answers. Each judgment
also has an identified inquiry that can assess it separately, without repeating
the broader survey.

This proposal develops the [ORG-ROLES work item](../steering/upcoming-work.md#org-roles).
Implementation precedes RECONSIDER. It follows the original book-account pattern:
define the questions, allow organizers to supply their answers, and implement and
verify independent execution before an operational reconsideration mechanism
invokes them.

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

This is a proposal for discussion. The scope boundary above is agreed; the specific
contracts and choices below remain proposed.

## 2. Why separate the questions

An organizing execution can produce many unrelated judgments. Treating that entire
execution's output as one reassessment unit would make a concern about a single
relationship require revisiting much of the map. Under RECONSIDER's proposed
successful-omission rule, that breadth would also make an incomplete review of
unrelated judgments consequential.

The focused investigations provide smaller units of assessment. They do not divide
the original producer's input history or establish that automatic reassessment will
converge or be affordable. Those are separate integration questions for RECONSIDER.

The existing [book account investigations](../docs/decisions/book-organizing-investigations.md#book-account-investigations)
already separate an account's question from the organizer that initially answered
it. ORG-ROLES extends that design to the organization embodied in map associations.

## 3. Investigation repertoire

Names in this table are working names, not settled operation identifiers. The three
new investigations are agent-facing and book-domain.

| Investigation | Subject and question | Organizing outputs it assesses |
| --- | --- | --- |
| Tag definition | One BookMapTag: what is this tag's organizing meaning and intended use? | Qualified name and description, including competing standing definitions |
| Node placement | One BookMapNode: how should this inquiry be described and tagged in the book? | The node's organizing description and tag assignments |
| Relationship assessment | One BookMapRelationship: what relationship, if any, is justified between its fixed endpoints? | Operative assertions, including direction, perspectives and grounds, and any organizing description of the relationship |

Inquiry identity uses the operation and stable object subject, following the normal
inquiry identity rules. Current names, tag selections, relationship types and
directions are conclusions, not identity parameters. Changing them does not create
a different inquiry.

A relationship object, rather than an endpoint pair, is the subject because several
independent relationship objects can connect the same nodes. The endpoints remain
immutable. Revising one relationship does not revise the others.

Node placement covers the whole node's tag selection rather than one node/tag pair
per inquiry. The recommendation is to assess complementary tags together, while
keeping every assignment independently qualified and revisable. Whether that unit
is sufficiently focused remains a design and validation question.

Node placement excludes the underlying investigation's answer, incident
relationships and page-specific authored content. Tag definition excludes
assignments that use the tag. Relationship assessment excludes endpoint placements.
These are question boundaries, not general maintenance-authority declarations.

The new inquiries do not automatically receive AccountNodes. Their existence does
not require a second map of the investigations that assess the first map.

## 4. Answers and operative map content

Existing qualified associations remain the operative map. An inquiry's answer must
not create a second authoritative tag list or relationship state that clients have
to reconcile with those associations.

The proposed answer is a qualified assessment of the subject, with its conclusion,
grounds and uncertainties, and exact references identifying the organizing uses it
addresses where needed. References preserve the distinction between existing uses
being assessed and new uses produced during that assessment. They do not transfer
ownership or establish maintenance responsibility.

The same result requirements apply whether an organizer supplies an answer or the
focused inquiry runs directly. Mechanical fulfillment establishes shape and valid
references; live trials assess whether the answer actually addresses the question.

The precise answer contract is an open design choice. In particular, we need to
choose how it identifies assessed associations without duplicating their values or
mistaking an old assessment for a current map snapshot. Current acquisition,
designation membership and needs-reconsideration semantics remain applicable;
ORG-ROLES does not silently synchronize an answer when another producer changes
the map.

Successful assessment can conclude that no tags or no relationship assertion are
warranted. That conclusion is different from an unrun inquiry, a failed execution
or an absent answer. When existing uses should be removed, the execution issues
explicit qualified withdrawals. Omitting them from an answer does not withdraw
them under the current mechanism.

Whether tag definition can successfully conclude that no definition is defensible
is open. The recommendation is to permit that conclusion for an existing tag and
explicitly withdraw the unjustified definitions, without deleting the tag or
automatically changing every reference to it. Initial tag creation would still
require the meaningful name and description required today.

## 5. Initial answers during organizing work

The book-survey and page-situation investigations register the relevant focused
inquiries and supply their answers while developing the map. They can establish
several assessments in one production; there is no requirement for one agent
execution per tag, node or relationship.

Each answer preserves the actual producing execution and its acquired input
history. Registering the focused inquiry does not imply that its own agent ran.
Separate answer identities do not manufacture independent evidence or narrower
production exposure.

Creating a new tag must support establishing its identity, qualified definition
and focused inquiry coherently, without first publishing an invalid empty tag.
The implementation can use submission-local references or another atomic mechanism.
The design does not require a particular dialog handshaking granularity.

The integration needs a clear policy for already existing organization. The
recommendation is to discover and reuse existing focused inquiries and supplied
answers, and establish missing assessments when current organizing work needs
them. This work should not introduce an exhaustive sweep of every existing object
merely to populate the new inquiry family. The required coverage of newly produced
organizing judgments is an open contract detail to settle before drafting the plan.

All accepted submissions retain the existing interruption behavior: accepted
contributions persist, an unacknowledged submission is not presumed accepted, and
replacement work inspects retained state.

## 6. Independent execution and access

Each focused investigation can run through the internal investigation mechanism,
using its stable object subject and available qualified evidence. This capability
is implemented and tested now. Automatic invocation by reconsideration is later
work; no new public application operation is required merely to expose these
internal investigations.

Startup supplies the subject's typed identity and defining information, plus
bounded acquisition of relevant current attributes and access to additional
evidence. Existing vocabulary, organizing rationale, architectural accounts and
neighboring map structure may be needed; the question is local, but evidence need
not be confined to the subject's own associations. A fresh session must not depend
on the original survey's private conversation history.

The new investigations receive authority to contribute the relevant organizing
descriptions, tag assignments or relationship assertions. They do not receive
blanket organizer creation authority:

- Node placement uses existing tags; it does not create vocabulary or destinations.
- Tag definition assesses an existing tag; creating new tags remains the role of
  book-survey and page-situation.
- Relationship assessment assesses an existing object and cannot change its
  endpoints or establish unrelated relationship objects.

Direct execution can explicitly supersede or withdraw the relevant qualified uses
through the existing mechanism. It preserves alternatives and grounds; production
time does not confer priority. There is no automatic withdrawal of omitted uses.

## 7. Existing account investigations

Architectural Survey continues to answer its architectural question for the
identified subject set. Extend its guidance and contribution capabilities so that
independent execution also assesses the Entity associations exposing its account.
Relevant Entities and explicit referents remain supported discovery routes.

The execution must distinguish associations exposing this account from unrelated
associations on the same Entity. It should be able to explicitly update or withdraw
the relevant uses when revising its account. The exact identification and discovery
contract for those uses remains to be designed. An operation name alone cannot
distinguish two Architectural Survey inquiries.

This does not assign maintenance responsibility to the inquiry. That binding and
the authority governing external additions remain RECONSIDER work. Including an
existing association in an answer does not transfer it.

Architectural Survey remains agent-facing and architecture-domain. It does not
receive book-domain rationale as architectural evidence, even when its original
account was produced by a book-domain organizer.

Organizing Rationale remains an independently executable account of the reasons
for organization expressed by its subject objects. It does not become the general
assessor of every object it explains. No change to its identity or core question
is proposed.

## 8. Existing authority and application behavior

ORG-ROLES preserves the current authority rules:

- Only book-survey productions change book-survey coverage designations.
- Page-situation suggests existing retained tags for its requesting page; it cannot
  assign those tags indirectly by supplying a node-placement answer with those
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

Any requirement for future page composition to supply focused assessment answers
alongside its organizing contributions needs coordination with PAGE planning. It
must not be confused with the separate revision-authority change proposed for
RECONSIDER.

## 9. Example and validation

A survey creates a Shared state tag, PageNodes A and B, and relationship R asserting
that A provides broader context for B under that perspective. It supplies answers
for the tag definition, both node placements and the relationship assessment in
the course of its own execution. It also retains architectural account Q and the
Entity associations through which Q can be discovered.

A trial then directly invokes Node placement(B) with evidence warranting a
different tag selection. The investigation acquires the relevant existing uses,
publishes a qualified assessment, and explicitly revises B's assignments. A's
placement, the tag definition and R remain standing unless explicitly revised by
an authorized operation. They may acquire needs-reconsideration concerns through
actual dependencies; unchanged standing does not promise unchanged status.

A separate trial invokes Relationship assessment(R) and exercises both a revised
assertion and an explicitly withdrawn assertion with a successful empty conclusion.
Another invokes Architectural Survey(Q) and checks the account's discovery uses.

Validation should establish:

- Useful survey and page-situation results remain available through the existing
  application API.
- Organizers can supply multiple focused answers without separate agent executions,
  with truthful authorship, exposure and result qualification.
- Each new investigation executes independently with real guidance and adequate
  startup/acquisition context. Core investigations are not completed as stubs.
- Direct revisions affect the selected uses rather than unrelated judgments from
  the same survey; omission alone has no withdrawal effect.
- Empty conclusions, missing answers, failure and interruption remain distinct.
- Existing domain, repertoire and requesting-page tag restrictions still hold.
- The client map continues to derive from the same qualified associations.

Controlled tests should verify mechanical contracts and authority. Bounded live
trials should exercise the substantive focused judgments and continued map quality.
The plan should define a modest concrete trial set rather than require a broad
benchmark or assume that a successful full survey proves focused execution works.

## 10. RECONSIDER integration and remaining risks

RECONSIDER can subsequently define maintenance scopes corresponding to the focused
questions, bind initial associations to their responsible inquiries, and require
advisories for external additions, revisions and withdrawals. It will also decide
review targets, successful omission handling and automatic invocation. Those rules
must cover additions to an established placement, not merely modifications of
existing assignments.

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

After resolving the open design choices, prepare an implementation plan and an
accepted-decision proposal covering the new investigations, first-answer supply,
independent execution and account-discovery behavior. Coordinate necessary
revisions to:

- [Book organizing investigations](../docs/decisions/book-organizing-investigations.md),
  especially supported output contracts, account execution and organizing side
  effects.
- [Book-map and qualified access](../docs/decisions/book-map-and-qualified-access.md),
  where additional internal execution capabilities or narrowly scoped contribution
  authority need recognition.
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

## 12. Open design choices

1. **Assessment units:** confirm node-wide placement, whether its organizing
   description belongs with tag selection, and relationship-object assessment.
2. **Designated answers:** choose the assessment content and exact-association
   reference contract without duplicating operative map state.
3. **Production coverage:** define when organizers must supply focused answers,
   how they handle existing objects, and the corresponding expectation for PAGE.
4. **Empty tag definitions:** decide whether an existing tag can have a successful
   assessment withdrawing all current definitions.
5. **Architectural-account discovery:** specify how independent execution finds
   and identifies the Entity uses exposing its particular account.
6. **Names:** settle operation identifiers and the collective name for these
   focused investigations, including their relationship to “book account
   investigations.”

These choices should be settled in this proposal before drafting the canonical
planning package. Implementation representation and tool handshaking can remain
implementation choices once the observable contracts are clear.
