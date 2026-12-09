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

The scope boundary is:

- ORG-ROLES extends and renames Organizing Rationale as Organizing Focus, and
  introduces Node characterization, including supplied initial answers, independent
  execution and the organizing guidance needed to use them. It also makes
  mechanical result-contract fulfillment a general acceptance requirement for
  answer designations while preserving valid partial content when designation
  acceptance fails, and adds contract-declared association dependencies with
  general membership propagation, as specified in §4.
- Maintenance responsibility, cross-investigation revision policy and mechanisms
  that invoke reassessment are deferred to RECONSIDER. Section 10 describes
  anticipated integration, without committing to its eventual design.

ORG-ROLES does narrow operation capabilities: Organizing Focus loses the current
Organizing Rationale operation's mechanical permission to revise descriptions,
labels and tag assignments on existing nodes, while gaining tag and relationship
creation.
Node characterization has explicit subject-bound capabilities. This differs from
exclusive maintenance ownership: within their permitted roles and targets,
operations can still revise other investigations' contributions through the
ordinary qualified mechanism. ORG-ROLES does not introduce advisory-only revision
or an unenforced responsibility field. Other producers retain the permissions
explicitly shown in §6.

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
relationship require revisiting much of the map. If future reassessment withdraws
outputs omitted from a successful assessment, that breadth would also make an
incomplete review of unrelated judgments consequential. The smaller units are
useful independently of whether RECONSIDER adopts such a rule.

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
relationships that express one coherent organizing judgment. For judgments supplied during book-survey or page-situation, Organizing Focus
covers tag definitions; relationship judgments can be covered either here or by
Node characterization, as described below. A tag definition is the existing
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
independent evidence. A related concern for RECONSIDER is preventing an account
derived from earlier outputs from being treated as independent support for those
outputs; its downstream-information mechanism is outside this work.

### Node characterization and its relationships

Node-characterization identity uses the operation and one stable BookMapNode,
following normal inquiry identity rules. Its current description, tag selection
and relationship conclusions are outputs, not identity parameters.

Node characterization jointly assesses the node's organizing description, its
complete tag selection and any relationships it establishes as part of situating
that node. These can form one judgment: a page's description and tags explain its
place in the book, while relationships identify useful connections to other pages.
Every tag assignment and relationship assertion remains independently qualified.

For a PageNode, Node characterization is the inquiry that assesses the page's tag
selection. Its direct execution can revise that selection, including assignments
initially supplied by another producer. Page composition can supply its initial
answer rather than owning a separate tag-selection question. This changes the
previous page-composition-control rule, as described in §8; it does not yet bind
exclusive maintenance responsibility or require advisories.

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

Placing an Organizing Focus account in an AccountNode involves two distinct
assessments. The Organizing Focus answer records its concern, rationale and map
judgments; Node characterization of the AccountNode assesses how that account is
described, labelled, tagged and related within the book map. The same node coverage
rules apply as for PageNodes. The organizer can supply both answers during one
execution, without separately executing either inquiry. This does not create an
AccountNode for the characterization itself. Placing an Architectural Survey
account likewise requires characterization of its AccountNode, distinct from the
underlying architectural answer.

### Explicitly established inquiries

Support explicit establishment of an inquiry alongside ordinary identification by
question inputs. An organizer deliberately establishes a new organizing-focus
inquiry and receives its stable QueryResult identity. Later executions select that
inquiry explicitly. They reuse its identity rather than allocating a new inquiry for each
execution or reconstructing a lookup key from its current prose.

When a producer supplies an answer and identifies a new inquiry for it, establishment
of that inquiry and acceptance of the contract-conforming answer are atomic. The
submission may use a local inquiry reference or an equivalent transactional
mechanism; a rejected or unaccepted submission leaves neither part established.
If the identified inquiry already exists, validate and reuse it rather than create
another one. This rule is general, not specific to Organizing Focus, and does not
reverse into a requirement that every inquiry registration supply an answer.
Registration without an answer remains available under the applicable registration
contract. Atomicity here concerns inquiry identity and answer designation, not
RECONSIDER's deferred maintenance-responsibility binding.

An operation's establishment contract can require a supplied initial answer. The
host enforces this requirement for every creation path, independently of the
producing investigation; it is not a special-case check of the operation's name.
Organizing Focus declares this requirement because its first answer supplies the
title and brief defining its continuing concern. It cannot be established without
atomic acceptance of that answer. Ordinary input-identified inquiries, including
Node characterization, may still be registered unevaluated under their contracts.
This requirement applies at establishment, not to the continued standing of an
answer: later withdrawal preserves the inquiry's identity and qualified history.

The inquiry retains its registered operation, applicable contract and the execution
context needed by that contract. Its operation and contract stay fixed for the
lifetime of that inquiry. A changed operation or result contract requires a different
inquiry; revising the answer's brief does not change either. Explicit establishment
therefore preserves the contract boundary of ordinary input-based identity, while
allowing the articulation of the continuing concern to evolve.

The operation defines a named kind of investigation with bounded capabilities and
result requirements. The system allocates identity. The creator need not supply a
UUID parameter or invent a unique, immutable title merely to distinguish instances.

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

Book-survey or page-situation supplies these fields when providing the inquiry's
first answer. They are part of the qualified designated answer, not
separate QueryResult associations or identity-bearing parameters. No new
QueryResult association roles or general inquiry-metadata mechanism is required.
These fields belong to the Organizing Focus answer contract; they are not required
on all investigation results.

On independent execution, the agent consults its previous qualified answers as
historical context. Their briefs guide what concern to reassess; previous conclusions
are not independent evidence supporting themselves. Supplying those answers,
including at startup, records actual exposure under the existing delivery rules.
Using them as historical guidance introduces no exposure exemption or special
delivery mechanism. Each execution preserves the actual historical basis it used.
Establishment guarantees a supplied first answer. If execution cannot obtain the
required historical brief, it reports that missing context rather than inventing
a concern; this is not an alternative answer-free establishment path.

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
association members identifying the retained organizing arrangement being assessed.
The assessment separately states any recommended but unapplied changes; membership
does not present those recommendations as already operative map content.
For Organizing Focus, the answer retains the rationale account and adds its title
and organizing brief; there is no additional assessment narrative repeating it.
Node characterization supplies a short assessment explaining its judgment, grounds and relevant
uncertainties or alternatives. Neither needs to repeat each association's grounds.

| Investigation | Associations selected into its answer |
| --- | --- |
| Organizing Focus | Qualified tag definitions, relationship descriptions/assertions and labels on the tags or relationships expressing its organizing judgment |
| Node characterization | The node's organizing description and labels, selected tag assignments, and descriptions/assertions and labels of relationships assessed for that node |

Map labels remain optional, independently qualified associations, distinct from
tag names and descriptions. They are assessed with the tag, node or relationship
they describe and can be revised or withdrawn independently. This covers labels
retained in the shared map, not page-specific wording of displayed navigation links.

Use the existing result designation's exact membership rather than a separate structure
containing copies of tag definitions, descriptions or relationship values. Both newly
produced and existing associations can be selected. Selection does not transfer
ownership or establish maintenance responsibility. Any later binding of an
association to a responsible inquiry is distinct from its inclusion in this answer;
that binding is deferred to RECONSIDER.
Existing content reuse remains available when each designation independently fulfills
its inquiry's contract; sharing content does not merge inquiry identities or their
exact association memberships.

