# Proposed revisions to docs/app-specification.md

## Lifecycle terminology

Apply these units without changing permissions, identity, acceptance or reuse policy. Keep existing section anchors.

### Book organizing requests

Replace the paragraph beginning “Book-survey and page-situation are explicit…”.

Book Survey and Page Situation are explicit application-boundary operations. Return qualified designated answers where available and distinguish execution outcomes, the overall Request Evaluation Outcome and current answer status. Accepted accounts and map changes remain separately available as retained side effects. Ordinary request authorization, attribution, limits, cancellation and Session validity apply. Startup alone authorizes no inference spending. [[Investigation contracts](decisions/book-organizing-investigations.md#book-organizing-investigations)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the paragraph beginning “Page-situation and subsequent page composition…”.

Page-situation and subsequent page composition require a qualifying standing book-survey answer for the configured project and basis in the current Session. Neither lazily starts the survey. A qualifying answer is a standing designation on that inquiry whose content mechanically fulfills the coverage-answer result contract. Any one such designation suffices, including qualified limited coverage. Nonfulfilling designations are not accepted. Incidental artifacts or terminal content-only retention do not satisfy the gate. A coverage-answer designation may be accepted in an intermediate submission and qualifies while standing regardless of how its producing execution subsequently terminates or the outcome of a later execution. Termination is reported separately. Ordinary Session-validity restrictions still apply. If no answer qualifies, page-situation returns a distinguishable prerequisite-not-met outcome without starting its agent or lazily running book-survey. Mechanical PageNode registration, map inspection and independent book account execution are ungated. The survey can establish destinations before designating its own answer. [[Survey prerequisite](decisions/book-organizing-investigations.md#book-survey)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the paragraph beginning “Later page composition invokes page-situation…”.

Later page composition invokes Page Situation as attributed subsidiary work within its request. It opens no overlapping public Session call. The caller controls whether existing tags and context warrant that assistance. [[Page Situation](decisions/book-organizing-investigations.md#page-situation)]

### Immutable results and analysis history

Replace the paragraph beginning “Entities identify things in the…”.

Entities identify things in the system under study. An Inquiry identifies a continuing application of an Investigation and organizes answers across executions. Entities, inquiries and book objects hold identified attributes. Concern attributes group alternative judgments about one question. Collection attributes group individually usable members. Each value comprises the standing qualified entries and can be empty. An Entity can have no attributes. Keep definitions stable as judgments change. [[Attributes](decisions/attributes-and-entries.md#informands-and-definitions)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Replace the paragraph beginning “Later analysis can explicitly redesignate…”.

Later analysis can explicitly revise the answers to an Inquiry while preserving earlier designations. A Lens selects information according to its declared question and method. Current designated answers preserve alternatives. Method-specific queries preserve that method's findings. Complete applicable standing, displacement, cause and qualified history remains available to the application. Presentation must preserve consequential qualification and avoid presenting historical or disputed information as unqualified. Exact retained Projections keep their original selections and snapshots. Fresh access can show later status separately. [[Qualified answers](decisions/qualified-answers-over-contributions.md)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Identity, labels, and continuity

Replace the paragraph beginning “Entities in hypothetical or intended…”.

Entities in hypothetical or intended accounts inherit the identity and provenance supplied by those accounts. Cross-account correspondence must be supported and qualified. Matching labels or shared references do not establish realization in software. Preserve provider-specific identity guarantees when mapping native identities to common Session identities. Inquiries are separate from these Entities. [[Identified things](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

### Responsibilities and boundaries

Replace the Evaluation row.

| Request Evaluation | Coordinate analysis, compatible reuse, execution constraints and evidence. Distinguish the overall outcome from each Inquiry Execution Outcome. Interpretation participates through the investigation boundary. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)] |

### Resource-bounded work and outcomes

Replace the paragraph beginning “Applicability/availability, execution state, result materialization…”.

The Request Evaluation Outcome covers the whole attempt, including subsidiary work. An Inquiry Execution Outcome describes one run. An Evaluation can reuse work or decline a request without a new run. Distinguish applicability, availability, execution state, result materialization and epistemological guarantee. Preserve usable information on incomplete, stopped or failed work where permitted, including earlier partial results. Preserve established emptiness versus absence of a result and distinguish expected failures from defects. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Replace the paragraph beginning “For new and migrated investigation…”.

For new and migrated investigation families, retain an execution's failure/unavailability kind, code and diagnostic with that execution and deliver them in attributed request reporting. An execution that supplies no designated answer does not put its diagnostic into the selected answer or its identity. This also applies to an accepted contribution's report when none of its answer content is selected. Exact presentation of the answer does not replay attempt-only reporting. A failed fresh execution can leave an earlier answer standing, and a no-current-answer selection does not assert empty architectural findings. Preserve answer-relevant outcomes, mechanical unavailability and applicable limitations of selected partial content. This [attempt/answer distinction](decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning) supersedes the earlier investigation-family retention requirements only as to attempt-only diagnostics. It does not weaken resolution or content-qualification obligations. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

### Hosted investigation and runtime observations

Replace the paragraph beginning “Usage describes execution attempts, including…”.

Attribute usage to actual executions, including unsuccessful runs, independently of result retention. Reuse incurs no new inference usage. Disclose missing measurements and distinguish reported totals from complete billed cost. Current provider and authentication contracts do not fix a permanent model or price. [[Execution usage](decisions/research-question-driven-observation.md#execution-usage)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

## Behavioral changes and combined units

In the additional request rules, naming the request and execution outcomes follows the lifecycle decision. Nested calls, delivery, fresh evaluation by agents and shared limits change behavior.

### Book organizing requests

Insert before “Book-survey establishes a bounded project-wide…”.

Either organizer can use existing architecture information, register an unanswered Architectural Survey inquiry directly or in an organizing submission, or request its evaluation and continue working with the results. It chooses subjects without supplying prose leads or Book context. The independent investigator establishes and revises architectural accounts and associates them with relevant Entities and explicit referents for discovery even without placement. The organizer makes the Book judgments, including whether to place an account. It can still contribute Book information on Entities. [[Separate permissions](decisions/independent-architectural-authorship.md#permissions)] [[Discovery and placement](decisions/independent-architectural-authorship.md#discovery)]

An organizer that disputes a claim should avoid relying on it where possible, qualify affected Book uses and disclose material limits. It can record a qualified inconsistency, request a fresh survey or choose narrower subjects. It cannot edit the architectural judgment or pass a correction to the investigator. The issue can remain unresolved. [[Disputed claims](decisions/independent-architectural-authorship.md#disputed-claims)]

### Application functionality and interface clients

Insert before “Requests distinguish information needs, exact…”.

A running investigator requests subsidiary evaluation within the same public Session request. The caller waits and resumes in its own conversation when permitted. New agentic executions have separate conversations and delivery histories. Keep account execution internal and serialize public requests. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)]

### Book integration and page-map access

Replace the paragraph beginning “Architectural Survey, Organizing Focus and…”.

Architectural Survey, Organizing Focus and Node Characterization are independently executable internal capabilities. Only the latter two accept organizer-supplied answers. Preserve direct internal execution of all three. A warning initiates no work. [[Separate permissions](decisions/independent-architectural-authorship.md#permissions)]

Initially only Book Survey and Page Situation may request nested evaluation, and only of Architectural Survey. Its subjects are an unordered nonempty set of established Entities and/or the configured project. The host supplies and checks an evaluation repertoire distinct from the repertoire for new human-facing destinations. Authorization applies even to reuse. Refuse ordinary or fresh evaluation of an inquiry already on the active chain. Allow separate authorized reading of retained answers. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)]

The waiting caller learns which inquiry it requested, what ran or was reused, any refusal or operational shortfall and how to acquire retained work. It acquires current answers and qualified findings separately, including partial findings and bounded recovery of large results. When work ran or was reused, the report identifies the original execution. It conveys no substantive findings and no current answer inventory, even as addresses, counts or assertions of emptiness. Optional failure can leave the caller able to continue. Host prerequisites remain mandatory. [[Nested reports](decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)]

### Resource-bounded work and outcomes

Insert before “Preservation of partial information does…”.

At admission, use the request and captured capabilities to determine whether any authorized work can involve an Investigation with a nonempty evaluation repertoire. Include possible prerequisites and choices still open. If so, set one shared ceiling for the entire request, even if no nested call occurs. Other requests retain their existing safeguards. [[Shared budget](decisions/shared-request-budgets-and-stopping.md#budget)]

Under that ceiling, count actual work from admission, including prerequisites, reuse overhead, repair and nested work. Show remaining resources and any individual limits, including on resumption. After checking eligible reuse, the host may decline optional work that demonstrably cannot meet a hard requirement within the remainder. Typical cost alone does not warrant refusal. Hold back no reserve for the caller. Encourage publication of ready work before costly requests and update coverage on normal completion if it changed materially. [[Shared budget](decisions/shared-request-budgets-and-stopping.md#budget)] [[Dispatch](decisions/shared-request-budgets-and-stopping.md#dispatch)]

Shared exhaustion stops the whole request. It creates no reusable failure by itself, even for the originating inquiry. Preserve diagnostics, history, charges, accepted contributions and independently eligible outcomes. A later ordinary request can reuse an earlier compatible outcome or try again if none exists. Individual execution limits retain their reusable outcomes. Propagate cancellation and Session invalidation throughout nested work. Preserve the first established terminal cause, reject late work and finalize accounting and cleanup. [[Stopping and reuse](decisions/shared-request-budgets-and-stopping.md#stops)]

Replace the paragraph beginning “A terminal coverage or fulfillment…”.

A terminal coverage or fulfillment shortfall with content-only retention is a reusable outcome, even if no eligible new content survives reference closure. The application reports the retained shortfall and findings on ordinary reuse. A nested caller acquires the findings separately. Explicit fresh execution permits another attempt. Reuse does not create a fulfilled answer or qualify the book-survey prerequisite. Earlier qualifying standing answers remain available. Other established termination causes retain their existing reuse policy. [[Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Nested reports](decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)]

Replace the paragraph beginning “The user can explicitly ask…”.

The user can explicitly ask to investigate the same question again using current qualified context and the supported producer configuration, even if nothing has been displaced or marked for reconsideration. A change to the agent model is one possible external reason. The user need not supply a reason. An authorized investigator can also request fresh evaluation of a permitted target. An admitted fresh request starts new production and bypasses reuse for that target alone. Earlier executions and answers remain accessible. New production alone does not replace them or clear their causes for reconsideration. Existing execution authorization, resource and Session boundaries still apply. [[Fresh evaluation](decisions/nested-evaluation-and-acquisition.md#reuse)]

### System-initiated investigation

Replace the paragraph beginning “[Investigation initiation](core-concepts.md#investigation-initiation) distinguishes request-scoped prerequisites…”.

[Investigation initiation](core-concepts.md#investigation-initiation) distinguishes request-scoped work, including prerequisites and optional nested requests, from autonomous work. The [operational constraints](architectural-constraints.md#investigation-initiation-and-request-attribution) govern parent attribution, resource authorization, work after a parent ends, and traceability in the investigation and in any research records that capture the work. Autonomous work requires human-authorized resource policies. Hosted-service enablement alone is insufficient. Existing prerequisite attribution has an [assessment gap](decisions/application-specification-boundaries.md#adoption-and-conformance), not a claim of current conformance. [[Investigation attribution](decisions/research-question-driven-observation.md#investigation-attribution)] [[Attribution](decisions/shared-request-budgets-and-stopping.md#attribution)]
