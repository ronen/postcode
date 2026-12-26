# Shared request budgets and stopping

Status: partially superseded
Decided: 2026-12-21
Arising from: [Independent architectural authorship and nested investigations](../plans/nested-investigations.md)
Scope: Shared limits for requests that can initiate nested evaluation, with operational attribution and stopping across the request
Superseded in part:

- [One shared budget](#budget) and [Before starting another run](#dispatch), early publication of survey judgments, updating interim coverage and the Page Situation gate, by [Executing and publishing assessments](assessment-execution.md#execution).
- [Stopping and subsequent reuse](#stops), outcome and reuse rules where support needs further execution or publication leaves obligations, by [Executing and publishing assessments](assessment-execution.md#failure).

Supersedes:

- [Access and outcomes](common-analysis-contributions.md#access-and-outcomes), only the scope of reusable execution-limit failures, now explicitly limited to individual stops, by [Stopping and subsequent reuse](#stops).
- [Keep complete operational attribution and select research detail deliberately](research-question-driven-observation.md#compact-attribution), only the absence of a whole-request resource budget for requests whose authorized work can include an Investigation with a nonempty evaluation repertoire, by [One shared budget](#budget).

## Why govern the whole request?

Local guards alone let an investigator multiply its authorized resources
by starting new executions. Reserving a full allowance for every possible
child would instead block inexpensive work. Charge actual work under a
fixed ceiling. A caller can lose unpublished progress. Requiring early
coverage or protecting a caller reserve could prevent useful exploration
or encourage unwarranted publication.

<a id="budget"></a>
## One shared budget

Require a shared ceiling when the authorized work of a top-level Request
Evaluation can include an Investigation with a nonempty
[evaluation repertoire](nested-evaluation-and-acquisition.md#calling).
Determine this at admission from the request and the Session's captured
contracts and bindings. Include possible prerequisites. When the choice
of Investigation is still open, cover the request if any authorized choice
can initiate nested evaluation. Do not run investigations to resolve that uncertainty.

This rule follows the capabilities supplied by application assembly.
A separate list of request names could fall out of step with them.
Budgeting grants no authority to initiate work. All ordinary checks
still apply at the point of use.

Initially Book Survey and Page Situation qualify. Charge the entire
request from admission, including prerequisites and the caller's own
work, even if it makes no nested call or reuses an outcome. An
Architectural Survey requested by an organizer shares that ceiling
despite its own empty repertoire. Direct execution of that same survey
has no such requirement. Requests outside this scope retain their
existing safeguards and reporting obligations.

For a covered request, estimate and authorize a fixed ceiling at admission
using bounded information about the request. Run no investigations to
size it. Allow enough headroom for useful work before safeguards against
runaway spending or nontermination intervene.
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
the outer interval once. Show investigators the remaining shared resources
and any applicable individual limits, including when a caller resumes.
Guide organizers to use this information to decide what is ready to
publish before a costly call. A low remainder alone is no reason to
stop useful work early.

Preserve the [organizing safeguards](book-organizing-investigations.md#resource-safeguards)
and authorization rules. Neither startup nor hosted enablement supplies
spending authorization by itself.

<a id="dispatch"></a>
## Before starting another run

Constrain every new run by the remaining shared allowance. After
authorization and active-chain checks, consider compatible reuse first
where the request permits it. If resources remain but a hard requirement
for a new run demonstrably cannot be met, the host may decline dispatch.
For example, the mandatory initial input alone might exceed the remaining
character allowance. Report the reason as unavailable optional work.
This starts no execution and creates no reusable failure. The caller
can continue if its contract and the actual remainder permit.

An estimate that a typical run costs more than the remainder is
insufficient grounds for refusal. Set no estimated minimum and hold
back no protected reserve for the caller. Actual exhaustion stops the
whole request even if a caller has work ready to publish.

Encourage organizers to publish useful, sufficiently established work
before expensive further investigation. Include qualified coverage when
warranted, without requiring premature coverage for every nested request.
Coverage describes the survey at publication. On normal completion,
update it if subsequent work materially changed coverage or unresolved
leads. If the budget runs out first, the organizer cannot submit
unpublished work. Preserve all accepted effects. Only a standing
qualifying designation can satisfy the Page Situation gate.

<a id="stops"></a>
## Stopping and subsequent reuse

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
If none exists, a later ordinary request can try the inquiry again.
If the child finished before exhaustion, its eligible outcome remains
reusable even when the organizer could not receive it or finish.

Classify by what actually stopped work. Keep distinct contributing
failures and causal links. A refusal or stop before a run belongs in
request reporting without a fictitious execution.

An individual guard limits a particular execution. The shared ceiling
limits spending authorized for one request. Other work can reduce the
allowance available to a child. Even when Book Survey or Page Situation
spends the entire allowance itself, a later request receives its own
authorization and may have a different ceiling. Reuse eligibility should
depend on which limit stopped the work, regardless of whether the
organizer happened to make a nested call.

This changes what a caller can observe when a shared ceiling replaces
an organizer's individual guard. An ordinary repeat after the individual
guard stopped the run would reuse that stop. After shared exhaustion
alone, an ordinary repeat reuses an earlier compatible outcome if one
exists. Otherwise it can run again and spend another full allowance,
even at the same ceiling. Each retry requires a new request. Keep
individual guards only for their own operational purposes. All other
retry rules remain unchanged.

<a id="attribution"></a>
## Responsibility for the request

Nested work is request-scoped system-initiated work. Record the originating
request and immediate caller, trigger, target, mode, applicable constraints,
outcomes, actual spending, reuse and stops. Keep original generating
provenance separate from current consumption. Reusing an outcome adds no
execution or inference charge. Aggregate actual usage once, including
unsuccessful runs, with missing usage disclosed.

Keep complete operational attribution available independently of research
capture. Keep diagnostics specific to a request or execution outside
answer identity and exact presentation. Preserve qualifications and
limitations of selected content. Apply access controls to reports sent
to investigators.
No work continues autonomously under the parent authorization after
satisfaction or cancellation. Preserve cooperative interruption, terminal
accounting and cleanup. Distinguish returning a terminal request outcome
from confirming that resources have exited.

Keep the [complete operational report](research-question-driven-observation.md#compact-attribution)
with the Session result, including locally resolvable descriptions of
earlier parents, incremental progress and distinct outcomes. Only the
budget limitation changes there. Preserve [actual request reporting](research-question-driven-observation.md#request-reporting),
[usage finalization](research-question-driven-observation.md#execution-usage)
and [terminal finalization](terminal-session-invalidation.md#terminal-finalization).
Record only the [bounded nested report](nested-evaluation-and-acquisition.md#report-and-acquisition)
as delivered to the caller when that is all the caller received.

## Transition

At `84794a6a` [work attribution](../../src/lib/work-attribution.ts) records a
null whole-request budget. Dialog counters and elapsed guards are local.
Book Survey and Page Situation therefore lack the required shared ceiling.
Provider caps alone cannot establish it. Continue disclosing the actual
limits. Reconcile admission, accounting, refusal, reuse,
cancellation and terminal cleanup in [coordination](../plans/nested-investigations.md#coordination)
before exposing nested work. Verify actual spending and any loss of useful
progress in [integrated trials](../plans/nested-investigations.md#live).