Only associations expressing the assessed arrangement belong in that membership.
Material inspected as evidence or rejected alternatives is not automatically an
answer member; its relevance belongs in support, grounds or the explanatory
assessment.

An answer expresses the whole arrangement being assessed, not only the latest
increment. A revised Node characterization selects the existing and new assignments
that express the retained tag selection being assessed; an Organizing Focus answer
likewise selects the retained definitions and relationships it assesses. Any
recommended changes that the producer cannot or does not apply remain explicit in
the assessment rather than appearing as accepted associations in its membership.
This does not require inclusion of every standing association: standing alternatives
or uses the agent rejects need not become members of its answer. Omitting a use
from membership does not withdraw it from the operative map.

Completeness of that judgment is an agent responsibility, with instruction wording
left to implementation. Mechanical checks enforce contract conformance, reference
validity and the explicit coverage rules, not equality between answer membership
and an inventory of all standing uses or semantic completeness of the assessment.

The same result requirements apply whether an organizer supplies an answer or the
focused inquiry runs directly. Mechanical fulfillment establishes shape and valid
references; live trials assess whether the answer actually addresses the question.

Every accepted answer designation must mechanically fulfill the identified
inquiry's result contract. This applies to initial answers, additional alternatives
and replacements, whether supplied by another investigation or produced by direct
execution. A structurally valid designation with eligible references is insufficient
if required answer content is missing. A qualified, limited or uncertain answer
can qualify when its contract permits it; mechanical fulfillment does not certify
semantic adequacy or truth.

Mechanical fulfillment here means conformance to the contract's permitted answer
forms, not necessarily complete resolution of the investigative objective. Contract
design must explicitly consider useful partial, inconclusive and unable-to-answer
outcomes. Where permitted, those forms disclose what is established and what remains
unresolved rather than requiring unsupported detail to fill successful-answer fields.
Where they are not permitted answer forms, report the unmet requirements and retain
valid partial findings without presenting them as a conforming answer. This retention
is a host responsibility, not contingent on the agent restructuring and resubmitting
the findings within a repair budget. Contract conformance and execution outcome
remain distinct.

This is a general acceptance requirement, not a book-specific coverage exception.
It deliberately strengthens the current rules, which allow structurally valid
but nonfulfilling designations. A nonfulfilling designation is not accepted. A
replacement must fulfill the contract before it can displace an earlier answer.
Preserve the original policy's reason for retaining useful partial progress by
separating content retention from acceptance of designations and organizing changes.

The partial-retention outcome identifies the content retained, the declarations
not accepted and the mechanically detected unmet requirements, separately from any
producer-reported inability. Retained content preserves its actual producer,
exposure, domain and qualifications and remains discoverable through its owning
investigram. Do not silently remove a designation and report ordinary success.
This behavior applies to mechanical as well as agentic producers, including when
repair is exhausted. It does not permit malformed content or invalid references.

Acceptance failures have the following retention consequences after unsuccessful
repair:

| Failed acceptance check | Retention outcome |
| --- | --- |
| Structural or reference validity | Reject the whole submission with no partial retention from it. The separately reserved repair-fallback decision governs eligibility of earlier valid submissions. |
| Capability or authority restrictions | Reject the whole submission with no partial retention from it. |
| Required assessment coverage | If the submission is otherwise structurally valid and authorized, retain valid content only; accept no declarations or bundled inquiry establishments. |
| Result-contract fulfillment | If the submission is otherwise structurally valid and authorized, retain valid content only; accept no declarations or bundled inquiry establishments. |

The distinction is invalid or unauthorized contributions versus incomplete
assessments. Coverage failures include missing or inadequate covering assessments
under §5. Checks compose: a structural, reference, capability or authority violation
prevents partial retention from that submission even when it also has a coverage
or fulfillment shortfall. Retention must not bypass an authority restriction by
discarding only the offending declaration.

For an otherwise valid and authorized submission with a coverage or fulfillment
shortfall, the rejection
unit is the submission's entire set of declarations, not just the failing answer
and its dependent changes. No declarations from that submission take effect;
valid content alone may be retained. Thus, if one of ten supplied assessments fails
its contract, the other nine are not selectively applied. This preserves the
producer's grouping without requiring the host to partition interconnected
judgments or the agent to reconcile partly applied changes. Broad organizers can
submit independent complete assessments separately when independent acceptance is
useful. Earlier accepted submissions remain unaffected.

Attempt bounded repair before partial retention. A corrected submission that meets
the acceptance requirements receives ordinary atomic acceptance, without first
publishing content from the unsuccessful attempts. If repair ends with an otherwise
valid and authorized submission with a coverage or fulfillment shortfall, retain its valid content and report
that none of its declarations was accepted. The planning package must explicitly
resolve the fallback when repair ends without such a submission, including which
earlier valid submitted content remains eligible for retention and its knowledge
boundary. Present that fallback for human approval rather than silently choosing
an attempt or combining repair attempts. Partial retention is a terminal outcome
of this submission's repair process, not intermediate publication during repair.

Atomic establishment of a new inquiry with its supplied first answer remains
intact: if that answer cannot be accepted, neither the inquiry nor its designation
is established. An existing inquiry and its previous answers remain unchanged by
the rejected designation. Organizing changes requiring a covering assessment remain
unaccepted when that assessment cannot be accepted. Valid content may survive
without those operative changes; content retention does not itself establish an
association or an answer. The general mechanism's design must specify reference
closure when proposed identities or declarations are not accepted, without dangling
references, fabricated identities or silently rewritten findings. Retry handling
must preserve declaration atomicity and the required inquiry/answer groups, and
distinguish retry after partial retention from repair before any retention.

Qualified content may still be retained without designating it as an answer where
the producing operation permits that. Likewise, registering an unevaluated inquiry
creates no answer. Withdrawal alone creates no replacement answer and remains
subject to the ordinary withdrawal and outcome rules; absence of an answer is not
silently reported as a successful empty answer. These distinctions preserve the
separation between retained content, an accepted answer and execution outcome.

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

If a tag has no standing definition but remains referenced by included assignments
or relationship perspectives, the book-map Lens retains its identity and remaining
qualified associations. It exposes the absence of a current definition and the
applicable reconsideration concerns; it neither omits the referenced tag nor
silently presents a withdrawn definition as current. Presentation may use a fallback
label for the missing definition; its wording belongs to presentation work.

### Contract-declared dependencies and designated membership

Extend the existing content-contract dependency facilities to support declared
dependencies on exact qualified associations, with explicit reconsideration
semantics. A content contract identifies which references have this meaning and
validates the permitted target kinds and roles. The retained content records the
exact association uses it depends on; qualified uses of that content carry the
displacement and declared-dependency concerns specified below. The generic status mechanism follows
these declarations without knowing book-model concepts.

