# Book organization and account execution

This describes the retained foundation and M3 account execution of the approved
[plan](../plans/book-organization.md). The production book-survey and page-situation
operations remain for M4. The governing decisions are
[book objects and access](../decisions/book-map-and-qualified-access.md),
[classification and discovery](../decisions/investigation-audience-and-domain.md), and
[organizing investigations](../decisions/book-organizing-investigations.md).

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

Items, declarations and their grounds carry the acceptance domain independently of
their owning investigram. A book organizer may explicitly select an allowed
architectural output contract, with its own qualification. This preserves the actual
book producer and shared exposure without importing its book qualification as
architectural evidence. Permitted outputs must be fixed-domain agent-facing book-account
contracts; an explicit output designation or withdrawal must match the target inquiry's
operation. Entity associations remain common qualified uses of the architectural account
content and do not designate an answer to another inquiry. Architecture outputs cannot select book items as members,
support, dependencies or metadata input. Designations must be compatible with the
target inquiry. Supersessions and withdrawals must use the same acceptance domain as
every displaced use. An organizer revises architectural uses under its permitted
architectural account contract, with separate architectural qualification and grounds.
Atomic rejection occurs before committing identities or content.

`ProductionHandle` enforces domain access for exact items/components, uses and
declarations, whole investigrams, metadata, baselines, result inventories, book
objects, scoped discovery and notices. A mixed whole-investigram request is refused
without partial exposure. Selected architecture output from a book owner retains
actual producer attribution, omits book owner context and discloses the omission.
Restricted concerns can propagate through the shared production history of an
organizer's architectural account. Acquisition discloses bounded withheld counts.
Mid-production notices identify the affected previously acquired references, with
explicit bounds on that list, without revealing restricted change identities,
operations, grounds or content. Such notices do not make the hidden changes known;
they remain reconsideration causes. Unchanged bounded notices are not repeated;
discarding an undispatched notice also rolls back that suppression.
Referent discovery and association inventories report permitted handles, withheld
counts and incomplete coverage after filtering.

## Account execution and accepted submissions

Architectural Survey and Organizing Rationale are separate internal investigations
in the captured operation catalog. The former accepts unordered sets of established
Entities and/or the configured project; the latter accepts unordered book-object
sets. Both execute through the common evaluator and fresh-dialog boundary, without
a survey prerequisite or a new public application operation. Shared general
organizing principles guide investigation; architectural execution cannot acquire
the particular book's judgments.

Each account has a specialized content type and result contract. A summary and
explicit aspect lists address responsibilities/interactions/structural context or
decisions/grounds/alternatives, with uncertainties in both. Missing aspects remain
retainable but unfulfilled. Qualification, evidence and support use the common
contracts. The same checks assess organizer-produced designations and independent
execution; fulfillment establishes structure, not relevance or truth. A changed
rationale subject set creates another inquiry: replacement uses an addition and
grounded withdrawal, preserving the old designation's history.

Hosted tools expose captured question declarations, registration without execution,
scoped discovery, book acquisition and common contribution authoring. Registration
events identify the actual organizer production. Account investigators have no
organizer creation or registration authority. Explicit acceptance contracts name
investigations, not the result-contract identifiers used for fulfillment.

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
The shared production history remains conservative exposure for every output, but only changes
actually disclosed before that output's acceptance can suppress its reconsideration
causes. Later notices do not retroactively reconsider earlier work, even when notice
delivery and submission have the same ledger position. Inherited causes, association
content status and captured answer support use the same per-submission boundary.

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

## Identities and qualified attributes

The common ledger retains PageNodes and AccountNodes by Query-result identity,
BookMapTags, and relationship targets with two distinct fixed endpoints. Page
registration and relationship establishment are mechanical operations. Neither
contributes an organizing assertion. AccountNode and tag creation require a
declared organizing producer; a new tag also requires qualified descriptive content.
All submission-borne book objects require a book-domain organizing production.
Host mechanical registration/establishment remain the explicit non-producer routes.

Book object roles use the existing association machinery. `book-description`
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
of a delivered matching assignment causes removal. Endpoint lookup is deliberately
conservative: assertion acquisition is separately necessary to receive role/grounds
changes. Unrelated endpoints and renaming a tag do not change identity membership.
Current-only and all-history inventories preserve their different removal semantics.

Registration causes propagate through actual producer input, can be delivered as
exact notices, and are captured separately from change declarations in answer
support. Notices or disclosed concerns make that event known without delivering
replacement content. Identity bookkeeping, client reads and map construction create
no producer exposure. The existing status memo is invalidated by registration as
well as contribution acceptance.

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
are both PageNodes. Qualified assertions/alternatives remain separate. AccountNode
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
M4 adds organizers, survey gating and executable injected repertoire binding; M5 supplies
live semantic evaluation and readable trial maps. No current fixture or mechanical
map establishes useful survey or page-situation behavior. Discovery is paged;
association inventories, exact support and maps are eager. Retention and continuation
are Session-local; persistence and automatic reconsideration execution are absent.
