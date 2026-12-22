# Capability reference

This describes supported internal application behavior, not architectural priority
or a public API promise. The [application specification](app-specification.md)
governs intended behavior. The [application entry](architecture/README.md#application-entry)
returns complete qualified content; [CLI access](cli-reference.md) is authentication
and help only. There is currently no human investigation interface.

## Common contribution capabilities

Mechanical module, symbol, export, dependency and organization findings use the
common contribution ledger. Agentic accounts retain owned items, associations,
result designations and actual producer inputs. Fresh selections show displacement,
inconsistency and reconsideration causes; exact retained answers preserve their
captured support and status. Interpretations remain qualified accounts, not established
program truth. Reconsideration identifies changes to received information, not error.

Agents can add independent accounts of a module and report inconsistencies
with mechanical findings. They cannot supersede or withdraw a method's
predefined entry. Reusing its data in another account leaves the mechanical
answer unchanged. The [host acceptance rules](architecture/contributions.md#identities)
require an exact attribute key or an explicit local definition. Matching
labels can describe different questions. Each distinct Entity supplies a
page of visible definitions at startup. The pages share space, so a
nonempty catalogue can initially show only its total and a continuation.
The investigator can continue the captured listing, list entries for a
key and request selected content.

For example, a module can have both the provider’s `exports` concern and
an interpretation labelled “Exports” about runtime availability. Opening
the mechanical finding alone can miss the interpretation. Supporting use
of a concern follows changes to its standing alternatives, including
unread ones. A reader of one independent collection entry needs a separate
route, such as the assignment inventory, to follow additions to the set.
The [trial observations](../records/validation/information-model/complete-system.md)
show where investigators looked and what they missed.

A later change can reach an answer through an earlier judgment’s supporting
inputs up to publication. Historical review, fixed examination and bare
literal text have different effects from acquiring an entry as support.
A warning leaves standing and ordinary reuse intact. An already affected
input may warrant inspection even if its reader has no new warning.

The internal `inspect` Lens accepts a retained Query result as an exact reference or a
typed `{ kind: 'result', result }` selection. The capture includes the defining
question, its designation history and the invocations with concluded productions.
A supplied answer retains the authorship of its actual producer.

<a id="book-foundation"></a>
## Book foundation

The application exposes `session.book` on the internal direct application
Session. Calls share Session serialization and unchanged-input/lifecycle checks.
They perform no inference. Their returned captures remain readable after Session
closure; further calls require a live valid Session.

| Operation | Result and boundary |
| --- | --- |
| `registerPage(request, selectedResult?)` | Registers or reuses a PageNode for a declared human-facing inquiry. A selected Query result must match the fixed request. An operation requiring a first answer must already have been established with that answer. |
| `establishRelationship([a, b])` | New fixed-endpoint relationship identity between distinct existing nodes. Multiple targets for the same pair are allowed; an empty target asserts no relationship. |
| `inspect(object, history?)` | Identity, underlying node inquiry and qualified current uses with fixed support; `true` includes displaced uses. |
| `inventory(scope, history?)` | Exact book association addresses in the requested object/role scope, without acquiring their content. |
| `acquire({ item })` / `acquire({ association })` | Immutable exact content/use and qualified support, with standing captured at acquisition. |
| `discover(scope, options?)` | Questions by investigation, node/tag identities, relationship endpoints/pairs, or nodes by tag. Pages retain their population, domain, bounds, exact references and continuation. |
| `map()` / `exactMap(id)` | Apply the `book-map` Lens to the configured project, or retrieve that exact earlier capture. Includes all PageNodes and eligible tags and relationships. Each referenced tag reports `hasCurrentDefinition` from its standing descriptions. Dependent assignments and relationship uses keep their own status. AccountNode paths are omitted. |

Discovery defaults to 100 entries and accepts limits from 1 to 1000. A continuation
reads the same captured population even after additions or withdrawals. Inventories,
object inspection and maps currently return their complete selected population in
one response. Qualified alternatives remain distinct; ordering establishes no rank.
The book-map Lens is applied through `session.book.map()`, not the general
`session.execute` Lens dispatcher. These APIs create no producer exposure.

Captured investigation contracts specify audience and architecture/book domain,
including subject-derived domain for declared explanatory investigations. Retained
items and declarations retain their own acceptance classification. Architecture
investigators cannot acquire book content through exact selections, mixed owners,
support or metadata. Restricted owner qualification and change grounds are withheld
with explicit limitations while standing remains visible. Architectural uses can be
displaced only by Architecture producers. A Book inconsistency report can
compare two architectural designations without changing standing or creating
a warning. An Architecture reader sees only that metadata was withheld.
Restricted transitive warnings
are disclosed during production without exposing or marking the hidden change as known.
Book investigators may
acquire architectural material. Client book access is inspection, not investigator
evidence delivery.

The internal evaluator runs three agent-facing account investigations without a
survey prerequisite. Architectural Survey accepts an unordered nonempty set of
architectural subjects. Organizing Focus requires explicit establishment with a
first answer carrying its title, brief and rationale. Node Characterization
assesses one PageNode or AccountNode. Both focused answers select the exact map
uses assessed and state any unapplied recommendations separately. Direct focused
executions publish the assessment and its map changes together. Their accounts
remain accessible with their qualifications and producing history.

Hosted organizing contributions support declaration-driven inquiry registration,
book discovery/acquisition, tags/nodes/relationships, account designation and atomic
interim submissions. Accepted interim work survives a later failure or interruption
with its actual shared production history; it does not imply final fulfillment.
Later notices cannot clear concerns on an earlier accepted submission. Exceptional
termination retains its actual reason and is not a reusable investigation failure.
Public follow-up execution explicitly refuses agent-facing account operations.
The focused validation runner is `scripts/book-organization/run-account-trial.mjs`.
Direct organizing operations and captured repertoire bindings are implemented.
Controlled tests and bounded live trials do not establish organizing usefulness
or explanation adequacy on arbitrary projects.
See [implemented book architecture](architecture/book-organization.md).

<a id="direct-book-organizing"></a>
## Direct book organizing

| Request | Meaning and boundary |
| --- | --- |
| `{ kind: 'book-survey', fresh? }` | One bounded, agent-facing, book-domain investigation of the configured project. Its designated answer reports coverage, limitations, unresolved leads and stopping reason; retained accounts and map changes are separate side effects. |
| `{ kind: 'page-situation', page, answers, need, fresh? }` | Targeted agent-facing, book-domain organizing help for an existing PageNode and exact answers of its inquiry. Returns qualified tag/destination/relationship suggestions, coverage and uncertainty; it cannot assign tags to the requesting page or recommend that page itself. |

Each `answers` member supplies a designation address and optionally an exact item
and component within it. Every member must belong to the page's inquiry; displaced
exact inputs remain valid. Collection order and duplicates do not change identity.
Changing the selected collection or the `need` changes the question. The entire
collection is delivered with its qualifications; a current alternative does not
silently replace an exact input.

Page-situation requires one current survey designation that individually fulfills
the coverage-answer contract, including limited coverage or interim coverage from
an attempt that later failed. Only survey productions may change survey-result
designations. An unmet gate returns `prerequisite-not-met` before starting an agent;
it does not run a survey automatically. Mechanical book access and internal account
execution remain ungated. Session invalidation still ends further requests.

Both organizers can register an unanswered Architectural Survey, request
independent evaluation, acquire qualified findings and place the inquiry in
an AccountNode. Only Architecture producers may author or revise the
architectural account or introduce an Entity. Organizers can select several
established modules together and add Book attributes and entries on existing
Entities. Organizers can still supply both kinds of focused
Book answer. Associations and explicit referents allow discovery from a
relevant Entity even when the account spans several subjects and has no node.

The only nested target is Architectural Survey. Its separate conversation
receives the inquiry without a Book lead or page context. An ordinary nested
request may reuse a compatible outcome. Nested `fresh` applies only to the
target. The operational report identifies the result and outcome. Callers
acquire current answer addresses, qualified entries or partial items separately.
Each organizer request has a shared budget from admission, even on reuse
or when no nested call occurs. Each execution keeps its individual guards.
Shared exhaustion alone creates no reusable failure or automatic retry.

Application assembly injects the human-facing destination repertoire and its
implementation bindings before Session opening. Organizers may create new
human-facing inquiries and pages only from that repertoire, and may reuse existing map pages outside
it. An unplaced inquiry is insufficient to create an outside-repertoire PageNode.
Registration never executes an inquiry. The default repertoire is empty; choosing
substantive destination investigations and composing pages remain later work.
A stub binding reports its question and arguments and explicitly claims no
substantive explanation.

Host reporting includes accepted declaration operations/targets and registration
subjects, separately from the producer's change prose. Recommended destinations
include exact inquiry identities and captured current answer availability; an
answer's presence does not certify usefulness. A terminal coverage or fulfillment shortfall reports retained content and
unapplied declarations. A permitted limited answer or successful empty
recommendation can still meet its result contract.
Ordinary requests can reuse retained outcomes; `fresh: true` requests another
investigation of the same inquiry. Exact `present` access preserves the selected
answer and its status without re-running an organizer.

Default organizing bounds are 480 seconds, 32 model exchanges, 128 acquisitions and
2,000,000 canonical exchange characters. Reused/repeated acquisitions count toward
the bound; configured caller bounds override defaults. Startup gives compact,
qualified orientation and scoped vocabulary/rationale/survey access. These are
resource safeguards, not completeness or cost guarantees. No automatic
reconsideration execution, persistence or page composition is implemented.
See [trial invocation and output](book-organization-validation.md).

<a id="mechanical-exploration"></a>
## Mechanical exploration

Requests use `{ kind: 'lens', lens, designation }` with supported parameters and
optional expansion requirements. These names are internal Lens identities.

| Lens | Information requested | Scope and limits |
| --- | --- | --- |
| `modules` | Module inventory | Configured TypeScript population, including qualified external interfaces; not a whole-repository account. |
| `organization` | Project or repository group organization | A navigation scheme with qualified placement and artifact classification, not canonical architectural decomposition. |
| `inspect` | Selected module/group detail and associated retained accounts | Exact names/generated module handles may be missing or ambiguous; exact references identify retained subjects. |
| `dependency-structure` | Dependency structure and cycles | Recognition, ownership and resolution coverage remain explicit; external interiors remain opaque. |
| `dependency-children`, `dependency-parents` | Outgoing or incoming module dependencies | Direction concerns dependency relations, not universal containment. |

Exports, documentation, composition and group/dependency organization expansions
retain their own outcomes. Unavailable or incomplete information does not establish
an empty population. Recorded documentation remains an assertion. The internal
exports fixture Lens exercises a separate qualified export-surface contract; it is
not a public command or dynamically installed extension.

<a id="interpretive-investigation"></a>
## Interpretive investigation

| Lens | Meaning | Subject |
| --- | --- | --- |
| `summarize` | Terse qualified functional account | One module |
| `explain` | Clarify selected content | Exact retained contribution, item/component or designation |
| `decompose` | Finer selectable aspects without an exhaustive/disjoint partition claim | Exact retained content |
| `examine` | Deeper investigation, including limitations or contrary findings | Exact retained content |
| `state-behavior` | Qualified state-dependent behavior and declared diagram result | One module |
| `follow-up` | Execute an owner's retained proposed question | Exact contribution and `parameters: { option: key }` |

Supported exact selections use `designation: { kind: 'selection', subject }`.
Invalid, foreign or unsupported selections are refused before investigator invocation.
A diagram-contract failure does not erase valid account information. Qualified
follow-up preserves the earlier content actually supplied, provenance and delivery
limits; it does not accept arbitrary earlier Projections as general inputs.

Ordinary requests can reuse retained outcomes; `fresh: true` explicitly requests
another investigation. Completed failures/stops can be reused; communication or
configuration failures remain retryable. Attempt reporting stays separate from
selected answer meaning. Hosted work requires explicit route selection and
transmission enablement; [setup](hosted-investigation.md) describes credentials,
billing routes, disclosure and cancellation limits.

<a id="presentation-and-operational-facilities"></a>
## Exact access and operational facilities

`{ kind: 'present', target: answer.id }` retrieves an exact retained answer and its
fixed support without new selection, evaluation, acquisition or inference. It returns
content, not a rendered View. Unknown, foreign and unsupported retained targets
remain distinct refusals. Names and precise references share answer identity when
their settled subjects, question, parameters and support agree. Compact aliases and
`@`-prefixed reference syntax are removed; precise references belong to their Session.

Usage reporting is subjectless and performs no inference. Request attribution
separates prerequisites, investigator-triggered evidence, retained consumption and
new production. Availability of work/usage reports does not establish research
recording, navigation-origin history or complete captured-basis export.

Direct trial support arranges qualified explanations and SVG/text diagrams from
supplied content only. Each standalone diagram carries its alternative's interpretation
status and applicable owner limitations. Incompatible and unrendered alternatives
remain disclosed. Mechanical-family human Views, paging/terminal output, observation
sinks and feedback builders have retired. No replacement research facility is wired
to trials; see the [research-support gap](backlog.md#research-observation-and-feedback-after-cli-retirement).

The internal shared Presentation negotiation contract remains available for declared
consumers and useful expansion selection, with tests for compatibility and exact
support. It has lost its principal client; no production renderer was added to
justify retaining it. Its later separation is a design residual.

<a id="scope-of-this-reference"></a>
## Scope of this reference

The application is single-project, transient and in-process. Input invalidation,
interruption and close terminate further requests. Execution is cooperative, with
separate shutdown assessment; see [lifecycle](architecture/README.md#application-entry).
There is no GUI Workspace, persistence, general multi-Projection composition,
multi-state analysis or public transport. Other research Lens families remain
possibilities rather than delivered capabilities.