Later supersession or withdrawal of a depended-on association raises a concern on
the dependent use. Displacement and declared-dependency concerns carried by that
association, including through nested membership, also propagate through the
declared dependency. This route is distinct from actual delivery and
production exposure: it does not assert acquisition, reliance or a separate
producing execution. Ordinary references, citations and existing content-item
references do not automatically become association dependencies. The extension
supports exact qualified-use dependencies, not arbitrary dependency predicates.

General designated-membership propagation carries displacement and declared-dependency
concerns on an included association into the containing answer designation, in addition to the
existing response to displacement of a member. This applies to every investigation,
including nested designated membership, not only the book account investigations.
Keep source cause identity and the declared-dependency and membership paths
inspectable. Derivation must terminate and avoid duplicating the same cause while
preserving relevant paths. A concern does not displace the dependent use or change
an answer's exact membership.

Neither new route copies producing-context concerns merely because an association
is included or declared as a dependency. This exclusion also covers the
producing-context concerns of its referenced content's producers. Those concerns
remain inspectable on the association; actual acquisition continues to record and
propagate exposure under the existing rules. Fixed result membership is not
exposure. For example, a changed tag definition can flag its dependent assignment
and the characterization selecting it, without membership alone importing every
concern from the survey that originally produced the assignment. Shared production
exposure and actual acquisition can still create broad concerns; these narrower
routes neither erase those concerns nor guarantee narrow total reassessment.

The book contracts use these general mechanisms. A node tag assignment must declare
the exact qualified definition associations for its tag; each relationship
perspective must likewise identify the definitions it uses. A bare tag identity is
insufficient, and the contract verifies that a selected definition belongs to the
referenced tag. This works when a definition and its uses are created together,
including in one accepted submission, without fabricated acquisition history.
A later definition change can therefore affect an assignment or relationship
assertion and, through membership, the answers selecting that use.

Once published, a value follows ordinary qualified supersession and dependency
rules regardless of whether the replacing contribution comes from the same
investigation or another one. A later submission from the same execution therefore
can raise dependency and membership concerns on its earlier published uses.
There is no same-producer exemption for these routes. Actual production-exposure
timing remains separate and cannot suppress the consequences of an explicit
retained dependency. A revised use can reference the replacement association;
that does not rewrite or clear the earlier use's history.

Later withdrawal or supersession of a referenced definition makes the dependent uses
need reconsideration. This includes a supersession that only renames a tag: the
dependency is on the qualified definition use, and there is no exemption based on
an assertion that the change is semantically insignificant. A concern does not
automatically withdraw assignments, require retagging or rewrite historical
assessments; later reassessment may confirm that the existing uses remain
appropriate. Separating name changes from meaning changes to reduce reassessment
work is deferred unless validation demonstrates a need.

Adding an alternative definition does not by itself raise a declared-dependency
concern on uses of an unchanged definition: the dependency identifies an exact
qualified association, not every definition of the tag. If alternative definitions
stand, displacing one affects the uses dependent on that definition without silently
displacing the alternatives. Acquired inventory-scope concerns still apply separately.

Declared dependencies may refer to already displaced associations when the references
otherwise meet the content contract. Disclose the referenced association's displaced
standing, the exact change and its qualifications; do not silently substitute its
replacement. Follow the existing known-change rule: an already accepted displacement
at the dependent use's acceptance is disclosed context, not a newly generated
reconsideration cause. Apply the same timing boundary to propagation through
declared dependencies and designated membership so an existing cause cannot
re-enter by another route. Applicable later changes still raise concerns. This
permits deliberate use of an earlier interpretation without presenting it as a
current definition or immediately requiring reassessment of the new use. Earlier
uses and their recorded concerns are not cleared. The same rule applies outside
the book model.

Existing exact acquisition, scope and inherited concerns remain applicable alongside
the declared dependency and membership routes. ORG-ROLES implements and verifies both general
mechanisms and their book-contract application; operational reassessment remains
deferred to RECONSIDER.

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
Every covering designation must mechanically fulfill its inquiry's result contract
under the general rule in §4. The organizer-specific check additionally requires
coverage of each listed association in the same submission and an inquiry with
the appropriate contract:

- Organizing Focus for tag names, descriptions and labels.
- Node characterization for node descriptions, labels and tag assignments, with
  the inquiry's subject matching the association's target node.
- Either investigation for relationship descriptions, assertions and labels. A relationship
  covered by Node characterization must have its subject node as an endpoint.

The organizer chooses between the eligible inquiries according to the judgment
being made, rather than treating every relationship as a separate inquiry. This
does not require a new inquiry for each association or assign exclusive maintenance
responsibility.

Coverage cannot be deferred to a later submission, even within the same execution.
An uncovered addition or supersession from either organizer prevents acceptance
of every declaration in that submission, including otherwise valid declarations
unrelated to the uncovered change, and inquiry establishments bundled with its
answers. No changes are retained pending a later answer. Valid partial content may
be retained only under §4's failure classification and terminal-retention rules.
A submission may contain several judgments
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
coverage check does not introduce maintenance ownership or advisory-only revision.
Qualified revision remains available within §6's capability boundaries; any later
responsibility binding or revision-policy change is deferred to RECONSIDER.

For a judgment defining tags or expressing a broader organizing arrangement, the
organizer inspects existing Organizing Focus answers and their briefs. It selects
an existing inquiry when the judgment continues that concern. Otherwise, it
supplies the new inquiry and its initial answer, including title, brief and
rationale, together with its map contributions in one atomic submission. The
inquiry and answer are established together under §3's general rule. A new tag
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

Preserve the existing book-account execution guarantee for Organizing Focus and
extend it to Node characterization: direct executions publish their answer and
associated organizing changes in one atomic final contribution. They
may acquire evidence over multiple exchanges before submitting, but cannot publish
intermediate tags, relationships or other assessment outputs and then continue.
The host enforces this publication boundary. Repair cannot publish partial
organizing changes; interruption before acceptance leaves no published assessment
changes. Section 4's partial-retention outcome may preserve valid content without
accepting the answer or map changes. This is not permission to publish intermediate
assessment changes and continue. An accepted final contribution remains retained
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

### Mechanical contribution permissions

The following permissions apply to agent contribution acceptance, including both
creation and declarations on existing book objects. They do not describe public
identity-registration APIs or future page-composition capabilities. “Yes” permits
the operation subject to the existing domain, content, qualification and reference
checks; “No” is mechanically rejected. Restrictions stated in cells are also
mechanical. The two tables separate object creation from changing qualified uses.

| Producing operation | Create BookMapTags | Create BookMapRelationships | Create PageNodes | Create AccountNodes |
| --- | --- | --- | --- | --- |
| book-survey | Yes | Yes | Supplied repertoire only | Eligible book accounts only |
| page-situation | Yes | Yes | Supplied repertoire only | Eligible book accounts only |
| Organizing Focus | Yes | Yes | No | No |
| Node characterization | No | Subject node must be an endpoint | No | No |
| Architectural Survey | No | No | No | No |
| Other book-domain producers without organizing capabilities | No | No | No | No |

Each association permission below applies equally to addition, supersession and
withdrawal. For withdrawal, check the targets of the displaced uses; for
supersession, check both new and displaced targets. The description role is split
by object kind because the permitted operations differ.

