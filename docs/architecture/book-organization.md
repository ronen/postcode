# Book organization and account execution

This describes retained book organization, account execution and the direct organizing
operations implemented under the [book organization](../plans/book-organization.md)
and [focused book organization](../plans/focused-book-organization.md) plans.
The governing decisions are
[book objects and access](../decisions/book-map-and-qualified-access.md),
[classification and discovery](../decisions/investigation-audience-and-domain.md), and
[organizing investigations](../decisions/book-organizing-investigations.md), and
[survey-answer and existing-page authority](../decisions/book-organizing-authority.md).

## Captured contracts and acceptance

`contributions/investigations.ts` captures declarations before a Session opens:
audience, fixed or subject-derived domain, subject signature/cardinality, parameter
guidance, permitted result contracts and explicit organizing/output authority.
Unordered subject sets are deduplicated and sorted before inquiry identity is
allocated. Repeated requests share a Query result; fresh invocations do not create
another registered question. Performed-investigation inspection includes only inquiries
with a concluded production, including failed attempts; registration alone is excluded.
The pre-book application operations are human-facing and
architecture-domain. Mechanical contributions without an invocation retain the
architecture acceptance default. The standalone mechanism also preserves this
default for legacy controlled tests without a captured investigation catalog;
supported PageNode registration always requires a declared human-facing inquiry.
Application initialization captures the catalog before other ledger consumers;
subsequent attempts to supply different declarations fail explicitly.

Items, attribute definitions, declarations and grounds are checked against
the actual producing investigation's resolved Domain. A named output contract
must share that Domain and be authorized for the producer. A named designation
or withdrawal must also match the target inquiry's operation. Every displaced
use is checked. An invalid submission rejects the entire pool before identities
or content are committed, even alongside a valid independent producer.

Book Survey and Page Situation may register an unanswered Architectural
Survey, request its independent evaluation, acquire its qualified answers
and place its inquiry on the map. None of these permissions grants authorship.
Only an Architecture producer can supply or revise architectural findings
or [introduce an Entity](../decisions/entity-introduction-authority.md).
The organizer may group modules for investigation. The independent
investigator decides whether to identify a distinct mechanism.
Architecture cannot select Book members, support, dependencies or metadata.
Book producers can select architectural content for Book uses and contribute
Book-domain entries on Entities. Both organizers may still supply and revise
Organizing Focus and Node Characterization answers under the existing
same-submission coverage rules.

An Architectural Survey can associate one qualified account with relevant
Entities and identify explicit referents on its items. Either route lets a
later reader discover addresses without the inquiry identity or map placement.
Readers acquire entries and items separately. The nested execution report
does not deliver the findings or establish the current answer inventory.

`ProductionHandle` enforces domain access for exact items/components, uses and
declarations, whole investigrams, metadata, baselines, result inventories, book
objects, scoped discovery and notices. A mixed whole-investigram request is refused
without partial exposure. For historical mixed records, a selected architectural
output retains actual producer attribution and discloses the omission of Book
owner context.

Book readers can discover an explicit comparison by searching for
references to either target. An inclusive search on an entry follows
the selected members too. Architecture readers receive a count of
withheld Book matches. Recording the comparison leaves standing unchanged.
Both catalogues offer `references` as guidance. Until the coordinated
switch, only the maintained catalogue offers assessments, review
continuation, history, execution reports and advisories. There an
investigator can request reconsideration by addressing an advisory
to the maintainer.

Restricted causes on historical records can still
propagate through shared inputs. Acquisition discloses bounded withheld counts.
When the same permitted change has public and private routes, the
delivered cause includes the public routes and a count of withheld
routes. An exact notice with this count covers the restriction even
if only the private route survives after the notice.
Mid-production notices identify the affected previously acquired references, with
explicit bounds on that list, without revealing restricted change identities,
operations, grounds or content. Such notices do not make the hidden changes known;
they remain reconsideration causes. Unchanged bounded notices are not repeated;
discarding an undispatched notice also rolls back that suppression.
Referent discovery and association inventories report permitted handles, withheld
counts and incomplete coverage after filtering.

## Account execution and accepted submissions

Three agent-facing account investigations execute through the internal evaluator.
Architectural Survey uses an unordered set of established Entities and/or the
configured project. It acquires architecture-domain evidence. Organizing Focus
uses an explicitly established inquiry whose first answer supplies a title,
continuing brief and rationale. Node Characterization uses one PageNode or AccountNode.
Architectural Survey and Organizing Focus accounts are eligible for placement in
AccountNodes. A separate Node Characterization assesses that placement.

