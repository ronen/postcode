# Capability reference

This describes supported internal application behavior, not architectural priority
or a public API promise. The [application specification](app-specification.md)
governs intended behavior. The [application entry](architecture/README.md#application-entry)
returns complete qualified content; [CLI access](cli-reference.md) is authentication
and help only. There is currently no human investigation interface.

## Common contribution capabilities

Mechanical module, symbol, export, dependency and organization findings use the
common contribution ledger. Agentic accounts retain owned items, associations,
result designations and actual producer inputs. Each inquiry maintains its own
answer and assigned attributes. One concern has at most one standing
entry. A collection can have several. Exact retained answers preserve
their captured support, qualifications and status. A standing answer
may still have unsettled support. Settlement describes outstanding
work, without certifying the interpretation.

Agents can publish independent accounts of a module. Only a mechanical
maintainer can change its predefined judgments. Reusing its data in
another account leaves the mechanical answer unchanged. The [host acceptance rules](architecture/contributions.md#identities)
require an exact attribute key or an explicit local definition. Matching
labels can describe different questions. Each distinct Entity supplies a
page of visible definitions at startup. The pages share space, so a
nonempty catalogue can initially show only its total and a continuation.
The investigator can continue the captured listing, list entries for a
key and request selected content.

For example, a module can have both the provider’s `exports` concern and
an interpretation labelled “Exports” about runtime availability. Opening
the mechanical finding alone can miss the interpretation. Supporting use
of a concern depends on its current assessment, including an assessed
empty selection. A reader of one collection member needs a separate
route, such as a supporting inventory, to follow additions to the set.
Catalogue browsing ordinarily supplies guidance. Explicit supporting
catalogue acquisition makes a change in visible membership relevant.
The [trial observations](../records/validation/information-model/complete-system.md)
show where investigators looked and what they missed.

An outstanding advisory or a change to a supporting input can block use
of an earlier judgment. Confirmation with eligible support can renew a
consumer without executing it again. Fixed examination preserves an exact
earlier selection. Reading an address or a report does not supply its
referenced content. See [settlement and reassessment](architecture/contributions.md).

The internal `inspect` Lens accepts a retained Query result as an exact reference or a
typed `{ kind: 'result', result }` selection. The capture includes the defining
question, its designation history and the invocations with concluded productions.
Inspection distinguishes finding production from the policy maintaining its use.

<a id="book-foundation"></a>
## Book foundation

The application exposes `session.book` on the internal direct application
Session. Calls share Session serialization and unchanged-input/lifecycle checks.
They perform no inference. Their returned captures remain readable after Session
closure; further calls require a live valid Session.

| Operation | Result and boundary |
| --- | --- |
| `registerPage(request, selectedResult?)` | Registers or reuses a PageNode for a declared human-facing inquiry. A selected Query result must match the fixed request. The page can precede its answer and registers its characterization. |
| `inquiry(result, after?)` | Settlement, assessments, executions, attempts, reports and advice. An advisory ID can resume inside a publication. A numeric position also filters reports. |
| `inspect(object, history?)` | Identity, underlying node inquiry and qualified current uses with fixed support; `true` includes displaced uses. |
| `inventory(scope, history?)` | Exact book association addresses in the requested object/role scope, without acquiring their content. |
| `acquire({ item })` / `acquire({ association })` | Immutable exact content/use and qualified support, with standing captured at acquisition. |
| `discover(scope, options?)` | Questions by investigation, tag families and their members, node/tag identities, relationship endpoints/pairs, or nodes by tag. Pages retain their population, domain, bounds, exact references and continuation. |
| `map()` / `exactMap(id)` | Apply the `book-map` Lens to the configured project, or retrieve that exact earlier capture. Includes all PageNodes and eligible tags and relationships. Each referenced tag reports `hasCurrentDefinition` from its standing descriptions. Dependent assignments and relationship uses keep their own status. AccountNode paths are omitted. |

Discovery defaults to 100 entries and accepts limits from 1 to 1000. A continuation
reads the same captured population even after additions or withdrawals. Inventories,
object inspection and maps currently return their complete selected population in
one response. Ordering establishes no rank between qualified interpretations.
The book-map Lens is applied through `session.book.map()`, not the general
`session.execute` Lens dispatcher. These APIs create no producer exposure.

Captured investigation contracts specify audience and architecture/book domain,
including subject-derived domain for declared explanatory investigations. Retained
items and declarations retain their own acceptance classification. Architecture
investigators cannot acquire book content through exact selections, mixed owners,
support or metadata. Restricted owner qualification and change grounds are withheld
with explicit limitations while standing remains visible. Only the
maintaining inquiry can displace an entry. A Book investigator may
compare architectural judgments and identify exact items as referents.
Those references allow reverse discovery within the reader's Domain.
They create no supporting dependency or automatic warning by themselves.
Book advice cannot reach Architecture. A Book reader can qualify its own
judgment and request independent Architecture work on eligible subjects.

Architectural Survey assesses an unordered set of established Entities
or the configured project. Organizing Focus maintains an explicitly
registered brief and its tag definitions. Node Characterization maintains
the description, label, assignments and relationships for one PageNode
or AccountNode. Each investigator publishes its own answer and resulting
values in one complete assessment. A fresh execution reviews all prior
responsibilities and outstanding advice. Public follow-up execution
refuses agent-facing account operations. See the
[Book architecture](architecture/book-organization.md).

<a id="direct-book-organizing"></a>
## Direct book organizing

| Request | Scope |
| --- | --- |
| `{ kind: 'global-book-survey', fresh? }` | Exploration across the configured project. |
| `{ kind: 'local-book-survey', node, fresh? }` | Exploration around one existing PageNode or AccountNode, including before the node has an answer or any global survey runs. |

Both surveys report coverage, limitations, unresolved leads and a stopping
reason. They can register questions, establish nodes and briefs and request
independent Architectural Survey, Organizing Focus and Node Characterization
work. A characterization can request Local Book Survey. A waiting caller
receives an operational report and must acquire the actual qualified
judgments separately. A nested fresh request applies only to the target.
Independent registrations, reports, advice and completed work can survive
interruption even when the survey publishes no coverage. Progress reports
use `book-survey` and guide later investigation.

Application assembly injects the human-facing destination repertoire and its
implementation bindings before Session opening. Organizers may create new
human-facing inquiries and pages only from that repertoire, and may reuse existing map pages outside
it. An unplaced inquiry is insufficient to create an outside-repertoire PageNode.
Registration never executes an inquiry. The default repertoire is empty; choosing
substantive destination investigations and composing pages remain later work.
A stub binding reports its question and arguments and explicitly claims no
substantive explanation.

Ordinary requests can reuse retained outcomes; `fresh: true` requests another
investigation of the same inquiry. Exact `present` access preserves the selected
answer and its status without re-running an organizer.

Each survey allows 480 seconds, 32 model exchanges, 128 tool requests
and 2,000,000 canonical exchange characters by default. The
[shared allowance](architecture/contributions.md#request-coordination) covers
the request including nested work, even if only the caller executes.
Automatic settlement, persistence and page composition remain future work.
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
| `state-behavior` | Qualified statelessness or a state model with the required diagram | One module |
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
