# Nested evaluation and acquisition

Status: partially superseded
Decided: 2026-12-21
Arising from: [Independent architectural authorship and nested investigations](../plans/nested-investigations.md)
Scope: Evaluation requested by a running investigator within a Session request
Superseded in part:

- [Calling another Investigation](#calling), the initial restriction to two organizers requesting Architectural Survey, by [Maintenance of Book organization](book-organization-maintenance.md#book).
- [Establishment and ordering](#ordering), assumptions of intermediate publication and permission to proceed with changed or unsettled supporting inputs, by [Executing and publishing assessments](assessment-execution.md#execution).
- [Reuse and retained access](#reuse), adding competing answers, reuse after blocked settlement and the treatment of publication followed by further work, by [Executing and publishing assessments](assessment-execution.md#failure).
- [Nested request reports and separate acquisition of findings](#report-and-acquisition), free statements by producers and their treatment in reporting, by [Evidence and guidance in investigations](evidence-and-guidance.md#execution-reports).
- [Nested request reports and separate acquisition of findings](#report-and-acquisition), acquisition of alternatives and eligibility of historical or unsettled material, by [Evidence and guidance in investigations](evidence-and-guidance.md#assessment-selection).
- [Changes while the caller waits](#changes), notice alone on resumption, intermediate publication and ordinary catalogue dependencies, by [Executing and publishing assessments](assessment-execution.md#refresh).

Supersedes:

- [Book account investigations](book-organizing-investigations.md#book-account-investigations), the deferral of operational invocation for Architectural Survey, by [Calling another Investigation](#calling).
- [Rationale and alternatives](book-organizing-investigations.md#rationale-and-alternatives), only the justification for deferring operational execution of Architectural Survey, by [Calling another Investigation](#calling).
- [Integration surface](book-map-and-qualified-access.md#integration-surface), the limitation of independent Architectural Survey execution to validation and future reconsideration, by [Calling another Investigation](#calling).
- [Access and outcomes](common-analysis-contributions.md#access-and-outcomes), the mechanical-only description of missing analysis available by request from a running agent, by [Calling another Investigation](#calling).
- [Production and execution](common-analysis-contributions.md#production-and-execution), the scope of explicit fresh requests, extended here to authorized investigators, by [Reuse and retained access](#reuse).
- [Answer identity and request reuse](qualified-answers-over-contributions.md#answer-identity-and-request-reuse), the scope of explicit fresh requests, extended here to authorized investigators and any implication that nested request reporting returns standing alternatives, by [Reuse and retained access](#reuse).

## Context

An organizer can act on an independent account only if it can request
work while organizing, find out what happened and acquire the result
before continuing. Reopening the public Session from inside a dialog
would blur ownership of cancellation and spending. Sharing one conversation
would give the architectural producer the organizer's inputs. Use one
[Request Evaluation](investigation-lifecycle-and-outcomes.md#outcomes) with separate
executions and explicit delivery.

<a id="calling"></a>
## Calling another Investigation

Use one public Session request. A running investigator can ask the host
to evaluate an inquiry and wait for the outcome. The mechanism supports
further nesting. Initially expose only Book Survey and Page Situation
calling Architectural Survey. Keep account execution internal. Neither
a public follow-up nor registration of a destination opens a new route.

The **evaluation repertoire** lists the Investigations a caller can ask
the host to evaluate. Application assembly supplies it for each calling
Investigation as part of the Session's captured configuration. Validate
the entries against the available investigation contracts and bindings.
The host supplies the applicable repertoire to the agent and enforces it
before either reuse or execution. Check the particular inquiry's Domain
at request time.

The evaluation repertoire can include human-facing or agent-facing
Investigations. The separate [destination repertoire](book-organizing-investigations.md#human-facing-investigation-repertoire)
governs new human-facing destinations. Membership in either list grants
no permission under the other. Architectural Survey itself initially has
an empty evaluation repertoire.

The repertoire governs this new request capability. Preserve existing
subject-based evidence tools, including mechanical analysis and shared
acquisition. Keep direct internal execution available for all three
account Investigations without requiring survey coverage.
Neither permission to [register or place](independent-architectural-authorship.md#permissions)
nor a request to evaluate authorizes publication.

1. Validate the requested Investigation against the caller's supplied
   evaluation repertoire. Resolve the particular inquiry under its ordinary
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
4. For an ordinary request, reuse a compatible outcome if available.
   When a new run is needed, including for an explicit fresh request,
   apply the [remaining budget check](shared-request-budgets-and-stopping.md#dispatch). If admitted, run the
   investigation under its own contract, authority, initial context and
   acquisition history. Each new agentic run gets a fresh conversation.
   Suspend the caller while the host evaluates the request. Preserve its
   conversation and delivery history.
5. Return the [nested request report](#report-and-acquisition) and resume
   the caller when permitted. The host treats agent-initiated requests
   here as optional. An unavailable result can leave the caller able to
   proceed on other evidence. Disclose unmet needs. The host determines
   required prerequisites, such as qualifying survey coverage for Page
   Situation. An agent cannot waive them. A defect, cancellation or
   Session invalidation must never become an ordinary optional miss.

Keep host coordination and acceptance separate from agent communication.
Suspension neither groups operations into a dialog nor starts a replacement
execution. Broad organizers can still make explicitly ready intermediate
submissions. Direct account runs publish only at final submission. A
replacement execution inspects retained state to check unacknowledged
submissions. Private conversation memory supplies no recovery guarantee.

<a id="ordering"></a>
## Establishment and ordering

Use the same inquiry identity for registration, reuse and execution.
A request declined before dispatch leaves no new registration, fresh
invocation, publication or reusable failure. When an admitted nested request first
establishes an inquiry, attribute registration to the calling execution
under the originating request, just as for explicit organizer registration.
This grants no general authority to register other inquiries. Apply
ordinary registration notices and timing to that event. The inquiry's
resolved Domain governs discovery. Preserve the caller's provenance
without disclosing Book context to Architecture readers. Attribute
the child's contributions and acquisitions to the child separately.

A tool batch may contain several nested requests. Process requests and
acquisitions in order, checking each against the state and remaining
budget when reached. A later acquisition can see earlier accepted changes
in the batch. Preserve an earlier acquisition's captured position even
if a subsequent child changes that scope before dispatch to the caller.
Apply ordinary change notices. Only dispatched responses count as
deliveries. If the batch stops first, independently accepted work remains
subject to ordinary Session validity.

<a id="reuse"></a>
## Reuse and retained access

Ordinary evaluation selects a compatible reusable outcome under existing
Session, identity and method rules. An explicit fresh request bypasses
reuse for its target alone. A fresh Book Survey can reuse an Architectural
Survey. A running organizer can explicitly request a fresh Architectural
Survey even with a standing answer and no warning.

New work preserves the inquiry, exact prior answers and execution history.
It can return an existing designation, add an alternative or make a
qualified revision under the applicable contract. Execution itself displaces
nothing and clears no cause. An earlier answer can remain standing after
a failed execution. A reusable shortfall can leave no answer at all.
Withdrawal of the last answer leaves the current selection empty without
restoring an earlier answer or establishing an empty architectural finding.

The active-chain rule governs evaluation requests. An investigator may
separately acquire an active inquiry's retained answers under normal
access and status rules. For example, while X runs afresh and waits on Y,
Y cannot request evaluation of X even when an earlier outcome is reusable.
Y can still read X's standing answers if permitted.

Treat identity on the active chain as sufficient for refusal because the
requested work has yet to return. Comparing state across completed runs
would require a separate recurrence policy. Allow repeated completed
calls under the [shared ceiling](shared-request-budgets-and-stopping.md#budget).

<a id="report-and-acquisition"></a>
## Nested request reports and separate acquisition of findings

Tell the caller which inquiry it requested and whether the host reused
work, ran the investigation or declined the request. Describe the
operational outcome, shortfalls and reason for stopping within the
caller's access and delivery bounds. Identify the inquiry if established
and explain how to acquire available retained material, including
partial findings when no answer was designated.

Report fulfillment and partial retention for the execution that produced
the outcome, including when that outcome is reused. Identify the original
run. What it supplied can differ from the answers standing today.
A refusal before execution carries the reason without inventing an
execution outcome.

Keep substantive findings out of the nested request report. For example,
a producer may report that it could not trace cancellation through the
scheduler and add that the retry loop checks the signal before waiting.
Convey the shortfall without passing along the claim about the loop.
Apply this rule to every field, including diagnostics, on execution and
reuse. Do not forward free text from the producer's `inability` or
`statement` fields wholesale.

Keep the complete attributed producer report under the existing
[reporting rules](investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning).
When selected content depends on a limitation to explain its scope,
deliver that qualification with the content. An organizer relying on
a finding must acquire the qualified material or establish the finding
independently.

The report makes no claim about the present set of standing answers.
Exclude answer snapshots, lists of current addresses, counts and assertions
that the set is empty. A report of partial retention supplies no retained
content by itself.

A caller that needs current answers requests them through ordinary
acquisition. A current [address inventory](attribute-acquisition.md#selecting-values-and-history)
alone is sensitive to changes in standing membership, even when empty
or when no body is opened. Record that scope when supplied. Receiving
the nested request report alone creates no such dependency. Discovery
of registered inquiries, request reporting, answer acquisition and
reading source evidence have separate effects.

Support bounded recovery of large selections, exact entries, members,
excerpts, applicable support, displacement grounds and qualifications.
Disclose omissions and continuations. Preserve alternatives without
ranking by recency. Count only information actually delivered. Receiving
an account does not give the organizer credit for reading the child's
sources. A destination justified by current answers requires acquisition
of the relevant qualified designation and current-answer scope.

This limits the report delivered to the waiting agent. It leaves the
application's attributed result, ordinary answer retrieval and the
[delivery roles](attribute-acquisition.md#delivery-roles) of acquired
material intact. A completion message containing a finding would otherwise
give the recipient evidence outside that acquisition history.

<a id="changes"></a>
## Changes while the caller waits

Apply [publication dependencies](publication-dependencies.md#publication-inputs)
and [status disclosure](publication-dependencies.md#status-and-disclosure)
throughout. Even a fresh run may receive inputs with outstanding causes.
Preserve delivery roles, exact change notices, restricted warnings and
the bounds of withheld information. The host neither clears causes
automatically nor refreshes affected inputs on the caller's behalf.

Suppose the organizer acquires an Entity's attribute catalogue and
publishes a map description. A requested survey establishes a visible
attribute there. That can give the description a cause for reconsideration.
The child is a separate producer. Requesting the work confers no exemption
for its changes. An exact notice delivered before a later publication
can account for the direct change there under the ordinary timing rules.
It supplies no replacement content, leaves the earlier publication's
basis intact and preserves any independent indirect route.

A newly registered Architecture inquiry can also change an earlier
Architecture producer's acquired question scope. Book initiation does
not hide the registration. Reusing the registration adds no such change.

## Transition

At `84794a6a` the Session serializes public operations and account
execution is available internally, but the dialog cannot wait on a
nested investigation and resume. The internal evaluator's answer selection
and producer report cannot be forwarded as the nested report. Keep
the existing public boundary. Enable the new route only with verified
[coordination and stopping](../plans/nested-investigations.md#coordination)
and the [organizer transition](../plans/nested-investigations.md#organizers).
A validation adapter alone does not establish support.