In the maintained catalogue the host adds the
[required standing brief](../decisions/book-organization-maintenance.md)
as a common member of every interpretation of a focus answer. The link
identifies the framing and supplies no independent evidence for the
rationale.

A focused designation selects the qualified assessment item and exact map
associations. Focus membership can include definitions, relationships and their
labels. A characterization selects descriptions, assignments and labels for its
node and descriptions, assertions and labels on relationships involving that node.
The producer explains the whole arrangement it assesses and records unapplied
recommendations separately. Either account can conclude that no map uses are
warranted. Omitting a use leaves its standing intact.

Direct execution acquires qualified prior answers with their standing and exposes
historical designations through an inventory. A focus interprets competing briefs
and explains refinements or unavailable context. If every answer has been displaced,
startup supplies up to four historical answers, keeping the original brief and
the most recent refinements. Startup requests up to three distinct entry members
from the selected focus answers for historical review. A node investigator
receives the current node inventory and up to three current entries as support.
It reports when more are available for exact acquisition. A separate supporting
read of an earlier answer can carry the effect of a member’s displacement
into the new assessment even when the investigator made the change.
A survey supplying an assessment shares its own supporting inputs through
publication. It acquires no automatic inputs from the direct assessment path. Focus can create
tags and relationships. Characterization can create relationships involving its
subject and revise its own node's assignments.
Both publish map changes together with a conforming assessment in a final
submission. A direct focused execution can add, supersede or withdraw answer
designations only on its own inquiry, including answers supplied by another
producer. Broad organizers can still supply focused answers as part of their
organizing work. [Interim answer revision authority](../decisions/focused-answer-revision-authority.md)

For Book Survey and Page Situation, each new or superseding map declaration
must appear by exact association address in a focused answer supplied in the
same submission. A focus covers tag definitions and labels. A characterization
covers descriptions, labels and assignments on its subject node. Either can
cover relationships, with a characterization limited to its subject’s incident
relationships. Several answers can assess one use. Each inherits the producing
organizer’s actual inputs and qualifications. Reusing an unchanged association
does not require a new answer.

