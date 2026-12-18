# Information model and dependency tracking

Status: completed
Opened: 2026-12-17
Closed: 2026-12-18

## Task

Please implement the approved plan at docs/plans/information-model.md following the task protocol

## Follow-ups

2026-12-17, on whether the Book relationship schema should retain the existing description concern alongside assertion and map label

> Preserve the separate relationship description

2026-12-17, on grouping dependency recognition coverage when the provider emits a separate record for each unrecognized request

> One concern per module and method, with one entry selecting all its exact coverage records

2026-12-17, on controlled authorized revision within the accepted attributes and entries decision after round 1

> Choose option 1. Retain withdrawal and exact reselection of previously validated findings for MODEL. Do not widen production authority to permit newly supplied replacement findings.
> The controlled comparisons should exercise revision of the organizing use of a mechanical finding. The built-in providers only add findings on unchanged inputs, and we have no supported workflow requiring them to produce replacement findings.
> Address the reviewer's concern about weakened test coverage. Where feasible, exercise supersession using a different, previously validated finding for the same attribute, with explicit authorization for both addition and displacement. Preserve meaningful checks of replacement-content exclusion from displacement support, independent qualifications, competing revisions, exact earlier captures, no reinstatement and equivalent recomputation. Retain rejection cases for unauthorized replacement content.
> If the existing providers cannot supply suitably distinct findings for a comparison, use a controlled schema where appropriate and record the limits of the resulting evidence. Don't manufacture a new production capability solely to support the comparison.
> Record this as a task clarification within the accepted decision. Revisit newly validated replacement findings when a mechanical provider has an actual requirement for them.

2026-12-18, clarification of existing displacement grounds semantics under MODEL’s delivery-role distinction, in response to Derive and disclose round 1 Q1

> Choose option 1. Keep qualified displacement grounds as support for both supersessions and withdrawals, subject to the ordinary delivery-role rules.
> When an investigator acquires a displaced entry as support, its accompanying displacement grounds constitute a supporting acquisition of the qualified judgment explaining the displacement. Later changes to the declaring producer’s supporting inputs through publication can therefore reach the reader. Preserve this behavior even when the grounds are supplied automatically.
> Three qualifications apply:
> - If the displaced entry is supplied solely for historical review or as a fixed object of examination, its accompanying displacement grounds retain that role. Separate supporting acquisition establishes the ordinary dependencies.
> - Receiving displacement grounds does not establish acquisition of the replacement entry, its content or its membership. Those require an independent dependency route.
> - Mere notification of a displacement, with access to its grounds but without delivery of them, does not establish supporting acquisition of those grounds.
> Add controlled comparisons isolating these distinctions for supersession and withdrawal. Include a collection member so that concern-wide sensitivity cannot obscure the result. Preserve independent routes and the ordinary timing rules.
> Record this as a task clarification preserving existing semantics under MODEL’s delivery-role distinction. Assess the usefulness and breadth of warnings inherited through displacement grounds during integrated trials, particularly given the extension to transitive propagation.

2026-12-18, on separately authorized hosted verification through PostCode’s configured ChatGPT integration on public Cockatiel and controlled fixtures, including retries within the cap and only qualified validation evidence in Git

> Authorize the live trials with a 180-request cap

2026-12-18, after acceptance of the integrated review, on catalogue delivery, the next planning discussion and task status. Brackets expand temporary work labels.

> Retain automatic acquisition of the visible attribute catalogue as support provisionally. No further architectural decision is required at present.
> Before [information model] closure, undertake one bounded investigation of the startup paging behavior identified in integrated review round 5, observation O1.
> Change startup catalogue delivery to supply the complete visible catalogue whenever it fits within existing resource bounds, retaining paging as a fallback. Preserve visibility, dependency scope, captured populations, continuation semantics and the ability to accommodate multiple subject Entities. Limit the change to startup catalogue delivery.
> Repeat the original two-operation crowded trial in a fresh Session, preserving the original fixture, definition ordering, operation, questions, instructions and provider configuration as closely as possible. I authorize this additional hosted verification.
> Compare with the original crowded trial:
> - Which definitions were delivered and subsequently inspected.
> - Whether the investigator acquired the relevant entries, recognized the competing interpretations and appropriately reused or revised the existing concerns.
> - The quality and qualification of the resulting judgments.
> - Startup and cumulative delivery sizes, provider requests, token consumption and elapsed time.
>
> Distinguish successful delivery from successful discovery and substantive use. Record the tested versions and any limitations on the comparison. Verify the delivery change with appropriate offline coverage, including fallback paging and resource bounds.
> Assess whether to retain the delivery change in light of the results. Defer relevance ordering, alternative discovery mechanisms and broader catalogue optimization. Update the existing backlog entry to reflect what was learned and what remains unresolved.
> If the trial is inconclusive, record the limitation and proceed toward closure without extending the investigation. The practical usefulness and cost of catalogue-triggered warnings remain questions for operational reassessment.
> Treat this as a bounded implementation and verification follow-up within the accepted [information model] decisions.

