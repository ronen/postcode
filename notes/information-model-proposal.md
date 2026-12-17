# Information model and dependency tracking

MODEL planning proposal · 17 December 2026 · For discussion

A queue has two qualified accounts of its threading assumptions. An investigation
reads the first. A third opinion could change its conclusion even if nobody
withdraws the first. On the other hand, a page has two tag assignments. Adding
a third tag need not disturb a judgment based only on the first assignment.

PostCode should be able to explain both results, including exactly what the
investigator saw and which subsequent change reached its judgment. The same
distinction matters when a producer selects an entry into an answer without
ever acquiring it.

This is the first part of the design explored in the RECONSIDER planning
worktree. It proposes one adoption boundary with two passes for review.

1. [What information can be retained and revised?](#structure) [How can it be found?](#discovery)
2. [Which changes affect which judgments?](#dependencies)

[Integration and trials](#integration) test the two together. The [review
outcome](#review) summarizes the choices to carry into drafting.
This note has no governing force and does not authorize implementation.

<a id="boundary"></a>
## What changes now

Give qualified information stable addresses. Separate the discovery of an
attribute from acquisition of its value. Apply the same dependency semantics
to supporting acquisitions and to references whose meaning requires current
information. Keep exact historical selections and actual authorship.

Keep today's access, initial supply and revision permissions where they apply
to the new structures, with a deliberate [restriction for mechanical
findings](#mechanical). Introduce the limited distinction between historical
review and support, and fix the supporting inputs of an output when it is
published. These are necessary to say what a change affects.

The result remains **needs reconsideration**, with inspectable causes. It is
possible to use a flagged answer. Ordinary reuse and explicit fresh investigation
continue. Neither a new run nor knowledge of a change clears a previously
published judgment's causes. No new operation settles them.

Separating structure and dependency tracking into successive plans would
require interim rules for the meaning of selective acquisition, empty values
and answer membership. Including exclusive maintenance now would prevent a
later survey from applying changes it can make today, before a maintainer
could act on its proposals. Keeping one plan here lets us observe the
usefulness and cost of the warnings first.

<a id="structure"></a>
## 1. Retained information

### Objects, attributes and entries

An Entity, an identified inquiry and a book object each **include an
informand**, the part of their structure that contains identified attributes.
Use the containing object's identity to locate it. No separate global identity
or storage layer is required.

An Entity keeps its kind, modality, provenance and any provider-native
identity. An inquiry keeps its question and contract. A book node identifies
the inquiry it represents. A relationship object retains its fixed endpoints.
These structural facts survive changes to attribute values.

| Term | Contract |
| --- | --- |
| Attribute | One member of one informand. The containing identity and stable key address it within the Session. |
| Definition | Fixed type, label, description of the value's meaning, establishment provenance and any restriction on the data type. |
| Concern attribute | Qualified judgments about one concern. Alternatives can coexist. Selection of one for support makes the whole concern relevant. |
| Collection attribute | Individually qualified members grouped by a stated principle. Selection of one member and acquisition of the collection have different consequences. |
| Entry | An immutable qualified contribution to one attribute, with exact identity, typed data, grounds as applicable, provenance and qualifications. |
| Value | All standing entries, including their distinct qualifications and grounds. The value can be empty. |
| Value data | The data of those entries with correspondence and multiplicity preserved. Equal data can occur in distinct entries. |
| Informand schema | The predefined attributes, permitted dynamic extensions, required definition fields, permitted data shapes and structural compatibility rules for that kind of object. |

The attribute type determines which changes matter. The data type determines
what an entry can contain. An inquiry's answers form a concern attribute
even when an answer describes a list.

The queue's threading assumptions are the **concern** that the opinions
address. Adding a third opinion can be a **cause** for reconsidering a
judgment based on the first. A **warning** discloses that cause.

Use **entry** as the canonical term for the qualified use previously called
a content association. A declaration records the operation that establishes
or displaces entries.

An entry can select separately retained Analysis content, including exact item
components where supported. Keep item ownership, qualification, evidence,
references and limitations. The enclosing entry gives that data a qualified
use. The association mechanism establishes entries by addition or supersession
and displaces them by supersession or withdrawal. Keep exact declaration
addresses, including addresses for withdrawals, which establish no entry.
Unassociated content remains independently addressable.

### Establishment

Predefined attributes have reserved keys and definitions supplied by the
schema or applicable contract. Make them addressable when the containing
object is established, including before any value is supplied. Apply provider
schemas only to objects satisfying their structural prerequisites. An Entity
can have **zero attributes**. Two accounts can share the same queue reference
without having to invent an identifying description.

For a dynamic attribute the producer describes the concern or grouping and
supplies a descriptive label and the other required definition fields. The
host validates these against the schema and allocates a key in a separate
key space. Allow establishment with an empty value and establishment with
initial entries. Resolve submission-local references in the same atomic
acceptance, including references from other contributors in the pool.
Establishments, values and their change events become visible together.
Neither a rejected proposal nor terminal content-only retention installs
proposed identities, definitions or declarations. Preserve existing replay,
reference closure and repair rules.

Record what established the attribute, including the actual producer for a
runtime definition or the defining contract and object establishment for a
predefined one. Record the actual producer of each entry separately. Neither
relationship assigns future maintenance responsibility.

A label need not be unique. Two attributes labelled “Dependencies” might
cover build prerequisites and runtime calls. Matching labels never merge
them. Use the existing key to contribute another opinion on the same concern.
Give a materially different meaning a new attribute. Keep the old definition,
key and history after the last withdrawal. There is no retirement state or
key reuse. A definition describes the question or grouping. Put revisable
claims in entries, where they can be qualified and challenged.

<a id="mapping"></a>
### Applying the model

| Location | Concern attributes | Collection attributes |
| --- | --- | --- |
| Entity | Dynamic attributes for architectural accounts or threading assumptions, conventional names and applicable method-specific accounts | Dynamic groupings allowed by the schema and individually addressable provider findings |
| Inquiry | Predefined answers | None required here |
| PageNode or AccountNode | Organizing description and map label | Tag assignments |
| Book tag | Qualified definition including name and description, and map label | None required here |
| Book relationship | Operative assertion and map label | None required here |

Each map label is a separate attribute whose entries supply display wording
for the book object. The label in an attribute definition helps investigators
find the attribute.

Keep node and tag identity, endpoint identity, alternative assertions and
multiple relationships between the same endpoints. Each relationship
assertion retains its type, roles or direction, perspectives and grounds
together. Do not move relationships to collections owned by endpoint
characterizations. That change depends on later decisions about responsibility.

Use the existing Query result identity for the inquiry's informand. Keep both
input-based identity and explicit establishment, including the first-answer
requirement for Organizing Focus. An answer entry's data is a designation
selecting exact content and entries under the result contract. Preserve
finite membership, meaningful roles and order, competing answers and the
difference between an unanswered inquiry and one whose answers have all been
withdrawn. A designation can select another producer's material. Revising a
member never substitutes the replacement into an existing designation.
Withdrawing the designation leaves its members' standing alone.

A Node Characterization selects the [whole arrangement it assesses](../docs/decisions/focused-book-organization.md#answers-and-operative-map-content).
It can omit standing assignments it rejects. That distinguishes the answer's
membership from the collection's membership. Whether a later addition should
affect the answer is a separate question.

Keep the general collection rule. Selecting assignments A and B establishes
current references to those entries. The answer contract adds no implicit
reference to the whole collection. Adding C can still affect the answer
through a supporting acquisition of the collection or another dependency.
This preserves current behavior. The [organizer coverage rule](../docs/decisions/focused-book-organization.md#answers-supplied-during-organizing-work)
already requires a Book Survey or Page Situation adding C to supply a
Node Characterization answer for that node selecting C in the same submission.

Keep the distinction between an attempt's fulfillment, the current answers
to the question and a captured answer. Preserve historical selections,
including displaced answers returned explicitly under existing contracts.
This proposal needs no general change to inquiry registration, operation
names, lifecycle vocabulary or execution records.

<a id="amendment"></a>
### Supersession across attributes

Supersession expresses a producer's judgment that one entry replaces
specified earlier entries. Attribute membership states where each entry
belongs. These relationships can differ.

For example, a producer decides that “Admission is immediate” should be
replaced by an account of probe scheduling. It can supersede the entry in
*Admission* with one in *Probe scheduling* on the same Entity. Displace the
old entry and publish the new one atomically. Keep the exact link, grounds
and qualifications. Neither definition changes. A consumer of Admission
can see the replacement reference without acquiring Probe scheduling or
becoming sensitive to later changes there through that link.

Apply three checks to every replacement.

1. The source and destination must belong to the same informand and be
   structurally compatible. Permit replacement within an attribute and
   between dynamic Entity concern attributes. For other pairs require
   explicit schema compatibility. Shared labels, data types or containment
   alone confer none. Keep distinct book roles separate.
2. The replacement must satisfy the destination's data and contribution
   contracts. Every displaced use must be an eligible exact earlier use.
   Preserve competing supersessions, including those addressing a historical
   entry. Withdrawal of a replacement never reinstates its predecessor.
3. The publishing producer must be authorized to add the replacement and
   displace **every** named entry. Apply the same per-entry displacement
   checks to withdrawals. Preserve the domain requirements of all affected
   uses. Failure on any one rejects the operation and the attempted pool
   under the existing acceptance rules.

For incompatible or different targets, use separately authorized withdrawal
and addition. Keep omission distinct from withdrawal. The compatibility
proposal deliberately leaves cross-collection replacement closed unless a
schema gives it a meaning. See [review choices](#review).

<a id="mechanical"></a>
### A mechanical method's own account

The predefined module exports attribute contains the mechanical analysis's
account of that module's exports. Its definition identifies what method and
scope the account represents. Preserve the qualified evaluation outcome,
including partial or unavailable materialization. An empty attribute makes
no assertion about exports. A complete finding establishing zero exports can
itself be a standing entry.

**Only the designated method or its authorized organizing policy can publish
or displace entries there.** This is a production contract. Keep the schema
concerned with information structure. Enforce the restriction even when the
proposed data is otherwise valid, when a withdrawal names several entries,
and in either direction of any structurally permitted cross-attribute
supersession.

Apply that rule to other predefined attributes representing particular
methods' findings. The proposed mapping follows the [module producers](../src/lib/contributions/modules.ts)
and [native producers](../src/lib/contributions/native.ts).

| Method-specific information | Proposed structure |
| --- | --- |
| Module, symbol and group identification | Concern attribute giving the method's qualified naming finding, including explicit anonymity and applicable navigation provenance |
| Effective module exports | Concern attribute with the method's account of the surface for the evaluation basis |
| Module composition, module placement, group properties and recognition coverage | Separate concern attributes for each applicable method and scope |
| Individual export claims, dependency relationships and occurrences, containment, artifact placements and documentation associations | Separate collections by finding family where the method associates individual findings with an Entity |

Preserve the distinction between the aggregate exports account and an
individual export claim. Check each grouping against the provider's actual
subject, basis and completeness guarantees. Keep records with no Entity
target addressable through their owning contributions. Preserve the status
of recorded assertions. Mechanical retention of documentation does not
make its claims mechanical findings about the program.

Authorize the actual production at the host's acceptance boundary. Check
the designated authority, the method's scope, the target and the provenance
of a finding selected by its organizing policy. A mechanical flag, a method
string, a matching label or membership in a pool with an authorized producer
is insufficient. The shared native organizing policy must stay within its
delegated uses. The [native identity check](../src/lib/contributions/native-identity.ts)
illustrates host-established authority. Permission to claim an identity does
not itself grant permission to change a finding.

The current fixed-source producers and their policies only add entries.
With this restriction, no production in the supported workflow will
supersede or withdraw those entries. The [existing tests](../test/contribution-modules.test.ts)
exercise agentic displacement. We found no workflow in the reviewed trials
requiring it. Keep controlled tests of authorized displacement to protect
the general amendment and capture guarantees. Equivalent recomputation
must never renew a displaced entry.

The production restriction is intended to last. Mechanism and single-inquiry
maintenance authority can eventually subsume these explicit checks. MODEL
introduces neither framework.

<a id="mechanical-challenges"></a>
### Challenging a mechanical account

Suppose an investigator finds runtime registrations relevant to callers
examining a module's exports. It can establish a dynamic attribute labelled
“Dynamic exports” and describe its scope as “Runtime registrations and their
relationship to the statically discoverable export surface”. Put the actual
findings, limitations and grounds in its entries. This keeps the definition
useful even if the investigator later revises its interpretation. Reusing
mechanical content preserves its qualification and grants no guarantee to
the interpretation.

The ordinary [attribute catalogue](#discovery) rules determine who learns
about this account.

| Reader | Effect |
| --- | --- |
| Earlier investigator that acquired the module's catalogue as support | Establishing the visible attribute raises a membership cause, subject to the ordinary timing rules. No entry content was delivered by that change. |
| Investigator starting with the module as subject afterwards | The catalogue makes the new attribute discoverable. The investigator can acquire its value separately. |
| Reader of the protected exports attribute alone | The separate account can remain unknown to this reader. Neither its establishment nor its revision affects the mechanical account through that route. |
| Reader that acquired the dynamic concern attribute | Later changes to that account can affect the reader even though the catalogue is unchanged. |

A separate account may supplement the method's finding or dispute it.
Neither a shared label nor overlapping subject matter asserts a disagreement.
Keep [qualified inconsistency reports](../docs/decisions/association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
available for an explicit comparison of exact items or entries. Preserve
their existing discovery and disclosure obligations, including applicable
Domain restrictions. A report alone neither displaces an entry nor creates
a reconsideration cause. There is no required link between accounts or
additional challenge mechanism.

Accept the resulting limit on notice to readers of the mechanical account
alone. A method-specific Lens continues to select that method's findings
with applicable standing, causes, inconsistencies and history. Earlier
captures remain exact.

<a id="discovery"></a>
## 2. Finding information

### Catalogue and values

For each subject Entity, supply structural information and acquire the
catalogue of its visible attributes as support, even when empty. Replace
automatic delivery of all standing identifications. A bare referent, a
provider identity mapping or a name match does not by itself acquire a
catalogue. Apply the same baseline when the contract supplies an Entity as
additional context. Preserve the startup contracts for book-object subjects.

Offer catalogue discovery for any accessible informand. Give access to each
visible attribute's exact locator, type and fixed definition, including label,
description, data restriction and establishment provenance. The listing can
carry compact metadata with exact access to the rest. Keep entries and their
standing, counts, warnings and other changing information out of the fixed
definition. Do not advertise a maintainer.

| Request | Change sensitivity | What delivery establishes |
| --- | --- | --- |
| Discover attributes | Visible membership of this catalogue | Listed locators and supplied metadata only |
| Acquire a known value by exact key | That attribute under its type | Exact selection supplied, with bounds and access to omitted material |
| Acquire one collection member | That member and its support | The part actually delivered through that use |
| Acquire all visible values | Catalogue and every included value, even empty ones | Only the parts supplied |
| List all standing entry addresses | Same as all visible values | References alone, with coverage |
| Follow an explicit referent | No continuing interest in future matches from navigation alone | Handles supplied, with separate acquisition to follow |

For this plan use an on-demand mechanical listing over accepted Session
state, following the existing [discovery](../src/lib/contributions/discovery.ts)
pattern. Retain the scope, visibility, captured position, coverage and
actual delivery. A new request selects the latest visible definitions.
Continuations stay on their original captured population. A limited page
must disclose its bounds and how to continue. Track the requested catalogue's
membership even when delivery is selective. Missing required context,
inaccessibility and an established empty result must be distinguishable.

Record a visible establishment as a cause for earlier catalogue consumers
as soon as it is accepted, even if nobody asks again. Use the original
event and publication. Repeating the listing creates no second change.
The first entry in an existing empty attribute affects value consumers.
The catalogue stays unchanged. Withdrawal leaves the definition listed.

This choice needs no retained inventory answer, confirmation or recursive
settlement. Treat the listing as an agent-facing mechanical acquisition
under the caller's resolved Domain and access rules. If exposed as a
registered investigation, declare agent-facing Audience and derive Domain
from the authorized subject and visibility contract before execution.
Never reuse a broader result under narrower access. Later conversion to a
maintained inquiry must preserve the originating event across refresh.

Apply [Audience and Domain](../docs/decisions/investigation-audience-and-domain.md)
throughout. Classify definitions at establishment under their applicable
contract, independently of whether entries exist. An architecture-domain
reader must never receive book-domain labels, descriptions, grounds or
cause details. A shared definition must be safe for every permitted reader
of its entries. Reject a publication that would require exposing restricted
metadata to make an entry intelligible. Preserve truthful producer provenance
and permitted scope limitations. A hidden establishment alone cannot change
a reader's visible membership. Disclose restricted causes at the permitted
level without claiming withheld material was delivered.

### Entity names and subject resolution

Retire the special identification role and arbitrary producer-chosen topic
keys. Use reserved keys for predefined attributes and exact host-allocated
keys for dynamic ones. In shared agent instructions, encourage recognizable
labels and descriptions and consultation of existing definitions before
adding another attribute. An unknown label is no reason to reject an entry.

The definition determines the concern. The label enables discovery.
`name` is the only recognized label convention with mechanical lookup
semantics in MODEL. Match the label exactly, including case. For every
visible attribute labelled `name`, index only entries whose data contract
supplies structured name text and its origin. Producers remain free to use
the label with other data allowed by the schema. Such entries contribute
no searchable name. Never search arbitrary body fields or a definition's
prose for names.

For example, one module can have three attributes labelled `name`.

| Key | Label | Definition | Standing entries |
| --- | --- | --- | --- |
| Reserved discovery key | `name` | Name established by module discovery | `breaker` |
| Dynamic A | `name` | Architectural name describing the module's responsibility | “Circuit Breaker” and “Recovery Controller” |
| Dynamic B | `name` | Name used by operations staff | “Request Guard” |

All four names participate in lookup. The two architectural names are
alternatives on one concern. A reader acquiring only “Circuit Breaker” as
support is sensitive to another architectural name added to A. A change
within B alone has no effect through A. The label grants no authority.
Changing an assigned name cannot displace the discovery finding. A qualified
replacement in a compatible dynamic attribute with another label removes
the old standing match without asserting a rename.

Preserve distinct language names, assigned names, generated navigation
handles and explicit anonymity. Keep mechanical module and group resolution
and exact Session references available independently of the convention.

Offer standing-only and historical matching. Keep every match's Entity,
source entry, qualifications and standing, including multiple matches on
one Entity. Preserve ambiguity across Entities, coverage and access to
current descriptions. Retain the [application resolver's](../src/lib/subject-resolution.ts)
historical inclusion and exact disambiguation behavior. Matching text
establishes neither correspondence nor a preferred name. Withdrawing the
last name preserves identity. Retain method-specific display choices and
qualified alternatives in inspection, including state-model bearers with
no standing name.

### Other acquisition routes

- Replace Entity all-topics and any-role standing listings with all visible
  values, optionally delivering only addresses. Retain direct reserved-key
  access for exports even when another attribute has the same label.
- Map result scopes to answers and specific book roles to their attributes.
  Preserve existing book-wide object discovery, one- and two-endpoint
  relationship lookup, registered questions and nodes-by-tag, with their
  existing coverage and membership causes, including first matches.
  Finding a relationship object still requires separate acquisition of its
  assertions to know what currently stands.
- Preserve all-history address inventories over the corresponding targets
  and attributes. A new address changes membership. Withdrawal alone does
  not. Focused execution still needs to recover an answer-borne brief after
  every answer has been withdrawn. Keep exact historical inspection and
  bounded disclosure of missing context.
- Preserve the distinction between discovery of questions and acquisition
  of answers. Registering an unanswered question can affect the former.
  Answering it affects the latter. Keep existing rules for using a current
  answer to justify an organizing destination.

<a id="dependencies"></a>
## 3. What can affect a judgment

### Delivery and purpose

Keep three questions independently answerable. What was actually delivered?
What did the judgment select or cite? Which later changes can affect it?
A wider change dependency cannot establish that an unseen alternative was
evidence. A delivery does not prove reliance or understanding.

The host determines and communicates each delivery's role under the
investigation contract, including at startup and on demand. Agents cannot
opt out of a dependency by requesting ordinary evidence as history. Preserve
each role, position, exact route and selection, including partial data,
grounds, qualifications, notices, omissions and relevant standing. Sharing
a transport response must not collapse different roles.

| Purpose | Effect |
| --- | --- |
| Supporting acquisition | Apply the dependency rules below, even if the producer later considers the input irrelevant. |
| Historical review | Retain receipt and qualifications. No supporting dependency arises from this delivery. |
| Fixed object of examination | Keep the exact material the question addresses. Its displacement or changed producing context alone does not affect that question. |

Historical records can establish how an account developed and guide further
investigation. They cannot substantiate the findings they describe or their
current validity. Following a citation in a prior answer requires acquiring
the source to use it as support. Preserve a separate supporting acquisition
of the same entry with its ordinary effects. Keep historical references
distinct from supporting citations. Communicate and check this distinction
where the contract identifies the role. No general evidence eligibility
framework or claim to verify reasoning is required here.

The host determines which material the contract supplies for historical
review or fixes as the object of examination, independently of how much
fits in the first delivery. Retrieving omitted parts for that purpose
preserves the role. The agent cannot enlarge that scope by following a
reference or labelling a request as review. The retrieval mechanism is an
implementation choice.

For example, an Organizing Focus receives four of five prior answers for
review. Retrieving the fifth answer or an omitted member of the arrangement
under review still counts as review. Independently acquiring that same member
as current information establishes ordinary supporting dependencies. Selecting
it as a current member of a new answer establishes a reference dependency
even if it was delivered only for review. Neither operation changes the
earlier receipt. Keep qualified displacement context and the instruction to
examine targets and their grounds before revision.

For example, the exact selected aspect in an examination, or the specified
page answers that delimit a page-situation request, can fix what is being
examined. A separate lookup to determine what now answers that question
is support. Apply the contract regardless of whether the selection appears
in a subject, parameter or selected context. An exact address or inclusion
in request identity alone establishes no exemption. Preserve ordinary
exposure to supplied metadata and grounds used as support.

<a id="basis"></a>
### Publication fixes the inputs

For each accepted output, retain all applicable supporting acquisitions of
its actual producing execution through that acceptance. Include exploratory
acquisitions. Outputs accepted in one submission share these inputs.
Separate productions accepted in one pool retain their own inputs. Keep the actual
producer of an answer supplied for another inquiry.

A producer receives E, publishes F, receives K and publishes N. F depends
on E. N depends on E and K. A later change to K cannot reach F solely
because the producer continued. A later change to E can reach both.
Publishing F adds no fictitious delivery to N. Keep the full evolving
production history and the exact boundary for each accepted submission,
including an accepted intermediate submission followed by failure. Respect
the retained candidate's boundary on terminal partial retention.

An entry also has dependencies specified by the data contract. The host
resolves and validates references, including simultaneous publication of
a tag definition, assignment and answer. A current reference counts even
when no delivery occurred. Ordinary citations, structural locators, historical
references and bare handles do not acquire this meaning by implication.

### Dependency rules

| Supporting selection or current reference | Which changes matter |
| --- | --- |
| Concern attribute, one entry or part of it | Changes to standing membership and applicable causes reaching any standing alternative, including one never delivered |
| Individual collection member | Displacement of that member and applicable causes reaching it |
| Whole collection | Standing membership and applicable causes reaching its members |
| Empty attribute of either type | The first addition and subsequent applicable changes |
| Catalogue | Visible attribute establishment, independent of value changes |

Keep exact entry references and their displacement history when a selection
ceases to stand. Preserve causes already raised. A new current value does
not erase the earlier route or silently substitute new membership. An empty
value needs no placeholder entry or judgment that someone assessed it as
empty. There is no assessment of a maintainer's currentness here.

Apply these rules to supporting delivery of grounds or excerpts as well as
complete entries. Make alternatives and omitted material accessible with
appropriate bounds. An answer selecting one entry of a concern attribute
depends on the whole concern. An answer selecting one assignment in a
collection depends on that assignment. An assertion about completeness needs a whole-collection
or appropriate inventory acquisition. Selecting all the members individually
does not express a continuing dependency on the set.

The receiving end is an individual judgment. A cause reaching one alternative
can reach a reader of the concern without becoming a cause on its siblings.
Allow producing-context causes to propagate through current references and
membership as well as displacement. Preserve real shared support. Two
otherwise independent assignments published by a survey may both be
affected by a change to evidence the survey acquired. Explain that route
separately from collection membership.

### Literal data

Suppose two entries U and V select the same immutable text H. Reading or
reusing H directly preserves the text's owner, provenance, qualifications
and actual delivery. A change to an input of H's original producer alone
gives neither the reader nor U or V a cause for reconsideration.
Keep the producer's own history inspectable. Remove this inherited cause
from new notices, disclosures and captures as well as from status derivation.

Acquiring H through U as support establishes U's ordinary dependency.
Extracting or citing H separately cannot erase it. V's independent use
creates no extra route. If the data itself contains a contract-defined
current reference, follow it even on direct supporting acquisition or reuse
of the data. Historical references remain historical. Respect the scope of
the data actually supplied and the contract for the selected component.

<a id="timing"></a>
### Change timing and direct publication

Use the original accepted change as the cause. Preserve its identity,
position, operation, applicable current standing and inspectable immediate
routes. Distinguish causes arising from production inputs, membership or
current references. Keep standing and inconsistency reports separate from
those causes. A designation's own displacement is a fact about its
standing. It can affect consumers without
itself being a warning on that designation.

Use the following timing proposal for MODEL.

1. For an acquisition, start with the captured state at delivery. For a
   dependency established solely by an output reference, start at the
   accepted publication. Previously accepted changes are context to
   disclose, including an already displaced selection where permitted.
   Do not fabricate a later event. Preserve any earlier acquisition with
   its own boundary.
2. Keep actual notices and the delivery cutoff for each publication.
   Suppress a direct route when the producer received exact notice of that
   change before publishing. An equivalent disclosure with a delivery,
   such as qualified displacement grounds identifying the change, counts
   as exact notice. A listing that happens to reflect it is insufficient. A notice
   supplies no replacement content and cannot remove the same change
   arriving through a judgment affected since the recipient acquired it.
3. When publication P establishes entry b and makes change K, account for
   K on b's direct dependency on the changed attribute or directly acquired
   inventory membership. Require the same originating publication. This
   covers a visible attribute established by P in a catalogue it acquired.
   Apply the rule to the producing submission's own effects, without sharing
   an exemption merely because independent productions were accepted together.
4. For subsequent publications by the same continuing production, acceptance
   establishes knowledge of the particular changes made by its own accepted
   submission. Apply the same direct-route rule as for exact notice, whether
   the producer is mechanical or agentic. Derive this knowledge from the
   acceptance history. It creates no delivery record or acquisition of
   replacement information. It covers neither another production's changes
   in the same pool nor a separate execution of the same inquiry.
5. Preserve paths through another affected judgment. This includes the
   effects of P itself on an earlier judgment that P used as support.
   A later publication by the same producer has no exemption for earlier
   outputs. Neither later acceptance nor later delivery can clear a cause
   on an earlier publication.
6. Apply timing and exemptions per route before deduplicating. Retain a
   cause if any qualifying route survives. Reach a finite result even with
   cycles and diamonds. Retain enough immediate routes to trace the cause
   without enumerating every path. Cached and uncached results must agree.

This narrows the [current known-change and self-production rules](../src/lib/contributions/status.ts)
and extends the [exact displacement traversal](../src/lib/contributions/association-causes.ts).
Knowing that B heard about K gives no evidence that C reconsidered its judgment.

#### A continuing production replaces its own input

A producer acquires E as support and publishes A. Its next publication F
supersedes E with E₂. The producer continues and publishes N.

| Output | Effect of the supersession through the direct acquisition of E |
| --- | --- |
| A | The change occurred after A was published. A retains the cause. |
| F | F accounts for its own change. |
| N | Acceptance of F made that change known before N was published. |

Now suppose that between A and F the producer also acquired a judgment C
that relied on E. The change affects C and reaches both F and N through C.
The producer knows it replaced E. That tells it nothing about whether C
still holds. MODEL records the outstanding cause. Reassessing C before N
is published belongs to later work.

#### The empty catalogue

B and C each acquire the queue's empty catalogue. C publishes c. B also
acquires c as support. B publishes b while establishing “Threading
assumptions”. Call the establishment K.

| Route | Result |
| --- | --- |
| b → catalogue → K | Accounted for by B's publication |
| c → catalogue → K | c is affected |
| b → c → catalogue → K | b is affected through c |

Without the acquisition of c, b has no warning from K by these routes.
A later catalogue request includes the new attribute and produces no
duplicate cause. Revising its value alone affects readers of the value.
A second visible establishment by a later publication affects the earlier
catalogue consumers even if B's producer made it.

Now let a third producer establish the attribute after B acquired c and
before B publishes. Give B exact notice of K. Again the direct route is
accounted for and the route through c survives. If B first acquired c
after K, disclose K as an existing cause for reconsidering c. K predates
that acquisition and creates no new warning for B through it. This illustrates
the limit of tracking changes without checking support for currentness.

#### Revising an answer and its member together

In the [current designation test](../test/contribution-exposure.test.ts),
D1 selects M1. The reviser acquires both and publishes D2 selecting M2,
superseding both earlier entries. D1 still selects M1 and records its
displacement. D2's direct routes account for its own publication.

- If D1 and M1 arrived only for historical review, neither receipt carries
  the change back to D2.
- With the test's ordinary supporting acquisitions, the change to M1 can
  reach D2 through D1. Retain that indirect route even though the same
  publication displaced D1. The old test's unconditional expectation of a
  clear D2 must change.
- Delivering D1 for review and separately acquiring it as support has the
  second outcome. Merely knowing which declaration changed M1 does not
  dispose of that route.

These cases require distinct delivery roles. Never infer a review exemption
from the eventual decision to supersede.

<a id="integration"></a>
## 4. Integration and learning

### Preserve organizing work

Keep Book Survey, Page Situation, Architectural Survey, Organizing Focus
and Node Characterization under their existing contracts, including the
survey prerequisite, coverage, first-answer requirements, recommendations,
independent execution and exact arrangement selection. Keep existing
per-operation permissions, including the [direct focused answer restriction](../docs/decisions/focused-answer-revision-authority.md).
An organizer supplying a characterization retains its own permissions.
Page Situation cannot assign tags to its requesting page by supplying an
answer. A direct focused execution cannot withdraw another inquiry's answer.

Reproduce the [organizer sequence](../records/validation/focused-book-organization/m5-organizers.md#first-survey-and-requester-restriction).
Page Situation recommends a tag. A later survey applies assignments to two
pages and supersedes the characterizations in the same submission. Inspect
the old and new exact answers, unchanged descriptions and relationships,
newly selected assignments and actual survey producers. Exercise omission
of a still-standing assignment separately from withdrawal. Check the
effects of a new tag-definition alternative on assignments and relationship
perspectives, including same-submission references. Their selected definition
stays exact. No automatic retagging occurs.

In a controlled pair of trials, have a Book Survey supply two Node
Characterization answers in one submission. The first selects assignments
A and B for one node. The second assesses a different node with no
independent dependency on the first node's assignments. In both trials
the survey acquires A and B individually. Only in the second trial does
it also acquire their collection as support. Keep other inputs fixed.

Have a later Book Survey add C to the first node and supply a covering
answer selecting A, B and C alongside the earlier answer. Check that the
earlier answer still selects A and B in both trials. Trace the addition
of C through the survey's collection acquisition to **both** original
answers in the second trial and to neither in the first. Record whether
the [shared exposure](#warning-breadth) warranted another look at the
second node. Separately trace the new answer's effect on readers of the
answers attribute of the first Node Characterization inquiry. Verify that
omitting the required covering answer prevents acceptance of the addition.

Under the later RECONSIDER design, another investigation would propose C
to the node's responsible Node Characterization by advisory. That inquiry
would reconsider the arrangement and decide whether to add C. A placement
advisory serves a different purpose. After a placement changes, it goes to
the inquiry represented by the node if eligible. Both mechanisms are outside
MODEL.

### Changes and costs to expose

| Change | Consequence to assess |
| --- | --- |
| Catalogue replaces standing identification startup | A changed name within an existing attribute can escape a catalogue-only reader. A new attribute can affect every subject reader. Additional acquisitions may be needed to recognize the subject. |
| Stable keys replace guessed topic names | Similar labels can lead to a wrong selection or duplicate attributes that split dependencies for one concern. Keep reserved lookups precise and dynamic discovery practical. |
| Mechanical accounts have restricted production | An agent's objection remains separate and may require discovery. Demonstrate that both accounts can be found without contaminating method-specific selection. |
| Broader propagation and narrower exemptions | Shared surveys and ordinary revisions may produce more warnings, including immediate ones. Preserve reuse and judge usefulness from the actual paths. |
| Publication cutoff, historical review and literal data | Some previous warnings disappear. Show exactly which missing path explains each change and which independent supporting paths remain. |

Keep [all-history recovery](../test/book-execution.test.ts), existing
inventory tracking and fixed relationship objects usable between plans.
The overall design's replacement brief, guidance-only placement inspection,
retirement of endpoint-pair lookup and new survey contracts rely on later
work. Do not implement temporary maintainer assignments, automatic refresh,
confirmation or renewal to bridge this interval.

### Proposed implementation sequence

1. **Establish and amend information.** Introduce typed definitions, stable
   references, atomic establishment, amendment and producer checks. Map the
   current targets and answer contracts. Verify multi-production acceptance,
   equivalent recomputation, displacements and rejection before wider use.
2. **Discover and deliver.** Implement catalogue and value access, names,
   receipt roles and publication boundaries across the host, agent protocol,
   guidance, inspection and mechanical integrations. Show that new and
   earlier captures can be inspected independently.
3. **Derive and disclose changes.** Integrate change events, dependencies
   for both attribute types, typed references, timing and literal data.
   Verify paired traces before relying on warnings in integrated trials.
4. **Exercise the complete system.** Check organizer behavior, agent choices,
   cost and qualified application access. Reconcile descriptive documentation,
   affected tests and method versions. Retire transitional representations.

These are milestones within a single plan. Review the acceptance and cause
mechanisms at intermediate checkpoints and the complete behavior together.
Keep Session-local retention. No persisted-book migration is required.

### Verification

Use controlled tests for exact causality and authority, then representative
agent trials for judgment and cost. Preserve the approved [verification
workflow](../dev/workflow.md) and existing hosted-execution authorization
and resource bounds. Set trial budgets in the plan from representative
measurements. A limit stop is evidence about feasibility, not a successful
judgment.

| Controlled case | Evidence required |
| --- | --- |
| Queue opinions and assignments | Deliver only one of two alternatives. Add a third and separately change an unseen alternative's support. Both can reach the reader without invented delivery. Repeat with unrelated collection members, a whole collection, an empty value and shared support. |
| Continuing production | Run the A, F and N example with and without C. Check prospective knowledge, no invented acquisition of E₂, preservation of A's cause and isolation from other producers in the same pool. |
| Same change by several paths | Run the catalogue and joint revision examples, a direct notice with an indirect route, a cycle and a diamond. Check cause identity, termination and actionable route detail. |
| On-demand review | Vary how much of a prior answer and its members arrives at startup. Recover the same review material on demand and compare dependencies. Verify separately the effects of acquiring a member as support and selecting it into a new answer. |
| Literal and fixed selections | Read H directly, through U and both ways. Include embedded current and historical references. Examine a displaced exact selection, then acquire it separately for support. |
| Catalogue and visibility | Compare a new request with a frozen continuation. Add an attribute, then change only its value. Include an empty visible definition and restricted metadata and grounds from mixed-domain work. No restricted delivery or invented empty result. |
| Names and identity | Establish an unnamed Entity. Supply several names and reuse a withdrawn name on another Entity. Check ambiguity, origin, current and historical matches, anonymous providers, generated handles and exact access after withdrawal. |
| Name convention | Find all four names in the example. Verify that `Name` and otherwise valid prose under `name` supply no match through this convention. Compare the effects on the reader of A when adding an alternative to A and when revising B. |
| Compatible replacement | Move admission to probe scheduling. Check both consumer populations, the old selection, explicit link and grounds. Reject incompatible roles and a mixed withdrawal with one unauthorized target atomically. |
| Mechanical limits | Deny unauthorized changes by an agent, a different method and an unrelated producer sharing the acceptance pool. Permit a dynamic interpretation with the same label. Verify access by reserved key. |
| Independent accounts | Trace the four readers in [Challenging a mechanical account](#mechanical-challenges). Repeat with an explicit inconsistency report. Check its exact endpoints and applicable disclosures separately from catalogue causes, standing and earlier captures. |
| Application and book contracts | Check current access, exact presentation, historical inspection, state-model naming, map labels, tag uses without standing definitions, withdrawn brief recovery, direct restrictions, ordinary reuse and explicit fresh execution. |

Adapt the existing displacement tests in two parts. Retain the original
agent attempts as rejection cases. Use controlled authorized productions
for withdrawal and supersession, including method-specific names, the
exports account and individual export uses. Verify attributable grounds,
separately qualified supporting material, later causes for reconsidering
the displacement, recomputation without reinstatement and repeatable
capture identities. Compare a fresh result with exact access to the earlier
result. Include partial, unavailable and established empty exports. No new
user-facing mechanical revision operation is needed to exercise these rules.

For live trials, give agents realistic questions with overlapping labels,
conflicting opinions and sparse or crowded catalogues. Include a dynamic
“Exports” alongside the predefined account. Ask about runtime availability
without naming the dynamic attribute. Check whether its description helps
agents find it and distinguish its claims from the mechanical findings.
Inspect which definitions and values they actually consulted, which they
missed, and whether they extended an existing attribute or created an
avoidable duplicate. Record coverage,
delivery sizes, acquisition rounds, token use, repairs and stops. Compare
against representative prior startup behavior where populations permit.
Use the [organizer trials](../records/validation/focused-book-organization/m5-organizers.md)
as a reference for the cost of shared production.

<a id="warning-breadth"></a>
### When to revisit warning breadth

For each representative edit, trace the causes and surviving routes to
affected judgments. Ask a reviewer whether the change warranted another
look at each judgment given the information available when the warning
arose. A later confirmation can be the outcome of a worthwhile review.

| Design choice | Observation that warrants revisiting it |
| --- | --- |
| Automatic acquisition of the subject Entity's attribute catalogue as support | Newly visible attributes repeatedly flag judgments even though knowing about them could not plausibly have changed what the investigator consulted or concluded. |
| Sensitivity to the whole concern | Alternatives repeatedly affect readers while answering materially different questions. Check the attribute definitions and how producers grouped the entries before considering narrower dependencies. |
| Shared supporting exposure | An exploratory input used for one judgment repeatedly flags otherwise independent judgments published in the same submission. Check which outputs shared the input and whether the route explains a plausible need for review. |

Sample judgments that received no warning as well. For example, a producer
might put a new opinion in a separate attribute when readers depend on the
original one. A reader might discover a relevant attribute but never acquire
its value. For each missed change, identify where the expected route was
lost and whether better discovery, grouping or acquisition would have helped.

Report representative cases, counterexamples, costs and limitations for
each choice. Distinguish an implementation error from a rule that behaved
as specified but produced an unhelpful result. Bring the latter back for
design review. There is no target warning count. These trials cannot
estimate the cost of recursively executing the affected inquiries.

<a id="adoption"></a>
## 5. Scope of the eventual planning package

The [application specification](../docs/app-specification.md) currently
requires standing identifications at startup and narrowly limits membership
propagation. [Core concepts](../docs/core-concepts.md) and [architectural
constraints](../docs/architectural-constraints.md) also encode current roles,
exposure, timing and book behavior. Coordinate revisions with decisions on
information structure and authority, acquisition and discovery, and
dependency derivation. Preserve the [foundation](../foundation/product-design.md)
requirements for qualified accounts, identity, provenance and exact history.

### Terminology

Use the same terms in the governing documents, agent guidance and
agent-facing protocol, including tool requests, submissions, responses
and notices.

- Use *concern* for what the judgments address, *cause* for the change
  that flags a judgment for reconsideration and *warning* for its disclosure. A
  restricted warning can indicate that a cause exists while withholding
  its identity. Rename fields such as `concerns` and operations such as
  `restricted-concerns` accordingly.
- Use *entry* for the qualified use of content, including when requesting
  or selecting it by exact address. Keep *declaration* for the record of
  the operation that establishes or displaces entries.
- Say *attribute catalogue* in full. Keep its implementation name distinct
  from the ledger's `ContentCatalog`. Otherwise leave internal identifier
  changes to implementation judgment.

Keep Core Concepts focused on current definitions. In the MODEL decision
records linked from those definitions, explain how to read *content
association* and the reconsideration sense of *concern* in earlier decisions,
including provisions that remain binding. Preserve the original decision
text and leave unrelated uses of these words alone.

### Decisions and implementation to reconcile

| Decision material to reconcile | Change or preservation obligation |
| --- | --- |
| [Common contributions](../docs/decisions/common-analysis-contributions.md) and [association organization](../docs/decisions/association-organization-and-exposure.md) | Replace mandatory identification, topic roles, baseline, compatibility, literal inheritance, exposure timing and producer-wide exemptions. Preserve independent production, exact amendments and qualification. |
| [Declared dependencies](../docs/decisions/declared-association-dependencies.md) and [structured explanations](../docs/decisions/structured-architectural-explanation.md) | Extend exact current references and membership to the new sensitivity rules, including added alternatives and producing-context causes. Keep historical references, ordinary citations and exact content distinct. |
| [Qualified answers](../docs/decisions/qualified-answers-over-contributions.md) and [inquiry acceptance](../docs/decisions/inquiry-establishment-and-answer-acceptance.md) | Reconcile names, restricted production, selection and status snapshots with method-specific answers, exact access, attempt fulfillment and terminal content-only retention. |
| [Book map](../docs/decisions/book-map-and-qualified-access.md), [organizing investigations](../docs/decisions/book-organizing-investigations.md) and [focused work](../docs/decisions/focused-book-organization.md) | Map roles and tag dependencies. Revise earlier-answer exposure and publication timing. Keep object identity, permissions, assessment coverage and working discovery routes. |
| [Audience and Domain](../docs/decisions/investigation-audience-and-domain.md#investigation-discovery) | Check the discovery examples against the distinction between finding a question and acquiring its answers. Apply existing access restrictions to definitions, inventories, new cause paths and disclosures. Preserve independent acquisition of architectural findings from mixed contributions. |

Map actual supersessions in both directions at drafting. Identify gaps
between adopted requirements and the existing [contribution implementation](../docs/architecture/contributions.md)
and link each to reconciliation and verification. Until implemented, do
not claim protected mechanical attributes, catalogue coverage or the new
warning semantics. Preserve earlier method guarantees, access restrictions
and immutable captures throughout. Review affected identity methods, agent
schemas, fixtures, evidence tools, answer construction, exports, displays
and operational reports together. In particular, [exports answer construction](../src/lib/exports/content.ts)
currently selects by identification and topic roles. Preserve the discovery
method's own naming finding and exact export finding when moving to reserved
keys, including historical standing and support.

<a id="review"></a>
## 6. Proposal review outcome

Carry the following choices into the draft package.

1. Compute the [attribute catalogue](#discovery) on demand and track
   visible establishment events. Evaluate the [breadth of warnings](#warning-breadth)
   and the cost of discovery before planning recursive execution.
2. Retain [compatible cross-attribute supersession](#amendment) with
   authority checked on both sides. No reviewed workflow required a
   general permission to supersede across collections. Protect the
   [mechanical method's account](#mechanical) and allow separate
   interpretations with independently discoverable definitions.
3. Let the contract determine [delivery roles](#dependencies) throughout
   the investigation. Keep actual receipt, exact selection and sensitivity
   to change distinct, including when an answer assesses an arrangement.
4. Fix supporting inputs at [publication](#basis). Apply [knowledge of
   accepted changes](#timing) prospectively on direct routes. Preserve
   indirect causes through affected judgments.

Return consequential changes to the broader RECONSIDER discussion. After
implementation, use the observed discovery and warning behavior to revisit
single-maintainer authority, initial supply, Mechanism, Book function,
evidence eligibility and advisory handling. The order of that work and
recursive reassessment remains open. Keep confirmation, support renewal,
cause clearing, scheduling, budget coordination and PAGE outside this plan.
