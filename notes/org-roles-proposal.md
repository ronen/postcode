# Focused book organization investigations

## 1. Purpose and scope

ORGANIZE implemented book-survey and page-situation investigations that develop the
book map, together with independently executable Architectural Survey and Organizing
Rationale investigations whose initial answers organizers can supply. ORG-ROLES
renames Organizing Rationale to Organizing Focus and extends it to assess the tags
and relationships expressing its organizing judgment, and adds Node characterization to assess a node's description,
tag selection and relationships. A single organizing execution can still develop a
useful map and supply several initial answers; each judgment also has an identified
inquiry that can assess it separately, without repeating the broader survey.

This proposal develops the [ORG-ROLES work item](../steering/upcoming-work.md#org-roles).
Implementation precedes RECONSIDER: the focused inquiries and their independent
execution are implemented and verified before an operational reconsideration
mechanism invokes them.

The agreed boundary is:

- ORG-ROLES extends and renames Organizing Rationale as Organizing Focus, and
  introduces Node characterization, including supplied initial answers, independent
  execution and the organizing
  guidance needed to use them.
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

Extending Organizing Focus keeps a coherent organizing decision and the reasons
for it in one inquiry. A broad rationale need not assess every object it discusses;
separate organizing-focus inquiries can assess independently revisitable decisions.
Node characterization covers the complementary question of situating one node.

These inquiries provide smaller units of assessment. They do not divide
the original producer's input history or establish that automatic reassessment will
converge or be affordable. Those are separate integration questions for RECONSIDER.

## 3. Investigation repertoire

The two investigations are Organizing Focus (`organizing-focus`) and
Node characterization (`node-characterization`). Both are agent-facing, book-domain
book account investigations. Organizing Focus extends and replaces the existing
Organizing Rationale investigation; Node characterization is new. “Focused
investigations” is informal shorthand, not a third investigation category.

| Investigation | Subject and question | Organizing outputs it assesses |
| --- | --- | --- |
| Organizing Focus | An explicitly established inquiry with a retained organizing brief: what organization usefully expresses this concern, and why? | The rationale account, together with any tag definitions and relationships expressing that judgment |
| Node characterization | One BookMapNode: how should this inquiry be described, tagged and related to other nodes in the book? | The node's organizing description, tag assignments and relationships established as part of characterizing it |

### Organizing focus and its map judgments

An organizing focus is a continuing concern within the book's organization. Its
answer describes that concern and records its rationale and any resulting tags or
relationships. It retains the explanatory purpose of ORGANIZE's Organizing Rationale.
Individual tag descriptions explain local meaning and purpose; rationale accounts explain the
broader thinking behind the organization, complementary perspectives, significant
tradeoffs, alternatives and qualifications. They remain independently discoverable
by fresh organizers and available as subjects for possible human-facing explanations.
They are qualified judgments, not governing instructions.

An organizing focus can express broad organizing concepts without defining any tags or
relationships. A more specific focus can define several related tags and the
relationships that express one coherent organizing judgment. All tag-definition
judgments use Organizing Focus; relationship judgments can belong either here
or to Node characterization, as described below. A tag definition is the existing
qualified name and description association, not a new kind of tag object.

The assessment unit is a coherent decision worth revisiting together. For example,
complementary tags may be best defined together; a broader map arrangement may need
several relationships without a shared endpoint. Grouping follows that coherence,
not the fact that one execution happened to produce the outputs. One inquiry per
tag or relationship would split complementary meanings or a coherent rearrangement
across separately assessed questions. Grouping preserves those joint judgments
without making the current output collection part of inquiry identity. An
organizing focus should not absorb an entire book's map merely to reduce the
number of inquiries.

An organizing focus's tags and relationships are outputs, not the subject set identifying
the inquiry. Independent execution can add a tag or relationship, rename or refine
one, or explicitly withdraw an assertion while preserving the inquiry's identity.
This changes ORGANIZE's fixed, unordered book-object subject-set identity for
Organizing Rationale. The explicitly established inquiry supplies stable identity;
the brief in its answer describes the continuing concern. Referenced book objects
provide context; the current collection of outputs is not an immutable question
parameter.

An Organizing Focus inquiry may acquire another's account as a qualified source.
For example, a broad account can explain why the book distinguishes state ownership, while separate
focused accounts develop tags and arrangements for particular areas. The focused
accounts retain their actual acquired basis; a broad account can also explain
outputs assessed elsewhere without thereby taking over their assessment. Neither
mentioning an object nor acquiring its rationale confers maintenance responsibility.
No fixed hierarchy of rationale accounts is required.

Initial accounts supplied by one survey retain that survey's actual authorship and
production exposure. Relating broad and focused rationales does not manufacture
independent evidence. RECONSIDER's downstream-information checks must also prevent
an account derived from earlier outputs from being treated as independent support
for those outputs.

### Node characterization and its relationships

Node-characterization identity uses the operation and one stable BookMapNode,
following normal inquiry identity rules. Its current description, tag selection
and relationship conclusions are outputs, not identity parameters.

Node characterization jointly assesses the node's organizing description, its
complete tag selection and any relationships it establishes as part of situating
that node. These can form one judgment: a page's description and tags explain its
place in the book, while relationships identify useful connections to other pages.
Every tag assignment and relationship assertion remains independently qualified.

Its relationship outputs involve its subject node. They are not all relationships
incident to that node: other inquiries may have established relationships that it
can discover and use without taking over their assessment. When a judgment about
several connections belongs to a broader organizing concern, an Organizing Focus
inquiry can assess that arrangement instead. There is no requirement to create a
separate organizing focus merely to assess a page's local relationships.

Each relationship object retains its own immutable endpoints and independently
qualified assertions, including direction, perspectives and grounds. Joint
assessment does not merge relationship identities or make withdrawal implicit.
Multiple independent objects can still connect the same endpoints.

Node characterization excludes the underlying investigation's answer and
page-specific authored content or displayed navigation links. It uses existing
tags and nodes; it does not define tags or create destinations. Organizing Focus
can explain node characterizations but does not gain authority to assign their
descriptions or tags. These are question and capability boundaries, not exclusive
maintenance-authority declarations.

Organizing Focus retains its existing eligibility for an AccountNode when its
account is useful to place in the map; such a node is not created automatically.
Node characterization is ineligible to underlie an AccountNode: it assesses an
existing map node, without requiring another node to organize that assessment.
Book account classification alone therefore does not establish AccountNode
eligibility.

### Explicitly established inquiries

Support explicit establishment of an inquiry alongside ordinary identification by
question inputs. An organizer deliberately establishes a new organizing-focus
inquiry and receives its stable QueryResult identity. Later executions select that
inquiry explicitly. They reuse its identity rather than allocating a new inquiry for each
execution or reconstructing a lookup key from its current prose.

The inquiry retains its registered operation, applicable contract and the execution
context needed by that contract. Its operation still defines a named kind of
investigation with bounded capabilities and result requirements. The system
allocates identity. The creator need not supply a UUID
parameter or invent a unique, immutable title merely to distinguish instances.

This deliberately extends the current QueryResult concept. For an explicitly
established inquiry, its identity denotes a continuing organizing concern, rather
than a question distinguished by immutable request inputs. The qualified brief
expresses the current understanding of that concern and can be refined without
creating a different inquiry. Earlier assessments remain answers under the brief
they actually received, not retroactively answers to its revised wording. The
governing identity decision must describe this distinction explicitly.

The alternative of an immutable, identity-bearing brief parameter would preserve
ordinary request lookup, but even a clarification would identify a different
inquiry. The chosen approach preserves continuity while the organizing concern's
articulation and its outputs evolve. It also avoids making a current tag or
relationship collection the inquiry's immutable subject set.

The preference for named investigations aims to give human-facing investigations
coherence and familiarity. Here the prose brief is an agent-facing handoff of an
organizing concern, within a named operation's capabilities and result contract.
Allowing that prose is intentional; it does not introduce a repertoire of arbitrary
human-facing architectural questions. The brief complements the reusable operation
guidance rather than replacing it.

Ordinary inquiry registration continues to identify and reuse requests by their
question inputs. Node characterization and Architectural Survey retain that
behavior. Explicit establishment is a deliberate capability used for Organizing
Focus, not an automatic way to bypass ordinary reuse whenever a producer wants
another answer.

Organizers can discover existing explicitly established inquiries and select one
for reuse when its brief fits. Identical titles or similar briefs do not automatically merge
inquiries. Explicitly establishing a new inquiry and selecting an existing inquiry
are distinct actions. Transport retry and interruption handling must preserve that
distinction without mistaking a retried establishment for an intentional second
inquiry.

### Title and organizing brief in the answer

The Organizing Focus answer contract includes a title and an organizing brief
alongside its rationale:

| Answer field | Meaning |
| --- | --- |
| Title | A readable name for the focus. It need not be unique. |
| Organizing brief | The continuing organizing concern to address, including the perspective or distinctions to consider. |

Book-survey or page-situation supplies these fields in the first answer when it
establishes the inquiry. They are part of the qualified designated answer, not
separate QueryResult associations or identity-bearing parameters. No new
QueryResult association roles or general inquiry-metadata mechanism is required.
These fields belong to the Organizing Focus answer contract; they are not required
on all investigation results.

On independent execution, the agent consults its previous qualified answers as
historical context. Their briefs guide what concern to reassess; previous conclusions
are not independent evidence supporting themselves. This uses the existing
historical-result distinction rather than inventing an evidence acquisition for
execution guidance. Each execution preserves the actual historical basis it used.
Without a supplied first answer, the inquiry lacks its particular organizing brief;
independent execution reports that missing context rather than inventing a concern.

The agent may revise its title and brief as part of its answer when new evidence
warrants refinement. Instructions require continuity of the organizing concern and
an explanation of substantive refinements. Refinement cannot change the registered
operation or its capabilities. Whether it preserves the concern is an agent
judgment, not a mechanically verified semantic property. Earlier answers remain
historical assessments under their own briefs, rather than being rewritten by a
later formulation.

Multiple standing answers can contain differing briefs. The execution examines
those alternatives and states which interpretation it addresses; the newest does
not automatically win. It may resolve ambiguity through a justified revised answer,
but must report a limitation if it cannot establish a sufficiently clear continuing
concern. It must not claim to resolve alternatives it has not assessed.

A genuinely different concern or a split into several inquiries requires new
inquiries established by book-survey or page-situation. Organizing Focus cannot
establish them itself. It can record the need in its answer; the possible future
advisory routes are described in §10.

Consumers can understand tags and relationships through their qualified content.
Organizers can discover the Organizing Focus inquiries by registered investigation
and inspect their answers, including titles and briefs, through ordinary qualified
acquisition. Normal domain and qualification rules apply.

## 4. Answers and operative map content

Existing qualified associations remain the operative map. An inquiry's answer must
not create a second authoritative tag list or relationship state that clients have
to reconcile with those associations.

Each designated answer consists of a qualified account or assessment and exact
association members selecting the organizing uses that express its conclusion.
For Organizing Focus, the answer retains the rationale account and adds its title
and organizing brief; there is no additional assessment narrative repeating it.
Node characterization supplies a short assessment explaining its judgment, grounds and relevant
uncertainties or alternatives. Neither needs to repeat each association's grounds.

| Investigation | Associations selected into its answer |
| --- | --- |
| Organizing Focus | Any qualified tag definitions and relationship descriptions/assertions expressing its organizing judgment |
| Node characterization | The node's organizing description, selected tag assignments and the descriptions/assertions of relationships assessed for that node |

Use the existing result designation's exact membership rather than a separate structure
containing copies of tag definitions, descriptions or relationship values. Both newly
produced and existing associations can be selected. Selection does not transfer
ownership or establish maintenance responsibility. RECONSIDER's future binding of an
association to a responsible inquiry remains distinct from its inclusion in this answer.
Existing content reuse remains available when each designation independently fulfills
its inquiry's contract; sharing content does not merge inquiry identities or their
exact association memberships.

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

Organizing Focus can successfully produce a rationale-only answer, with no
operative map members. It can also conclude that none of its prior tags or
relationships remains warranted. Node characterization can conclude that no tag
assignments or relationships are warranted. Each still has a qualified account or
assessment answer, with no members for the unwarranted assignments or assertions.
They are different from an unrun inquiry, a failed execution or an absent answer.
When existing uses should be removed, the execution issues
explicit qualified withdrawals. Omitting them from an answer does not withdraw
them under the current mechanism.

Tag withdrawal uses explicit qualified withdrawal of the tag's definition
associations, without a separate retired-state attribute. The tag's identity,
historical definitions and withdrawal grounds remain available. An organizing-focus
inquiry can successfully conclude that none of its tags remains warranted,
retaining its assessment answer and explicitly withdrawing the applicable
definitions. Initial tag creation still requires a meaningful name and description.

Node tag assignments and relationship perspectives must record declared
dependencies on the exact qualified tag-definition associations they use. A bare
tag ID is insufficient. This adds a use-to-definition cause route to the
reconsideration mechanism, distinct from actual production exposure. It applies
when a definition and its uses are created together, including within one accepted
submission, without fabricating an acquisition or a separate production.

Withdrawal or supersession of a referenced definition makes the dependent uses
need reconsideration. This includes a supersession that only renames a tag: the
dependency is on the qualified definition use, and there is no exemption based on
an assertion that the change is semantically insignificant. A concern does not
automatically withdraw assignments, require retagging or rewrite historical
assessments; later reassessment may confirm that the existing uses remain
appropriate. Separating name changes from meaning changes to reduce reassessment
work is deferred unless validation demonstrates a need.

If alternative definitions stand, displacing one affects the uses dependent on
that definition without silently displacing the alternatives. Existing exact
acquisition, scope and inherited concerns remain applicable alongside the declared
dependency route. ORG-ROLES implements and verifies this cause route and its status
behavior; automatic execution remains RECONSIDER work.

## 5. Answers supplied during organizing work

The book-survey and page-situation investigations establish or select
organizing-focus inquiries, register node-characterization inquiries, and
supply their answers while developing the map. They can establish several
assessments in one production; there is no requirement for one agent
execution per tag, node or relationship.

Every addition or supersession of the specified map associations by a book-survey
or page-situation production must be selected into a valid focused answer in the
same atomic submission. This applies both to new organization and to changes to
existing organization; acceptance need not decide whether a judgment is initial.
The covering designation must target an inquiry with the appropriate contract:

- Organizing Focus for tag names and descriptions.
- Node characterization for node descriptions and tag assignments, with the
  inquiry's subject matching the association's target node.
- Either investigation for relationship descriptions and assertions. A relationship
  covered by Node characterization must have its subject node as an endpoint.

The organizer chooses between the eligible inquiries according to the judgment
being made, rather than treating every relationship as a separate inquiry. This
does not require a new inquiry for each association or assign exclusive maintenance
responsibility.

Coverage cannot be deferred to a later submission, even within the same execution.
An uncovered addition or supersession from either organizer causes atomic rejection
of the submission; it is not retained pending a later answer. A submission may contain several judgments
and their respective answers. The cost is that each judgment and its assessment
must be ready together, although the broader organizing execution can still submit
successive complete contributions. Interruption after acceptance therefore cannot
leave those accepted associations without their covering assessments.

Mechanical establishment of a node or relationship identity does not itself assert
a map judgment. This organizer-specific coverage rule applies to the listed
organizing associations, not identity establishment. The title and brief are
fields of the Organizing Focus answer; they do not require separate covering
assessments.

Agent guidance governs whether the inquiry's brief and grouping are substantively
appropriate. Structural coverage and result fulfillment do not establish that the
assessment is a good one. Supplied answers do not bypass the requesting-page
restriction described in §8.

The additional coverage check applies only to book-survey and page-situation
productions. Direct executions of the two investigations follow their
own result contracts, producing assessments and selected associations through
ordinary contributions and answer designations. Withdrawals use the ordinary
mechanism and produce no replacement assertion requiring coverage under this rule.
Empty conclusions and withdrawals need no separate reassessment contract. The
coverage check does not introduce another revision-authority policy: existing
permissions remain until RECONSIDER introduces advisory-only cross-investigation
revision and responsibility binding.

For a judgment defining tags or expressing a broader organizing arrangement, the
organizer inspects existing Organizing Focus answers and their briefs. It selects
an existing inquiry when the judgment continues that concern. Otherwise, it
explicitly establishes an inquiry and supplies its initial answer, including title,
brief and rationale, together with its map contributions in the same atomic
submission. A new tag
or relationship within an existing brief does not by itself require a new inquiry.
For a node's characterization and local relationships, it registers or reuses the
node-characterization inquiry. The agent judges the substantive grouping; the
system validates identity, eligible association roles and contribution contracts.

Each answer preserves the actual producing execution and its acquired input
history. Registering the focused inquiry does not imply that its own agent ran.
Separate answer identities do not manufacture independent evidence or narrower
production exposure.

Creating new tags must support establishing their identities, qualified definitions
and answer to the organizing-focus inquiry coherently, without first publishing
invalid empty tags. The inquiry may be newly established or already exist; its
initial answer includes the title and brief that guide later execution.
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

Direct executions of Organizing Focus and Node characterization publish their
answer and associated organizing changes in one atomic final contribution. They
may acquire evidence over multiple exchanges before submitting, but cannot publish
intermediate tags, relationships or other assessment outputs and then continue.
The host enforces this publication boundary. A rejected submission can be corrected
and retried without retaining partial outputs; interruption before acceptance leaves
no published assessment changes. An accepted final contribution remains retained
under the ordinary acknowledgement and interruption rules.

Book-survey and page-situation retain their existing ability to submit several
complete assessments during a broader execution, subject to the same-submission
coverage requirements in §5.

Startup supplies the inquiry's identity and defining information, including its
previous answers as historical context and their briefs for an explicitly
established Organizing Focus inquiry, plus bounded acquisition of relevant current
attributes and access to additional evidence. Existing vocabulary, organizing rationale, architectural accounts and
neighboring map structure may be needed; evidence need not be confined to the
outputs being assessed. A fresh session must not depend
on the original survey's private conversation history.

Contribution capabilities are declared for each operation and enforced mechanically
at acceptance, not only described in agent guidance. Book account classification
alone grants neither tag creation nor the other capabilities below. The operations
receive narrowly scoped authority, without blanket organizer creation authority:

- Organizing Focus can create and revise tags and establish relationships
  within its organizing brief. This extends its existing account capability and
  allows tag creation beyond book-survey and page-situation. It cannot retag
  nodes, change their organizing descriptions or create destinations.
- Node characterization uses existing tags and nodes. It can establish relationships
  involving its subject node as part of characterizing that node, alongside its
  organizing description and tag assignments. It cannot create tags or destinations.
- Both can revise or explicitly withdraw relevant relationship descriptions and
  assertions. Neither can change an existing relationship object's fixed endpoints.

Focused investigations do not establish other organizing inquiries when they
discover separate concerns. They can report those concerns for broader organizing
work; automatic dispatch or delegation is not introduced here.

Direct execution can explicitly supersede or withdraw the relevant qualified uses
through the existing mechanism. It preserves alternatives and grounds; production
time does not confer priority. There is no automatic withdrawal of omitted uses.

## 7. Architectural Survey

Architectural Survey continues to answer its architectural question for the
identified subject set. Its existing Entity inventories, acquisition and qualified
revision capabilities remain available. ORG-ROLES does not add an obligation to
find and maintain every Entity association exposing its account, or a new discovery
mechanism for those associations. That question belongs to RECONSIDER integration.

Architectural Survey remains agent-facing and architecture-domain. It does not
receive book-domain rationale as architectural evidence, even when its original
account was produced by a book-domain organizer.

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

Future page composition can supply the initial Node characterization answer for
its PageNode, including relationships it judges appropriate, during its own
execution. It need not request a separate agent execution to make those judgments.
It can also discover and use existing relationships without supplying another
assessment of them. Choosing which navigation links to display remains a separate
page-composition judgment; displaying a link does not by itself establish a shared
map relationship.

When a characterization is already established, RECONSIDER's future authority rules
will require page composition to propose additions and revisions through advisories,
including a proposed new relationship or tag assignment. It cannot bypass that
inquiry merely because a particular association is new. Until those rules are
adopted, current qualified revision permissions remain available.

This does not grant page composition tag-creation authority or the broader ability
to establish Organizing Focus inquiries. PAGE will specify its characterization assessment
requirements and initial-answer supply in its integration contract; the additional
acceptance check in §5 remains scoped to book-survey and page-situation. Page
composition itself is not implemented in ORG-ROLES.

## 9. Example and validation

A survey establishes a broad Organizing Focus inquiry explaining why state
ownership is a useful perspective for this book. Its account defines no tags or
relationships. The survey also establishes a more specific Organizing Focus inquiry, supplying
an initial answer titled “State sharing” with a brief to distinguish useful
state-sharing perspectives.
That account uses the broad rationale as a qualified source and defines Shared state
and Isolated state tags. It may also establish a relationship expressing the shared
arrangement of overview PageNodes A and B. A and B identify supported human-facing
inquiries selected from the supplied repertoire; their mechanical registration is
separate from their qualified map descriptions and assignments.

The survey creates PageNode C for an existing human-facing inquiry about a stateful
component. It supplies Node characterization(C), selecting Shared state and
establishing relationship R asserting that A provides broader context for C under
that perspective. It supplies the other nodes' characterizations as needed. These
answers are supplied during the survey's own execution; no separate execution is
required for each focus or characterization. The actual producing execution
and exposure remain recorded, including when accounts are supplied together.

A trial then directly invokes Node characterization(C) with evidence warranting a
different tag selection and a different context relationship. It acquires the
relevant qualified evidence, publishes its assessment and explicitly revises C's
assignments and R. The tag definitions, the broader arrangement of A and B, and any
relationship established elsewhere that happens to touch C remain standing unless
explicitly revised by an authorized operation. They may acquire concerns through
actual dependencies; unchanged standing does not promise unchanged status.

Another trial invokes the State sharing focus to add a related tag,
revise a definition and explicitly withdraw a relationship assertion. Its identity
remains unchanged as its outputs evolve. A rationale-only conclusion remains a
successful answer even if no map associations are warranted. A fresh organizer can
acquire both broad and focused rationale accounts to understand the organization
without the original survey's private session history.

ORG-ROLES must continue to pass the applicable ORGANIZE validations as well as the
new validations below. The implementation plan should identify the existing
automated checks and live trials to retain or rerun, and explain any that no longer
apply. Where the new contracts deliberately change behavior, adapt the affected
fixtures and expectations while preserving checks of unchanged guarantees. New
focused-investigation validation does not substitute for regression validation of
the broader organizing capability.

Apply the [agent resource budget principle](../steering/design-principles.md#agent-resource-budgets)
when sizing and evaluating ORG-ROLES execution. Regression validation preserves
ORGANIZE's behavioral guarantees, not its previous budget values; the added
assessment, discovery and answer production may warrant larger allowances.

The plan must explicitly cover content/dependency contract version changes and
adaptation of ORGANIZE fixtures and trial runners for declared tag-definition
dependencies. Current retention is Session-local; this does not introduce migration
of persisted books.

Additional validation should establish:

- Organizers can supply answers to the extended Organizing Focus and new
  Node characterization investigations without separate agent executions, preserving actual authorship, exposure and qualification.
- Acceptance rejects additions and supersessions of the specified map associations
  by book-survey and page-situation without matching focused answers in the same
  submission, including additions to existing organization. Check eligible operations,
  the target node for descriptions/assignments, and the subject endpoint for
  relationships covered by Node characterization. Exercise a promised later
  answer, atomic rejection without retained partial contributions, and interruption
  after acceptance of several judgments and their answers. Do not treat coverage
  as maintenance-authority binding or apply this organizer-specific check to direct
  focused executions and withdrawals.
- Both investigations execute independently with real guidance and adequate
  startup/acquisition context. Core investigations are not completed as stubs.
- An organizing-focus inquiry can assess several related tags, add one and withdraw
  another without changing inquiry identity or automatically retagging nodes.
- Withdrawing or superseding a tag definition marks dependent node assignments
  and relationship perspectives as needing reconsideration while preserving their
  standing and history. Exercise definitions and uses created together, alternative
  definitions, a pure rename, a change in meaning, and a successful vocabulary
  assessment withdrawing all its definitions. The same-submission case must work
  through the declared dependency without fabricated acquisition history.
- Organizing Focus can jointly assess relationships without a shared endpoint.
  Node characterization can establish and assess relationships involving its node
  without claiming every incident relationship. Both preserve immutable endpoints
  when revising or withdrawing assertions.
- Rationale-only accounts retain the original explanatory and discovery purposes.
  A broad rationale can be a qualified source for several focused accounts; a
  fresh organizer can recover their reasoning. Evidence references and explanatory
  mentions do not become operative answer members or maintenance assignments.
- Explicit establishment distinguishes independent inquiries even with the same
  operation and title; selecting and executing an existing inquiry preserves its
  QueryResult. Ordinary input-based inquiry reuse remains unchanged.
- Organizing Focus answers include their title and brief; independent execution
  uses previous answers as historical guidance, not independent support for their
  conclusions. Missing initial answers produce an explicit limitation. Revising
  the title or brief preserves qualified history and inquiry identity.
- With conflicting briefs in standing answers, execution identifies the
  interpretation it addresses and preserves its historical basis; an unresolved
  conflict is reported as a limitation without newest-wins selection or a claim
  that all alternatives have been resolved.
- Live trials exercise evidence-warranted refinement of the brief while preserving
  the concern. A need for a distinct concern is reported; direct Organizing Focus
  execution cannot establish new inquiries.
- Independent execution of a focused inquiry revises the selected uses without
  withdrawing unrelated judgments from the same survey or treating omission as
  withdrawal.
- Direct execution accepts the answer and its organizing changes together and
  rejects intermediate publication with continuation. Exercise correction after
  rejection and interruption before and after acceptance, with no partial output
  from a rejected submission. Broad organizers retain their ability to publish
  successive complete assessments.
- The new assessment contracts distinguish successful empty conclusions from
  missing answers, failed execution and interrupted work.
- The new establishment and output capabilities enforce their per-operation
  authority mechanically; book account classification alone does not grant them.
  Supplying focused answers cannot bypass existing domain, repertoire or
  requesting-page tag restrictions. AccountNode registration permits Organizing
  Focus and rejects Node characterization as its underlying inquiry.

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
assignments. The title and brief are part of the Organizing Focus designated answer,
so ordinary designated-answer responsibility covers them; no separate metadata
responsibility rule is needed.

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
organizing-focus inquiry. This does not grant node characterization direct tag-creation
authority or introduce advisories within ORG-ROLES.

If an Organizing Focus inquiry identifies a concern requiring new organizing
inquiries, it can record that need in its answer. With RECONSIDER, it could submit
an advisory about a relevant upstream Organizing Focus answer when the concern
challenges that focus's brief. The recipient can revise its own focus but likewise
cannot establish new inquiries.

Book-survey's coverage answer, which includes limitations and unresolved leads,
provides an advisory target for a broader organizing gap. A page-situation answer
can be the target when the gap concerns its particular page and request. On
assessment, those organizing investigations can establish any warranted new
inquiries. An advisory records a reassessment cause; it does not launch background
work or guarantee immediate action. RECONSIDER determines when an affected answer
is reassessed as an active target or required supporting source. These are
integration routes, not an advisory implementation in ORG-ROLES.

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

An integrated RECONSIDER trial should exercise tag changes that make node
characterizations need reassessment, followed by those characterizations finding
evidence that warrants revisiting the focus. Start with iteration between completed,
atomically published assessments, using advisories for proposed changes. Distinguish
independently discovered evidence from conclusions inherited from the revised tags.
If this cannot obtain necessary feedback or causes excessive repeated work, revisit
intermediate publication on that evidence; ORG-ROLES does not add a tags-only
publication exception.

RECONSIDER must evaluate these with the integrated mechanism. ORG-ROLES trials can
record relevant observations but should not claim to validate machinery that does
not yet exist.

## 11. Anticipated planning package

After proposal review, prepare an implementation plan and an accepted-decision
proposal covering explicit inquiry establishment, the rename and extension of
Organizing Rationale to Organizing Focus, Node characterization, supplied answers,
per-operation capabilities and atomic independent execution. Define the content and
result contracts for both operations, including required fields, exact association
membership, qualified partial or empty conclusions, historical brief handling and
mechanical fulfillment. The title and brief are fields of the Organizing Focus
answer; no QueryResult metadata roles are introduced.

The package must also record the declared use-to-definition dependency as a new
reconsideration cause route triggered by withdrawal and supersession. Prepare
revisions against the following governing documents and sections:

- [Common analysis contributions](../docs/decisions/common-analysis-contributions.md),
  **Identified things and inquiry results**: add explicit establishment and later
  selection of a continuing inquiry alongside ordinary input-based identity,
  preserving actual invocation history and producer attribution.
- [Qualified application answers](../docs/decisions/qualified-answers-over-contributions.md),
  **Answer identity and request reuse**: distinguish explicit establishment,
  selection of an existing inquiry and fresh execution from ordinary request
  equivalence. Preserve exact designated-answer selection and standing alternatives;
  identical brief prose does not merge explicitly established inquiries. This
  revision concerns inquiry identity, not new QueryResult association roles.
- [Association organization and exposure](../docs/decisions/association-organization-and-exposure.md),
  **Result designation and historical selection** and **Exposure and reconsideration**:
  reconcile invocation-based wording with explicitly established inquiries, and add
  declared dependencies on exact tag-definition uses without treating them as
  acquired exposure. Preserve ordinary exact membership, alternatives, historical
  access and the distinction between structural acceptance and result fulfillment.
- [Book organizing investigations](../docs/decisions/book-organizing-investigations.md),
  **Shared organizing guidance and startup context**, **Retained side effects and
  placement**, **Book account investigations** and **Organizing execution and
  accepted submissions**: replace Organizing Rationale's
  fixed book-object subject-set contract with Organizing Focus and its answer brief;
  add Node characterization; specify per-operation capabilities, same-submission
  coverage and atomic direct execution. Architectural Survey retains its existing
  subject-set contract. Map judgments remain side effects relative to a survey's
  coverage or situation answer, while designated membership can also make them
  part of a supplied account answer. Do not erase that distinction or imply separate
  authorship. Revise the blanket account-identity and free-prose wording accordingly.
- [Book-map and qualified access](../docs/decisions/book-map-and-qualified-access.md),
  **AccountNode**, **Tags, relationships and editorial authority**, **Book objects
  as association targets and subjects**, **Reconsideration across relationships and
  tags**, and **Integration surface**: make AccountNode eligibility explicit
  (Architectural Survey and Organizing Focus, excluding Node characterization),
  extend the permitted contribution capabilities, qualify the old blanket
  unordered-subject-set rule, and describe tag-definition dependencies and internal
  execution of the account investigations. Preserve the client Lens and immutable
  node and relationship identities.
- [Investigation audience, domain and discovery](../docs/decisions/investigation-audience-and-domain.md),
  **Discovery by registered investigation**: include explicitly established
  inquiries, their stable identities and applicable defining information without
  assuming every inquiry is identified by subjects and parameters. Update the
  rationale-discovery example to Organizing Focus; title and brief are obtained
  through answer acquisition. Preserve domain-aware discovery, actual producer
  classification and acquisition boundaries.
- [Core concepts](../docs/core-concepts.md), **Query result**, **Book map and book
  objects**, **Book organizing and account investigations**, and **Exposure and
  reconsideration**: reflect explicit inquiry identity, AccountNode eligibility,
  the revised account contracts and side-effect/answer distinction, and the new
  declared dependency cause route. The organizing brief is answer content providing
  historical execution guidance, not a new QueryResult attribute or a new category
  of investigation. Both operations remain book account investigations.
- [Architectural constraints](../docs/architectural-constraints.md), **Retained
  analysis contributions** and **Book objects and qualified organization**: add the
  declared dependency cause route, revise tag-creation and account-node eligibility
  restrictions, and require operation-specific authority and publication checks.
  State the organizer coverage requirement and the atomic direct-execution boundary
  as scoped requirements; do not turn them into a universal requirement that every
  contribution designate an answer.
- [Application specification](../docs/app-specification.md), **Book organizing
  requests**, **Immutable results and analysis history**, and **Book integration
  and page-map access**: describe explicitly established inquiries and the revised
  internal account capabilities, including initial answers supplied by organizers
  and the unchanged absence of a public direct-execution workflow. Preserve the
  book-survey prerequisite, request authorization, qualified result reporting and
  client map behavior.

Preserve the [survey-answer and repertoire authority decision](../docs/decisions/book-organizing-authority.md).
The draft package must identify the exact clauses superseded and the conformance
gap between adoption and implementation; approval of the contracts does not assert that
existing code already implements them. Update the necessary decision indexes and
supersession links at promotion, without rewriting completed implementation plans
or historical review records.

Coordinate the future page-composition initial-answer capability with PAGE planning;
ORG-ROLES does not implement page composition or RECONSIDER's revision authority.
Update descriptive architecture and capability documentation with implementation,
and the investigation catalogue as the corresponding design is adopted. Record
the Organizing Rationale rename in those updates without renaming historical uses
in preserved records. Steering implications remain separate from the package.