| Producing operation | Tag names/descriptions | Node descriptions | Node tag assignments | Relationship descriptions/assertions | Labels |
| --- | --- | --- | --- | --- | --- |
| book-survey | Yes | Yes | Yes | Yes | Yes |
| page-situation | Yes | Yes | Except its requesting PageNode | Yes | Yes |
| Organizing Focus | Yes | No | No | Yes | Tags and relationships only |
| Node characterization | No | Subject node only | Subject node only | Subject node must be an endpoint | Subject node and relationships with it as an endpoint |
| Architectural Survey | No | No | No | No | No |
| Other book-domain producers without organizing capabilities | Yes, on existing tags | Yes | Yes | Yes, on existing relationships | Yes, on existing objects |

The broad organizers' creation permissions are unchanged, except for the proposed
account eligibility rules. Organizing Focus and Node characterization do not gain
permission to establish other inquiries. The generic book-domain acceptance of
attributes on existing objects remains available to other producers; this work
introduces the listed operation-specific restrictions, not a new global policy
requiring all book judgments to be made by these two operations. Future PAGE
integration is described separately in §8.

For example, a supported human-facing explanatory investigation whose subjects
place it in the book domain falls in the other-producers row unless it has separate
organizing capabilities. Its changes to existing book attributes are outside §5's
coverage requirement and need not have a focused assessment. This is an explicit
limit on coverage, not a claim that every organizing judgment in the system already
has a focused inquiry. Any later advisory-only restriction on those producers is
deferred to RECONSIDER; ORG-ROLES does not enforce that anticipated policy.

All existing restrictions continue to apply, including immutable relationship
endpoints, domain separation, the survey-result gate, and page-situation's inability
to assign tags to its requesting page. Supplying another inquiry's answer does not
lend the producer that inquiry's capabilities. §5's additional coverage check is
specific to book-survey and page-situation. Book account classification alone grants
neither tag creation nor any other new capability.

### Guidance on substantive scope

Organizing Focus is instructed to create and revise tags and relationships that
serve its continuing concern, as described by its brief, including their labels.
Node characterization is instructed to assess its node's description, tag selection
and the relationships that belong to that characterization, including labels on
that node and those relationships. Neither should change unrelated organization
merely because an association is mechanically eligible.

Whether a contribution is relevant, whether grouping is coherent and whether a
refinement preserves the concern are agent judgments evaluated through live trials.
The host checks permitted roles, object kinds, subject and endpoint constraints;
it does not claim to verify semantic adherence to the brief. These capabilities do
not assign exclusive maintenance responsibility to a particular inquiry.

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

## 8. Authority and application integration

ORG-ROLES preserves the following existing authority rules alongside the focused
capabilities described in §6:

- Only book-survey productions change book-survey coverage designations.
- Page-situation suggests existing retained tags for its requesting page; it cannot
  assign those tags indirectly by supplying a node-characterization answer with those
  side effects.
- Organizers may reuse existing outside-repertoire PageNodes. Their new
  human-facing inquiries and destinations remain repertoire-constrained.
- Qualified cross-investigation revision remains available within §6's capability
  boundaries. Establishing a focused inquiry does not require other producers to
  use advisories; the operation restrictions are distinct from future maintenance
  responsibility.

The prior rule that page composition controls its PageNode's tag selection is
replaced by the Node characterization inquiry. Page composition can author an
initial characterization, while independent Node characterization can assess and
revise the same selection. The earlier rationale for page-situation's restriction
must therefore no longer claim that tag assessment belongs exclusively to page
composition. The restriction itself remains: page-situation returns suggestions
for its requesting page rather than assigning its tags. Page composition still
cannot create BookMapTags.

Page-situation may supply a Node characterization answer for its requesting
PageNode, including an assessment of its existing tag selection and relationships
it establishes involving that node. The assignment restriction applies to actual
tag changes, not to assessing the selection or designating a characterization
answer. The producer still cannot add, supersede or withdraw tag assignments on
that page; supplying the answer does not confer the direct Node characterization
operation's permissions.

If page-situation judges that the requesting page's tags should change, it returns
the recommendation through its situation answer and explains the unapplied change
and resulting limitation in the characterization. Any tag-assignment members it
selects are existing qualified uses, not newly applied recommendations. Selecting
or omitting an existing assignment in an answer does not itself add or withdraw
that assignment. The answer must distinguish the assessed retained arrangement
from changes recommended but not applied.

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

If RECONSIDER adopts inquiry-level maintenance responsibility and advisory-only
revision, page composition would propose additions and revisions to an established
characterization through advisories, including new relationships or tag assignments.
That policy would need to address additions as well as modifications of existing
associations. These authority decisions are deferred to RECONSIDER and PAGE;
ORG-ROLES retains qualified revision within the capability boundaries specified here.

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
  answer, atomic rejection without retained partial organizing changes, and interruption
  after acceptance of several judgments and their answers. Do not treat coverage
  as maintenance-authority binding or apply this organizer-specific check to direct
  focused executions and withdrawals.
- One organizing execution supplies an Organizing Focus answer, places it in an
  AccountNode and supplies that node's characterization, including its description,
  optional labels, tag selection and any relationships assessed for the node.
  Verify the two distinct inquiry identities and answer contracts, coverage of the
  node's organizing uses, actual shared producer attribution and the absence of
  separate account executions or a recursive AccountNode for the characterization.
- Labels added or superseded by book-survey or page-situation receive same-submission
  assessment coverage according to their target kind. Check optional labels, their
  independent revision and withdrawal, forbidden node labels by Organizing Focus,
  and labels outside Node characterization's subject/endpoint scope.
- Answer designations are rejected when structurally valid but not mechanically
  fulfilling the target inquiry's result contract. Exercise initial answers,
  additional alternatives and replacements, both supplied and directly produced,
  including operations outside book organization. A rejected replacement leaves
  its predecessor standing. Check host retention and discovery of valid partial
  content, including after exhausted repair and for mechanical producers, with
  explicit reporting of unaccepted declarations and unmet requirements. Exercise
  content references to proposed identities and declarations that cannot be accepted:
  retained content must remain reference-valid without publishing those identities
  or changes merely to retain it. Verify atomic inquiry/first-answer establishment
  and organizing-change/covering-answer acceptance, and distinguish producer-reported
  inability from mechanically detected shortfalls. Check contract-
  permitted partial, inconclusive or unable-to-answer forms, and distinguish their
  contract conformance from execution outcomes. Also check allowed content-only
  contributions and their discovery, registration without answers, and withdrawal
  without replacement as distinct cases.
- A mixed submission with several otherwise valid assessments and one nonfulfilling
  answer applies none of its declarations or inquiry establishments bundled with
  those answers. Earlier accepted submissions remain intact. Successful repair
  accepts the corrected submission atomically without prior partial retention;
  terminal partial retention preserves eligible valid content from the final
  otherwise valid and authorized submission with a coverage or fulfillment shortfall,
  reports all unaccepted declarations and introduces
  no duplicate content from intermediate repair attempts. Cover the separately
  approved fallback for repair ending without a structurally valid submission.