Withdrawals and bare node or relationship registrations require no covering
answer. A missing assessment rejects all declarations and proposed identities
in that submission, including an otherwise valid withdrawal. Earlier accepted
submissions retain both the map changes and the associated answers. Page
Situation can characterize its requesting page and recommend tag changes while
its existing assignments stay in effect. [Organizer coverage](../decisions/focused-book-organization.md#answers-supplied-during-organizing-work)

Each assignment and each perspective in a broader-than assertion selects a tag
and one or more exact description associations on that tag. The common dependency
mechanism checks the target and role even for same-submission definitions. Later
withdrawal or supersession reaches uses and answers selecting them. Historical
selections remain available under their original qualifications.

Hosted tools expose registered inquiries, scoped discovery, qualified acquisition
and atomic contribution authoring. Acceptance receipts identify newly established
inquiries as well as map objects. Independent book accounts cannot register
other inquiries. [Focused investigation contracts](../decisions/focused-book-organization.md)

Only an agentic organizer may submit with continuation. Each submission is validated
atomically, returns exact accepted identities, and requires previously unused
investigram keys. Accepted work retains one actual producer and its continuing
input history. The ledger captures the running production on demand and freezes its
terminal history; earlier captured snapshots remain exact. Status memoization is
invalidated when that history gains or discards deliveries. Accepted submission
reports remain individually available, and their explicit returned answers remain
part of the attempt's answer selection.

Each submission records its delivery count as a knowledge boundary. The
handle rejects rollback below the latest accepted delivery boundary or removal of
program evidence retained at that acceptance, including report-only submissions.
Rollback to the accepted boundary remains available for undispatched later input.
Outputs share the producer's supporting inputs through their own
acceptance. A later read or notice cannot affect that earlier boundary.
An exact notice or the producer's own accepted change accounts for direct
effects only. The same change can still reach an output through a judgment
acquired before the change. Membership, producing context and captured
support retain this distinction.

Final acceptance, structural fulfillment and interim retention are separate. A
producer reporting an investigation failure after interim acceptance has an incomplete
outcome with failure details and retained submissions. Interruption, invalidation
and host defects instead retain their actual exceptional termination when registration
or accepted work needs attribution; these records are never reused as completed
investigation outcomes. Registration-only termination does not claim accepted work.
Cancellation prevents late acceptance;
undispatched acquisitions are rolled back. Replacement executions use fresh
conversations and inspect retained questions, answers and objects rather than
assuming an unacknowledged submission succeeded. No conversation reuse or grouped
multi-operation execution is introduced.

## Direct organizing operations

`session.execute({ kind: 'book-survey', fresh? })` runs one bounded adaptive
organizer for the configured project. `page-situation` accepts an existing `page`,
nonempty `answers` collection, identity-bearing `need` text and optional `fresh`.
Each answer is `{ designation: { investigram, declaration }, selection?:
{ item: { investigram, item }, component: string | null } }`. Whole designations
and selections within them retain their precise routes. Validation checks every
member against the page's inquiry, permits displaced designations, and rejects
unrelated items or nonexistent components. The collection is deduplicated and sorted
before identity allocation; selections arrive through qualified member acquisition.
For nested membership, startup supplies each use on a path from the exact outer
designation to the selected item, including intermediate qualifications, grounds
and standing. Unrelated branches remain references. The outer designation remains
request identity, and exposure records only the acquisitions actually delivered.
For a whole-designation input, startup traverses all nested uses and acquires each
use with its direct content, preserving distinct qualified routes and existing bounds.
Across the supplied answer collection, identical complete startup acquisition requests
share one delivery and work entry. The key includes the tool, route and options;
different uses or content options remain separate even for the same item. This does
not change outer answer identity or membership, or deduplicate later tool requests.
The derived selected context cannot override the supplied answer collection.

Before starting page-situation, the host requires any one standing book-survey
answer that fulfills `postcode/book-survey-coverage-answer@1`. Only book-survey
productions may add, supersede or withdraw designations on that result. A limited coverage
answer qualifies. Interim acceptance qualifies independently of subsequent failure;
failed fresh attempts do not withdraw earlier answers. Incidental objects and failure
reports do not qualify. An unmet gate returns `resolution.reason:
'prerequisite-not-met'` without starting either investigation. Opening the application
performs no inference. Both direct operations share ordinary Session exclusion,
attribution, cancellation, validity checks, answer capture and reuse.

`book-survey-coverage` content records coverage, limitations, unresolved leads and
stopping reason. `page-situation` content records complete/limited status, existing
tag suggestions with grounds, registered destinations, relationship references,
producer-reported changes, coverage, uncertainties and stopping reason. Empty arrays
can express a successful bounded search. Attempt failure and unmet designation requirements and absent
answers remain separate from these content claims. Application reporting supplies
exact host-observed declarations with their operations and targets (including resolved
targets for withdrawals), registrations with their subjects, and each recommended destination's
underlying inquiry and currently standing answer references. It does not equate a
prospective destination with an executed explanation. All qualified recommendations
remain attached to their exact answer designation and item.
An answer designation remains visible in accepted changes, distinguished by its result
target from declarations about map objects; its presence alone does not imply a map change.

Acceptance refuses page-situation additions, supersessions and withdrawals of the
requesting page's tag assignments. Suggested tags must exist, including objects
created in the same atomic submission. Other nodes can receive assignments.
The requesting page cannot also be a recommended destination, even when its inquiry
belongs to the supplied repertoire. Before atomic acceptance, every situation item
selected by a situation-result designation is checked against that result inquiry's
origin, including retained items and nested membership supplied by another producer.

Public follow-ups resolve a subject-derived investigation domain by the same rule
as invocation registration. Architectural subjects cannot acquire book context;
unsupported combinations return an `unsupported-subject` resolution before evaluation.

### Repertoire and startup

Application assembly supplies `ApplicationCatalog.repertoire`, a build-time array
of `{ operation, implementation: 'dialog' | 'stub' }`, with the operation declarations
in `operations`. Capture validates human-facing audience, signature, parameter
meaning/choices, result contracts and bindings before opening the project. The
organizer receives only the supplied destination declarations, with their meaning
and guidance, plus separate account registration, evaluation and output permissions.
New human-facing inquiry registration and submitted
PageNode creation enforce that selection boundary. Existing map PageNodes may be reused,
recommended or related outside the repertoire; an unplaced inquiry does not suffice.
Repeating registration of an existing outside-repertoire page reuses its inquiry and node. An originating
page may use another human-facing inquiry. The default repertoire is empty;
selecting the eventual application's substantive repertoire belongs to page composition.
The executable stub binding explicitly identifies itself and reports its question,
subjects, context and parameters without claiming an architectural investigation.

Startup uses the same qualified acquisition and exposure paths as requested tools.
A survey receives `orientation`: a small configured-module hierarchy, or a navigable
top level when there are more than twelve modules. `orientation(subject: group)`
and evidence continuations navigate the captured placement and containment records.
Unplaced modules remain available through module discovery. This obtains basic
mechanical discovery/placement but does not expand exports or dependency analysis.
Initial tag discovery selects up to twelve tags with a continuation, descriptions
are independently qualified, and rationale-question/prior-survey discovery supplies
routes to the retained accounts. Startup content has a 90,000-character aggregate
bound; withheld content is disclosed and is not recorded as producer knowledge.
Individual response bounds also apply. Initial exact page inputs remain explicit
and use the common response/whole-dialog bounds.

Both organizers share a [whole-request budget](contributions.md#request-coordination)
with their nested work, including on requests that ultimately make no nested
calls. The default individual organizer safeguards are eight minutes, 32 provider calls, 128
acquisitions and two million canonical exchange characters. Startup acquisitions,
repeated and reused tool requests consume these safeguards. Caller-supplied bounds
override defaults; the initiation report records the same bounds used by execution.
Normal stopping follows usefulness and diminishing value. A guard stop remains a
failed attempt with retained accepted submissions, not a successful empty search.

## Identities and qualified attributes

The common ledger retains PageNodes and AccountNodes by Query-result identity,
BookMapTags, and relationship targets with two distinct fixed endpoints. Page
registration and relationship establishment are mechanical operations. Neither
contributes an organizing assertion. Broad organizers can place eligible accounts and create tags. Organizing Focus can also create tags. Every new tag requires a qualified description in the same submission.
All submission-borne book objects require a permitted book-domain production.
Host mechanical registration/establishment remain the explicit non-producer routes.

Book object roles address predefined attributes. Map labels and descriptions
are separate concerns, including on relationships. A relationship has a third
concern for its operative assertion. Tag assignments form a collection on
each node. A tag’s description supplies its qualified definition. `book-description`
retains a name and meaning, `book-tag-assignment` is one independently revisable
assignment, and `book-relationship-assertion` retains type, direction, perspectives
and grounds together. Acceptance checks operative assertions against fixed endpoints.
Multiple targets for one pair and multiple independent assignments/assertions remain
distinct. Revision/withdrawal changes standing while exact content stays immutable.
An empty or fully withdrawn target remains discoverable and asserts no connection.

## Discovery and reconsideration

`DiscoveryIndex` captures typed populations for registered questions, node/tag
identities, relationship endpoint/pair scopes and nodes matching a tag. Lookup is
independent of the producer that first answered an inquiry. Query and object
registrations have exact event identities and retained-state positions. Continuation
is bound to the captured scope and domain, with an explicit offset, total and next
token. Content, tag meaning and relationship assertions require separate acquisition.

Deliveries record captured scope and position even for empty results. New matching
registrations and qualified tag assignments cause scoped reconsideration; withdrawal
of a matching assignment causes removal even on an unread page. Endpoint lookup is deliberately
conservative: assertion acquisition is separately necessary to receive role/grounds
changes. Unrelated endpoints and renaming a tag do not change identity membership.
Current-only and all-history inventories preserve their different removal semantics.

Registration causes propagate through actual producer input, can be delivered as
exact notices, and are captured separately from change declarations in answer
support. Exact notice accounts for a direct registration effect. Identity
bookkeeping, client reads and map construction create no producer exposure.
Both registration and contribution acceptance advance the status graph's
ledger position.

## Application access and map snapshots

`application/book.ts` provides the typed `BookAccess` facade exposed as
`session.book`. Its calls share the Session's operation exclusion, validity checks
and terminal lifecycle. It returns captured data, never a ledger/store handle or
resolver. Exact acquisition retains support at selection time; explicit current
inspection reselects standing/status and may return a different capture.

The `book-map` Lens is packaged as `session.book.map()` with fixed
`configured-project` subject and empty parameters. It selects every PageNode,
current assignments and answer references, tags referenced by those assignments or
included relationship perspectives, and fixed relationship targets whose endpoints
are both PageNodes. Each included tag inspection carries `hasCurrentDefinition`,
computed from its standing description associations at capture time. A tag can
retain a label and remain referenced after its last definition is withdrawn.
Its current inspection keeps the other qualified associations. The uses that
selected the withdrawn definition retain their exact dependency and any
membership causes. A new definition alternative can affect assignments
and relationship perspectives that selected a definition of that tag.
Selecting individual assignments does not acquire the collection. A direct
characterization also receives the node's standing inventory. A survey
that acquired the collection shares that input across answers in its
submission, even for another node. An earlier exact map preserves its own
definition status.
Qualified assertions/alternatives remain separate. AccountNode
paths are omitted without contraction into edges. Each projection records explicit
coverage, version, Session and a content-derived identity; `exactMap` retrieves the
same frozen capture after later mutations. Projection support contains captured
content and status, not callbacks into changing retained state.

Map inspection is a client operation. The program-evidence acquisition boundary has
no lookup route to these separately retained map captures. Known contribution-inspection
projections in the paired program store are also refused as evidence by record kind. Existing architecture investigations
also reject book-content subjects before execution. This is not a broad conformance
claim for older client APIs assigned to the separate retained-access audit.

## Verification and remaining work

`test/book-foundation.test.ts` uses controlled declared producers through common
acceptance and real dialog acquisition. `test/book-application.test.ts` exercises
the direct application lifecycle without inference. Run `npm run check` and
`npm test`; the [checkpoint evidence](../../records/validation/book-organization/m1-m2-foundation.md)
records the initial results and limitations. The [round-1 correction evidence](../../records/validation/book-organization/m1-m2-round-1-corrections.md)
supersedes its displacement and map-refusal claims and records the corrected boundaries.
The [foundation review disposition](../../records/reviews/book-organization/2026-11-29-m1-m2-foundation-disposition.md)
records all three rounds, the additional authority and notice corrections, and human acceptance of the foundation gate.

The hosted schema and production instructions expose the internal account and
organizing contribution capabilities. The focused account trial runner is
`scripts/book-organization/run-account-trial.mjs`; it uses the actual hosted
integration and a controlled organizer declaration, not a production book survey.
The [M3 validation](../../records/validation/book-organization/m3-accounts.md)
records automated checks, both live runs, readable account outputs, usage and the
remaining semantic concern about architectural supersession.
The [M3 round-1 corrections](../../records/validation/book-organization/m3-round-1-corrections.md)
record subsequent termination, per-submission knowledge and public follow-up fixes.
The [M4 validation](../../records/validation/book-organization/m4-organizing.md)
records direct-operation regressions and focused live survey/page-situation trials.
The [M5 integrated evaluation](../../records/validation/book-organization/m5-integrated.md)
adds fresh Cockatiel surveys, a real retained breaker answer, page-situation in a
fresh dialog, direct account execution and readable captured maps. The
[validation runner guide](../book-organization-validation.md) describes both runners,
finite request accounting and the explicit stub-bound representative repertoire.
The trial Presentation consumes supplied captures only; its exposed-field inventory
is evidence for human-output assessment, not automatic semantic certification.

The integrated trial exposed an answer-availability error in fresh survey prose.
Organizing guidance now requires checking the PageNode inquiry’s result designations
before claiming it is answered or unanswered; descriptions and relationships alone
do not establish availability. Guidance also explicitly permits justified relationships
involving the requesting page while still prohibiting its tag assignment. Organizers
receive guidance to discover existing focuses, inspect relevant qualified briefs,
preserve adequate prior accounts and explain substantive revisions. Before
finishing they check significant decisions for adequate retained rationale
and disclose unresolved gaps. An existing focus and qualified local grounds
can explain a routine use of an established tag. A node assessment explains
retained and applied choices in its grounds and reserves recommendations for
unapplied organizing changes. Discovery is paged;
association inventories, exact support and maps are eager. Retention and continuation
are Session-local; persistence and automatic reconsideration execution are absent.

The [focused integration report](../../records/validation/focused-book-organization/m6-integrated.md)
covers direct reassessment and broad organizer judgments, the missing-definition
page-map capture, and the handoff to reassessment and page composition.

The [independent survey trials](../../records/validation/nested-investigations/README.md)
trace acquisition, publication and cost across a shared request. A Book-only
registration affected organizing judgments. Separate Architecture work
could still affect earlier investigations through catalogues and current
inventories. The [controls](../../records/validation/nested-investigations/controls.md)
separate the effects of registration, investigation and publication.