> Record that planning returns to [reconsideration] after [the information model]. Prioritize the distinction between actual delivery and eligible supporting evidence for each assessment, particularly for mixed survey publications.
> Revisit evidence eligibility, Mechanism classification, Book function, maintenance authority, initial supply and advisory handling together when choosing the next planning boundary. Consider their combined implementation with manually sequenced trials before operational recursive reassessment.
> Leave the exact division into plans and their sequence for that discussion. Carry forward [the information model’s] evidence on broad warnings, shared production inputs and restricted causes. No further design or implementation of these capabilities is required for [information model] closure.

> Keep the task active for now

2026-12-18, on shared startup catalogue delivery after integrated review round 6

> regarding the question you asked me:
>
> Choose option 1. Use a shared 96,000-character startup allowance for catalogue definition content, allocated fairly across distinct Entities with spare capacity redistributed. Preserve the existing individual page, response and dialog bounds.
>
> The rationale is to retain the demonstrated discovery benefit of expanded startup delivery while preserving investigative headroom, particularly because conversation history is resent on subsequent requests.
>
> Preserve structural Entity information, visibility, catalogue dependency scope, truthful coverage and usable continuation for every Entity. Keep ordinary on-demand paging unchanged.
>
> Include a controlled regression demonstrating successful startup and usable continuation under the crowded 45-subject conditions that triggered the finding. Also check mixed catalogue sizes, duplicate Entities and oversized definitions.
>
> Treat 96,000 as a provisional operational choice, subject to experience with representative multi-Entity investigations. Record the trade-off. No further hosted trial is required for this correction.

2026-12-18, after round 9 and the owner qualification disclosure correction

> yes, the review is sufficient, proceed

On completing the plan and task and publishing the closing commits to draft PR #18, with merging separate

> Complete the plan and task and push the closing commits

On merging PR #18 after publication of the closing commits

> when that's done go ahead and merge the PR.  i grant you the necessary permissions to do that hopefully you won't need to prompt me

## Outcome

Completed all four milestones of the [plan](../../docs/plans/information-model.md)
on unchanged Session inputs. Investigators can discover attributes, acquire
qualified entries for a stated purpose and distinguish competing accounts
from independent collection members. Reconsideration warnings trace changes
through supporting deliveries up to publication and through current references.
Displacement grounds inherit the delivery role. They confer no acquisition
of the replacement. Warnings leave standing and earlier captures intact.

The agreed clarifications preserve separate Book relationship descriptions
and group exact recognition coverage records by module and method. Controlled
mechanical revisions exercise authorized withdrawal and reselection of
validated findings. Production authority for replacement content is unchanged.
No further scope changes were required.

Visible catalogues remain supporting acquisitions provisionally. Distinct
Entities share a startup allowance of 96,000 UTF-16 code units for definitions.
Reassess [discovery and warning costs](../../docs/backlog.md#crowded-attribute-catalogues)
and [restricted warning counts and cost](../../docs/backlog.md#restricted-warning-cost)
in representative use. The [planning handoff](../validation/information-model/crowded-startup.md#planning-handoff)
returns to reconsideration, prioritizing which delivered inputs qualify as
evidence for each assessment. Shared survey inputs gave two covering answers
the same four warnings. Restricted causes can reach readers who cannot
inspect their origin.
Recursive reassessment remains outside this task.

## Verification

- The human accepted the three intermediate reviews and the
  [nine-round integrated review](../reviews/information-model/2026-12-18-integrated-disposition.md).
  After the final owner disclosure correction at `4fc8e9b7`, the build,
  type check, 60 focused tests and all 695 offline tests passed. The final
  correction was verified without another independent review.
- The [hosted trials](../validation/information-model/complete-system.md)
  at `eb414553` used 91 requests across six Sessions. The
  [crowded repeat](../validation/information-model/crowded-startup.md)
  at `b3dcf6dc` brought the total to 101 of 180 authorized requests.
  Startup delivered all 47 definitions instead of 32. The investigator
  recognized the conflict and revised existing concerns. The pair used ten
  requests versus six and 414,283 input tokens versus 192,413. One repeat
  cannot establish typical benefit or cost.
- Subsequent checks were offline. With 45 crowded subjects, startup used
  95,436 units for definitions and every continuation retained its captured
  population after a later establishment. Checks also covered redistribution,
  duplicate Entities, oversized definitions and restricted owner qualifications.
- Checked the review targets, hosted receipt totals and relative links in
  changed Markdown. Product and test files remained unchanged through
  review acceptance at `90a697fb` and plan completion at `b515ef6c`.