- Exercise §4's failure classification: structural/reference defects and capability
  or authority violations permit no partial retention from the failed submission;
  coverage and fulfillment shortfalls permit terminal content-only retention when
  the submission is otherwise valid and authorized. Combine an authority violation
  with a coverage or fulfillment shortfall and verify that no content is retained
  from that submission. A coverage failure blocks every declaration, including
  unrelated otherwise valid declarations, and bundled inquiry establishments.
- Both investigations execute independently with real guidance and adequate
  startup/acquisition context. Core investigations are not completed as stubs.
- An organizing-focus inquiry can assess several related tags, add one and withdraw
  another without changing inquiry identity or automatically retagging nodes.
- General contract-declared association dependencies propagate displacement and
  declared-dependency concerns without inventing exposure. Exercise a non-book
  content contract as well as the book contracts, exact target validation,
  submission-local references and ordinary references that declare no dependency.
- Exercise publication of a definition and a dependent use followed by
  supersession of the definition in a later submission. Dependency and membership
  consequences are the same whether one investigation makes both submissions or
  different investigations produce them. Check revised uses that reference the
  replacement while preserving the earlier uses and their concerns.
- Adding an alternative definition leaves exact dependencies on the unchanged
  definition unaffected by that addition, while any acquired-scope concerns remain
  independently visible. Accept otherwise valid dependencies on displaced
  associations and disclose their standing and exact changes without generating a
  new cause solely from a displacement preceding acceptance. Verify that known
  causes do not re-enter through nested dependencies or designated membership,
  while applicable later changes still propagate and earlier uses retain their
  concerns. Do not silently substitute current definitions.
- General designated membership propagates displacement and declared-dependency
  concerns on included associations into
  containing answers, including nested designations, independently of the producer's
  operation. Verify exact causes and paths, deduplication and terminating traversal;
  do not require displacement of the member to propagate its concern.
- A later concern from the original survey's broad production exposure remains
  inspectable on its association but is not copied through membership or a declared
  dependency alone. Exercise the same exclusion for referenced content's producing
  concerns, while verifying that actual acquisition and shared production exposure
  retain their existing consequences. Distinguish this case from a tag-definition
  displacement that does propagate through the new routes.
- Withdrawing or superseding a tag definition marks dependent node assignments,
  relationship assertions and answers selecting those uses as needing
  reconsideration while preserving their standing and history. Exercise definitions and uses created together, alternative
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
- Supplying an answer together with a new identifying inquiry accepts both
  atomically, with no new inquiry or answer retained after rejection or interruption
  before acceptance. Retry does not create a duplicate inquiry. Exercise reuse of
  an already established inquiry and distinguish standalone registration without
  an answer where its registration contract permits it. Verify that the generic
  establishment-contract requirement rejects Organizing Focus establishment without
  a conforming first answer regardless of creator, while Node characterization
  remains registrable without an answer. Withdrawal of an established focus's answer
  preserves its inquiry identity and historical answer; it does not retroactively
  violate establishment requirements.
- Explicit establishment distinguishes independent inquiries even with the same
  operation and title; selecting and executing an existing inquiry preserves its
  QueryResult. Its operation and result contract cannot be changed in place;
  revising its brief leaves those fixed requirements intact. Ordinary input-based
  inquiry reuse remains unchanged.
- Organizing Focus answers include their title and brief; independent execution
  uses previous answers as historical guidance, not independent support for their
  conclusions. Unavailable required historical context produces an explicit limitation. Revising
  the title or brief preserves qualified history and inquiry identity.
- With conflicting briefs in standing answers, execution identifies the
  interpretation it addresses and preserves its historical basis; an unresolved
  conflict is reported as a limitation without newest-wins selection or a claim
  that all alternatives have been resolved.
- Live trials exercise evidence-warranted refinement of the brief while preserving
  the concern. A need for a distinct concern is reported; direct Organizing Focus
  execution cannot establish new inquiries.
- Page-situation can supply a characterization of its requesting PageNode and
  establish relationships covered by that answer, while acceptance rejects any
  addition, supersession or withdrawal of that page's tag assignments. Exercise
  recommendations for different tags without applying them, preserving existing
  assignment standing and clearly disclosing the characterization's limitation.
- Independent execution of Node characterization can assess and revise a
  PageNode's tag selection even when another producer supplied the initial
  assignments, preserving actual authorship and qualified history. Exercise this
  through supplied-answer fixtures; implementing page composition is not required.
- Independent execution of a focused inquiry revises the selected uses without
  withdrawing unrelated judgments from the same survey or treating omission as
  withdrawal.
- Regression-check the existing atomic direct-execution guarantee for Organizing
  Focus and its application to Node characterization: acceptance includes the answer
  and its organizing changes together and rejects intermediate publication with
  continuation. Exercise correction after
  rejection and interruption before and after acceptance, with no partial organizing
  changes from a rejected assessment. Distinguish retained partial content under §4
  from accepted assessment changes. Broad organizers retain their ability to publish
  successive complete assessments.
- The new assessment contracts distinguish successful empty conclusions from
  missing answers, failed execution and interrupted work.
- Exercise §6's mechanical capability matrix for creations, additions,
  supersessions and withdrawals, including forbidden node changes by Organizing
  Focus, out-of-subject changes by Node characterization, and unchanged permissions
  of other book-domain producers. Evaluate substantive adherence to the brief
  separately in live trials; do not claim it is a mechanical predicate.
- The new establishment and output capabilities enforce their per-operation
  authority mechanically; book account classification alone does not grant them.
  Supplying focused answers cannot bypass existing domain, repertoire or
  requesting-page tag restrictions. AccountNode registration permits Organizing
  Focus and rejects Node characterization as its underlying inquiry.

- Verify that withdrawing all definitions of a still-referenced tag leaves it
  discoverable in the book-map Lens, with no current definition and with the
  dependent uses' reconsideration concerns available, without silently substituting
  a historical definition.

Controlled tests should verify mechanical contracts and authority. Bounded live
trials should exercise the substantive focused judgments and continued map quality.
Include successive tag-selection assessments to evaluate whether agents follow
instructions when choosing supersession or a deliberate standing alternative and
expressing the resulting whole-selection judgment. Include an existing Organizing
Focus that gains a tag or relationship, and standing alternatives that the agent
judges should not be part of its conclusion. Evaluate whether the answer represents
the assessed arrangement rather than only the new contribution. Instruction wording
belongs to implementation. This applies existing qualified-revision behavior, not a new
mechanical succession rule; trials provide evidence on exercised cases, not a
guarantee of agent compliance.
The plan should define a modest concrete trial set rather than require a broad
benchmark or assume that a successful full survey proves focused execution works.

### Evaluation follow-ups

These evaluation follow-ups are questions to revisit when interpreting trials and
evidence from actual use. They are prompts for learning, not additional acceptance
thresholds or a requirement to build new monitoring machinery. Recording them does
not itself provide a capture-and-review mechanism. Carry the questions and useful
observations forward beyond ORG-ROLES rather than treating the trial report as
their only destination. After promotion, carry the relevant questions into the
[evaluation watchlist](evaluation-watchlist.md), following its guidance on what to
observe, useful occasions and any evidence-capture gaps. No entries are added as
part of this proposal revision.

