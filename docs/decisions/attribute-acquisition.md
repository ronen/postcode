# Attribute discovery and qualified acquisition

Status: partially superseded
Decided: 2026-12-17
Arising from: [Information model and dependency tracking](../plans/information-model.md)
Scope: attribute catalogue, value and history selection, name resolution and delivery roles
Superseded in part:

- [Selecting values and history](#selecting-values-and-history), only the example of Book Survey supplying an Architectural Survey answer, by [Discovery and placement](independent-architectural-authorship.md#discovery).

- [Attribute catalogue](#attribute-catalogue), automatic supporting acquisition of the catalogue and withholding the maintainer, by [Evidence and guidance in investigations](evidence-and-guidance.md#inventories).
- [Selecting values and history](#selecting-values-and-history), value and historical selection without assessment context or standing metadata on history inventories, by [Evidence and guidance in investigations](evidence-and-guidance.md#assessment-selection).
- [Selecting values and history](#selecting-values-and-history), shared relationship lookup, supplied focus answers and the effect of endpoint and tag discovery, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).
- [Name lookup](#name-lookup), independently standing names for a single concern, by [Maintenance of attributes and answers](retained-attribute-maintenance.md#data).
- [Delivery roles](#delivery-roles) and [Agent vocabulary](#agent-vocabulary), a single delivery classification, automatic support through additional context, discovery and metadata, and deferral of eligibility checks, by [Evidence and guidance in investigations](evidence-and-guidance.md#acquisition-roles).
- [Delivery roles](#delivery-roles), the four Book startup contracts, including the originating need and exact selections for Page Situation, by [Maintenance of Book organization](book-organization-maintenance.md#book-startup).

Supersedes:

- [Acquisition, baseline context and discovery](association-organization-and-exposure.md#acquisition-baseline-context-and-discovery), the Entity baseline, identification and topic scopes, by [Attribute catalogue](#attribute-catalogue) and [Selecting values and history](#selecting-values-and-history).
- [Exact prior information as a subject](qualified-answers-over-contributions.md#exact-prior-information-as-a-subject) and [Acquisition, baseline context and discovery](association-organization-and-exposure.md#acquisition-baseline-context-and-discovery), only the dependency effect of supplying the selected subject and its necessary context, by [Delivery roles](#delivery-roles). Preserve exact subject identity and substantive delivery.
- [page-situation](book-organizing-investigations.md#page-situation), only the dependency effect of supplying the specified answer material, by [Delivery roles](#delivery-roles). Preserve the originating inquiry, organizing need and exact collection.
- [Identified things and inquiry results](common-analysis-contributions.md#identified-things-and-inquiry-results) and [Lens answers and engine selection](qualified-answers-over-contributions.md#lens-answers-and-engine-selection), the general identification population, by [Name lookup](#name-lookup). Method selection and historical access remain.
- [Architectural Survey](focused-book-organization.md#architectural-survey), only the existing Entity inventory forms, by [Selecting values and history](#selecting-values-and-history). The investigation need not locate every use of its account.
- [Shared organizing guidance and startup context](book-organizing-investigations.md#shared-guidance-and-startup-context) and [Independent execution and access](focused-book-organization.md#independent-execution-and-access), only the dependency effect of startup material supplied for review or examination, by [Delivery roles](#delivery-roles).

## Context

A producer needs to recognize the subject, find unfamiliar information and
choose which qualified accounts to inspect. Delivering every identification
automatically gives neither a good inventory of other questions nor control
over the cost of reading alternatives. Distinguish finding an attribute,
receiving information and establishing [dependencies](publication-dependencies.md).
Keep the [qualified acquisition obligations](association-organization-and-exposure.md#acquisition-baseline-context-and-discovery)
for exact selections, substantive context, grounds and further acquisition.

## Decisions

### Attribute catalogue

Offer an on-demand mechanical **attribute catalogue** for each accessible
[informand](attributes-and-entries.md#informands-and-definitions). For every
subject Entity, also when the contract supplies an Entity as additional
context, supply structural information and acquire its visible attribute
catalogue as support, even when empty. A bare referent, native identity
mapping or name match alone does not trigger this baseline. Keep the
typed identity and defining context of book-object subjects and the
substantive baseline of exact selected-content investigations.

Expose visible attribute locators, types and fixed definitions including
label, description, data restrictions and establishment provenance. Allow
compact metadata with exact access to the rest. Keep values, counts, standing
and warnings out of fixed definitions. Do not advertise a maintainer in
the attribute catalogue. Establishment provenance conveys no maintenance
authority. A reader of the attribute catalogue alone can miss a change
to a name or another existing value. Instruct investigators to inspect
definitions, acquire relevant values and qualifications, reuse a matching
question and describe genuinely new attributes so others can find them.

Compute from accepted Session state. Record scope, visibility, captured
position, coverage and what was delivered. A new request sees the latest
visible population. Continue an earlier bounded listing against its captured
population. Disclose bounds, omissions and how to continue. Preserve the
whole requested scope even for partial delivery. Never equate inaccessibility
or missing context with an established empty result.

Use the caller's resolved Domain and access rights. Hide Book definitions,
labels, grounds and restricted details from Architecture readers. Preserve
truthful scope and producer provenance without revealing hidden information.
Never reuse a broader listing for narrower access. Apply the same checks
to direct keys, continuation, names, history, notices and mixed contributions.

Record visible establishment events immediately, even for empty attributes.
A later listing creates no second event. Changing an existing value or
withdrawing its last entry leaves the definition listed. This supports
sensitivity to a first match without maintaining a separate inquiry or
waiting for another lookup. If offered as a registered investigation,
declare agent-facing Audience and derive Domain before execution from the
authorized subject and visibility contract. A future retained listing
would have to preserve the originating event and dependent paths.

**Why acquire the attribute catalogue as support?** An investigator who
finds no account of runtime registrations may pursue a different line of
inquiry. Treating the listing as guidance alone would miss the later
appearance of precisely that account. Accept that unrelated establishments
can also trigger warnings. Supplying every value at startup would add
delivery cost and dependencies on revisions within every attribute.

A retained inquiry could record successive listings, but would also require
a rule for when to refresh them. The host already knows the visible
membership at each position and which publication changed it. Direct
tracking gives the first empty listing the same protection as later ones.

### Selecting values and history

| Acquisition | Scope when used as support |
| --- | --- |
| Attribute catalogue | Visible definitions, independent of entries |
| Exact key, including a reserved method key | Its value under the attribute's type, even if empty |
| One entry, grounds or excerpt through it | The exact use and its type-specific sensitivity |
| All visible values on an informand | Attribute catalogue plus every visible value, including empty ones |
| Current address inventory | Same scope as the corresponding standing values, even when only addresses fit |
| All-history address inventory | New entry addresses in scope. Withdrawal leaves membership intact |
| Exact item or explicit referent navigation | The content actually acquired with its typed references, or handles alone. No subscription to future referent matches |

An inventory supplies only what it actually delivers. Preserve exact
entry, item, component, declaration and metadata access. Preserve access
to the owner, alternatives, required dependencies, applicable status and
qualified history. When context is bounded, distinguish available handles,
unavailable material and omitted content. Missing required disclosure is
a delivery defect. Inspecting one item need not fetch its owner's siblings.

Map general Entity standing listings to all visible values, result scopes
to the answers attribute and book roles to the corresponding attributes.
Preserve [book discovery](book-map-and-qualified-access.md#map-access)
including nodes by tag and relationship objects by endpoint or pair.
Discovering a relationship identity does not supply its operative assertions.
Keep registration scopes distinct from answer scopes. Under
[question discovery](investigation-audience-and-domain.md#investigation-discovery),
a newly registered unanswered inquiry changes the former. A later answer
changes the latter. Discover an Organizing Focus or Architectural Survey
under its own contract even when a Book Survey supplied the answer.
When current designation justifies a destination, acquire the relevant
qualified designation and current-answer scope.

A standing inventory can guide selection even when no bodies are opened.
Ignoring unread entries would miss a withdrawal that changes the available
choices. Applying the same rule to a historical address list would report
a membership change even though every address is still there.

### Name lookup

Use `name` as a recognized label convention. Match exactly, including case.
Across every visible attribute with this label, index only entries whose
data contract supplies structured name text and its origin. Require
[predefined naming attributes](attributes-and-entries.md#method-authority)
to use this label and supply that data for every actual name. Explicit
anonymity and generated navigation handles yield no name match. Other valid
data may use the label. Never extract searchable names from arbitrary
prose or definition text. No other label has mechanical lookup semantics.
The key and definition distinguish the questions. The label confers no
structural privilege or production authority.

A discovery method records `breaker`. Architectural names “Circuit Breaker”
and “Recovery Controller” share one dynamic concern. Operations staff use
“Request Guard” under a different concern. All three attributes can bear
the label `name`. Lookup finds all four names. An additional architectural
alternative affects a reader of the first architectural name. A change to
operations terminology alone has no such route.

Offer standing-only and historical matching. Preserve every match's Entity,
entry, origin, qualification and standing, including several matches per
Entity. Preserve population coverage, ambiguity across Entities, exact
disambiguation and access to current descriptions. Keep the application
resolver's historical inclusion. A displaced name can locate its Entity
without implying currency, renaming, correspondence or preference. Identity
survives the last withdrawal.

Keep language names, assigned names, generated navigation handles and
explicit anonymity distinguishable. Keep module and group resolution,
method-specific selection, deterministic handles and exact Session access
independently of the convention. Inspection can expose qualified alternatives.
State-model bearers remain identifiable without a standing name.

A single reserved naming attribute would group architectural names and
operations terminology into one concern. A dedicated data type alone would
also index a structured name used for some other purpose. Requiring both
the exact label and eligible data lets producers describe independent naming
questions while making lookup predictable. A spelling variant can still
be discovered in the attribute catalogue but will miss this index.

### Delivery roles

The host determines and communicates each role under the investigation
contract at startup and on demand. Default ordinary acquisition to support.
Preserve each receipt's exact position, route, selection, qualifications,
grounds, coverage, omissions, standing and notices. A transport response
may contain several roles. Never infer a role from later revision behavior.

| Role | Use and dependency |
| --- | --- |
| Supporting acquisition | Includes exploratory input. Apply [selection and change](publication-dependencies.md#selection-and-change) even if the recipient later considers it irrelevant. |
| Historical review | Records how the earlier judgment was made and guides review. Receipt alone creates no supporting dependency. |
| Fixed object of examination | Preserves what the question examines. Its displacement or changed producing context alone does not change the question or flag the examination. |

Apply these rules to the supported investigations. A structural identity,
scope identifier or task instruction alone supplies no retained judgment.
The table classifies what the host delivers in each role.

| Operation | Subject, parameters and startup material |
| --- | --- |
| `clarification`, `decomposition`, `examination`, `examine-content` | The exact selected content, component, designation or whole investigram is the fixed object of examination. |
| `functionality`, `state-behavior`, `architectural-survey` | For each subject Entity supply structural information and acquire its attribute catalogue as support. A configured project identifies scope. Acquired project information is support. |
| `page-situation` | The originating PageNode, its inquiry and the stated need identify the task. The exact answers or selections in `answers` are fixed objects of examination. Current survey coverage, vocabulary, map information and discovery scopes are support. |
| `book-survey` | The configured project identifies scope. Orientation, current vocabulary, map information and discovery scopes are support. |
| `organizing-focus` | The established inquiry identifies the task. Previous briefs, answers and their assessed arrangements are historical review. Separately acquired current map information is support. |
| `node-characterization` | The subject node and its underlying inquiry identify the task. Previous assessments are historical review. The current standing-address inventory and current node entries supplied at startup are support. |
| All operations | Prior answers of the inquiry being revisited, their review inventory and the arrangement under review are historical review. Preserve conflicting briefs and recovery after displacement. Additional input context, option metadata, ordinary evidence and separate current-answer acquisitions are support. Apply the Entity baseline to Entities supplied as additional context. |

The fixed-object role extends to the information supplied specifically to
identify and interpret the selection. For a component this includes its
enclosing item. Preserve the originating question, owner context, provenance,
qualifications, standing and displacement information. When Page Situation
receives a selection within an answer, include the outer designation and
intermediate entries that establish the route to it. Keep the selection
exact. Delivering the necessary context separately or in a larger response
must not change the dependencies of the examination.

For example, a Page Situation recommendation about A and B still answers
that question after A is superseded. A request about A₂ and B is a different
question. If the organizer also acquired the inquiry's current answers as
support, the replacement can reach the recommendation through that route.
Preserve both roles even when the host shares one response for identical
selections. An exact address or inclusion in request identity alone grants
no exemption.

The contract fixes the review or examination population independently of
startup size. Retrieving a fifth prior answer omitted at startup or a
member of the arrangement under review for that purpose preserves the role.
An agent cannot enlarge the population by following references or labelling
an ordinary request as review. Record a separate supporting acquisition,
even of the very same entry, with its normal effects. Selecting that entry
as a current member establishes a reference dependency independently of
either delivery.

Historical material can document past reasoning. It cannot substantiate
the described findings or their present validity. Acquire a cited source
separately to use it as support. Distinguish historical references from
supporting citations in guidance and check roles where the contract
identifies them. Preserve instructions to inspect complete targets, grounds,
qualification and required support before revision and understand the
question before redesignation. The host validates structure and truthful
delivery. This introduces no general test of semantic understanding or
evidence eligibility.

**Why assign roles in the host?** Counting every delivery as support would
make a reviewer depend on the very conclusions it must check. It would also
make dependencies vary with how the host packages an exact selection.
Letting an agent choose the role would allow it to avoid a dependency on
ordinary evidence. The contract gives the host a checkable boundary at the
cost of distinguishing multiple purposes for the same material.

### Agent vocabulary

Use *entry* for the qualified use in agent guidance, tool operations,
parameters, submissions, replies, notices and repair messages. Distinguish
the declaration and its address. Say *attribute catalogue* in full to avoid
confusion with the content-type or Lens catalogue. Use *concern* for the
question judgments address. Name fields and operations for [causes and
warnings](publication-dependencies.md#status-and-disclosure) according to
what they convey. In particular replace `concerns` on qualified owners
and `restricted-concerns` in notices. A restricted warning conveys no
exact cause identity. Keeping the old vocabulary in tools would require
agents to distinguish two meanings of “concern” within one exchange.
Update the protocol and its consumers together. Internal names are
implementation choices. Keep the attribute catalogue distinct from the
ledger's content-type catalogue.

## Adoption and conformance

Current startup selects standing identifications. Agent requests still use
association roles and topics, name matching relies on identification, and
delivery records lack these purpose distinctions. The [acquisition
milestone](../plans/information-model.md#discover-and-deliver) reconciles
the host, agents and application. Preserve current qualified access and
disclose actual coverage until each route is verified. Never assume earlier
deliveries were historical review, infer complete coverage or broaden
Domain access during transition.
