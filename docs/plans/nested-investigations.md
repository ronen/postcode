# Independent architectural authorship and nested investigations

Status: completed
Created: 2026-12-21
Updated: 2026-12-21

<a id="purpose"></a>
## Purpose

Let a running Book Survey or Page Situation ask for architectural help,
see what the independent investigator established and act on it before
finishing the guide. Keep each judgment accountable to the information
actually delivered to its producer. The book can influence the questions
asked without becoming the basis of the architectural answers.

The [delegation comparison](../../records/validation/survey-delegation/README.md)
traced a reconsideration warning on an architectural account to the
organizer's discovery of Book questions. The independent account avoided
that route, at higher initial cost. Verify the separation under ordinary
operation and measure what it costs the organizer to get a useful answer.

### A running survey

1. Starting with an empty book, Book Survey sees several modules concerned
   with retries and cancellation. It requests Architectural Survey for that
   group of Entities. It sends no hypothesis, proposed page or prose lead.
2. The organizer waits. A separate conversation examines the subjects,
   checks captured evidence and publishes a qualified account. The
   investigator associates it with relevant Entities and identifies
   explicit referents so others can discover it later.
3. The organizer receives the nested request report. It requests the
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

<a id="scope"></a>
## Scope and governing decisions

Build on [qualified entries and dependencies](information-model.md),
[focused organization](focused-book-organization.md) and the existing
Session. Preserve the distinction between [intended behavior](../app-specification.md#book-organizing-requests)
and verified capabilities through the transition. Read the following
decisions with [core concepts](../core-concepts.md#investigator) and
[constraints](../architectural-constraints.md#evaluation-and-failure).

- [Investigation lifecycle and outcomes](../decisions/investigation-lifecycle-and-outcomes.md) separates
  procedures, registered questions, executions and request outcomes.
  Review the terminology independently. No behavior follows from a rename.
- [Independent architectural authorship](../decisions/independent-architectural-authorship.md) changes
  publication and revision authority, transfers discovery guidance and
  explains what organizers can do about disputed findings.
- [Nested evaluation and acquisition](../decisions/nested-evaluation-and-acquisition.md) defines
  authorized calls, ordering, delivery and the boundary between receiving
  an operational report and acquiring findings.
- [Shared request budgets and stopping](../decisions/shared-request-budgets-and-stopping.md) governs
  admission, limits, reusable outcomes and operational attribution.

At admission, require the shared ceiling if any authorized work,
including a possible prerequisite, can involve an Investigation with
a nonempty evaluation repertoire. Initially this covers Book Survey and
Page Situation even when they never make a nested call. Other requests
keep their existing safeguards. The same Architectural Survey can run
directly under those safeguards or share an organizer's ceiling.

Leave the following capabilities for later planning.

- Giving one inquiry exclusive responsibility for maintaining a judgment.
- Introducing new categories of evidence or a channel for sending a
  disputed claim to another investigator without disclosing restricted
  context.
- Confirming that an earlier judgment still holds and renewing a
  consumer's dependency without rerunning it when the information,
  grounds, qualifications and permitted supporting role are unchanged.
- Automatically revisiting affected judgments to resolve outstanding
  causes for reconsideration.

Keep the existing Book model and survey prerequisite. Defer changes to
briefs, placement and focused Book supply until their replacement
workflows can be exercised. No Page Composition, autonomous scheduling,
recurrence detection, general retry policy or cross-Session persistence
is required. The evidence from this work should
inform the next boundary. The number and order of later plans remain open.

<a id="success"></a>
## Success criteria

- Pass all [controlled cases](#controlled) and preserve every
  [supported workflow](#continuity), including the validation paths.
- In [live trial 1](#live), show both organizers acquiring independent
  findings and using what they actually received in subsequent Book
  decisions. Trace each decision to the delivery and the resulting
  publication. An account present only in the ledger is insufficient.
- In trial 2, reproduce the organizer's exposure to the changed Book
  input. Require no resulting cause on the independent account and no
  resulting warning through it on the Architecture reader. Trace other
  routes separately.
- Complete the remaining trials and compare factual support, usefulness
  for navigation, cost and loss of useful work with the earlier runs.
  Identify differences that limit comparison and measurements that
  cannot be recovered. Assess whether the benefit justifies the cost.

<a id="risks"></a>
## Risks and uncertainties

The original comparison was one pair of runs on one project. Independent
work took 19 inference calls against 8 and 93% more input tokens. It
also misstated a cancellation condition. Subjects alone may give too
little direction. Repeated exploration can consume the shared allowance
before the organizer publishes useful work or qualifying coverage.
If no compatible reusable outcome exists, repeated ordinary requests
can each exhaust a new allowance without improving the result. Assess
cumulative spending alongside any additional useful work.

New Architecture registrations are visible changes. If independent
surveys routinely acquire the registered-question scope, later requests
may flag many earlier accounts. Expect these warnings to help investigators
identify judgments worth revisiting. Treat widespread, repeated warnings
on otherwise independent accounts with little investigative value as an
adverse result. For the comparison, neither encourage nor discourage
looking up other registered survey questions. Keep the guidance to
associate accounts with relevant Entities. Preserve real dependencies
and distinguish this risk from the Book-only effect tested above.

Report materially adverse results to the human before concluding that
the design is suitable. Examples include impractical cost, repeated
exhaustion that loses useful work, systematically poorer accounts or
navigation, and low-value warnings at scale. Even when the mechanism
passes its checks, ask the human to consider whether the evidence calls
for a decision superseding authorship, budget or other adopted rules.
Document the evidence and tradeoffs. A disappointing trial does not
authorize restoring earlier permissions or changing limits mid-request.

<a id="milestones"></a>
## Implementation sequence

Start from the gaps recorded in the decisions against `84794a6a`.
Verify them again against the implementation baseline. Keep the existing
organizers usable while building their replacement. Review each milestone
against its controlled cases and run integrated regressions before
drawing conclusions from live work.

<a id="coordination"></a>
### 1. Coordinate one bounded request

Trace a request through the [Session](../../src/lib/application/session.ts),
[evaluation](../../src/lib/contributions/evaluation.ts), [dialog](../../src/lib/contributions/dialog.ts)
and [work attribution](../../src/lib/work-attribution.ts). Document the
mapping to existing identities, deliveries, attempt reports, outcomes and
usage. Distinguish configuration failure and refusal from a dialog, and
a reusable outcome from a current answer selection.

Use controlled participants with real Session serialization, inquiry
resolution, activation, acquisition, publication and accounting. Implement
suspension and resumption with ordered tool processing, fresh conversations
for new runs and separate bounded result acquisition. Validate repertoire
bindings and enforce authorization and active-chain checks ahead of reuse.
Include cancellation, invalidation, shared limits and complete attribution
from the first working version. Demonstrate depth, refusal, reuse, recovery,
delivery-dependent causes and terminal handling before exposing agent calls.
Determine budget applicability at admission from the request and
the Session's captured capabilities.
Verify that unresolved choices and prerequisites are covered before
investigative work begins. Use controlled participants to
check both organizing requests without nested calls. Regression-test
unrelated request families under existing guards.

<a id="organizers"></a>
### 2. Change both organizers and enforce authorship together

Integrate Book Survey and Page Situation with Architectural Survey.
Separate [organizer outputs](../../src/lib/contributions/book-organizing.ts)
from registration and enforce actual authority in [acceptance](../../src/lib/contributions/ledger.ts).
Check startup, instructions, tools, hosted schemas, validation adapters
and every route to publication and displacement. Advance affected method
versions. Update [entry delivery](../../src/lib/contributions/production.ts)
so an omitted Book report alone never implies a change or cause.

Adapt [Book execution](../../test/book-execution.test.ts),
[organization](../../test/book-organizing.test.ts) and [Domain and placement](../../test/book-foundation.test.ts)
fixtures. Turn former architectural supply into negative tests while
preserving independent positive cases and restricted disclosure. Exercise
both real organizers, including interruption and later ordinary requests
in a still-valid Session where applicable. Adapt the controlled account
trial runner in this milestone so the authority change leaves no broken
validation path. Require all [continuity conditions](#continuity)
and the remaining [controlled cases](#controlled) before live comparison.

<a id="integration"></a>
### 3. Verify complete workflows and assess the tradeoffs

Run the supported application and validation paths with representative
retained work and hosted trials under intentional enablement. Verify
instructions, capability descriptions, validation guidance and descriptive
architecture against actual behavior. Reconcile the vocabulary mapping,
record any remaining gaps and distinguish measured support from
unexercised behavior. Report material gaps to the human for resolution
before claiming conformance.

<a id="continuity"></a>
## Workflows to preserve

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
- **Repeating either organizer.** Preserve reuse of individual execution
  limit stops. [Shared exhaustion alone](../decisions/shared-request-budgets-and-stopping.md#stops)
  creates no reusable failure, even without a nested call. A later
  ordinary request reuses an earlier compatible outcome if available.
  Otherwise it can run again under a newly authorized allowance, subject
  to the usual prerequisites and Session validity.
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
- **Discovery from an Entity.** Carry the [existing discovery guidance](../decisions/book-organizing-investigations.md#retaining-architectural-survey-accounts)
  over to the independent Architectural Survey. Associate accounts with
  relevant Entities and identify explicit referents so later Architecture
  and Book investigators can find them without knowing the inquiry or
  relying on map placement. An account can span several subjects. This
  uses existing discovery mechanisms and requires neither an association
  for every subject nor [maintenance of every association](../decisions/focused-book-organization.md#architectural-survey)
  exposing the account.
- **Within Book.** Keep atomic establishment of Organizing Focus with its
  first answer and answer-free Node Characterization registration. Broad
  organizers can supply and revise both focused answers. Require exact
  [same-submission coverage](../decisions/focused-book-organization.md#answers-supplied-during-organizing-work)
  of specified additions and supersessions, including applicable labels
  and relationships. Preserve per-operation capabilities, direct focused
  [answer revision limits](../decisions/focused-answer-revision-authority.md)
  and other producers' existing Book permissions. Retain Book-domain
  contributions to Entities.
- **Publication.** Retain explicitly ready, atomic intermediate submissions
  by broad organizers and final-only direct account submissions. Accepted
  effects survive a later failed submission or interrupted caller subject
  to Session validity. A replacement execution inspects retained state.
  Unacknowledged work cannot be assumed successful.
- **Validation.** Keep the [organizing and direct account workflows](../book-organization-validation.md)
  usable. Adapt the [controlled organizer](../../scripts/book-organization/run-account-trial.mjs)
  that currently declares and requests architectural authorship. Exercise
  independent accounts and preserve its Book work without a special
  authorship exemption. Use the real organizers for live nested requests.
  Preserve independent account trials, exact inspection, failure reports,
  usage and comparable evidence. Leave historical trial records intact.

<a id="controlled"></a>
## Controlled cases

Use real coordination, ledger acceptance, acquisition and Session
boundaries with controlled investigation participants. Retain existing
workflow regressions and exercise [all continuity conditions](#continuity).
The initial product route is one level deep and cannot cycle. Use minimal
controlled participants for deeper calls, cycles and timing at depth.
Exercise the real authorization, accounting and delivery paths.

| Case | Required observation |
| --- | --- |
| Budget applicability | Vary the evaluation repertoire of a controlled Investigation across Sessions while keeping its name and the request fixed. Check that the requirement follows the capability. Include an empty-repertoire origin with a possible prerequisite that can nest, and an unresolved choice with just one eligible caller. Fix the ceiling before investigative work even if that choice is never taken. No investigation may run to classify or size the request. |
| Covered and independent work | Verify charging from admission for both organizers with no nested call and on ordinary reuse. Check that a nested Architectural Survey shares the remainder even though it cannot call further. Run it directly and exercise module investigation, follow-up options and mechanical-only Lens requests outside that scope. Verify existing guards, outcomes, usage and reuse without imposing a new ceiling. |
| Register, execute, place | Register an unanswered Architectural Survey directly and in an organizing submission. Check discovery, identity reuse across reordered or repeated subjects, no execution on registration, later independent execution and placement with a covering characterization. Reject an invalid bundled registration atomically. |
| Discovery from an Entity | Have Architectural Survey publish a shared account for several Entities without placing it in the map. Start a later Architecture investigator from a relevant Entity alone, without the inquiry identity or the organizer's report. Check discovery through Entity associations and explicit referents, then separate acquisition of the qualified account. Discovery handles alone convey no content. |
| Registration and discovery | Have one independent survey acquire the Architectural Survey question scope before publishing. Then let the organizer register another inquiry, directly or by requesting its first evaluation. Check caller attribution, a visible Architecture cause on the earlier account and disclosure to its reader. Contrast a producer that never acquired that scope. Reusing an existing registration adds no event. |
| Ordered batch | Acquire a scope, request a child that changes it, acquire it again and request another child. Check ordering, delivery positions, notices and actual inputs. Stop before dispatch in a variant. Retain accepted effects without recording undelivered responses. |
| Publication authority | Exercise forbidden content, attribute definitions, entries, designations, grounds, supersessions and withdrawals. Include local references, an explicit output contract, a pool with legitimate Architecture work and a mixed submission with permitted Book work. Reject the invalid pool without losing separately accepted work. Verify the permitted Book-on-Entity and architectural selection cases. |
| Book inconsistency report | Compare two exact, independently authored Architecture answer designations in a Book report. Isolate this publication from other changes. On a new read, a permitted Book investigator can discover the report from each target. The Architecture investigator sees a withholding indication on each, receives no restricted details and acquires no report. Both designations retain their standing. Check that the report alone adds no cause or reconsideration warning. |
| Repertoire and Domain | Reject invalid repertoire bindings. With and without a reusable outcome, deny unlisted targets and Architecture requests for Book work. Resolve a subject-dependent investigation both ways. Registration cannot authorize execution. Test allowed deeper calls without exposing new production routes. |
| Active chain | Give X a reusable outcome and a standing answer. Run X afresh, then X → Y → X. Refuse both ordinary and fresh reentry with the path. Allow Y's separate authorized retained read with status. Repeat at depth and allow completed sibling reuse. |
| Freshness and standing | Force only the requested target. Test a fresh parent with ordinary child reuse, fresh child revision, failed fresh execution with an earlier standing answer, several alternatives, last withdrawal and a reusable terminal shortfall. Preserve diagnostics separately from qualifying answers. |
| Report versus inventory | Give two callers equivalent nested request reports. Only one acquires the current answer addresses. Publish independent judgments, then change membership. Only the inventory reader gains a cause through that scope. Repeat with an initially empty inventory. Check that reused fulfillment and partial-retention information describe only the original execution. Isolate question discovery and other possible routes. |
| Report versus findings | Include a substantive claim alongside a shortfall in producer prose. Exercise both `inability` and `statement`. Inspect what the caller actually receives on a new run and on reuse. It learns of the shortfall without receiving the claim. Verify that the attributed report survives. In a case with content-only retention, separately acquire the partial finding with its applicable qualifications and check the recorded delivery. |
| Delivery and timing | Separate each producer's supporting inputs. Exercise large-result recovery, omitted and undispatched content, standing answers with outstanding causes, and a child changing the caller's earlier catalogue. Trace the earlier publication, subsequent notice, later publication and surviving indirect routes separately. |
| Dispatch with little remaining | Reuse an eligible outcome when a new run cannot fit. Exercise a permitted refusal for a mandatory input larger than the remainder, continuation by the caller, and a later ordinary request with no cached failure. Allow a feasible run below its typical cost. |
| Coverage at exhaustion | Exhaust the shared budget in a child during an initial Book Survey, with and without qualifying intermediate coverage. In the same valid Session check that Page Situation can proceed only in the first case. Verify that unpublished changes never qualify. |
| Organizer exhaustion without nesting | For each organizer, exhaust only the shared ceiling without making a nested call. With no earlier reusable outcome, repeat the ordinary request at the same ceiling. Verify a new execution, separate authorization and spending for each request, and no automatic retry. Repeat with an earlier compatible outcome and a fresh execution that exhausts the ceiling. Verify ordinary reuse of the earlier outcome. Contrast an individual guard reached first, where ordinary reuse returns that stop without another execution. |
| Stopping and reuse | Exhaust the shared budget before dispatch, inside a child and after child acceptance. Repeat with and without earlier compatible outcomes for child and origin. Check subsequent ordinary and fresh evaluation of each. Contrast an individual guard, a service failure and a reusable investigation failure. |
| Reuse across direct and nested requests | Within one valid Session, use the same Architectural Survey inquiry and compatible method for both routes. Stop a direct execution at an individual guard. Verify that an ordinary nested request reuses that stop without a new execution. Then request a fresh nested execution and stop it solely by exhausting the organizer's shared ceiling. Verify that an ordinary direct request skips the shared stop and reuses the earlier eligible outcome. Repeat the shared stop on an inquiry with no earlier reusable outcome and check that the direct request starts a new execution. |
| Resources and lifecycle | Exercise uneven spending, repeated reuse and host-only loops. Pause and resume a justified local timer while shared time advances. Cancel and invalidate at depth. Check terminal cause, no late acceptance, usage counted once, cleanup, and attribution for every level. Fail the caller after child acceptance in a valid Session and acquire the retained work. |

<a id="live"></a>
## Live trials and evidence

Use the [survey delegation comparison](../../records/validation/survey-delegation/README.md)
and [initial assessments trial](../../records/validation/initial-assessments/README.md)
as points of comparison. Preserve reproducible task inputs, repository
and method versions, configuration, limits, useful captures of actual
deliveries and publications, and the grounds for the assessment. Observe
the [generated-output boundary](../app-specification.md#generated-output-evidence-boundary).
Disclose missing observations. Keep credentials out of all artifacts.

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
   Observe a sequence of new surveys. Record which acquired the question
   scope. For each later registration, count the resulting causes and the
   earlier accounts and readers affected. Trace propagation and assess
   whether the warnings pointed to useful further work. Separate these
   effects from Book-only changes and from changes to intermediate
   organizing judgments.
3. Count causes on intermediate organizing publications introduced by
   nested work. Record which judgments the organizer revisited. Separate
   changes handled by later notices and effects of independent routes.
   The [information model organizing trials](../../records/validation/information-model/complete-system.md#book-survey-and-page-situation)
   predate the startup fix `611fd94f`. Current Book Survey no longer
   acquires its own empty answer listing as startup support. Page Situation
   still acquires survey coverage.
4. Use a known architectural error, such as the cancellation claim in the
   delegation trial. Check the claim against source. Observe how the
   organizer qualifies its use and whether a fresh survey of the same
   subjects without a lead repeats, omits or corrects the error. Record
   whether the original designation still stands and whether the organizer
   filed a qualified inconsistency report. If it did, identify the exact
   targets and distinguish any indication of withheld metadata from
   reconsideration warnings. If the error does not arise naturally, use
   a controlled prior account and identify it as such.
5. Compare with both Cockatiel experiments and the information model trials. Check subject choice
   without a prose lead, factual support and omissions, usefulness of the
   architectural accounts, routes to named mechanisms, repeated exploration,
   recovery effort and whole-request cost. Report calls, tools, tokens where
   available, elapsed time, repairs, reuse and stops by execution and overall.
   Record when organizers published before costly calls, how often
   exhaustion prevented further publication, what useful work was
   demonstrably lost and whether qualifying coverage survived. Distinguish
   observed loss from unknown unpublished progress.
   Explain differences in tasks, model, scope and limits. Distinguish
   prospective destinations from answered pages. Draw no conclusion about
   maintenance savings from initial execution cost.

<a id="learning"></a>
## Learning and handoff

Report the [success criteria](#success) individually. Distinguish
implementation gaps from [adverse findings about the design](#risks).
Bring material findings, including inadequate direction from subjects
alone, to the human before choosing the next capability. Record the
assessment separately from recommendations for subsequent work.

Active-chain refusal handles requests for inquiries still under evaluation.
Detecting recurrence across completed runs would require additional
comparisons of state and outstanding work. Defer that optimization while
the shared budget bounds repeated work. Include the rationale and any
observed costly repetition in the implementation handoff for consideration
during subsequent planning.

Implementation chooses the representation of permissions, API and tool
shapes, and budget dimensions, values and enforcement. Explain those choices
against observed work. A channel for architectural corrections, a caller
reserve, a changed prerequisite or wider authorship each requires a
separate human decision.