When creating those watchlist entries, note useful evidence: per-execution
acquisition counts by scope for discovery cost, and redeclaration and answer-
redesignation counts after a tag-definition change for cascading work. Record any
gaps in capturing that evidence in the watchlist; these are not additional ORG-ROLES
validation or instrumentation requirements.

- **Organization churn:** do repeated investigations rename tags, reword descriptions
  or rearrange relationships without a useful change in understanding or navigation?
  Distinguish unsupported cosmetic churn from warranted refinement. A shared tag
  changing many dependent judgments is expected behavior, not by itself evidence
  of churn. Consider more specific agent guidance only if observed behavior warrants it.
- **Assessment size:** does revisiting one relationship usefully reassess the node's
  description and tag selection, or repeatedly reopen unrelated settled judgments?
  Likewise, are grouped Organizing Focus outputs coherent units in practice?
- **Continuity of concern:** across successive executions, does brief refinement
  preserve the original concern, or gradually drift into a different one? Compare
  the sequence as well as each individual revision when evidence is available.
- **Discovery and resource use:** how much answer acquisition is needed to find a
  suitable existing focus, what additional exposure does it introduce, and how does
  work grow with project size, scope or dependency depth? Interpret costs alongside
  the capability and value delivered, following the resource principle above.

Operational reassessment may reveal patterns that isolated ORG-ROLES trials cannot.
Those observations can inform RECONSIDER and later guidance or design changes;
they do not justify speculative restrictions on useful organizing work now.

## 10. RECONSIDER integration and remaining risks

Maintenance responsibility, cross-investigation revision policy, review targets,
successful omission handling and operational invocation are deferred to RECONSIDER.
The following describes anticipated integration rather than requirements on its
eventual design. ORG-ROLES must be complete and useful through supplied answers and
independently validated execution without relying on those mechanisms.

One anticipated approach is contract-defined maintenance scopes corresponding to
these inquiries, with advisories for external additions, revisions and withdrawals.
Such a policy would need to cover additions to an established characterization,
not merely modifications of existing assignments. Since the title and brief are
part of the Organizing Focus answer, responsibility for that designated answer
could cover them without a separate metadata responsibility rule.

Assessment coverage does not uniquely identify a future maintainer. A survey can
create a relationship assertion selected into both an Organizing Focus answer and
a Node characterization answer; both may satisfy the coverage contract. RECONSIDER
must distinguish the initial assessment on whose behalf the association was
established from other answers that select it, with a contract-validated binding
rather than choosing the first or latest covering designation. ORG-ROLES does not
require exclusive coverage or implement that binding. Under a stable-responsibility
policy, later selecting an existing association into a different focus's answer
does not transfer responsibility. Regrouping must respect that binding; a transfer
capability, if needed, requires a separate design.

The known-change rule in §4 does not establish that current support has been
settled. For an ordinary current-map tag assignment, its tag-definition dependency
is support for a current organizing judgment. If definition d₀ is superseded by
d₁, a new assignment referring to d₀ and disclosing the change does not by itself
constitute successful reassessment. The intended RECONSIDER integration must ensure
the current definition and relevant change have been assessed. This does not
require accepting the newest definition uncritically; disagreement can be addressed
through the proposed advisory mechanism if adopted.

Material explicitly examined as historical information is different: an inquiry
about organization under d₀ may preserve that interpretation. The historical role
must follow its contract or identified question, not merely an exact reference in
a newly authored output. ORG-ROLES still does not generate a new reconsideration
cause from a displacement already known at acceptance; absence of that cause is
not evidence of completed reassessment. RECONSIDER must reconcile and validate this
boundary with its current-support rules. Include a controlled d₀/d₁ case with an
earlier assignment needing reassessment and a new assignment deliberately referring
to d₀. Later publication alone must not settle either the supporting-information
issue or a pending advisory. This is an integration handoff, not implementation of
reassessment completion in ORG-ROLES.

RECONSIDER must explicitly integrate the declared-dependency and membership routes
from §4, including concerns whose sources were never acquired. Its completion
checks must account for those causes, and unchanged delivered inputs alone cannot
justify mechanical confirmation when a declared dependency needs assessment.
Source-renewal equivalence must preserve relevant dependency behavior. Specify
which declared-dependency paths enter downstream-support checks: filtering a known
cause from current status must not erase the retained path used to recognize
circular support. Status propagation and evidential independence remain distinct.

That integration must preserve the narrow cause categories in §4, rather than
treating every dependency as production exposure or inferring narrower actual
exposure from them. Direct immutable content and qualified associations with
contract-declared dependencies remain distinct; ordinary citations do not acquire
declared-dependency semantics. Reconcile historical-guidance and exact-identity
selection roles with these routes. Keep ORG-ROLES' general non-book dependency
validation; add cross-mechanism settlement, downstream-support and confirmation
cases in RECONSIDER. These are handoff obligations, not additional reassessment
implementation within ORG-ROLES.

Architectural-account discovery associations are another RECONSIDER integration
question. An organizer may have created Entity uses exposing an Architectural
Survey account independently of its answer designation. When determining who
maintains those uses, assess whether the account inquiry needs additional guidance,
answer membership or discovery support. Its existing inventory, acquisition and
revision tools may suffice, and the responsibility mechanism may itself supply
the relevant associations. ORG-ROLES does not prescribe a new lookup mechanism or
extend the account investigation's assessment obligations in advance.

If advisories are introduced, node characterization could propose changes to the
vocabulary when existing tags do not adequately express the node's situation.
Selecting tags for the node remains distinct from defining those tags: proposals
to add, redefine or withdraw vocabulary can be directed to the relevant
organizing-focus inquiry. This does not grant node characterization direct tag-creation
authority or introduce advisories within ORG-ROLES.

If an Organizing Focus inquiry identifies a concern requiring new organizing
inquiries, it can record that need in its answer. An anticipated advisory mechanism
could also let it submit
an advisory about a relevant upstream Organizing Focus answer when the concern
challenges that focus's brief. The recipient can revise its own focus but likewise
cannot establish new inquiries.

Book-survey's coverage answer, which includes limitations and unresolved leads,
could provide an advisory target for a broader organizing gap. A page-situation
answer could be the target when the gap concerns its particular page and request.
On assessment, those organizing investigations can establish any warranted new
inquiries. Recording such a need would not itself authorize background work or
promise immediate action. Whether and when an advisory causes reassessment,
including during acquisition by another inquiry, is deferred to RECONSIDER.

The standalone completion claim is narrower: the focused inquiries are implemented,
organizers can supply their answers, and their independent assessment capabilities
are verified. Binding maintenance responsibility and operating the reassessment
process remain separate work.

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
atomically published assessments, using advisories for proposed changes if
RECONSIDER adopts advisory-only revision. Distinguish
independently discovered evidence from conclusions inherited from the revised tags.
If this cannot obtain necessary feedback or causes excessive repeated work, revisit
intermediate publication on that evidence; ORG-ROLES does not add a tags-only
publication exception.

Evaluation of these risks with an operational reassessment mechanism is deferred
to RECONSIDER. ORG-ROLES trials can record relevant observations but should not claim
to validate machinery that does not yet exist.

### Remaining RECONSIDER handoff checklist

Carry these compatible changes into RECONSIDER's design and validation, alongside
the responsibility and dependency interfaces above:

