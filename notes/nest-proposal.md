# Independent architectural authorship and nested investigations

NEST · Planning proposal for independent review · 21 December 2026

A running Book Survey or Page Situation should be able to choose subjects,
request an Architectural Survey, examine its qualified answer and continue
organizing the book. The architectural investigator establishes the account
on its own evidence. The organizer decides what deserves a page and how
readers will find it.

This exploratory proposal covers the first capability after the
[information model](../docs/plans/information-model.md). It describes the
whole change under consideration. Adoption and implementation each require
separate human direction.

- [Why make this change now?](#purpose)
- [Lifecycle vocabulary and its revision inventory](#lifecycle)
- [Permissions and independent authorship](#authority)
- [Nested evaluation and acquisition](#evaluation)
- [Resources, stopping and attribution](#resources)
- [Workflows to preserve](#continuity)
- [Governing changes and transition](#governing)
- [Verification and questions for review](#verification)

<a id="purpose"></a>
## 1. Why make this change now?

Today an [organizer can author an Architectural Survey account](../docs/decisions/book-organizing-investigations.md#retaining-architectural-survey-accounts).
It must exclude editorial judgments from architectural grounds. But all
supporting acquisitions through publication, including exploration, can
affect what it publishes. Assigning a separate inquiry identity to the
account leaves the actual producer's inputs intact.

In the [Cockatiel comparison](../records/validation/survey-delegation/README.md),
Book Survey had discovered an empty set of Organizing Focus inquiries.
Registering a focus later gave its architectural account a cause for
reconsideration. An Architecture reader received a warning whose Book
details it could never inspect. An independently produced account and its
reader avoided that route. Changing disclosure alone would hide a real
dependency. Asking the organizer to choose which earlier inputs mattered
would weaken the adopted treatment of exploratory acquisition.

There was a cost. Delegation took 19 inference calls against 8 and used
93% more input tokens. Both evaluators preferred the independent account
for several architectural distinctions and the ordinary guide for finding
named mechanisms. The independent account also made a factual error about
cancellation. This was one pair on one project, using a disposable adapter
and an optional prose lead. No maintenance costs were measured.

The [initial Book assessments trial](../records/validation/initial-assessments/README.md)
also found repeated exploration, feedback between separate publications
and difficulty recovering large results when the focused Book work was
delegated. Organizing Focus currently requires a supplied first answer.
Retiring that supply would entail a new establishment contract and a way
to coordinate map changes with their covering assessments.

Keep that work together for later. Architectural Survey already has a
runnable subject-based contract. Give organizers its replacement workflow
at the same time as removing their architectural publication authority.
Invoking the survey after an organizer finishes would leave it unable to
act on what it learns.

### A running survey

1. Starting with an empty book, Book Survey sees several modules concerned
   with retries and cancellation. It requests Architectural Survey for that
   group of Entities. It sends no hypothesis, proposed page or prose lead.
2. The organizer waits. A separate conversation examines the subjects,
   checks captured evidence and publishes a qualified account. It can
   associate the account with relevant Entities for later discovery.
3. The organizer learns how the attempt ended. It requests the inquiry's
   current answers and examines the evidence and limitations it needs.
   The account suggests a useful cancellation comparison across otherwise
   separate mechanisms. The organizer can investigate further.
4. The organizer registers prospective human-facing destinations, places
   the account if useful, and supplies the relevant focused Book answers
   with its map judgments. It can publish an intermediate arrangement,
   request another account and revise its guide before finishing coverage.
5. Later, Page Situation can use the same mechanism for an existing page
   with an exact selection and an organizing need. It can request another
   look at the same subjects while leaving earlier answers available.

<a id="lifecycle"></a>
## 2. Lifecycle vocabulary and its revision inventory

Review this section separately as the proposed terminology decision.
The distinctions describe identity, work and outcomes. The permissions
and behavior proposed in §§3–6 require their own justification.

| Term | Meaning |
| --- | --- |
| Investigation | A reusable procedure for answering a kind of question. Its contract specifies its capabilities and classification rules. |
| Inquiry | A continuing identified application of an Investigation. It includes the informand retaining the inquiry's answers. |
| Request Evaluation | PostCode's attempt to obtain requested information through applicable analyses, reuse and executions, including subsidiary work. |
| Request Evaluation Outcome | What happened overall, including applicability, availability, materialization, resource use and reasons for stopping or failure. |
| Inquiry Execution | One run of an Investigation addressing an Inquiry. |
| Inquiry Execution Outcome | What happened in that run, distinct from the overall outcome, the standing of any answer and the truth of its claims. |

Use Evaluation and Execution in unambiguous contexts. An investigating
agent conducts a dialog. A producer supplies contributions for acceptance.
An execution can produce zero or more immutable investigrams. Earlier
accepted submissions can outlive an unsuccessful attempt.

Architectural Survey is an Investigation. Its application to a particular
unordered subject set identifies an Inquiry under the applicable contract.
Running it twice for that inquiry gives two Inquiry Executions. Reusing an
outcome adds none. Book Survey and a newly executed Architectural Survey
have different execution outcomes in one Request Evaluation. A Node
Characterization answer supplied by that Book Survey has a distinct
inquiry and shares the Book Survey execution's publication history.

### Identity and implementation mapping

Fold **Query result** into **Inquiry** conceptually. Preserve ordinary
identity by operation, effective subjects, parameters, selected context
and result requirements, including exact selections where applicable.
Preserve explicit establishment and identity reuse. Two Organizing Focus
inquiries with identical briefs can be distinct. Revising a brief preserves
the established inquiry.

An inquiry persists with an empty answers attribute. Each answer
designation is a qualified entry selecting exact material. Several can
stand together. Keep individual entry standing, displacement, grounds,
membership, original production and exact history. The inquiry, each
designation and a captured Projection remain distinct.

| Existing representation | How to read it |
| --- | --- |
| `QueryResult` | The continuing inquiry's stable identity. Its origin links to the defining request. |
| `Invocation` | A particular request context in the inquiry's history. Registration can precede execution. A fresh invocation can address the same inquiry. |
| `Production` | A record of producer work, deliveries, submissions and outcome. For a run addressing an inquiry it records that execution. A configuration failure can be recorded without opening an agent. Mechanical production can lack a registered inquiry. |
| Request reporting | Links the actual work, originating request, attempts, reuse and stops. It can account for refusal before execution without inventing a run. |

See the [retained types](../src/lib/contributions/model.ts) and
[attempt selection](../src/lib/contributions/evaluation.ts). Preserve
mechanical methods and their real producer boundaries. No additional
retained object is required by these names.

### Revision inventory by meaning

Use this list independently of the [behavioral revisions](#governing).
For each affected passage identify the intended meaning, any additional
change in behavior and any wording deliberately left for later. Follow
the applicable successor decisions through partial supersessions.

| Governing units to review | Terminology change and invariants |
| --- | --- |
| [Investigation and producer](../docs/core-concepts.md#investigator), [Production and execution](../docs/decisions/common-analysis-contributions.md#production-and-execution), [Book investigations](../docs/core-concepts.md#book-investigations) | Reconcile the existing inquiry and activity definitions. Use Investigation for the procedure, Inquiry for its identified application and Execution for a run. Preserve producer attribution and the meaning of Analysis content. |
| [Query result](../docs/core-concepts.md#query-result), [identified things and inquiry results](../docs/decisions/common-analysis-contributions.md#identified-things-and-inquiry-results), [establishment](../docs/decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment), [inquiry attributes](../docs/decisions/attributes-and-entries.md#inquiry-and-book-attributes) | Consolidate the continuing identity. Preserve explicit and ordinary registration, answer requirements, exact designations and invocation history. |
| [Book objects](../docs/architectural-constraints.md#book-objects-and-qualified-organization), [discovery](../docs/decisions/investigation-audience-and-domain.md#investigation-discovery), [audience and Domain](../docs/core-concepts.md#investigation-audience-and-domain), [Domain boundary](../docs/architectural-constraints.md#investigation-domain-boundary) | A node represents an inquiry. Discover inquiries by Investigation. Distinguish the contract's declaration from the particular inquiry's resolved Domain, and that inquiry from the producer of a supplied answer. |
| [Specification responsibilities](../docs/app-specification.md#application-architecture-and-extensibility), [Evaluation](../docs/core-concepts.md#evaluation), [Evaluation and failure](../docs/architectural-constraints.md#evaluation-and-failure), [attempt outcomes](../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning) | Locate each outcome at request or execution scope. Keep request resolution distinct even when resolution needs Evaluation. Preserve separate answer meaning, materialization, fulfillment and operational diagnostics. |
| [System initiation](../docs/app-specification.md#system-initiated-investigation), [core initiation](../docs/core-concepts.md#investigation-initiation), [attribution constraints](../docs/architectural-constraints.md#investigation-initiation-and-request-attribution), [attribution decision](../docs/decisions/research-question-driven-observation.md#investigation-attribution) | Name the work initiated, its trigger, authorizing parent and actual executions. Preserve request-scoped versus autonomous work and the reader's [investigation context](../docs/core-concepts.md#investigation-context). |

Apply these distinctions by meaning throughout the specification, concepts,
constraints and binding decisions. Preserve historical rationale through
scoped successor decisions. Record any surviving ambiguity as a known gap.
Retain existing code names and the `needs-reconsideration` status. Code and status renames and additional Execution Record history
for reassessment belong with later maintenance and advisory work.

<a id="authority"></a>
## 3. Permissions and independent authorship

Distinguish five permissions. Implementation chooses how to represent
and enforce them. No one permission implies the others.

| Action | Rule for Book Survey and Page Situation |
| --- | --- |
| Register | Register or reuse unanswered Architectural Survey inquiries directly or within organizing submissions. Preserve their identity and discovery without starting work. The supplied destination repertoire separately constrains new human-facing destinations. |
| Request execution | Request only Architectural Survey initially, subject to the execution repertoire, inquiry Domains and parent authorization. This includes requests satisfied by reuse. |
| Acquire | Obtain allowed qualified information from either Domain through ordinary access, including independently retained answers. |
| Place | Create or reuse an eligible AccountNode and make qualified Book judgments about it. Retention alone requires no placement. |
| Author or revise | Publish Book judgments within existing capabilities, including supplied focused Book answers and Book-domain attributes and entries on Entities. Only Architecture producers can publish Architecture judgments. |

The same [organizer output list](../src/lib/contributions/book-organizing.ts)
currently serves [registration and output classification](../src/lib/contributions/ledger.ts).
Removing architectural supply must preserve both forms of registration.
Separate authority checks apply even if one interaction requests several
actions. Registration creates no evidence for an interpretation. A new
registered architectural question remains visible in the applicable
Architecture discovery scope regardless of who registered it.

Architecture inquiries can acquire only Architecture information. Book
inquiries can acquire information in either Domain. Enforce this on
startup, tool responses, support, notices, diagnostic details and any
disclosed request path. Keep Book context out of the architectural
conversation even when the full operational report must identify the
organizer. Preserve truthful provenance and disclose restrictions without
revealing withheld details or recording them as acquired.

### Publication and revision

Enforce the actual producing inquiry's resolved Domain on each contribution.
Check independently acquirable content, Entity attribute establishment,
entries, answer designations, declaration grounds, supersessions and
withdrawals, including every displaced target. An explicit output contract
cannot confer cross-Domain authority. For mechanical production without a
registered inquiry the acceptance contract continues to supply the Domain.
Preserve designated method authority and narrower operation restrictions.

Apply the checks per producer even in one atomic pool. An organizer cannot
designate an Architecture answer by selecting an independent investigator's
item or withdraw one using an Architecture contract. A Book entry can
select permitted architectural material under its own contract. Preserve
the selected material's classification, provenance and qualifications.
Separate producers in the same pool keep separate inputs.

Reject an unauthorized submission atomically. No content-only retention
is available for that violation. Preserve bounded repair and the distinct
[partial-retention rules](../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)
for otherwise valid, authorized contract shortfalls. A rejected organizing
submission cannot undo an independently accepted architectural account.

Independence concerns authority and inputs. Organizers may still read
source, choose subjects, recognize a gap and explain why a destination
is useful. They can influence which questions get asked. The host cannot
certify architectural truth or the semantic adequacy of an account.

<a id="evaluation"></a>
## 4. Nested evaluation and acquisition

### Calling another investigation

Use one public Session request. A running investigator can ask the host
to evaluate an inquiry and wait for the outcome. The mechanism supports
further nesting. Initially expose only Book Survey and Page Situation
calling Architectural Survey. Keep account execution internal. Neither
a public follow-up nor registration of a destination opens a new route.

1. Validate the requested Investigation against the caller's supplied
   execution repertoire. Resolve the particular inquiry under its ordinary
   identity and subject rules. Architectural Survey takes a nonempty
   unordered set of established Entities and/or the configured project.
   Normalize order and duplicates. Supply no additional prose, placement
   guidance, Book material or conversation history.
2. Check the caller's and target's resolved Domains and the authorized
   purpose of the parent before dispatch **or reuse**. Architecture can
   request only Architecture. Book can request either Domain. Resolve
   subject-dependent Domains for the actual selection. Check permission
   to deliver information separately. Withholding the answer would still
   let an unauthorized execution change retained state.
3. Before looking for reusable work, refuse an ordinary or fresh request
   for any inquiry already on the active chain. Compare inquiry identity
   across fresh invocations. Report the path and reason subject to Domain
   disclosure. Refusal starts no execution. Completed siblings leave the
   chain and can be requested again.
4. Reuse an eligible outcome or run the requested investigation under
   its own contract, authority, initial context and acquisition history.
   A new agentic run gets a fresh conversation. Suspend the caller while
   the host evaluates the request. Keep its conversation and independent
   delivery history. The child can make further authorized requests.
5. Report the attempt and resume the waiting caller when permitted.
   Unavailable optional work can leave the caller able to proceed on
   other evidence. Disclose unmet needs. Respect required prerequisites
   and the [stopping rules](#resources). A defect, cancellation or Session
   invalidation must never become an ordinary optional miss.

Use the authorized inquiry identity consistently across registration,
reuse and execution. A denied request must leave no new registration,
fresh invocation or publication behind. An authorized first request
can establish the inquiry without a separate registration by the caller.

The execution repertoire can in principle contain human-facing and
agent-facing investigations. No additional production routes are needed
to test depth, active chains or subject-dependent Domain checks.

### Reuse, fresh execution and retained access

Ordinary evaluation selects a compatible reusable outcome under existing
Session, identity and method rules. An explicit fresh request bypasses
reuse for its target alone. A fresh Book Survey can reuse an Architectural
Survey. A running organizer can explicitly request a fresh Architectural
Survey even with a standing answer and no warning.

New work preserves the inquiry, exact prior answers and attempt histories.
It can return an existing designation, add an alternative or make a
qualified revision under today's contract. Execution itself displaces
nothing and clears no cause. A failed attempt can coexist with an earlier
standing answer. A reusable shortfall can leave no answer at all.
Withdrawal of the last answer leaves the current selection empty without
restoring an earlier answer or establishing an empty architectural finding.

The active-chain rule governs evaluation requests. An investigator may
separately acquire an active inquiry's retained answers under normal
access and status rules. For example, while X runs afresh and waits on Y,
Y cannot request evaluation of X even when an earlier outcome is reusable.
Y can still read X's standing answers if permitted.

<a id="report-and-acquisition"></a>
### An attempt report supplies no answer inventory

Tell the caller which inquiry it asked about, whether work ran or was
reused or refused, and the applicable outcome, limitations and diagnostic.
Identify the inquiry sufficiently for ordinary acquisition. Keep the
report bounded and safe for the recipient. A report of an attempt conveys
no claim about the present set of standing answers. In particular, do
not include a list of their addresses, a count or an assertion that the
set is empty. Do not forward a cached attempt's answer snapshot as the
current selection.

A caller that needs current answers requests them through ordinary
acquisition. A current [address inventory](../docs/decisions/attribute-acquisition.md#selecting-values-and-history)
alone is sensitive to changes in standing membership, even when empty
or when no body is opened. Record that scope when supplied. Recording
the attempt report alone creates no such dependency. Discovery of
registered inquiries, attempt reporting, answer acquisition and reading
source evidence have separate effects.

Support bounded recovery of large selections, exact entries, members,
excerpts, applicable support, displacement grounds and qualifications.
Disclose omissions and continuations. Preserve alternatives without
ranking by recency. Count only information actually delivered. Receiving
an account does not give the organizer credit for reading the child's
sources. A destination justified by current answers requires acquisition
of the relevant qualified designation and current-answer scope.

### Changes while the caller waits

Apply [publication dependencies](../docs/decisions/publication-dependencies.md#publication-inputs)
and [status disclosure](../docs/decisions/publication-dependencies.md#status-and-disclosure)
throughout. Even a fresh run may receive inputs with outstanding causes.
Preserve delivery roles, exact change notices, restricted warnings and
the bounds of withheld information. There is no automatic settlement
or refresh.

Suppose the organizer acquires an Entity's attribute catalogue and
publishes a map description. A requested survey establishes a visible
attribute there. That can give the description a cause for reconsideration.
The child is a separate producer. Requesting the work confers no exemption
for its changes. An exact notice delivered before a later publication
can account for the direct change there under the ordinary timing rules.
It supplies no replacement content, leaves the earlier publication's
basis intact and preserves any independent indirect route.

<a id="resources"></a>
## 5. Resources, stopping and attribution

### One shared budget

Estimate and authorize the top-level Request Evaluation's ceiling at
admission, before starting investigative work. Use bounded estimates
appropriate to the request, without running other investigations to size
the budget. Allow enough headroom for useful work under the
[resource principle](../steering/design-principles.md#agent-resource-budgets).
Implementation chooses dimensions, amounts, defaults, overrides and
accounting mechanisms. Existing guards cover elapsed time, agent calls,
tool requests and character volume.

Charge actual consumption across the request, including nested work,
repeated acquisition, reuse overhead, coordination and repair. Bound
loops that use no agent calls. Do not reserve entire child allowances,
trade one dimension for another, increase the ceiling as work emerges
or reset it on resumption. Permit uneven spending beyond ordinary
expectations. Retain individual hard guards only for a stated operational
purpose. Pause a retained individual elapsed guard during nested work
and resume its remainder. Shared elapsed time includes waiting and counts
the outer interval once.

<a id="stops"></a>
### What a later ordinary request can reuse

| Event | Effect now and on later evaluation |
| --- | --- |
| Shared request budget exhausted | Stop the request, including waiting callers. Exhaustion alone creates no reusable failure for any affected inquiry, including the originating inquiry. Preserve histories, diagnostics, spending and independently accepted contributions. |
| Individual execution guard reached | Keep the existing reusable execution-limit outcome. A caller may continue after an optional child stops if authorized resources and its contract permit. |
| Completed work or other established outcome | Apply existing reuse rules. These include reusable terminal investigation failures and authorized coverage or fulfillment shortfalls, even when no eligible content survives. Communication/service failures and configuration unavailability remain nonreusable. |
| Cancellation or Session invalidation | Propagate through every level. Preserve the first established terminal cause. Reject late work, finalize accounting and retain cleanup diagnostics. Existing Session lifetime and validity restrictions continue to apply. |

For example, Book Survey spends almost all the shared allowance before
requesting a fresh Architectural Survey. The remaining budget runs out
during that child. Record the stopped runs and request. Neither stop
disqualifies an earlier compatible reusable outcome for its inquiry.
If none exists, a later ordinary request can attempt that inquiry again.
If the child finished before exhaustion, its eligible outcome remains
reusable even when the organizer could not receive it or finish.

Classify by what actually stopped work. Keep distinct contributing
failures and causal links. A refusal or stop before a run belongs in
request reporting without a fictitious execution. This new circumstance
leaves broader retry policy unchanged.

### Responsibility for the request

Nested work is request-scoped system-initiated work. Record the originating
request and immediate caller, trigger, target, mode, applicable constraints,
outcomes, actual spending, reuse and stops. Keep original generating
provenance separate from current consumption. A reused outcome adds no
execution or inference charge. Aggregate actual usage once, including
unsuccessful runs, with missing usage disclosed.

Keep complete operational attribution available independently of research
capture. Preserve attempt-only diagnostics outside answer identity and
exact presentation. Maintain access controls on reports to investigators.
No work continues autonomously under the parent authorization after
satisfaction or cancellation. Preserve cooperative interruption, terminal
accounting, cleanup and the distinction between request settlement and
confirmed resource exit.

<a id="continuity"></a>
## 6. Workflows to preserve

These are acceptance conditions for the replacement workflow.

- **Book Survey.** Start with an empty book. Support ordinary reuse and
  explicit fresh coverage over retained organization. Only Book Survey
  changes its coverage designations. Preserve qualified alternatives,
  earlier exact coverage and explicit grounds for replacement. Keep
  Book Survey startup independent of its own empty answers inventory.
- **Page Situation.** Require a standing, contract-fulfilling Book Survey
  designation for the configured project and basis in this Session.
  Qualifying limited coverage and a qualifying intermediate designation
  count even after later failure. Incidental artifacts and terminal
  content-only retention cannot qualify. Without coverage, report the
  missing prerequisite before opening an agent. Never start the survey
  implicitly.
- **Page inputs and authority.** Preserve the originating PageNode, need
  and unordered, deduplicated collection of exact answers or selections,
  including displaced selections. Keep fixed examination separate from
  current support. Page Situation can characterize its requesting page
  and recommend tag changes. It cannot add, supersede or withdraw that
  page's assignments, including through a supplied answer.
- **Destinations and accounts.** Keep new human-facing destinations
  repertoire-constrained and permit existing outside-repertoire PageNodes.
  Keep mechanical registration, map inspection and direct internal
  account execution independent of the coverage prerequisite. Preserve
  one node per inquiry in the book. Architectural Survey and Organizing
  Focus can underlie AccountNodes. Node Characterization assesses placement
  and cannot itself underlie one. Preserve the page map's existing scope.
- **Within Book.** Keep atomic establishment of Organizing Focus with its
  first answer and answer-free Node Characterization registration. Broad
  organizers can supply and revise both focused answers. Require exact
  [same-submission coverage](../docs/decisions/focused-book-organization.md#answers-supplied-during-organizing-work)
  of specified additions and supersessions, including applicable labels
  and relationships. Preserve per-operation capabilities, direct focused
  [answer revision limits](../docs/decisions/focused-answer-revision-authority.md)
  and other producers' existing Book permissions. Retain Book-domain
  contributions to Entities.
- **Publication.** Retain explicitly ready, atomic intermediate submissions
  by broad organizers and final-only direct account submissions. Accepted
  effects survive a later failed submission or interrupted caller subject
  to Session validity. A replacement execution inspects retained state.
  Unacknowledged work cannot be assumed successful.
- **Validation.** Keep the [organizing and direct account workflows](../docs/book-organization-validation.md)
  usable. Adapt the [controlled organizer](../scripts/book-organization/run-account-trial.mjs)
  that currently declares and requests architectural authorship. Exercise
  independent accounts and preserve its Book work without a special
  authorship exemption. Use the real organizers for live nested requests.
  Preserve independent account trials, exact inspection, failure reports,
  usage and comparable evidence. Leave historical trial records intact.

<a id="governing"></a>
## 7. Governing changes and transition

### Behavioral revision inventory

Pair these changes with the [separate lifecycle inventory](#lifecycle).
Where both affect one unit, identify each change independently and show
their combined effect in the eventual package. Use scoped supersession
in both directions for changed decisions. Preserve earlier rationale,
unaffected provisions and successor restrictions.

| Governing material | Proposed action |
| --- | --- |
| Application specification — [organizing requests](../docs/app-specification.md#book-organizing-requests), [interface](../docs/app-specification.md#application-interface-boundary), [Book integration](../docs/app-specification.md#book-integration), [resources and outcomes](../docs/app-specification.md#resource-bounded-work-and-outcomes) | Describe the live organizer workflow, two remaining supplied account types, one public request, ordinary and fresh nested evaluation, shared spending, stopping, cancellation and subsequent reuse. |
| [Core Book concepts](../docs/core-concepts.md#book-investigations), [audience and Domain](../docs/core-concepts.md#investigation-audience-and-domain), [Domain constraints](../docs/architectural-constraints.md#investigation-domain-boundary), [initiation and attribution](../docs/architectural-constraints.md#investigation-initiation-and-request-attribution) | Apply resolved Domain to invocation and production. Separate execution repertoire, destination registration and acquisition. Require parent authorization and preserve independent delivery histories. Reconcile evaluation, contribution, Book and agent-access constraints with §§3–6. |
| [Content classification and acquisition](../docs/decisions/investigation-audience-and-domain.md#retained-content-classification), [attribute Domain](../docs/decisions/attributes-and-entries.md#domain-of-an-attribute) | Remove the Book producer exception throughout, including mixed submissions and displacement. Preserve Book use of eligible Architecture material and Domain-aware discovery. |
| [Shared guidance](../docs/decisions/book-organizing-investigations.md#shared-guidance-and-startup-context), [retained side effects](../docs/decisions/book-organizing-investigations.md#retained-side-effects), [account contracts](../docs/decisions/book-organizing-investigations.md#book-account-investigations), [organizing execution](../docs/decisions/book-organizing-investigations.md#organizing-execution), [focused organizing](../docs/decisions/focused-book-organization.md#architectural-survey) | Replace organizer authorship and revision of architectural accounts with reuse or independent execution. Preserve registration, placement, conversation boundaries, intermediate publication and focused assessment rules. |
| [Book integration surface](../docs/decisions/book-map-and-qualified-access.md#integration-surface), [selecting values and history](../docs/decisions/attribute-acquisition.md#selecting-values-and-history), [delivery roles](../docs/decisions/attribute-acquisition.md#delivery-roles), [publication status](../docs/decisions/publication-dependencies.md#status-and-disclosure) | Extend the internal execution use case beyond validation and future maintenance. Reconcile examples assuming organizer-supplied Architecture answers. Distinguish attempt reports from inventory delivery. Keep dependency, disclosure and [displacement grounds](../docs/decisions/displacement-grounds.md) rules intact. |
| [Production and execution](../docs/decisions/common-analysis-contributions.md#production-and-execution), [access and outcomes](../docs/decisions/common-analysis-contributions.md#access-and-outcomes), [ordinary and fresh requests](../docs/decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse), [attempt reporting](../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning) | Add nested requests, authorization, active-chain refusal, suspension, resumption, optional failure and preserved effects. Extend fresh execution to agents. Explicitly scope reusable execution-limit failures to individual stops and distinguish shared exhaustion at all levels. |
| [Resource safeguards](../docs/decisions/book-organizing-investigations.md#resource-safeguards), [request reporting](../docs/decisions/research-question-driven-observation.md#request-reporting), [complete attribution](../docs/decisions/research-question-driven-observation.md#compact-attribution), [execution usage](../docs/decisions/research-question-driven-observation.md#execution-usage) | Adopt the fixed shared ceiling and actual charging. Address the earlier statement that no whole-request budget was introduced. Supersede that limitation for this work while preserving the historical scope of the earlier decision. Preserve complete operational reports, original generating parents, usage and discretionary research capture. Preserve [terminal finalization](../docs/decisions/terminal-session-invalidation.md#terminal-finalization). |

### Conformance at adoption

The baseline is main at `84794a6a`. Record gaps, interim restrictions
and links to reconciliation in the adopting decisions under the
[planning workflow](../dev/planning.md#plan-contents). Recheck the baseline
before adoption.

- Organizers currently publish Architecture judgments. Keep actual
  provenance, restricted warnings and existing exposure visible during
  transition. Claim independence only for independently produced work.
- The [Session](../src/lib/application/session.ts) already serializes
  public operations. The [dialog](../src/lib/contributions/dialog.ts)
  cannot yet suspend for another investigation and resume with its
  result. Build on the existing internal evaluator and qualified access.
  Keep the existing organizing workflow usable until the replacement
  and authority change can operate together.
- [Initiation and work reports](../src/lib/work-attribution.ts) currently
  record a null whole-request budget. Dialog counters and elapsed guards
  are local. Reconcile shared accounting, stop classification, caller
  attribution, reuse reporting and terminal cleanup before enabling
  nested work. A validation adapter or hosted spending cap alone cannot
  establish these guarantees.
- Reconcile supported agent instructions, hosted schemas, validation
  workflows, capability descriptions, architecture documentation and
  affected method versions with the implemented behavior. Record the
  implementation vocabulary mapping and outstanding terminology gaps.

A practical sequence is to verify request coordination with controlled
investigations, integrate both organizers and the authorship checks
together, then exercise complete workflows and live comparisons. Keep
shared limits, cancellation and attribution in the first working version.

### Later work

Leave exclusive inquiry-level maintenance, new evidence classifications,
advisories, confirmation, equivalent dependency renewal and automatic
settlement to later planning. Keep the existing Book model and survey
prerequisite. Defer changes to briefs, placement and focused Book supply
until their replacement workflows can be exercised. No Page Composition,
autonomous scheduling, recurrence detection, general retry policy or
cross-Session persistence is required. The evidence from this work should
inform the next boundary. The number and order of later plans remain open.

<a id="verification"></a>
## 8. Verification and questions for review

### Controlled cases

Use real coordination, ledger acceptance, acquisition and Session
boundaries with controlled investigation participants. Retain existing
workflow regressions and exercise [all continuity conditions](#continuity).

| Case | Required observation |
| --- | --- |
| Register, execute, place | Register an unanswered Architectural Survey directly and in an organizing submission. Check discovery, identity reuse across reordered or repeated subjects, no execution on registration, later independent execution and placement with a covering characterization. Reject an invalid bundled registration atomically. |
| Publication authority | Exercise forbidden content, attribute definitions, entries, designations, grounds, supersessions and withdrawals. Include local references, an explicit output contract, a pool with legitimate Architecture work and a mixed submission with permitted Book work. Reject the invalid pool without losing separately accepted work. Verify the permitted Book-on-Entity and architectural selection cases. |
| Repertoire and Domain | With and without a reusable outcome, deny unlisted targets and Architecture requests for Book work. Resolve a subject-dependent investigation both ways. Registration cannot authorize execution. Test allowed deeper calls without exposing new production routes. |
| Active chain | Give X a reusable outcome and a standing answer. Run X afresh, then X → Y → X. Refuse both ordinary and fresh reentry with the path. Allow Y's separate authorized retained read with status. Repeat at depth and allow completed sibling reuse. |
| Freshness and standing | Force only the requested target. Test a fresh parent with ordinary child reuse, fresh child revision, failed fresh execution with an earlier standing answer, several alternatives, last withdrawal and a reusable terminal shortfall. Preserve diagnostics separately from qualifying answers. |
| Report versus inventory | Give two callers the same attempt information. Only one acquires the current answer addresses. Publish independent judgments, then change membership. Only the inventory reader gains a cause through that scope. Repeat with an initially empty inventory. Isolate question discovery and other possible routes. |
| Delivery and timing | Separate each producer's supporting inputs. Exercise large-result recovery, omitted and undispatched content, standing answers with outstanding causes, and a child changing the caller's earlier catalogue. Trace the earlier publication, subsequent notice, later publication and surviving indirect routes separately. |
| Stopping and reuse | Exhaust the shared budget before dispatch, inside a child and after child acceptance. Repeat with and without earlier compatible outcomes for child and origin. Check subsequent ordinary and fresh evaluation of each. Contrast an individual guard, a service failure and a reusable investigation failure. |
| Resources and lifecycle | Exercise uneven spending, repeated reuse and host-only loops. Pause and resume a justified local timer while shared time advances. Cancel and invalidate at depth. Check terminal cause, no late acceptance, usage counted once, cleanup, and attribution for every level. Fail the caller after child acceptance in a valid Session and acquire the retained work. |

### Live trials

1. On an empty book, have Book Survey choose subjects, request and use
   an independently authored account and finish its own publications.
   Exercise a real page inquiry and Page Situation with qualifying coverage,
   an exact page selection and a reason to seek architectural help.
   Check ordinary reuse and a fresh request. Demonstrate recovery and
   actual use of a large account by a running organizer.
2. Repeat the Book-only change probe from the delegation comparison.
   Establish that the organizer saw the affected Book scope. Change
   only that Book input. Require no resulting cause on the independent
   account and no resulting warning through it on the reader. Inspect
   the architectural account, an Architecture reader and relevant Book
   judgments separately. Trace whether the expected Book sensitivity
   remains and whether any route reaches the account or reader. Distinguish
   a Book-only change from a new visible Architecture registration.
3. Count causes on intermediate organizing publications introduced by
   nested work. Record which judgments the organizer revisited. Separate
   changes handled by later notices and effects of independent routes.
   The [MODEL organizing trials](../records/validation/information-model/complete-system.md#book-survey-and-page-situation)
   predate the startup fix `611fd94f`. Current Book Survey no longer
   acquires its own empty answer listing as startup support. Page Situation
   still acquires survey coverage.
4. Compare with both Cockatiel experiments and MODEL. Check subject choice
   without a prose lead, factual support and omissions, usefulness of the
   architectural accounts, routes to named mechanisms, repeated exploration,
   recovery effort and whole-request cost. Report calls, tools, tokens where
   available, elapsed time, repairs, reuse and stops by execution and overall.
   Explain differences in tasks, model, scope and limits. Distinguish
   prospective destinations from answered pages. Draw no conclusion about
   maintenance savings from initial execution cost.

A successful trial must show the organizer using what it actually received
to make a subsequent decision. Retention in the ledger alone cannot
establish that. Return material findings, including inadequate direction
from subjects alone or repeated budget exhaustion, for human review before
choosing the next capability.

### Independent review

Can a reviewer trace every removed permission to a working replacement
or an intentional restriction? Are any current workflows lost? Can the
lifecycle revisions be reviewed independently of those behavior changes?
Do the cases distinguish an attempt from the current answers, and an
individual stop from shared exhaustion, even after earlier successful
work? Identify any consequential choice still needed before drafting
the planning package.
