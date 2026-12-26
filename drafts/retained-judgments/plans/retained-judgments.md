# Maintenance and revision of retained judgments

Status: in preparation
Created: 2026-12-25
Updated: 2026-12-26

<a id="boundary"></a>
## What the caller should be able to do

An organizer discovers that a tag called “Failure isolation” conflates
preventing a failure with limiting its consequences. Several pages use
the tag. Who can change its meaning? What evidence supports that meaning?
Which uses would need another look? If the responsible investigator
examines the objection and upholds the definition, can the pages stand
without rerunning every investigator?

[The information model](information-model.md) records exact selections,
exposure and changes. [Nested investigations](nested-investigations.md)
let an investigator request another investigation and separately obtain
its findings. Neither gives the caller a reliable way to discharge a
particular outstanding obligation and see which other work that resolves.
Today an organizer can also supply focused Book judgments whose inputs
and later revision authority differ from those of the focused investigation.

The application identifies who maintains a judgment. An authorized investigator
can object to it, request fresh work within its repertoire and see what
remains afterwards. The host can also register advisories for specified
publication events. Use [placement changes](#placement-fixture) as a
controlled example. Page composition planning will determine production notification policy.
Application clients can inspect outstanding work and request supported
investigations, including both Book surveys. Apply the same
responsibility, evidence, publication and outcome rules from the first
assessment onward. Book integration belongs in this plan because
today's organizing workflow depends on cross-inquiry authorship.

| Intent | Expected behavior |
| --- | --- |
| Inspect an exact capture, entry or earlier execution | Return the permitted historical selection and distinguish captured from subsequently known status. No execution. |
| Require an exact assessment as input | [Supply the fixed selection](../decisions/evidence-and-guidance.md#assessment-selection) as guidance with its qualifications and status. Check any requirement for current support separately. |
| Inspect current retained information | Return standing information, qualifications, omissions and status, including any outstanding work. No execution or claim of settlement. |
| Evaluate ordinarily | Preserve compatible reuse, including reusable shortfalls. When a run is needed, apply the assessment rules below. Reuse alone discharges nothing. |
| Assess explicitly afresh | Where the request permits fresh execution, bypass reuse for the named inquiry, even when settled. Check prerequisites, review the entire responsibility set and account for the result. |
| Obtain settled support | Use settled retained work. Renew equivalent support and deliver changed, already settled evidence to active callers. Where further automatic settlement is needed, take the applicable failure path with a distinct reason. |

**Explicit sequencing in validation.** A purpose-built trial can request
individual executions of known inquiries through the [internal execution
mechanism](../decisions/focused-book-organization.md#independent-execution-and-access)
and inspect status between steps in one retained Session. The trial
specifies the sequence. No human needs to direct it. It uses normal
authorization, advisory authorship, evidence checks, costs and outcomes.
This adds no general client operation to direct arbitrary maintainers
or submit advice. Clients stay within the [application boundary](../decisions/internal-application-api.md#shared-application-boundary).

The application determines inquiry settlement, enforces it for supporting inputs,
reports what blocks progress and refreshes inputs from retained state.
Separate planning for automatic settlement covers choosing and running
prerequisite work, coordinating resumption
across that work, repeating checks and executions after publication,
and providing the end-to-end request to obtain a settled assessment.
There is no interim scheduler, permissive use of unsettled support or
fallback that silently runs a producer. Explicit nested evaluation stays
available within its repertoire. See [failure behavior](../decisions/assessment-execution.md#failure).

Stay within the supported Session, its captured inputs, existing operational
limits and authorization. Preserve immutable history, independent architectural
authorship, qualified partial results and exact inspection. Exclude maintenance
transfer, cross-Session migration, changed-worktree analysis, retry-policy
redesign, background reassessment, production Page Composition and
development of a new production investigation repertoire.

<a id="success"></a>
## Success criteria and risks

Evaluate the [worked case](#worked-case) and [controlled comparisons](#validation)
against all six [decisions](#contracts). Completion requires evidence
from the supported paths after the [coordinated switch](#delivery).

- An authorized caller can trace a judgment to its maintainer, see why
  work remains and explicitly sequence the necessary assessments. On
  each branch the caller can distinguish fresh work, eligible renewal,
  independent outstanding obligations and a request blocked by missing
  automatic settlement.
- A maintainer can defend or change its whole judgment on fresh support.
  No other investigator can change it. Exact earlier answers, receipts
  and reasons survive. Reapplying a Lens reflects current assessments
  and attribution while exact presentation stays unchanged.
- The Book investigations can develop and correct a useful guide within
  the supported authority and resource limits. Use the [live trials](#live-book)
  to check for missed discoveries, lost organizing capabilities, excessive
  review costs and failures to finish after advice. Report what the
  investigators accomplished as well as what the mechanism allowed.

Resolve defects in the mechanism within the plan. Bring evidence of an
impractical contract, a material loss of usefulness or a verification
gap to the human before accepting the affected milestone. Changes to
authority, evidence eligibility or the boundary with automatic settlement
require a design decision. Preserve the trial evidence for subsequent
planning even where no change is warranted.

<a id="worked-case"></a>
## A bottom-up reassessment trial

Have Global Book Survey establish the focus and node used below.
Architectural Survey A explains isolation in a group of modules. A reports
that a module's visible attributes include none defined for recovery policy.
It acquired the complete visible catalogue **as evidence** for that claim.
Organizing Focus F acquires A's account a₀ and cites it in the grounds
for tag definition D. Node Characterization N acquires D and applies it
to a page. Each inquiry completed its own assessment. The trial selects
A, F and N directly as needed. Start each branch from the same settled
chain with no other supporting routes.

1. Have another authorized Architecture producer establish visible
   attribute K on that module. In a control add a Book attribute on the
   same module instead. A cannot see it and F and N only browsed the
   catalogue, so the control leaves all three settled.
   After K ask for N's status. It identifies the path through F and A
   to K. Inspect A's work and
   request A afresh. With discovery alone, K would have no such route.
2. Suppose K concerns logging. A acquires the updated catalogue and
   confirms the unchanged claim about recovery policy. Keep the new
   receipt with this assessment. Renew F's eligible dependency on a₀.
   Recompute status through D. N and F can both settle without executing.
   Preserve the earlier receipts and warning.
3. If K concerns recovery policy and A replaces a₀ with a₁, run F
   explicitly. F can acquire a₁ as evidence, confirm D with unchanged
   grounds and explicitly replace its citation of a₀ with a₁. N's
   eligible dependency on D can renew without execution. The earlier
   assessment of D still cites a₀.
   If F changes D's meaning, grounds or qualifications, run N. The
   assignment still names the exact old D until N decides what to do.
4. Return to the state just after K. Try F first while A is unsettled.
   F can start. Its request for A as evidence fails. F may find
   independent support or have to stop short of a complete assessment.
   Seeing the old account in review material cannot justify confirming
   D. A new run that no longer needs that account must justify all
   retained citations and references. No later step is launched for F.

Start again with all three settled. A surveyor who acquired the
assessment of definition Y in a vocabulary preview advises F about Y.
F maintains both Y and D. N's use of D still requires F to settle.
The objection to Y creates no change cause on D merely through common
maintenance. If F revises Y and confirms D, N can remain unchanged.
If N also has an independent advisory, that obligation
survives. This is why a list of changes to selected entries cannot by
itself answer whether supporting work is settled.

<a id="contracts"></a>
## Governing decisions and migration

Use the following decisions together. The implementation starts from
the [information model](information-model.md) and [nested investigations](nested-investigations.md)
in one retained Session. Read the [application specification](../app-specification.md),
[core concepts](../core-concepts.md) and [architectural constraints](../architectural-constraints.md)
with the scoped supersessions in each record.

- [Maintenance of attributes and answers](../decisions/retained-attribute-maintenance.md) — The ledger currently admits competing concern entries and supplied answers. It lacks complete assessments and registration with each binding. Mechanical policies need per-subject assessments even when sharing a provider pass.
- [Reassessment advisories](../decisions/reassessment-advisories.md) — Current disagreement reports and supplied answers create no advisory obligation. The host lacks recipient dispositions and checks on the sender’s support after registration.
- [Evidence and guidance in investigations](../decisions/evidence-and-guidance.md) — Current startup can turn discovery into support. Historical access, attribution, Entity-only referent discovery and producer reports need corresponding changes.
- [Inquiry settlement and equivalent renewal](../decisions/inquiry-settlement.md) — The current propagation and warning mechanisms do not derive outstanding work from maintained assessments or renew equivalent support.
- [Executing and publishing assessments](../decisions/assessment-execution.md) — Current evaluation can proceed with flagged support. It lacks whole-responsibility review, the required refresh and failure boundary, and capture of renewed bases.
- [Maintenance of Book organization](../decisions/book-organization-maintenance.md) — The existing survey gate, targeted Page Situation, intermediate coverage, supplied focused judgments, shared relationship objects and limited repertoire still govern implemented behavior.

Adoption changes the requirements. Until the switch, supported operations
still use their existing contracts. Describe their actual limits and keep
the controlled contracts isolated. Advertise each new capability only
after verifying the corresponding application path. No new permission
to spend resources, initiate work or expose restricted information follows
from the change in requirements.

<a id="delivery"></a>
## Delivery and reconciliation

Review the mechanism and its Book application separately within one
transition. **Slices 1–3 exercise the new rules only through
controlled contracts in isolated Sessions.** Use the real application
paths and ledger. Keep supported contracts and their tests working under
the existing rules. A caller cannot choose between authorities or mix
them in one Session. Reject a mix of superseded permissions and new
maintenance authority both at assembly and at acceptance. In slice 4
switch all supported paths together and remove superseded permissions.
Verify the switch through direct, nested, scripted and hosted paths.
No interim compatibility mode ships.

| Slice | Integrated result and exit evidence |
| --- | --- |
| 1. Identity and standing | Extend schemas, registration, ledger and result contracts. Show one inquiry maintaining its own answer and dynamic attributes, exact comparisons using general referents and protected method bindings. Test restricted reverse discovery. Use the real dependency provider on empty and excluded subjects. Prove atomic rejection and exact historical access through application selection. |
| 2. Advisory and assessment | Exercise two independent investigators from registration through an advisory, explicit fresh run and complete publication. Use a real application caller to request the controlled Global Book Survey. Review the controlled contracts needed by slice 3. Append and retrieve `work-note`, `source-relevance` and `book-survey` reports through interruption. Apply classification, delivery, ancestry, citation and review checks. Verify blocked support, missing obligations, bounded repair and preserved independent effects. |
| 3. Status and renewal | Extend status and current bases across the full dependency graph, including empty values and inventories. Demonstrate confirmation and consumer renewal on the [trial chain](#worked-case). Have the application caller inspect routes, history, selections and costs. Validate cycles and changed eligibility. Review a small live trial and bounded capacity checks before the switch. |
| 4. Switch all supported contracts | Integrate Global and Local Book Survey, brief identity, independent focused work, map access and host-generated advisory support. Exercise placement notifications only in the fixture. Switch these together with Architectural Survey, functionality, state behavior, selected-content and follow-up investigations and mechanical production. Retire inconsistency reports, superseded supply, gates and relationship operations. Require the cross-contract evidence below. |
| 5. Integrated evaluation | Run the cross-cutting controls, substantive Book trials and independent assessments below. Reconcile documentation, fixtures and outstanding review findings. Report gaps and evidence for automatic settlement. |

**Slice 2 setup for the trial.** Supply controlled versions of Global
Book Survey, Architectural Survey, Organizing Focus and Node Characterization
in isolated Sessions. Cover the [worked case](#worked-case), including
the supporting catalogue acquisition and an independent producer able
to establish the new attribute. Exercise these contracts before moving
to slice 3.

- Have Global Book Survey establish the brief concern and a prospective
  PageNode through authorized operations. Check that the binding registers
  the focus and that the node registers its characterization. The survey
  cannot supply either answer.
- Let Architectural Survey establish the account on its own evidence.
  Have the focus maintain its brief, rationale and tag family and the
  characterization maintain the node's placements. Check the separate
  executions, applicable startup roles, acquisitions and publications.

In slice 3 reuse this setup for the live chain. Vary the number of tags
and advisories for the capacity checks. The harness can arrange requests
and inputs. It cannot install finished judgments or grant maintenance
authority. Slice 4 integrates the full production contracts, including
Local Book Survey, and switches all supported paths together.

**Slice 3 live trial.** Before starting the switch, run a small real-agent
version of the [A, F and N trial](#worked-case) under the controlled
contracts in an isolated Session. Use explicit sequencing and actual
delivery and publication paths. Check whether agents confirm unchanged
judgments or reword them, update citations independently and complete
review of all responsibilities within budget. Count citations kept,
added, explicitly removed and replaced. Count revisions attributable
only to changed referents. Check whether those identities belonged in
the judgment or the agent was merely crediting a source. Record repairs
for missing sources or attribution, revisions, stops, reacquisition costs
and consumer executions avoided. Review the evidence and address failures
of the mechanism or instructions before slice 4.

During reassessment have the investigator consult an earlier optional
`source-relevance` note and follow its acquisition link. Compare what
the receipt alone reveals. Check whether the note helped select a source
and whether the investigator acquired fresh evidence for its conclusions.
Reading the note alone supplies none.

**Slice 3 capacity check.** Before the switch sample a growing family
and a small family with accumulated advice under the [full review
controls](#live-book). Include a large prior judgment with a decisive
qualification beyond the first excerpt and substantial grounds and
citation attribution. Compare successful continuation, an omitted
continuation and exhaustion of the total allowance. Check refusal to
confirm unseen material. Keep broader live comparisons in slice 5.

**Slice 4 review points.** Review the Book migration against the survey,
focus, characterization and map workflows. Separately review the non-Book
migration against architectural investigations, structured answers,
follow-ups with fixed and current inputs and mechanical policies.
Record findings and verify corrections for each before reviewing the
integrated switch. Both reviews cover one transition for all supported
contracts.

**Slice 4 exit evidence.** Exercise initial and fresh
execution under each supported contract. Verify exclusive maintenance,
one standing entry per concern, one final assessment, complete dispositions,
settled supporting inputs and applicable citation and delivery checks.
Recover displaced answers and fixed selections through application clients.
Include an independent Architectural Survey correction while its caller
waits, structured answers with follow-ups, and [shared mechanical work](../decisions/retained-attribute-maintenance.md#method-map)
under the real policy grants. Mechanical checks use actual finding and
evaluation records. Run the existing regression suites, identify each
intentional change of contract and retain positive continuation cases.

**Slice 4 live verification.** Run focused trials through the actual
inference integration with the changed production instructions. Include
tool and response-schema instructions. Exercise each affected behavior
across Book and non-Book investigations. Earlier controlled trials and
scripted regressions alone cannot establish that the production guidance
works. Include the following non-Book cases.

- Request Architectural Survey and functionality accounts. Reassess
  an unchanged answer on fresh support. Check the agent's treatment of
  prior material, its grounds and citations, and whether it confirms the
  judgment without unnecessary revision.
- Use the [two diagram contracts](../decisions/retained-attribute-maintenance.md#diagram-requirements).
  Ask the state-behavior Lens about a stateless module and about one
  with state-dependent behavior. Check the explanation of statelessness
  and the model for each affirmative interpretation. Invoke an exact
  retained follow-up promising a diagram. Check that prose alone cannot
  fulfill that promise and that the conditional answer cannot satisfy
  the explicit request through reuse.
- Exercise changed selected-content and follow-up instructions with
  fixed material and a separate current input. Check the agent's use of
  each after displacement, including how it supports any current claim.

Set the authorized request limits in the implementation task. Record the
instruction version, questions, outcomes, costs, failures and repairs.
Repeat affected trials after instruction changes. If live verification
remains incomplete, record the gap and obtain explicit human acceptance
before treating verification as sufficient. The [integrated Book
trials](#live-book) separately assess usefulness across investigations.

Use the [contribution architecture](../architecture/contributions.md)
and [Book architecture](../architecture/book-organization.md) to
trace all paths, including scripted and hosted producers. Key changes are
concentrated in the following areas.

- [Attributes](../../src/lib/contributions/attributes.ts), [ledger](../../src/lib/contributions/ledger.ts)
  and [method authority](../../src/lib/contributions/method-authority.ts)
  currently admit alternatives, separate registration from some
  production and lack maintainer checks. Cover establishment, replay,
  repair, pooled submissions, authorization, confirmation, withdrawal
  and immediate dispositions. Check advisory targets against deliveries
  and expose qualified [history](../decisions/reassessment-advisories.md#advisory-history) across assessments.
  Keep delegated policy privileges narrow.
- [Item and investigram referents](../../src/lib/contributions/model.ts)
  and [reverse discovery](../../src/lib/contributions/production.ts) currently
  assume Entity identities. Extend submission, validation, storage,
  delivery and both scopes of reverse discovery. Keep Entity-specific
  checks in method authority
  and [native selection](../../src/lib/contributions/native-selection.ts)
  confined to actual Entity references. Check both item and owner scope.
  Add keyword and schema checks, ordered append, history and bounded
  access for [Execution Reports](../decisions/evidence-and-guidance.md#execution-reports) in the investigator protocol
  and ledger. Include report traffic in existing budgets and traces.
  Remove `statement` from producer submissions, including the
  [hosted schema](../../src/lib/investigation/openai/contribution-protocol.ts),
  and its withholding flag from [nested reports](../../src/lib/contributions/nested.ts).
- [Production](../../src/lib/contributions/production.ts), [acquisition](../../src/lib/contributions/acquisition.ts),
  [discovery](../../src/lib/contributions/discovery.ts) and [status](../../src/lib/contributions/status.ts)
  need role-aware delivery and reproducible supporting paths. Today's
  traversal follows the entry's original owner. Preserve that provenance
  and follow the current assessment's basis for eligible supporting reads.
  Distinguish fixed material from requirements for maintained judgments
  per input in the [executor](../../src/lib/application/executor.ts) and
  [dialog](../../src/lib/contributions/dialog.ts). Preserve the exact stored
  question across executions. Retain
  [cause timing](../../src/lib/contributions/association-causes.ts). Share
  graph work where useful while keeping the different inquiries about
  change, ancestry, responsibility and settlement independently testable.
- [Evaluation](../../src/lib/contributions/evaluation.ts) and [nested requests](../../src/lib/contributions/nested.ts)
  need preparation, rechecks and outcomes at each boundary. Use the same
  [ordered dispatch in `conductDialog`](../../src/lib/contributions/dialog.ts) and
  [admission checks in `nestedEvaluation`](../../src/lib/contributions/nested.ts)
  for separate actions and [evaluation with an advisory](../decisions/reassessment-advisories.md#evaluation-with-advice).
  Preserve budget checks between actions, shared attribution and truthful
  failure reasons.
  Exercise mandatory checks through explicit fresh, ordinary, direct and
  nested calls. Reuse of an earlier terminal failure cannot supply a
  missing assessment.
- [Answers](../../src/lib/contributions/answers.ts), contract checks, retained
  support, presentation, application results, agent protocols and guidance
  must agree on answer cardinality, exact selection, partial delivery,
  confirmation, [captured basis and identity](../decisions/assessment-execution.md#projection-identity),
  status and history. Today's [answer assembly](../../src/lib/contributions/answer-support.ts)
  follows citations on original content and grounds. Resolve the selected
  assessment's attribution in delivery, inspection, answer assembly and
  [identity](../../src/lib/contributions/support-identity.ts). Preserve
  qualification and provenance throughout cited support. Version affected
  methods and captured contracts. Remove the inconsistency report type,
  agent instructions, submission and validation paths, endpoint indexes,
  status and retrieval fields, assembly, identity and presentation logic.
  Update controlled providers, scripts,
  documentation and validation renderers. Preserve exact old captures
  without adding a persistent compatibility format.
- Reconcile [organizing operations](../../src/lib/contributions/book-organizing.ts),
  [focused accounts](../../src/lib/contributions/book-accounts.ts),
  [assessment checks](../../src/lib/contributions/book-assessment.ts),
  [tools](../../src/lib/contributions/book-tools.ts) and [map access](../../src/lib/application/book.ts).
  Check direct clients as well as investigator access. Eliminate any
  caller that still infers authority or completion from map membership,
  supplied answers or the latest invocation.

## Book evaluation contracts

### Repertoire trials

Evaluate whether named investigations and subject selection can express
recurring needs such as explaining several collaborators jointly.
Use the injectable repertoire for controlled temporary investigations or
a few bounded perspective choices. Keep Book prose out of Architecture.
Record what was needed, expressible, actually learned and used. Stubs can
prove routing and permissions. Use real answers to assess usefulness.
Report findings for separate repertoire planning, including overlap with
human-facing investigations. This plan neither adopts new perspective
parameters nor decides how they would affect identity.

<a id="placement-fixture"></a>
### Testing host-generated advisories with placement changes

Use a **controlled contract** for the following notifications. The implementation
establishes the host's ability to register advisories from accepted
publication events. Page composition planning will decide which placement changes warrant
notification in production, which endpoints and inquiries to advise and
how the composer should respond. Preserve [current PageNode eligibility](../decisions/book-map-and-qualified-access.md#pagenode).
Leave additional page properties and registration requirements to page composition planning.

In the fixture, adding, superseding or withdrawing a tag assignment
advises the eligible inquiry identified by the affected PageNode. For
a relationship check both endpoints. For a replacement take the union
of old and new affected nodes and advise each eligible PageNode once
about the whole change. Use its answers attribute even before assessment.
Exclude AccountNodes and Architecture recipients. Confirmation generates
no advisory. Node description and label changes follow ordinary dependencies.

For example, replacing Storage → Cache with Storage → a focus AccountNode
advises Storage and Cache once each when their PageNodes identify the
controlled Book-domain Page Composition inquiries. The focus receives
none. A new inbound link advises the eligible inquiry even after an empty
inspection. A different composer that merely inspected the endpoint can
discover the link on another lookup. Inspection creates no subscription.
Dependencies through actual support remain independently applicable.

<a id="validation"></a>
## How to tell whether it works

### Controlled cases

Exercise public and internal integration paths, malformed submissions
and realistic delivery limits. Use the actual application contracts for
the behavior under test. Record exact identities, before and after status,
actual receipts, reasons and surviving changes. The following controls specify expected results. Record actual observations separately.

| Case | Decisive observation |
| --- | --- |
| Registration before lookup | Establish a node, brief and native module. Discover their maintainers and inventory changes before individual access. A rejected mixed pool leaves none. A declined nested request has no registration side effect. |
| Authority from first publication | Attempt to supply a first answer, change an incidental entry, re-adopt a withdrawn use, move between different maintainers or bypass a method grant via a peer. Reject unauthorized work atomically. Allow an authorized compatible move and preserve both histories. |
| One concern versus a collection | Reject two additions or competing supersessions in either order. Replace a designation while retaining exact members. Withdraw it, inspect history, report an old answer and explicitly re-adopt. Revise one collection member and compare member-only and set readers. |
| Expressiveness | Find all four names in the naming example, including displaced matches in history. Contrast model plus explanation, two interpretations with only one diagram, two qualified diagrams and complementary models. Check exact follow-ups, selective delivery, required versus optional fulfillment and changed qualification on one reading. |
| Mechanical coverage | Share a batch across covered, partial and unevaluated subjects. Use a real qualified partial export assessment as settled evidence within its limits. Contrast a failed subject and the controlled partial finding that cannot confirm a full account. Check recomputation after withdrawal, recognition coverage order, assessed emptiness and immediate disposition of mechanical advice before and after assessment. |
| Advice during a run | Address an unassessed inquiry, then an active caller during nested work. Deliver at resumption and again check for late arrivals at acceptance. Omit an advisory and an optional target. Repair explicitly or withhold publication. Compare independent, bundled and host-generated advice and check when each takes effect. |
| Evidence independence | Follow an earlier answer, incidental entry, specified dependency and empty judgment back to the recipient. Compare literal reuse, a misleading bare-item corroboration, exact examination, a separate independent source and restricted ancestry. Test uncited exploration, guidance-only claims, unchanged citations and a decisive qualification beyond the first excerpt. |
| Inventory versus value | Add the first visible definition, register an unanswered inquiry, change standing in all-history lookup, change only a listed judgment and add an unseen match beyond a page. Compare captured continuation to recapture. Distinguish empty inventory, unassessed attribute and repeated assessed empty value. |
| Timing and renewal | Run [both orders](#worked-case), the direct and indirect K example, a same-batch peer and an unrelated advisory. Vary citation, qualification, exact membership and downstream eligibility independently. Follow later changes on renewed and abandoned inputs. Remove the last origin in a cycle. |
| Operational failures | Cover every [failure point](../decisions/assessment-execution.md#failure), including advice against already acquired support, successful publication followed by new work, pending context recursion, active caller refusal, completed sibling reuse, optional child failure and shared exhaustion. Distinguish cancellation, invalidation, provider failure and a missing capability. |
| Organizing help | Start local work with no global answer or underlying node answer. Follow exact displaced material through advice. Request a different node while the caller waits. Keep the active caller's dispositions for its own execution. Interrupt a survey after node registration and successful focused work. Recover those effects without recovering proposed coverage. |
| Focus and placement | Discover the purpose before any answer. Confirm the brief and focus answer while changing a definition. Verify the derived entry link survives confirmation, changes on revision and remains exact in earlier answers. Reject a missing brief. Reassess a characterization with a tentative placement, explicit withdrawal and unrelated confirmation. Check family discovery, exact perspective uses, no second arrangement and no publication based solely on placement guidance. |
| Navigation | Inspect an empty endpoint and an unassessed distant node. Introduce an inbound link, revise only its label, move an endpoint and withdraw. Check reciprocal disagreement, duplicate assignments, disclosed limits and independent map captures. In the fixture check recipients, confirmations and AccountNode and Architecture exclusions. |

### Assessment and answer controls

- **Trial authority.** In one Session use the [explicit sequence](#boundary)
  for A, F and N and recover after a stopped characterization. Trace
  the trial's internal choices separately from investigator requests.
  Check that a client can request surveys and inspect outcomes without
  evaluator access.
  Require authorized authors for advice. No host-selected prerequisite,
  replay to elicit a choice or new client power is needed.
- **Whole assessment.** Reassess definition Y with another concern X
  under the same maintainer. Run once with a populated X and once after
  withdrawal to an empty X. Reject silence about X in both cases.
  Renew eligible readers on equivalent confirmation. Vary the
  grounds alone, weaken a guarantee and fail a fresh run. With X empty,
  also add and withdraw an entry between checks. Check each reader's
  resulting obligation. Use one set of grounds for a populated concern
  and its entry. Confirm by reference with a new execution explanation.
  Check that a changed explanation alone gives consumers no work.
  Repeat for a collection, including an inquiry with no standing entries.
  Require explicit assessment of membership even when confirming every
  existing member. Confirm the set without rewriting its grounds.
  During review try to acquire the earlier value directly and
  through a retained consumer using compatible roles. Both paths must
  respect the temporary restriction. After failure recover the previous
  basis and any real obligations.
- **Answers.** Exercise [examination and decomposition](../decisions/retained-attribute-maintenance.md#attribute-assessment)
  through the application. Accept justified withdrawal to an empty answer
  in the former. Reject completion without the required designation in
  the latter and without a required diagram. Check inability, a report
  of no further findings and a historical return separately. Preserve
  earlier answers, grounds, exact selections and attempts.
- **Diagram requirements.** Exercise the [two promises](../decisions/retained-attribute-maintenance.md#diagram-requirements)
  on the same module through the Lens and an explicit diagram follow-up.
  Check the advertised capabilities and test reuse in both orders.
  A grounded finding of statelessness can fulfill the Lens initially or
  replace a model on reassessment. It cannot fulfill the explicit promise,
  including through reuse. Distinguish inability to decide. With one
  affirmative and one negative interpretation, supply a model only for
  the affirmative reading. Verify full Lens fulfillment and the unmet
  diagram requirement for the negative reading under the explicit request.
- **Failure after success.** Fail a required-diagram attempt with and
  without an outstanding advisory. Check earlier standing, dispositions
  still due and downstream settlement. With no prior obligation, check
  that expressing doubt alone leaves settled support available. Compare
  ordinary reuse, exact earlier presentation and visible attempt history.
- **Operational history.** Have a controlled page composer discover a
  failed investigation without an answer or report and attribute the
  failure to that exact attempt. Refuse supporting acquisition of the
  record and of the listing, including the latest completed attempt.
  Check bounded continuation and restricted disclosure. After a later
  success verify that the host can show the new outcome alongside the
  unchanged attribution. Reuse and pre-execution refusal add no execution.
  Reject inference from failure alone that an earlier model is wrong.
  Have two investigators inspect each other's attempts. Include a failed
  voluntary run. Check that neither acquires a reassessment obligation
  through those reads. Repeat with a focus inspecting survey history and
  verify that the next survey can start without blocking use of the
  focus's otherwise settled definitions.
- **Interpretation and identity.** Distinguish prose complementing one
  diagram from a second interpretation lacking its required model.
  Use a shared model with distinct grounds, limitations and a follow-up
  pertinent only to the second reading. Select each interpretation
  exactly, including through a Book description. Preserve the earlier capture
  when just one qualification changes. Compare [Projection identities](../decisions/assessment-execution.md#projection-identity)
  and payloads across changes to uncited support, renewal of a consumer,
  equivalent confirmation and an attempt-only failure.
- **Citation changes on confirmation.** Run [step 3](#worked-case) with
  a₀ cited in D's grounds. Check N's renewal after F cites a₁ and
  compare a change to the grounds themselves. Test adding, removing
  and replacing citations, including replacement from another attribute.
  Hold acquisitions fixed and swap which of two findings cites a source.
  Compare exact attribution, resolved qualifications, earlier receipts
  and Projection identities. Test a reader's independent acquisition
  of the cited source separately. Reject a citation to displaced a₀.
  Repeat during an active consumer's wait. Renew an equivalent input
  without changing the recipient's earlier record of citations seen.
- **Reuse and attribution.** Compare two versions of B's answer using
  the same item X through A's assessment or as independently grounded
  literal content.
  Confirm A, changing only its citation from S to T. Without executing
  B, check T on the renewed use, S on the literal use and S in the
  original capture and receipt. Check B's own citations and the new
  Projection identity. Repeat with two distinct maintained uses of X.
  Then include a maintained use and a literal reuse in one Projection.
  Check T and S remain attributable separately despite the shared address.
- **Citations and repair.** Exercise [content](../../test/contribution-answers.test.ts)
  and [grounds](../../test/contribution-modules.test.ts) citing local work.
  Compare joint establishment and reaffirmation with review alone, an
  unseen peer output, missing delivery and a prohibited reference.
  Show the attributed citations of several definitions, then confirm
  by reference without restating them. Omit one external source. Verify
  the review material identifies the need before submission. If still
  missing, require repair and compare fresh acquisition, explicit
  replacement and explicit removal with sufficient independent support.
  Conversely, deliver S as evidence but omit its attribution to D from
  the review material. Block confirmation until F receives the missing
  attribution and has a chance to reconsider.
  Check that [repair fallback](../../src/lib/contributions/partial-retention.ts)
  cannot turn guidance or a missing receipt into eligible support.
- **Partial content and options.** Reach prose from a failed diagram
  through both item routes before and after an unrelated successful
  answer. Check literal reuse with independent support. Invoke an exact
  option, withdraw the offering answer and reuse an earlier item.
  Compare changes to the original producer's inputs with changes to a
  separately acquired supporting input. Repeat with a direct metadata read.

### Evidence and startup controls

- **Catalogue timing.** Adapt the [catalogue knowledge test](../../test/publication-dependencies.test.ts)
  to the [K example](../decisions/inquiry-settlement.md#catalogue-timing). In both runs B and C explicitly
  acquire the same visible catalogue as support. C publishes c with a
  follow-up option. Vary only what B acquires from C before B establishes
  K in its own publication. In both runs verify that B accounts for its
  direct change and inspection still discloses K as C's original cause.
  When B acquires c as eligible support, K reaches B indirectly through
  C. B inherits C's outstanding work. When B reads only the option,
  K gives B no work. Isolate these routes from other acquisitions.
- **Referents.** Compare a₀ and a₁ as fixed subjects. Allow B to
  identify each as a referent and attribute what it said. Contrast
  naming alone with a structured description requiring delivery. Have
  the independent assessor check prose against actual receipts. Refuse
  supporting citations based solely on that examination. Preserve
  the exact targets after displacement. Compare an inquiry or attribute
  whose current answer or value changes. Changing a referent requires
  revision. Discover explicit references in reverse for each supported
  kind, including an exact host action and a progress report.
  Have B explicitly name only item X in A's answer. Exact lookup on
  X and inclusive lookup on the answer find B through X. Exact lookup
  on the answer misses B. Replace the answer with one excluding X and
  verify the earlier selection still finds B. Repeat for an entry and
  a component. Exclude indirect paths through citations, dependencies
  and other referents. Exercise restricted targets, withheld matches,
  owner versus item references and continuation. Check that a handle
  alone supplies no content and later matches produce no cause. Preserve
  [Entity discovery](../../test/contribution-exposure.test.ts).
- **Assessment referents.** Have B question a collection's completeness
  and name only the assessment containing X, Y and Z. Confirm the
  collection unchanged. Neither scope on X finds B. Discover both
  assessments through X and check that exact lookup finds B only on
  the earlier assessment. Compare a reference to X itself.
- **Guidance attached to an investigram.** In slice 3 have A publish an account
  relying on X. In the same submission put a follow-up option and an
  illustration in a separate investigram. Have B receive each alone,
  both through the whole investigram, or neither. A then confirms its
  account on Y instead of X. Vary only uncited exploration. Changing X
  or Y gives B no cause through the metadata. A separate acquisition of
  X still follows X. Eligible renewal through A's account follows Y.
  Repeat through the [dialog](../../test/attribute-acquisition.test.ts)
  in slice 4, including fixed examination, bounded continuation and a
  mixed delivery with eligible evidence. Preserve Domain restrictions
  and exact illustration inputs. Reject supporting citations
  based solely on metadata.
- **Changed support.** Give an organizer a settled account and request an
  explicit fresh run. Compare confirmation with renewal, settled revision
  with a linked new acquisition, and revision leaving outstanding work.
  In the second case require the caller to receive the change and revisit
  its draft before publication. Check the original receipt, new basis and
  later propagation. Repeat with a Node Characterization waiting for a
  Local Book Survey that advises a focus and explicitly requests its
  reassessment. Let the focus revise the definition. Recheck the waiting
  characterization's evidence at resumption. Require a
  deliberate choice of definition for the assignment. Compare a return
  with the focus still unsettled. Only the waiting characterization
  needs the definition as support.
  Test changed eligibility, a second affected input still unsettled,
  omitted grounds and a delivery limit.
  Preserve real failure reasons, separate costs and independent effects.
- **Dispatch and repeat.** In an ordered batch capture an optional value,
  then leave its maintainer unsettled before dispatch. Check withholding
  and absence of exposure. Let the maintainer revise and settle before
  dispatch instead. Check disclosure, original capture and the evidence
  for any current claim. Repeat the unsettled case with a prior delivery
  and verify the stop. Settle the prerequisite and repeat the original request
  ordinarily, with and without an earlier compatible outcome. Compare
  successful publication followed by outstanding work, including in a child.
- **Withdrawal.** Withdraw the last definition and settle the concern
  as empty. With an input permitting emptiness, verify delivery of the
  withdrawal as context, the assessed value and its grounds as support,
  continued execution and explicit handling of any assignment.
  Add a later definition and verify it affects the consumer of the
  empty value. Separately acquire a particular standing member on demand.
  Withdraw it without a successor while the caller waits. Verify a stop
  if the earlier supporting acquisition cannot be refreshed. The caller
  can start afresh. Contrast an unassessed attribute and repeat the
  current-value case for a whole collection.
- **Retained consumers.** Check each row of the [local work table](../decisions/inquiry-settlement.md#local-work)
  against both entry causes and inquiry status. Repeat with direct and
  inherited routes for the same event. Confirming the source must leave
  the direct obligation. Verify that a substantive update to a running
  caller never refreshes a completed consumer by implication.
- **Before and after displacement.** Exercise [both orders](../decisions/inquiry-settlement.md#displaced-support)
  for supersession and withdrawal. A completed reader that acquired the
  standing entry keeps its causes, including later applicable indirect
  changes. A historical reading neither clears them nor creates a new
  route. A first reading after displacement gives no supporting receipt
  through the entry or its grounds. Change inputs unique to each. Compare
  a separate acquisition of the current value and its grounds, including
  where the same explanation serves both roles. Check the [information model
  comparisons](../../records/validation/information-model/derive-and-disclose.md#displacement-grounds)
  with these changed expectations.
- **Fixed subject and current assessment.** Compare the implications
  of a₀ and A's current assessment using a controlled investigation.
  Initially both inputs resolve to a₀. Check the distinct investigatory
  and evidential roles even on shared delivery. With an advisory against
  A pending, a₀ remains available as a fixed subject alone. The comparison
  blocks if its supporting input requires automatic settlement. After
  revision, verify that the comparison receives a₀ and a₁.
- **Additional context.** Extend the [application option case](../../test/contribution-application.test.ts)
  and the [tests separating the selected object from additional and
  requested support](../../test/attribute-acquisition.test.ts).
  Compare a locally referenced designation with a particular assessment
  α. Resolve local references at acceptance. Check owner, key and question
  on invocation. Supply fixed α as guidance while current and settled,
  with an advisory pending and after confirmation, revision or withdrawal.
  Ordinary reuse preserves earlier receipts. Repeat outside a follow-up,
  including a whole investigram containing current and displaced judgments.
  Distinguish missing delivery from a blocked current requirement.
- **Standing and startup.** Reject an option requiring designation a₀ to
  remain standing. Let B require fixed a₀ and the current assessment of
  X. After B publishes, advise B and supersede a₀. Invoke the same option
  afresh. Repeat with withdrawal, first while X is assessed empty and
  again after re-adoption. Check that B receives a₀ throughout, obtains
  the applicable current assessment separately and can reassess its own
  work and address the advice. Re-adoption gives the new entry its own
  identity.
- **Independent requirements.** Let B acquire X on demand on its first run
  with α fixed. Repeat with X mandatory alongside several fixed and current
  inputs. Check distinct receipts even when both resolve to α. Where X
  requires further execution, only the mandatory variant blocks startup
  with `automatic-settlement-not-implemented`. Include an internal maintainer
  the client cannot request directly. Inspect the failure through the
  client and use trial authority to reassess.
- **Confirmation timing.** Confirm X in β with changed citations before
  dispatch. Check the fixed selection still supplies α and a new current
  read supplies β. Preserve any earlier capture and record only actual
  delivery. Repeat after delivery while B waits and after B
  completes. Check eligible renewal for both consumers, no invented
  delivery of β and no work through α. A fresh B gets α and, when
  requested, X through β. Repeat with revision and withdrawal.
  Check the completed consumer's
  obligations and the waiting caller's separate refresh, retention of α
  and reconsideration before publication. Reject current claims relying
  only on α, its citations or historical grounds. Accept independent
  substantiation. Change an input unique to the old basis after refresh.
  Preserve the receipt without a route into the new assessment. Repeat
  with unavailable refresh and then fresh execution.
- **One entry, successive bases.** Establish a on X and confirm on Y with
  only uncited exploration changed. Compare examination of the first
  assessment, current acquisition of a and eligible renewal. Only the
  latter two follow Y. Repeat for an assessment whose input renews without
  another execution. Recover both bases without a Lens capture, including
  for an empty value. Check exact Projections separately.
- **Current references.** Adapt the [declared dependency](../../test/association-dependencies.test.ts)
  and [answer membership](../../test/contribution-answers.test.ts) cases.
  Refuse new current uses of already displaced entries. Allow historical
  references and newly grounded reuse of the same text. Preserve exact
  earlier membership, disclosures and propagation when displacement comes
  later. Repeat through a nested selection. Displace an entry and select
  it into a new answer in the same submission. Reject both declaration
  orders atomically. Compare selecting its eligible successor.
- **Mechanical attribution.** Compare exports alone, documentation alone
  and a combined request. Check distinct surface and collection authority,
  coverage of a symbol reached from two modules, input reuse and single
  charging. Reject a policy attempting to revise the other inquiry's use.
  Refresh a retained surface without a second analysis. For dependency
  recognition, compare an external owner with and without an augmentation,
  a record with no owner and a project module inspected with no requests.
  Verify ordering, scope, cost and explicit assessment on reuse without
  new publication. Exercise the remaining [bindings](../decisions/retained-attribute-maintenance.md#method-map) on
  populated, empty and limited scopes where applicable.
- **Finding and use.** Compare inspection, analysis, continuation and
  lookup by retained key. Check a bounded export response omitting the
  retained use, an empty dependents selection and a finding still available
  after withdrawal of its organizing use. Verify scope and actual receipts
  without inventing delivery or rerunning the provider.
- **Mechanical answers.** Examine modules with many dependencies and none.
  Confirm that both have assessed empty answers. Recover the findings
  and limitations from their dependency collections. Check ordinary
  confirmation and settlement without further work triggered by an empty
  answer. Contrast an unassessed module, skipped scope and failed attempt.
- **Inventory refresh.** Have Node Characterization acquire the tags
  in a family as support and wait for Local Book Survey. The survey
  receives the brief as guidance, advises the focus and requests it.
  Let the focus add a tag. On return refresh the characterization's
  inventory. Repeat with a family empty after withdrawal of its last
  definition and with an addition beyond the first page. Check continuation
  of the old population, separate recapture, delivery of the change and
  reconsideration before publication. Compare discovery alone. In the
  [survey sequence](../decisions/book-organization-maintenance.md#survey-run) contrast the survey's guidance with
  supporting acquisition of all tag identities. Add a dependency through
  an earlier judgment affected by the same event. Mechanical recapture
  cannot clear that route.
- **Inventory claims.** In [step 2](#worked-case) compare the same
  claimed scope with two distinct catalogue receipts. Check confirmation
  and renewal after adding the logging attribute, a changed claim after
  adding the recovery attribute and rejection of inadequate coverage.
  Have an authorized investigator establish the first
  recovery-policy attribute after acquiring the complete visible catalogue.
  Accept its absence at inspection, reject the same claim about the result
  and check the [indirect route](../decisions/inquiry-settlement.md#status) independently. A preview alone
  cannot establish either claim. Verify a complete state model can rely
  on program evidence alone. An empty assignment set by itself makes no
  claim that no tag applies.
- **Advisory authority.** Compare a fixed subject, permitted preview
  and supporting acquisition of the target. Refuse advice based only
  on an identifier, another attribute of the maintainer or a bare item.
  Test exact entries through their assessments, including displaced uses.
  For a completeness objection reject a single member or a listing with
  omissions. Accept a complete inventory through the assessment when
  member identities establish the gap. Check the sender's examination
  of content when the objection depends on meaning. Check the entire
  communication against Domain restrictions.
  Verify immediate mechanical rejection without a transient block.
- **Following an assessment address.** Start each case from the same
  settled assessment α of standing entry e by A. In the first, the
  contract fixes α for examination. Deliver e through α as guidance.
  Allow the sender to advise A about e and continue when it has no
  supporting dependency on A.
  In the second, let the sender discover α's address through assessment
  history during ordinary exploration. Refuse advice on the address
  alone. Following it cannot confer fixed examination. With no applicable
  guidance provision, acquire the claim through its current assessment
  as evidence. Register the same advisory independently. If restoring
  support requires another execution, retain the advisory and stop the
  sender with `automatic-settlement-not-implemented`.
- **Attribution at the time of receipt.** Use a controlled contract
  permitting B to acquire A's judgment as evidence, request evaluation
  and advise A. B receives e through α with citation S and requests
  fresh evaluation of A. While B waits, A confirms e in β, replacing
  S with T. Renew B's eligible support without redelivery. Have B advise
  A about the attribution to S. Register the advisory independently
  on B's original receipt. Verify that B stops with
  `automatic-settlement-not-implemented`, then explicitly request fresh
  evaluation of A to obtain its disposition.
  Show A the selection in α, citation S and any disclosed
  omissions. Verify that β still shows T and that A can explain in its
  disposition how the change already addressed the objection.
- **First assessment.** Establish a brief and register a Local Book Survey
  in separate cases. Refuse advice before delivery of the definition
  and binding. After delivery request evaluation with an advisory.
  Repeat when resolution finds an existing unassessed target and when
  the attribute has already been assessed. Require the actual receipt
  appropriate to each case.
  Compare an unassessed Entity attribute's definition and binding on an
  automatic or requested catalogue page with an omitted listing. After
  first assessment reject catalogue-only advice, including when assessment
  intervenes between lookup and advice. Test empty and populated values.
  For the [missing tag](../decisions/book-organization-maintenance.md#survey-run) refuse advice on the assessed brief
  when the preview supplied only a tag definition. Accept the advice
  after delivery of the brief assessment.
- **Advisory history.** C examines A's answer entry through its assessment
  as a fixed subject and advises A about it. Reassess C before disposition and
  check the advisory remains outstanding. A rejects it with grounds.
  Reassess C again. Have B acquire the entry after displacement.
  Give B and A bounded access to the earlier objection and rejection.
  Check access restrictions and verify that the history supplies no
  support and reopens no obligation. Give B new grounds to raise
  the concern again. Check the new disposition independently.
- **Advice about supporting evidence.** Run the [diagram example](../decisions/assessment-execution.md#failure)
  through the human-facing path. Repeat with a characterization advising
  on a definition. Independent registration that blocks refresh preserves
  one advisory and independent effects but stops publication. Reassess
  the source and explicitly request the sender afresh despite any reusable
  outcome. With warranted claims and bundled advice check the assessment
  and advisory both stand, the affected input is identified and the
  settlement failure remains separate. Check
  `automatic-settlement-not-implemented` and no
  automatic restart in both cases. For bundled advice confirm the source
  and renew without rerunning the sender. Repeat with a relevant revision
  and verify that the sender has local work.
- **Failed registration.** Give a characterization the definition and
  binding of an unassessed Local Book Survey. Complete the survey's first
  assessment before the characterization requests fresh evaluation with
  an advisory. Refuse registration on the earlier receipt and report that
  evaluation never started. Acquire the assessment and retry. Compare an
  ordinary batch with an independently requested evaluation that can
  proceed after unsuccessful registration.
- **Ordering and authority.** In a fixture authorized for both actions
  register advice independently then request evaluation in one ordered
  batch. If the advisory leaves support requiring automatic settlement,
  stop before the evaluation request can run.
  Repeat with guidance alone, with another supporting route and with
  immediate mechanical rejection. Verify the mechanical disposition
  leaves the evaluation request subject to ordinary admission. Compare
  [evaluation with an advisory](../decisions/reassessment-advisories.md#evaluation-with-advice) against the
  separate actions. Exhaust the allowance immediately after registration.
  Check that evaluation cannot start and the advisory survives exactly
  once. Also verify single registration when evaluation is refused or
  fails after starting.
- **Bundled tag.** After acquiring the assignment assessment have a focus
  publish a tag and advise the characterization about its assignments
  with an exact reference to that tag. Check joint acceptance and agent
  authorship. Reject the advice or the assessment in separate runs.
  Neither part takes effect. Repair by dropping the tag. Reject a dangling
  reference and check no advice from a discarded version survives.
  Compare the [host-generated placement fixture](#placement-fixture).
- **Direct and targeted requests.** Adapt the application harness for
  concurrency and recovery needs on the same current page. Check what
  the direct caller can request and recover under ordinary authority,
  including reuse, fresh survey and rejection of obsolete parameters.
  Separately run the [composer route](../decisions/book-organization-maintenance.md#a-precise-gap-without-a-new-inquiry-per-need)
  for both needs. Check exact advice, dispositions and resulting organization.
- **Startup.** Check all [four contracts](../decisions/book-organization-maintenance.md#book-startup) with empty,
  crowded and unsettled inputs. Check that both surveys discover their
  own earlier `book-survey` reports at startup, including interrupted
  runs. Exclude other keywords from this listing. Exercise
  continuation without requiring disposition of old reports.
  Verify the cost of initial global
  orientation and the absence of provider replay on reread and refresh.
  Exercise Global Book Survey → Node
  Characterization → Local Book Survey while global coverage and the
  calling characterization are under review. Keep their guidance available
  and refuse supporting use. Test an active caller's return from local
  work, including a new advisory and a request to re-enter the caller.
- **Progress and coverage.** Have a survey report exploring Retry and
  Timeout for cancellation. In a fresh run read that report and explore
  Bulkhead. Append a second report. Recover both reports without
  repeating earlier exploration.
  Check attribution, limitations and fresh evidence of current adequacy.
  Change Timeout and isolate the historical mention from any independent
  supporting route. Repeat with interruption after an accepted append.
  Preserve the last completed assessment and expose the interruption.
- **Report history.** Exercise several appends. Accept `source-relevance`
  linked to an acquisition by this execution. Reject a reference to
  another execution's acquisition, unavailable keywords, malformed
  survey progress, inaccessible references and attempts to alter an
  accepted report. Check filtering by keyword. A `work-note` about the
  same source cannot fulfill a source relevance requirement. Compare
  reports extant at two confirmations with those delivered. Append
  another report. Check that a fresh listing finds it, the earlier
  capture stays fixed and
  the earlier read creates no reassessment obligation. Reject use of
  the listing as supporting evidence.
- **Producer reporting.** Adapt [attempt outcomes](../../test/investigation-answer-outcomes.test.ts)
  and [nested reporting](../../test/nested-investigations.test.ts). Check
  inability and exact returned designations without a free statement.
  Recover a `work-note` without an acquisition through application
  inspection after the investigation ends without an answer.
  Preserve qualifications on selected partial content. Neither a report
  append nor its absence determines fulfillment. Check that nested
  responses never forward the investigator's account of its work.
- **Survey coverage.** Have F consult global coverage on demand, then
  establish D on independent evidence. While Global Book Survey runs
  again, Node Characterization must still be able to acquire D if its
  other checks pass. Revise the coverage and check that the earlier read
  creates no obligation for F. Check all four organizers at startup where
  supplied, through continuation and on direct reads. Contrast an eligible
  Book presentation fixture that actually acquired coverage as evidence.
  In a separate run let a survey advise a focus to add a tag for retry
  limits and finish with settled coverage. Then have the focus add it.
  Isolate the survey's vocabulary guidance from independent supporting
  routes. Verify that coverage stays settled and the presentation can
  rely on the rationale for distinct treatment. Challenge any inference
  from coverage that the tag is still missing. Check the response through
  the disposition and the current tag through its standing definition.
- **Tag selection.** In Node Characterization compare family discovery
  continued to its last page with a separately acquired definition.
  Reject a citation relying only on discovery and independently assess
  uncited use. Change a principle acquired but set aside. Add a family,
  then a tag within a family. Compare discovery with supporting membership
  at each scope.
  Compare an empty tag lookup with receipt of the assessed empty
  assignment collection. Only the latter authorizes advice on that
  assessed collection. Check an unaffected node. Reject a structured
  absence claim backed only by a preview. Have an independent assessor
  challenge the same claim in prose.
- **Survey outcomes.** For both surveys check organizing principles on
  preview, continuation, refresh and full reads. Refuse supporting use.
  Change a definition and family membership and verify no obligation
  through these reads. In the [survey run](../decisions/book-organization-maintenance.md#survey-run) let the
  characterization independently advise the focus after relying on the
  definition. With its own support settled the survey can continue after
  the optional child's stop. Repeat with advice bundled with placement.
  Distinguish successful publication from failure to obtain settlement.
  Verify operational claims against exact accepted actions, with
  no ongoing dependency or inference from a proposed action.
- **Inspection and change.** Adapt [endpoint and tag discovery](../../test/book-foundation.test.ts).
  After an empty lookup, introduce an inbound relationship or first tag
  assignment. A repeat inspection finds it. No cause reaches an earlier
  reader solely through inspection. Verify ordinary dependencies through
  separately acquired eligible entries and collections.
- **Placement fixture.** A rejected publication generates no advisory.
  After acceptance check the exact change, originating rule, recipients
  and outstanding obligations. Move a link across endpoints and check
  deduplication. Confirm without triggering advice. No earlier disposition
  can resolve an advisory generated by that acceptance.
  Identify each advisory's exact answers attribute. Compare a PageNode
  identifying the controlled Book composer
  before first assessment, a [real Architecture page](../../records/validation/nested-investigations/application.md#a-real-page-and-an-independent-comparison)
  and a distinct composer that merely inspected the endpoint. Check first
  inbound discovery on repeat inspection independently of notification.

### Comparisons with nested investigation trials

Checked the [stored trace](../../records/validation/nested-investigations/trace.json)
against the [event conventions](../../records/validation/nested-investigations/method.md#what-the-trace-preserves)
and the two Session accounts. The calls, reads and establishment positions
below are recorded. The outcomes under the new rules are predictions for those
routes with other inputs held fixed.

| Recorded sequence | Expected effect of treating ordinary discovery as guidance |
| --- | --- |
| [Application](../../records/validation/nested-investigations/application.md#which-earlier-judgments-were-affected) · Parent and child read the project account at calls 29 and 35. The child's Policy establishment at position 23 reached the new five-module account via the earlier account. | No stop at resumption 36 or refusal of either read at 38 from that catalogue route alone. The two reads reached one item. Check the separate breaker association change independently. |
| [Controls](../../records/validation/nested-investigations/controls.md#where-later-warnings-came-from) · The organizer read the six-module account at 74. Retry, bulkhead and timeout added attributes at positions 26, 34 and 36. The breaker investigation read that account at 98. | No stop at 81 from the retry catalogue, and no refusal at 98 from those three catalogue additions alone. Isolate the fresh retry answer change and acquisitions of actual values. |

**Remaining evidence gap.** The available captures do not show which
investigators would have relied on catalogue membership under the new
contracts, or every supporting delivery. No fuller matching capture was
found in the project worktrees. The two resumptions and three reads above
cannot establish a Session-wide count of refusals or stops. The project
account was reached through its breaker association. Its Architectural
Survey was within the organizer's repertoire.

During implementation reconstruct each sequence twice, first with
discovery alone and then with the earlier account explicitly relying on
catalogue membership. In the latter case expect unsettled support and the
corresponding stop or refusal until the account is reassessed. Test later
reads separately when an earlier stop would prevent reaching them.
Distinguish optional refusals before delivery from loss of existing support.
Count actual refusals, stops and successful continuations by cause.

Adapt [the nested investigation trial’s cancellation case](../../records/validation/nested-investigations/controls.md#disputed-items).
In a separate control use an eligible Architecture sender. Fail a full
read of the roughly 71,600-character answer. Reject advice based on
that failure alone. Deliver the opening 3,500 characters of the disputed
item through the answer entry's assessment. Accept an objection to the
guarantee there. Recover the excerpt and omissions with the advisory.
Have the independent assessor check context and qualifications and
challenge an inference about unread material.

Have Architecture explicitly supersede the erroneous answer. Have a
Book investigator qualify its own judgment and name both exact items
as referents. Check exact discovery from each item and inclusive
discovery from each corresponding answer, including the displaced one.
Verify no exposure of Book details to Architecture and no cause
through a referent alone. Verify
the retirement of dedicated report submission, lookup, automatic notices
to investigators and [displayed inconsistency warnings](../../test/contribution-answers.test.ts).
Check that other material qualifications, outstanding work and disclosure
of restricted omissions remain visible. Refuse
Book-to-Architecture advice through every route. A subjects-only fresh
request cannot carry the expected correction. Check what the investigator
actually recovered. Include two settled, incompatible accounts where
only a Book reader notices the conflict and fresh Architecture work
leaves it unresolved. Give a second authorized reader one account
without hinting at the disagreement or suggesting a lookup. Record
whether the reader finds the other account and recognizes the conflict,
and how. Then explicitly request reverse lookup. Test both a matching
lookup and one that misses the contrary account. Report those results
separately from unaided discovery. Preserve access restrictions throughout.

Revisit [registration versus execution](../../records/validation/nested-investigations/controls.md#where-later-warnings-came-from).
Reproduce the five mechanical additions where the fixture permits.
The route through a second standing answer is gone. Measure replacement
and subsequent change to the current account separately, with fixed
historical examination and [Book-only change](../../records/validation/nested-investigations/controls.md#the-book-only-change)
as controls. Compare ordinary focus discovery with a supporting acquisition
of the registered focus inventory.
Count distinct events, routes, originating obligations, executions,
confirmations, revisions, qualifications changed and remaining work.
Do not demand the old warning count after changing the model.

<a id="live-book"></a>
### Live Book work and independent evaluation

Use a comparable captured project and the [nested investigation application sequence](../../records/validation/nested-investigations/application.md)
to develop a guide and extend it around a node. Demonstrate that a
running survey can request independent focused work, receive the nested
request report, obtain actual qualified results and continue when its
inputs remain settled. Exercise large responses and recovery of omitted
parts. Check independent architectural accounts and usefulness of
destination choices for finding specific mechanisms.

Inspect progress reports across fresh survey executions. Ask the
independent assessor whether the next surveyor could recover earlier
work, distinguish reported exploration from current adequacy and
identify unresolved limits. Measure repeated exploration and the cost
of recording and finding progress.

Run a reciprocal case. A focus establishes a tag. A characterization
applies it and discovers independent evidence for a refinement. Have it
register advice independently. If refresh needs another execution, observe
the required stop, then explicitly assess the focus and return to the
characterization in a new request. Compare a justified rejection with a
definition change. Check the focus's own support, the affected placements
and subsequent need for work. Record target acquisition, role and prior
dispositions for each advisory. Count distinct consumers blocked through
the recipient and distinguish independent causes. Check whether agents
repeat concerns without justification across fresh runs or different
senders. Test the page-facing portion with controlled fixtures only.

**Discovery tradeoff.** Introduce a new tag family relevant to an
already characterized node. Compare otherwise equivalent trials with
and without targeted advice. Measure missed warranted placements
alongside executions avoided. Ask the independent assessor to check
for reliance on discovery alone in a characterization, even without
citations. Check that surveys use organizing principles to guide
exploration without treating them as evidence of adequate coverage.

**Capacity for full review.** Grow one tag family over successive
assessments and raise a late objection to one definition. Measure the
cost of reviewing the whole responsibility set. Also hold a useful
family small and vary outstanding advice. Include distinct objections,
repeated concerns from different authors, several from one author and
a failed attempt leaving them outstanding. Measure mandatory delivery
separately from the effort of investigating and disposing of the concerns.
Allow a shared reason where warranted. Require every disposition.

In these controlled cases report the first tested size where required
delivery alone exceeds the allowance, or the largest tested if none
fails. Identify the limiting resource, what remains readable and any
supported recovery. Accept the risk that at fixed limits reassessment
can become impossible for the rest of the Session, leaving even unaffected
entries unavailable as settled support. Paging, identical retries and
future coordination cannot overcome an insufficient total allowance.
Defer admission limits and incremental disposition.

Assess separately whether the family remains coherent and useful to a
reader and whether the authorized resource allowance
is adequate for representative work. A hundred tags in one family would
first prompt scrutiny of the organizing judgment. This sets no numerical
limit. Bring repeated inability to assess a useful family back for design
review. Preserve the full review requirement throughout the trial.

Compare with [separate initial assessments](../../records/validation/initial-assessments/README.md),
[the information model’s crowded catalogue](../../records/validation/information-model/crowded-startup.md)
and [the nested investigation trial’s overlapping source reads](../../records/validation/nested-investigations/README.md#two-concerns-for-follow-up).
Record actual model, project, subjects, scope, budgets and delivery
differences. Account for trial sequencing and status checks separately
from executing investigations. Trace reads before a nested call, independent
checks afterwards, repeated acquisitions for confirmation, interruptions,
lost progress and consumer runs avoided by renewal. Track the breadth of
successive supporting bases and the cost of reacquiring evidence for
unchanged judgments, including sources cited again. Repeated exhaustion
on representative work is a usefulness problem even when stopping works
correctly. Compare useful
coverage, misses and unnecessary work. File overlap alone proves no waste.
Include unaffected judgments. Record scale effects of mechanical
registration, broad inventories and increasingly connected supporting bases.

Freeze trial questions and material facts before running. Keep expected
answers out of investigator prompts. Give a fresh independent assessor
the contracts, actual before and after judgments, changes, advisory
dispositions, deliveries and source evidence. Separate evidence available
to the investigator from extra evidence inspected by the assessor. Ask
whether the decision was warranted, objections substantively addressed,
support independent and eligible, placements appropriate, explanation
useful and repeated work productive. Record supported, defect found or
insufficient evidence per question with exact references and uncertainty.
Seek a second assessment for consequential or uncertain findings. Retain
prompts, configuration, evidence, responses, disagreements and limits on
independence. Report the conclusion and costs for human judgment.

Where a deferred settlement step blocks an observation, first test the
real failure and explicit sequence. Only if needed to isolate a capability
in scope, inject a test-only substitute for that step. Record precisely
what it supplied. Never count a stub as evidence of orchestration or
substantive usefulness. Bring unresolved verification gaps to the human
for acceptance with evidence and specific follow-up work on automatic settlement. Defects
in these rules remain in scope.

### Questions to carry forward

- **Automatic settlement.** If confirmation involves substantial repeated work, assess
  whether a validated prior basis could be retained alongside the new
  execution's eligible acquisitions and specified dependencies. Compare
  the savings from avoiding redelivery with the cost of settlement,
  eligibility and citation checks against original receipts, active
  inquiry cycles and accumulating dependencies. Citations alone cannot
  reconstruct earlier support. This plan requires fresh support throughout.
- **Page composition.** Decide production placement notifications and review the
  permissions for Book presentation against actual composition needs.
  Consider how a composer could link a passage to another page while
  preserving the original account. Distinguish navigation added by the
  composer from material the judgment includes by reference.
- **Book exploration.** Can a surveyor deciding what to explore find prior coverage of
  cancellation across several local surveys without reading every answer?
  Revisit what the maintained answer should assess and whether organizing
  principles should remain guidance only for surveys. Evaluate discovery
  by registered inquiry, node and progress report, missed relevant work
  and duplication before choosing richer discovery. Coverage can be
  useful for discovery while remaining guidance for organizers.