- **Inquiry identity and historical briefs:** select the retained inquiry rather
  than reconstructing it from its current brief. Preserve its fixed operation and
  contract, actual delivery history and qualified alternatives. Apply any adopted
  historical-information dependency treatment without erasing receipt history.
  Exercise alternative briefs and withdrawn standing answers without inventing a
  new inquiry or choosing the newest brief by default.
- **Outcomes and partial retention:** update the completion baseline and fixtures
  for §4's acceptance rules. Content-only retention is not successful reassessment
  and must not trigger omission-based withdrawal or advisory rejection by omission.
  A contract-conforming limited or unable-to-answer form does not by itself decide
  the execution outcome. Earlier accepted submissions survive later failure.
- **Publication and advisories:** distinguish recording an advisory during an open
  evaluation from publishing standing outputs. Preserve final atomic publication
  for focused investigations and successive complete submissions for broad
  organizers; apply the adopted refresh rules after accepted publication. Advisory
  support alone does not require a tags-only intermediate-publication exception.
- **Membership and maintained outputs:** if omission-based withdrawal is adopted,
  apply it to unaddressed maintained review targets, not merely associations absent
  from the new answer. An inquiry may explicitly confirm a maintained association
  outside its answer membership; an independently maintained association is not
  its withdrawal target.
- **Discovery uses and integration evidence:** specify the maintenance scope and
  access for Architectural Survey discovery associations discussed above. Validate
  shared-exposure and refresh behavior with the operational reassessment mechanism;
  focused ORG-ROLES trials do not establish integrated cost or convergence. Update
  RECONSIDER's names, descriptions and governing revision references to Organizing
  Focus and Node characterization as ORG-ROLES is adopted.

## 11. Anticipated planning package

After proposal review, prepare an implementation plan and an accepted-decision
proposal covering explicit inquiry establishment, the rename and extension of
Organizing Rationale to Organizing Focus, Node characterization, supplied answers,
per-operation capabilities and preservation of atomic independent execution for
both operations. Define the content and
result contracts for both operations, including required fields, exact association
membership, permitted partial, inconclusive, unable-to-answer or empty outcomes,
historical brief handling and mechanical conformance distinct from completion. The title and brief are fields of the Organizing Focus
answer; no QueryResult metadata roles are introduced.

Stage general answer acceptance and partial-content retention as a separate
mechanism milestone before the book-specific changes, with its own regression
evidence. Record the policy reversal explicitly, including why preserving partial
content no longer requires accepting nonfulfilling designations. Assess existing
designation producers and result contracts, including mechanical and non-book
investigations. Specify the partial-retention outcome, valid reference closure,
discovery, atomic groups and repair behavior before implementation; preserving
findings must not depend on an agent resubmitting them. Adapt tests that currently
accept nonfulfilling answers while preserving the distinction between host-detected
shortfalls and producer-reported inability. It must also record the general declared
association-dependency route and propagation of displacement and declared-dependency concerns into
answer designations, with book tag definitions as a required application.

Preserve submission-wide declaration acceptance: a coverage or fulfillment shortfall
prevents all declarations in that submission from taking effect, while valid
content can be retained after bounded repair ends. Do not implement selective
acceptance of successful assessment groups. The package must present for human
approval the fallback when repair ends without a structurally valid submission,
including eligible prior submitted content and its knowledge boundary; that choice
is not delegated as an implementation detail.

Carry §4's acceptance-check classification into the governing revisions and outcome
design: structural/reference and capability/authority failures reject the whole
submission without partial retention from it; otherwise valid and authorized
coverage or fulfillment shortfalls permit terminal content-only retention. Combined
failures cannot use a shortfall to bypass the stricter rejection rule. Align the
coverage and capability contracts with this classification.

Likewise, stage general inquiry establishment and the declared-dependency and
membership-propagation mechanisms separately from their book-specific integration.
Each general mechanism needs its own verification and regression evidence before
the book contracts depend on it. Plan drafting determines the exact milestone
grouping and dependency order; closely coupled dependency declarations and concern
propagation may share a milestone. Book integration trials supplement rather than
replace that general-mechanism evidence.

Prepare revisions against the following governing documents and sections:

- [Common analysis contributions](../docs/decisions/common-analysis-contributions.md),
  **Identified things and inquiry results**: add explicit establishment and later
  selection of a continuing inquiry alongside ordinary input-based identity,
  preserving actual invocation history and producer attribution. Establishing a
  new inquiry for a supplied answer is atomic with acceptance of that answer;
  standalone registration without an answer remains permitted where the operation's
  establishment contract allows it. Add the general contract declaration requiring
  an initial answer at establishment, enforced across creation paths. Organizing
  Focus requires it; Node characterization permits unevaluated registration.
  Keep its operation and contract fixed; a change to either requires a different inquiry. Record the
  general requirement that every accepted answer designation mechanically fulfill
  its identified inquiry's result contract, independently of who produces it.
  In **Access and outcomes** and its rationale, replace acceptance of all valid
  declarations despite unmet result requirements with explicit partial-content
  retention and rejection of nonfulfilling designations. Preserve useful findings
  and honest outcome reporting; revise whole-submission acceptance wording to
  distinguish terminal partial-content retention from submission-wide atomic
  declaration and identity acceptance. Preserve rejection of malformed submissions;
  do not describe partial retention as selective acceptance of declarations.
- [Qualified application answers](../docs/decisions/qualified-answers-over-contributions.md),
  **Answer identity and request reuse**: distinguish explicit establishment,
  selection of an existing inquiry and fresh execution from ordinary request
  equivalence. Preserve exact designated-answer selection and standing alternatives;
  identical brief prose does not merge explicitly established inquiries. This
  revision concerns inquiry identity, not new QueryResult association roles.
- [Association organization and exposure](../docs/decisions/association-organization-and-exposure.md),
  **Result designation and historical selection** and **Exposure and reconsideration**:
  reconcile invocation-based wording with explicitly established inquiries. Add
  contract-declared dependencies on exact qualified associations and propagation
  of displacement and declared-dependency concerns through designated membership,
  excluding producing-context concerns from these new routes, distinct from exposure and
  not restricted to book investigations. Published values follow these rules across
  later submissions from the same investigation as well as other producers;
  producing-context timing exemptions do not suppress these routes. Preserve exact
  cause paths, alternatives, historical
  access and content-only retention. Require mechanical result-contract fulfillment
  for every accepted answer designation; this does not require every retained
  contribution to designate an answer or make every execution successful. Preserve
  the known-change timing rule for declared dependencies and membership: disclose
  already displaced standing without creating a new later-change cause, including
  through transitive paths; preserve concerns on earlier uses. In **Qualified
  declarations and exact uses**, reconcile atomic-acceptance wording with terminal
  content-only retention: the submission's declarations still take effect together
  or not at all.
- [Structured architectural explanation](../docs/decisions/structured-architectural-explanation.md),
  **Content and catalogue responsibilities**: extend the contract dependency model
  to exact association uses with declared reconsideration semantics. Preserve the
  existing meaning of content-item dependencies and ordinary support references;
  do not infer new association dependencies from those references alone.
- [Book organizing investigations](../docs/decisions/book-organizing-investigations.md),
  **Shared organizing guidance and startup context**, **Retained side effects and
  placement**, **Book account investigations** and **Organizing execution and
  accepted submissions**: replace Organizing Rationale's
  fixed book-object subject-set contract with Organizing Focus and its answer brief,
  including its contract-required atomic establishment with a first answer;
  add Node characterization; specify per-operation capabilities, same-submission
  coverage (including map labels), and preserve atomic direct execution for
  Organizing Focus and the new Node characterization operation. Architectural Survey retains its existing
  subject-set contract. Replace passages allowing nonfulfilling designations and
  reconcile the survey-gate wording with contract enforcement at designation
  acceptance; preserve limited qualifying answers and attempt-status distinctions.
  Map judgments remain side effects relative to a survey's
  coverage or situation answer, while designated membership can also make them
  part of a supplied account answer. Do not erase that distinction or imply separate
  authorship. Revise the blanket account-identity and free-prose wording accordingly.
  In **Rationale and alternatives**, qualify the preference for fixed subject sets
  and the rejection of arbitrary account keys or prose questions: explicit stable
  inquiry identity and an answer-borne brief serve the continuing concern without
  making mutable prose its identity. Supersede the explanation that giving another
  investigation tag-selection authority would divide page composition's exclusive
  control, while preserving page-situation's requesting-page assignment restriction.
  Explicitly permit page-situation to supply that page's characterization without
  acquiring permission to change its assignments; distinguish recommended changes
  from the retained arrangement in both answer contracts.
- [Book-map and qualified access](../docs/decisions/book-map-and-qualified-access.md),
  **AccountNode**, **Tags, relationships and editorial authority**, **Book objects
  as association targets and subjects**, **Reconsideration across relationships and
  tags**, and **Integration surface**: make AccountNode eligibility explicit
  (Architectural Survey and Organizing Focus, excluding Node characterization),
  extend the permitted contribution capabilities, qualify the old blanket
  unordered-subject-set rule, and describe label assessment coverage,
  tag-definition dependencies and internal
  execution of the account investigations. Preserve the client Lens and immutable
  node and relationship identities. Explicitly replace the page-composition-control
  rule with Node characterization as the PageNode's tag-selection inquiry, with
  page composition able to supply its initial answer.
- [Investigation audience, domain and discovery](../docs/decisions/investigation-audience-and-domain.md),
  **Discovery by registered investigation**: include explicitly established
  inquiries, their stable identities and applicable defining information without
  assuming every inquiry is identified by subjects and parameters. Update the
  rationale-discovery example to Organizing Focus; title and brief are obtained
  through answer acquisition. Preserve domain-aware discovery, actual producer
  classification and acquisition boundaries.
- [Core concepts](../docs/core-concepts.md), **Subject**, **Query result**, **Book map and book
  objects**, **Book organizing and account investigations**, and **Exposure and
  reconsideration**: qualify the blanket unordered-subject-set rule for book account
  investigations and revise BookMapNode's defining information so that its inquiry
  need not be identified by subjects and parameters. Reflect explicit inquiry identity, AccountNode eligibility,
  the revised account contracts and side-effect/answer distinction, and the new
  general declared association-dependency and membership-propagation routes. The
  **Exposure and reconsideration** revision must preserve that fixed result
  membership is not exposure: specify the narrow cause categories propagated by
  the new routes while retaining inspection and actual-acquisition consequences
  for producing-context concerns, including those of referenced content.
  The organizing brief is answer content providing
  historical execution guidance, not a new QueryResult attribute or a new category
  of investigation. Both operations remain book account investigations. The
  **Query result**, **Investigram** and **Analysis content and content items**
  definitions must distinguish contract-fulfilling designations from retained
  content that does not answer an inquiry, and describe content-contract declarations
  of exact association dependencies; validation still does not establish truth.
  In **Investigram** and **Content association**, qualify atomic pool acceptance
  to permit terminal retention of valid content without accepting any of the
  submission's declarations or their bundled identities. Preserve atomic acceptance
  of declarations; do not redefine it as independent acceptance of smaller groups.
  Revise **Evaluation** to distinguish retained partial findings without an accepted
  answer from the previous accepted-but-unfulfilled designated-answer outcome.
- [Architectural constraints](../docs/architectural-constraints.md), **Retained
  analysis contributions** and **Book objects and qualified organization**: add the
  general declared dependency and member-concern propagation rules, revise
  tag-creation and account-node eligibility
  restrictions, and require operation-specific authority and publication checks.
  Make mechanical result-contract fulfillment a requirement of every accepted
  designation, while preserving content-only retention. State organizer coverage
  as a scoped requirement and preserve the existing atomic book-account execution
  boundary, including for Node characterization; not every contribution must
  designate an answer. Revise **Evaluation and failure** for partial-content
  retention and answer rejection, preserving validity checks and honest reporting
  of unmet requirements rather than discarding valid progress.
  In **Retained analysis contributions**, qualify whole-pool atomicity with the
  terminal partial-content outcome. In **Book objects and qualified organization**,
  reconcile organizing-submission atomicity and interruption retention: partial
  content retention does not apply any unaccepted organizing side effects or
  establish an inquiry without its required first answer.
- [Application specification](../docs/app-specification.md), **Book organization**,
  **Book organizing requests**, **Immutable results and analysis history**, and **Book integration
  and page-map access**: describe explicitly established inquiries and the revised
  internal account capabilities, including initial answers supplied by organizers
  and the unchanged absence of a public direct-execution workflow. In **Book
  organization**, update the description of AccountNode content and the vocabulary
  creation restriction to include Organizing Focus's tag-creation capability. Reflect Node
  characterization as the page's tag-selection inquiry rather than implying
  exclusive control by page composition. Reflect the general contract requirement
  for answer designations, distinguishing retained content and attempt outcomes,
  and update survey-gate references to nonfulfilling designations. Preserve the
  prerequisite itself, request authorization, qualified reporting and client map
  behavior. Revise **Resource-bounded work and outcomes** to describe discoverable
  partial findings without an accepted answer, including exhausted repair and the
  distinction between a reported inability and a mechanically detected shortfall.

Preserve the [survey-answer and repertoire authority decision](../docs/decisions/book-organizing-authority.md).
The draft package must identify the exact clauses superseded and the conformance
gap between adoption and implementation; approval of the contracts does not assert that
existing code already implements them. Update the necessary decision indexes and
supersession links at promotion, without rewriting completed implementation plans
or historical review records.

Coordinate the future page-composition initial-answer capability with PAGE planning;
ORG-ROLES does not implement page composition or RECONSIDER's revision authority.
Keep §10's anticipated integration and explicitly deferred decisions distinct from
adopted ORG-ROLES requirements; do not introduce advisories or maintenance ownership
through references to unfinished RECONSIDER planning. The
ORG-ROLES decision must explicitly record the narrower capability permissions and
the distinction between structural enforcement and substantive agent guidance.
Update descriptive architecture and capability documentation with implementation,
and the investigation catalogue as the corresponding design is adopted. Record
the Organizing Rationale rename in those updates without renaming historical uses
in preserved records. Steering implications remain separate from the package.
