# Backlog

This backlog records worthwhile work and concerns that arise outside an active plan or authorized task. An entry is a candidate for consideration, not a commitment or authorization to implement. Its presence means that it remains open; no separate status is needed.

Keep entries concise but sufficiently contextual to remain intelligible. Remove an entry when it is incorporated into a plan, resolved, or declined. Carry any context worth preserving into the resulting plan or decision; Git retains the backlog's history. A consequential choice not to pursue something may warrant a decision record, but routine pruning does not.

The human evaluates backlog entries during planning as appropriate. Coding agents may add entries when directed by the development workflow, but must not prioritize, promote, implement, or remove them without human direction.

Use this form for new entries:

```markdown
## Short descriptive title

Added: YYYY-MM-DD
Origin:
Area:

Describe the need, why it matters, and relevant constraints without designing the solution prematurely.
```

## Candidates

<a id="inline-page-links"></a>
## Explore links to other pages within the prose

Added: 2026-12-24
Origin: Discussion of citations, referents and [page navigation](decisions/book-map-and-qualified-access.md)
Area: page composition and human-facing book navigation

Should a reader be able to follow a link to another page at the point where a question arises? For example, the Cockatiel page on circuit-breaker states could link the words “failure criterion” directly to the page explaining how different breakers decide when to open.

Consider how the composer could place a link when it uses an architectural answer verbatim, preserving the original account and its qualifications. What should happen to the link when the passage changes? Distinguish a link offered for navigation from a citation or a claim that relies on the destination’s content.

Under the adopted rules, a [referent](decisions/evidence-and-guidance.md#referents) can identify an inquiry or an exact account included in a judgment. Assess when a composer could use such a reference to offer navigation and when it should add a page-local link independently. A destination page can exist before its inquiry has produced an account.

<a id="report-relevant-anomalies"></a>
## Report relevant anomalies without inventing a rationale

Added: 2026-12-19
Origin: Strategy discussion of incidental findings and [shared investigator instructions](../src/lib/contributions/dialog.ts)
Area: investigator guidance and explanation quality

An investigator trying to explain a design can make an accidental behavior sound deliberate. Encourage investigators to point out possible mistakes, discrepancies and unexplained behavior when they matter to the question. Distinguish what the implementation does, what the documentation claims and what can be inferred about intent. Leave the rationale open when the evidence does not establish one.

Evaluate the shared guidance on representative cases, including a documentation mismatch and a surprising but deliberate tradeoff. Check that explanations make the discrepancy clear without assuming which side is wrong, labeling every surprise a defect or expanding the investigation into a general audit. This can be evaluated independently of collecting and indexing potential issues.

<a id="crowded-attribute-catalogues"></a>
## Assess discovery in crowded attribute catalogues

Added: 2026-12-18
Origin: [Information model trials](../records/validation/information-model/complete-system.md#finding-runtime-values) and [integrated review](../records/reviews/information-model/2026-12-18-integrated-round-5-claude-findings.md#observations)
Area: investigator context and discovery

Two investigations missed a conflicting account beyond the first 32 definitions. In a [repeat with the same questions and operation](../records/validation/information-model/crowded-startup.md), all 47 definitions fit at startup. The investigator read the competing entries on concern 47 and the follow-up refined concern 46. The pair used ten requests instead of six and more than twice the input tokens. A [multi-subject review](../records/reviews/information-model/2026-12-18-integrated-round-6-claude-findings.md) found that expanded pages could together prevent the first exchange. Distinct Entities now share a [provisional 96,000-character allowance](../records/validation/information-model/crowded-startup.md#shared-startup-allowance) for startup definitions.

A single repeat cannot establish reliable discovery or typical cost. Reassess the allowance in representative multi-Entity investigations. Measure which entries investigators find through shorter pages, the cost of resending history and how much room remains for later work. Compare ordering and other ways to discover relevant accounts. Under [discovery as guidance](decisions/evidence-and-guidance.md#inventories), look for missed opportunities after additions. Distinguish useful advisories from changes to catalogues actually acquired as evidence.

<a id="restricted-warning-cost"></a>
## Assess restricted warning counts and processing cost

Added: 2026-12-18
Origin: [Integrated review](../records/reviews/information-model/2026-12-18-integrated-round-5-claude-findings.md#observations) and [controlled measurements](../records/validation/information-model/complete-system.md)
Area: reconsideration and Domain disclosure

Withheld details on an entry and its owner can overlap. Assess how to make that overlap clear without disclosing restricted information. Repeated checks on an open production can revisit many of the same receipts and assignments. Measure representative larger workloads before relying on this behavior for recursive reassessment. Preserve exact attribution and the limits on what an Architecture reader can learn about Book changes.

<a id="audit-retained-content-client-access"></a>
## Audit retained-content client access

Added: 2026-11-28
Origin: [Book-map client access](decisions/book-map-and-qualified-access.md#adoption-and-conformance)
Area: application boundary, retained-content inspection

Assess all existing client-returned objects that comprise or contain retained content against the non-mutating access principle. Conformance is currently unknown. Identify supported ways to inspect identities, content, qualifications and applicable status without navigating ledger/storage internals; distinguish exact snapshots from explicit current-state lookup. Reconcile gaps while preserving existing qualified-answer and reference-lifetime guarantees.

The book-organization plan supplies conforming APIs for its new objects and map results; it does not perform this broader audit. Scope remediation from the assessed implementation rather than presupposing a facade for every internal type. Do not interpret adoption of the principle as a claim that existing APIs already satisfy it.

<a id="reconsider-book-organization"></a>
## Assess Book exploration and coordinate reassessment

Added: 2026-11-28
Origin: [Book account investigations](decisions/book-organizing-investigations.md#book-account-investigations), [focused assessments](decisions/focused-book-organization.md#investigation-contracts) and [publication inputs](decisions/publication-dependencies.md#publication-inputs)
Area: retained accounts, organizing policy, revision

Use the [Book trials](plans/retained-judgments.md#live-book) to evaluate prior coverage discovery across surveys, the usefulness of progress reports and coverage judgments, and the effects of limiting surveys to guidance on organizing principles. Compare missed placements with duplicate work and the cost of advice. Assess whether subject selection and available architectural investigations express recurring organizing needs. Consider overlap with investigations intended for human readers while preserving Domain isolation.

Coordinate [automatic settlement](#reconsider-investigrams-after-context-corrections) across interacting maintainers. Investigate repeated work, interrupted surveys, changes to shared inputs and convergence when a proposed move affects both endpoints. Settling one node cannot certify the whole map. Decide production placement notifications with page composition, including which changes warrant advice, recipients and responses.

<a id="page-map-connectivity"></a>
## Assess page-map connectivity after omitting AccountNodes

Added: 2026-11-28
Origin: [Book-map Lens](decisions/book-map-and-qualified-access.md#book-map-lens)
Area: book navigation, client map usefulness

The client book-map Lens omits AccountNodes and relationships to them. Determine through use whether this leaves substantive gaps in the page map. This assessment and any remedy are deferred beyond the book-organization plan.

Candidate remedies include organizer-authored bridging relationships, a separately derived map or explicitly synthetic navigation links. Assess whether any is needed before choosing a mechanism. Preserve the distinction between a grounded relationship assertion and a convenient path for navigation: the existing Lens does not infer PageNode relationships from paths through omitted nodes.

<a id="book-presentation-extensions"></a>
## Explore book explanations and reading arrangements

Added: 2026-11-28
Origin: book-organization design
Area: human-facing book navigation and presentation

Possible extensions include “About this book” explanations of rationale; investigation-backed chapters, introductions and tables of contents; and concern-specific arrangements selected through organizing and architectural tags. An identified tag meaning “about book organization” could make rationale and explanatory pages discoverable without requiring every architectural destination to carry that tag. An available human-facing investigation could explain an agent-facing account without merging their node identities.

Candidate relationships include prerequisite knowledge and suggested prior reading, preserving their different meanings and audience assumptions. An explain-together investigation, if later provided, might help compare organizing perspectives; its usefulness remains to be established. These are speculative capabilities, not required completions of the organizing mechanism.

<a id="multiple-and-joint-books"></a>
## Explore independent and joint books

Added: 2026-11-28
Origin: book-organization design
Area: Session/project scope and book identity

Consider multiple independent books for independent projects, and separately a joint book sourced by multiple projects—for example to explain how one uses another. The current application has one configured project and one book per Session. Independent books and joint evidence handling require separate scope, identity and continuity design; this candidate does not broaden current Session guarantees.

Coordinate with [Investigate multi-project repositories](#investigate-multi-project-repositories), which concerns discovering and investigating interrelated project populations and their evidence. This entry concerns independent versus joint book organization over such populations; multiple independent books need not belong to one repository. Design shared project/evidence scope together.

<a id="complete-and-expose-generation-provenance"></a>
## Complete and expose generation provenance

Added: 2026-11-15
Origin: strategy discussion of agent attribution for logging, audits and historical accounting
Area: agent execution, investigram provenance and retrieval

Make the agent, subscription/account, model and relevant configuration used to
produce an investigram identifiable for later logging, auditing and historical
attribution. This is useful with a single configured agent, independently of
multiple-agent selection or change tracking.

Existing investigation provenance already captures configured agent identity,
instructions and configuration, including authentication/billing route and
reasoning settings. Call usage separately captures provider-reported model and
service tier. Assess gaps in capture and retrieval, particularly meaningful
subscription/account identification and connecting configured identity with
reported execution details. Preserve production-time information and disclose
unavailable or uncertain details rather than reconstructing them from current
configuration; account identification must not expose credentials. Reused content
keeps its original producer attribution.

Build on the common provenance ownership established by the approved
[structured-accounts plan](plans/structured-architectural-accounts.md), without
duplicating that migration. Scope the remaining capture and retrieval work from
the implementation available when this item is selected. A graphical display,
multi-agent support, freshness/reconsideration policies and automatic
reinvestigation are separate capabilities, not prerequisites or implied scope.

<a id="research-observation-and-feedback-after-cli-retirement"></a>
## Research observation and feedback support after CLI retirement

Added: 2026-11-25
Origin: [CLI retirement and research-support gap](decisions/cli-shell-retirement.md#research-gap)
Area: human feedback, research observation, capture and delivery

CLI retirement removes the command-shaped feedback and observation implementation without a replacement human investigation interface. The foundation's [feedback](../foundation/product-design.md#inadequate-representations) and [research observation support](../foundation/product-design.md#research-observation-support) obligations, and the accepted client-neutral feedback contract, remain. Reconcile this capability gap when developing the relevant human interactions; removal is not conformance.

Support question-directed observation and deliberate inadequacy reporting with sufficient available context and delivery to the designated research destination. Feedback records experience, not program truth, correction or authorization for more investigation. Preserve actual displayed artifacts, exact output and available subject/basis/context without reconstruction; disclose missing context and delivery failure. Keep generated records separate from program evidence. Acceptance, cleanup and retention are distinct. This item does not select a GUI design, schema, general event framework, remote service or implementation schedule.

Carry forward the research-question-dependent captured-basis attribution need. Earlier command exports did not generally retain the association between a shown answer and its captured basis; paths, Session IDs, optional source-detail digests and references into a discarded store were insufficient. For research requiring that attribution, identify what retained or separately captured support makes the actual result and its qualifications interpretable, including selected prior accounts and organizing snapshots. Do not reconstruct provenance from a later working tree or assume a commit describes all inputs. Complete that reconciliation before relying on new records for basis-dependent claims. Full reproducibility, repository archiving and operational persistence are separate concerns.

The obsolete optional-CLI-recording and bounded observation-export remedies are replaced by this candidate. Retain their useful actual-display and captured-basis requirements without retaining their implementation premises. There is no requirement to implement observation support as part of shell retirement.

<a id="investigate-hypothetical-and-intended-architecture"></a>
## Investigate hypothetical and intended architecture

Added: 2026-11-05
Origin: [Architectural modalities and current subset](decisions/specialized-architectural-investigation.md#architectural-modalities)
Area: architectural investigation, participant material and comparison

Support qualified investigation of hypothetical alternatives and intended designs alongside implemented architecture when concrete methods and use cases justify it. Current support remains implemented-only: module-originating prose interpretations, retained follow-up and exact presentation do not constitute general participant-material capture or hypothetical/intended account investigation. The absence of these capabilities is an accepted scope limit, not a newly demonstrated violation requiring speculative runtime changes.

Use concrete questions involving participant-supplied requirements, proposals, intentions or rationale, and where useful comparison with implemented accounts. Preserve the distinction between modality and provenance/epistemological status. Recording a proposal does not establish feasibility or acceptance; intended architecture does not establish realization. Scope a Lens to the modalities its method supports and qualify correspondence, consequences and unresolved relationships. Observed executions are evidence within their scope, not another modality.

Before implementing a selected capability, decide only the subject, basis, provenance, reference lifetime and contribution semantics it actually needs. Earlier Projections may contribute as qualified PostCode artifacts, never independent corroboration. Preserve supplied origin and the history of any proposal-to-intention transition without assuming PostCode owns architectural acceptance. Do not introduce modality fields, generalized input capture, acceptance workflows or migrations merely to anticipate the capability.

This candidate leaves detailed modality representation, account schemas, retrieval and selection, GUI design and broader sequencing to later work. Coordinate with [account exploration](#explore-architectural-accounts-through-journeys) and [external exchange](#design-a-bounded-shared-context-interface-for-coding-agents) without making either a prerequisite by assumption. Validate usefulness and qualification on the chosen journey before claiming broader support.

<a id="review-more-details-information-placement"></a>
## Review placement of information exposed by more details

Added: 2026-11-03
Origin: [Product-design reconciliation](plans/product-design-reconciliation.md#more-details)
Area: information presentation and progressive disclosure

The previous `--source-detail` interaction bundled source disclosure with other potentially useful information, making that information available only through the source escape hatch. That coupling was a design flaw: access to useful qualified information should not depend on requesting source. The minimal reconciliation replaces source disclosure with `--more-details`, preserving the other qualified information and its current placement. Review that information by purpose: what belongs in the default answer, what merits optional detail, and whether another interaction would serve the human better. Include dependency requests that did not establish edges, supporting explanations, evidence attribution, locations and implementation mappings. Their former inclusion in a source-escape option is not a reason to preserve that organization indefinitely.

Coordinate this bounded placement review with [Review the investigation UI and UX as a whole](#review-the-investigation-ui-and-ux-as-a-whole). Use concrete journeys to assess relevance and discoverability while preserving qualifications and bounded output. This is an improvement to information organization, not deferred conformance work or permission to restore the source escape.

<a id="explore-architectural-accounts-through-journeys"></a>
## Explore use of retained architectural accounts

Added: 2026-10-29
Origin: [Structured architectural explanation](decisions/structured-architectural-explanation.md)
Area: architectural investigation and presentation

The [structured-accounts plan](plans/structured-architectural-accounts.md) establishes the contribution/association mechanism, migrates existing producers and demonstrates state-dependent behavior with a bounded diagram. It does not select an initial user-facing investigation catalogue or prove usefulness in architectural practice. Do not treat those remaining product questions as missing mechanism conformance.

Explore how humans and agents use qualified overlapping accounts in concrete investigations, including composition across accounts and interaction/resource lifetimes. Consider a general state model versus scenario-specific models, shared versus local relationship identities, and when situations need a separate content type. Select additional concepts/diagrams only when use justifies them. Preserve qualifications, exact history, alternatives and the boundary between rendering and qualified synthesis. Use existing navigation, coordinated-View and external-exchange candidates rather than assuming new parallel infrastructure.

## Decide how GUI Presentations and their parameters are represented

Added: 2026-10-06
Origin: representation audit finding [F5](../records/audits/2026-10-06-user-model-concept-representations/REPORT.md#f5-presentation-choice-presentation-parameters-and-display-bounds-are-fused-into-format)
Area: presentations and GUI preparation

The internal application supplies qualified answers and precise references; CLI retirement removes its old format/bounds choices, compact aliases and mechanical-family Presentations. That does not supply GUI sorting, grouping, layout or expansion policy. Use the surviving [qualified application access](decisions/qualified-answers-over-contributions.md#qualified-application-access) and [retirement boundary](decisions/cli-shell-retirement.md#retire-client) without reproducing retired CLI formulas.

Exact retained access preserves qualified content and compatibility without fresh selection. Its historical CLI Presentation implementation is retired; the underlying access contract does not choose a GUI Presentation design.

Decide presentation choice, parameters, bounds and context for actual GUI capabilities. Determine which available-space, interaction, lifetime and usage differences affect the resulting View identity; do not assume all context is identity-neutral or blindly inherit CLI formulas. Assess reference lifetime and exact correspondence against the implementations resulting from the retained-answer and application-boundary work. Any new interface-specific compact-reference requirement needs its own design.

Assess nonempty multi-Projection input collections, contribution/state attribution, exact correspondence guarantees, and the distinction between coordinating one View and placing independent Views together. Decide how composition changes remain visible and attributable in the investigation, and how continuity relates to identity, before implementing a managed View lifecycle. Select research recording of those changes according to the research question. Preserve population counts and qualification through arrangement; do not hide new analysis inside cross-Projection coordination. Decide which input orders or roles are meaningful, which are presentation choices, and which do not affect identity. Preserve meaningful before/after roles without imposing ordered identity on every collection.

This remaining work needs decisions before GUI Presentation implementation, not before the bounded retained-answer or application-boundary capabilities.

## Assess conformance when extending coordinated Views and state scope

Added: 2026-10-07
Origin: [Coordinate Views while preserving qualified results](decisions/coordinated-views-and-qualified-results.md)
Area: qualified results, presentation composition and future lifecycle

The current implementation is a permitted limited subset of the broader product model. Before extending it, assess state-to-claim/evidence associations, meaningful ordering, capture timing and non-atomicity; input-level qualifications and partial outcomes; identity guarantees used for alignment; and distinctions among descriptive counts, overlapping populations and new analytical aggregates. Verify that each supplied Projection stays fixed and that arrangement cannot broaden its population through session access. No broad conformance audit has yet established these properties for future multi-input behavior.

Scope prerequisites to the introduced capability. Coordinating several existing Projections from one Session does not inherently require multi-state support or new capture identity. It does require attributable input meanings and qualifications, appropriate presentation descriptors and any question-selected observation descriptors, stable selected answers and visible composition changes. Choosing a qualified Projection selection versus coordinating supplied answers depends on requested meaning; neither new synthesis nor an outer Projection is required merely to share a display.

Current entity keys and several lookup/reuse paths are session-scoped and assume unchanged program inputs. Before introducing another capture, decide whether it belongs to a new Session or to a Session extended to support several captures, and how entity versions, record keys, reuse, associations and reference bindings distinguish their bases. Reusing a module key in the same namespace cannot by itself establish cross-state semantic correspondence. Assess affected schemas and method versions after choosing the design; this candidate does not prescribe a state-ID field in every record or a rewrite of every family.

Also assess View-to-View input dependencies and anchors: distinguish discovery lineage from a continuing dependency on another View’s supplied Projection or selection. Define handling of a changed or absent anchor without silent retargeting. This need does not create a third universal input-binding category or require a live View implementation now.

Before adding live refresh, multi-state analysis, cross-session coordination, workspace persistence or agent-context export, resolve the necessary reference/correspondence, result-selection, captured-result versus repeatable-request references, composition visibility, investigation-lineage and retention contracts for that capability. For multi-Projection output, assess the resulting View descriptions, any new research request records and any agent-context format together; the retired CLI descriptors and observation implementation are historical inputs, not current facilities. Preserve the actual Projections presented, their composition and captured-state associations within the investigation, and make composition/basis changes visible. Choose research recording of them for the research question, separately from any workspace-state retention; recording a change does not inherently require workspace persistence. Expose the choices actually made and their criteria at the time, rather than explanations reconstructed from subsequently changed defaults. Inspectability requires neither a general planner nor a separately stored plan artifact.

This candidate creates no schedule or requirement to implement those capabilities together. The [Lens request-model plan](plans/lens-request-model.md) incorporates the existing defects in request observations, unsupported-subject status and parameter descriptors. They remain defects until implementation corrects them and must not be excused as missing future features. Broader coordinated-View/state-scope conformance remains separately scoped here.

<a id="consider-summary-suggestions-and-recursive-navigation"></a>
## Consider summary suggestions and recursive navigation

Added: 2026-10-07
Origin: [Summary Views and navigation](decisions/coordinated-views-and-qualified-results.md#allow-summary-views-independently-of-summary-lenses)
Area: entry experience and navigation

The product permits suggesting a summary View when no more specific information need is expressed; it does not mandate that default. The application retains module interpretation after CLI retirement, but no replacement entry experience or navigation interface is selected. Consider whether summary suggestions and recursive navigation would be useful in future interface work, distinguishing coordination of qualified inputs from synthesis of a new answer. Define useful selection and omission disclosure without requiring a summary Lens for every subject.

<a id="assess-investigation-initiation-and-parent-attribution"></a>
## Assess investigation initiation and parent attribution

Added: 2026-10-10
Origin: [Application specification boundaries](decisions/application-specification-boundaries.md#attribute-system-initiated-investigation-and-constrain-autonomous-work)
Area: request coordination, resource governance, observations

The completed [Lens request-model task](../records/tasks/2026-10-11-lens-request-model.md) implements bounded request, prerequisite and evidence-work attribution across current mechanical resolution, summary/follow-up Evaluation, investigator evidence access and publication. Parent descriptions, generating origins and current consumption travel with qualified outcomes. The [implemented attribution boundary](architecture/README.md#request-work-attribution) describes this support and its limits; do not duplicate that completed work here.

Retain the broader assessment for paths outside that scope and any independently substantial gaps identified by implementation. Establish which parent/trigger, initiator, captured-basis, outcome and resource relationships remain inspectable within the investigation and attributable in any research records that capture the work, including failure, reuse and cancellation; do not infer conformance from command names or request identifiers. The research observation/feedback reconciliation and navigation-origin candidates retain their own scope.

Preserve existing operation reuse, failure retention, cancellation ownership and construction boundaries. Record concrete remaining gaps rather than requiring a general planner or record for every helper. Do not defer a gap that prevents the planned request model from fulfilling its own contract. Complete the research-relevant assessment before relying on records for initiation/resource-policy evaluation. Independently establish authorization and investigation attribution before adding autonomous execution. Research selection does not defer a demonstrated operational attribution conflict.

<a id="design-a-bounded-shared-context-interface-for-coding-agents"></a>
## Design bounded investigation and context exchange for external agents

Added: 2026-10-10
Origin: [Application specification integration contract](app-specification.md#shared-context-for-external-coding-agents)
Area: external-agent context and reference lifecycle

Choose a bounded useful exchange for external design and implementation agents, including agent-led or mixed investigation and conversations hosted elsewhere. An agent may request supported investigation or consult retained accounts without a preceding human investigation. Where the exchange uses focused/open Views, expose their qualified information without requiring manual translation into source coordinates. Distinguish exact retained Projection references from repeatable requests, disclose their lifetime and captured basis, and preserve source mappings, provenance, and relevant derivation. Assess current interfaces before selecting a transport or artifact format. Define which Workspaces/windows are included, how active focus is selected, and how the human can inspect that scope; a most-recently-active-window policy is a candidate, not an inherited requirement.

Revisit when a concrete coding-agent handoff, external investigation or shared-account
use case needs the exchange. Support for changing repository states may make a
repeated design-and-implementation workflow practical, but does not by itself
establish that an agent interface should be next. A human GUI, persistence and
changing-target support are not universal prerequisites for a bounded exchange.

If using a generated artifact, specify publication, revision, and evidence-exclusion behavior. Do not require richer Workspace purpose/context machinery or persistence just to share existing Views and focus. No particular agent host, file format, or implementation milestone is selected by this candidate.

Include the feedback path when PostCode output returns through repository comments,
documentation, commit messages, or agent contributions. Preserve supplied origin
and provenance through the exchange and subsequent analysis, keeping recorded
assertions distinct from established truth. Material derived from PostCode output
does not independently corroborate its originating conclusions. Origin may be
unavailable; this does not require detecting unknown derivation or preventing
useful artifact sharing.

The remaining internal API is not a supported external-agent interface. CLI retirement supplies no shared-context protocol or participant-contribution capability. When a concrete exchange requires contributions, define their provenance and evidential role in that scope. The modality candidate records the broader future capability; this entry does not select generalized capture, an acceptance workflow or a conversation host.

<a id="assess-and-preserve-navigation-origin-lineage"></a>
## Assess and preserve navigation-origin lineage

Added: 2026-10-10
Origin: [Application specification conformance](decisions/application-specification-boundaries.md#adoption-and-conformance)
Area: investigation context, navigation provenance, interfaces

The internal application retains exact selected subjects and follow-up targets, but CLI retirement provides no replacement navigation interface or general origin-View lineage facility. Projections and historical observation batches do not by themselves reconstruct where the human found a reference. Disclose that limited context rather than claiming full investigation history.

Assess which supported human interactions establish discovery, source-navigation, and derivation origins, which existing records preserve them, and where origin is unavailable. Scope bounded retention and inspection support before claiming full navigation-origin history. Do not infer a source View merely because it previously displayed the same reference. Preserve qualified captured bases and distinguish navigation origin from program relationships and evidence dependencies. This does not require persistent Workspaces, a separately stored View object, or a general history service.

## Qualify evidence that modules are used for testing

Added: 2026-10-03
Origin: human discussion of test-code visibility in the planned GUI
Area: mechanical analysis and presentation

Investigate mechanical signals that a module is used for testing, including
weaker location and naming clues (such as a top-level `test` directory or a
`*.test.*` filename) and stronger evidence from known test frameworks.
Distinguish what each signal establishes: a matching path or name, selection as
a test entry by a runner's effective configuration, or a recognized test
registration. Imports of testing APIs alone need not establish either of the
latter claims.

Assess which claims are practical across configurable discovery rules, globals,
wrappers, and helper modules. Failure to recognize a signal must not imply that
a module is non-test, and no such signal alone establishes that its contents
are exclusively for testing. Consider how UIs could offer filtering or
collapsing choices based on these distinct signals, with their epistemic
qualifications visible and the treatment of unclassified modules explicit.

## Configurable investigator model and reasoning effort

Added: 2026-09-30
Origin: human discussion following the ChatGPT-plan route's model-availability check
Area: investigator configuration and usability

Allow users to choose the investigator's model and reasoning effort from the
configurations supported by their provider, account and authentication route.
The module investigation assessment required a human-selected alternative when
its intended model was unavailable through ChatGPT plan usage; product support
should make such choices accessible without implementation edits.

Provide defaults or recommendations, potentially per provider and access route,
with an explanation of expected quality, latency and usage tradeoffs and their
uncertainty. Recommendations could begin as curated defaults; automatic model
selection and comparative benchmarking are separate possibilities.

Preserve the effective configuration in investigation provenance and usage
reports. Define when configuration changes take effect and how they interact
with retained outcomes, without silently regenerating earlier investigations or
switching billing routes.

## Consider grouping investigation operations in one dialogue

Added: 2026-09-29
Origin: module investigation discussion of reusable operations and composite lenses
Area: investigation execution and efficiency

The [operation/lens separation](decisions/investigation-operations-and-lenses.md)
allows evaluation to identify investigation work independently of its consuming
lenses. The [module investigation slice](plans/module-investigation.md) executes
each missing operation in a fresh dialogue.
Assess whether grouping several selected operations in one dialogue improves
context reuse, latency, or usage sufficiently to justify the added complexity.

Define submission and outcome boundaries, independent success or failure,
execution limits, usage attribution, and the effect of shared context on
citation indexes and correction eligibility. Preserve qualified results and
operation provenance, and compare interpretive quality with separate dialogues;
selecting several operations does not itself require grouped execution.

<a id="provide-git-history-as-investigator-evidence"></a>
## Provide Git history as investigator evidence

Added: 2026-09-29
Origin: module investigation scope discussion before implementation
Area: investigation evidence and historical context

The [research product design](../foundation/product-design.md#sources-of-program-knowledge)
recognizes repository history as evidence, while the initial
[module investigation slice](plans/module-investigation.md) excludes it.
Make relevant history available through the subject-based evidence interface
to help explain how code acquired its current shape and recorded rationale.
A bounded starting point could expose changes affecting a module and selected
commit messages and diffs, without requiring a general history lens.

Preserve revision identity, distinguish historical evidence from current source,
and qualify commit messages as recorded assertions. Make retrieval bounds and
unavailable history explicit. Reuse the investigation assessments to evaluate
the effect on explanatory value, evidence selection, usage, and latency;
reassess prompts when adding history access and tune them if findings warrant
it.

## Correct output boundaries across different filesystem case rules

Added: 2026-09-28
Origin: foundation-readiness M3 review, O1 and O2; explicitly deferred by the human when accepting M3
Area: generated-output evidence boundaries

The current case probe assumes one rule per device and folds an entire lexical
path according to its resolved parent's rule. A controlled filesystem model
confirms two defects: directories with different case rules on one device can
cause generated output to be missed or source to be excluded (O1); a sensitive
lexical prefix linked into an insensitive filesystem can exclude a distinct
case-differing sibling (O2). The local APFS checks do not exercise either layout.

Correct these while preserving shared compiler/repository exclusions, alias
counting, missing suffixes, original path spellings and replay invalidation.
Unknown explicit boundaries must still fail visibly rather than use a guessed
rule. Component-specific case observation needs assessment, including directories
that offer no usable spelling probe. This entry is a deferred concern, not platform
certification or authorization to implement. See the
[M3 disposition](../records/reviews/foundation-readiness/2026-09-28-m3-acquisition-lifetime-disposition.md)
and [preserved model evidence](../records/validation/foundation-readiness/2026-09-28-m3-round-2.md).

<a id="assess-reference-lifetime-disclosure-in-existing-views"></a>
## Assess reference-lifetime disclosure in human output

Added: 2026-09-26
Origin: module investigation review and [reference lifetime disclosure](decisions/reference-lifetime-disclosure.md)
Area: presentation and Session references

Assess actual human output against the reference-lifetime requirement: when references expire before they can be used in a subsequent request, surrounding presentation must disclose that limit. A shared notice can cover affected references; ordinary follow-up references in a continuing Session need no repeated caveat. Encoding alone does not determine the audience.

The retired CLI had bounded verified lifetime notices for its affected program Views; that is historical evidence, not certification of another interface. Reassess actual future human output, including candidate references, operational reports and refusals, without carrying forward alias or shell-continuation assumptions. Preserve precise-reference meaning and qualified navigation. The retirement plan separately assesses its moved validation renderer's actual output obligations; this candidate covers remaining interface use rather than duplicate that bounded check.

Unknown conformance must remain explicit. The concern is misleading follow-up guidance, not altered reference binding or underlying program claims. No new interface or persistent reference mechanism is selected here.

<a id="retry-failed-or-incomplete-interpretation-without-restarting-the-session"></a>
<a id="explicitly-rerun-a-successful-interpretation"></a>
## Expose fresh investigation and attempt history in interfaces

Added: 2026-09-24
Origin: module investigation planning discussion; [fresh-investigation contract](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)
Area: investigation interaction and recovery

The application now supports explicitly requesting a fresh investigation within the
supported Session, including after successful, failed or incomplete attempts; see
the [structured-accounts completion record](../records/tasks/2026-11-15-structured-architectural-accounts.md).
The remaining work is the interface interaction for requesting a new attempt and
navigating qualified answer and attempt history, rather than a new retry engine.

Distinguish fresh production from ordinary reuse, exact retained presentation,
investigation of selected content and invocation of a follow-up option. Make
execution cost, progress and failure understandable. A reason or reconsideration
flag is not required to request fresh investigation. Choose controls for the
interface that needs them; dedicated CLI syntax and model-configuration UI are
not prerequisites.

Preserve earlier accepted information and actual attempt provenance. Fresh execution
does not automatically displace earlier uses, reinstate withdrawn designations or
clear reconsideration; recency does not imply priority. Ordinary requests retain
their reuse and retry rules, and Session validity, execution authorization and
resource limits still apply. This does not change mechanical-analysis retry policy.

<a id="shared-budgets-without-nesting"></a>
## Assess shared budgets for requests without nested evaluation

Added: 2026-12-21
Origin: [Shared request budgets and stopping](decisions/shared-request-budgets-and-stopping.md#budget)
Area: request coordination and resource limits

Assess whether work that cannot initiate nested evaluation would benefit
from a whole-request ceiling in addition to its existing safeguards.
Look for substantial cumulative work across prerequisites, repeated
acquisitions and coordination. Weigh the benefit against premature stops
on large requests that currently succeed. Include direct investigations
and mechanical-only requests. Distinguish runaway protection from user
allowances for hosted inference.

## Investigation usage and budgeting support

Added: 2026-09-24
Origin: module investigation planning discussion of execution containment and usage allowances
Area: investigation usage and budgeting

Consider user-set allowances for hosted inference, separate from the per-evaluation
mechanism that contains runaway investigations. Module investigation
includes basic per-investigation and session usage reporting, with explicit coverage
limits, but no budgeting interface. Future support could use those measurements
to prevent a new investigation from starting once an allowance is exhausted,
at coarse granularity without interrupting work in progress.
Define allowance scope, configuration, measured units, and enforcement limitations;
a token allowance is not a guaranteed monetary ceiling, and admission checks can
permit an in-flight investigation to exceed the remaining allowance.

Local inference may remove the need for provider-spending controls, but runaway
containment remains useful for responsiveness and resource use. Keep that mechanism
independent of budgeting support so it applies to either hosted or local execution.
Retain available provider usage metadata without assuming every integration reports
the same measures or supports precise cost accounting.

<a id="reconsider-investigrams-after-context-corrections"></a>
## Coordinate automatic settlement of retained judgments

Added: 2026-09-25
Origin: [Association exposure and reconsideration](decisions/association-organization-and-exposure.md#exposure-and-reconsideration) and [publication dependencies](decisions/publication-dependencies.md)
Area: retained analysis and qualification

Build on [inquiry settlement](decisions/inquiry-settlement.md) and [explicit sequencing](plans/retained-judgments.md#boundary). Choose and run prerequisite work, coordinate waiting callers and recheck after publication under explicit initiation, attribution and resource authority. Handle cycles, failure, repeated changes and exhaustion. Warnings, browsing and hosted-service enablement alone confer no authority. Preserve precise routes, independent causes, historical captures and qualified outcomes.

Measure representative work and consumer executions avoided by renewal. If reacquisition costs warrant it, assess whether retaining a validated prior basis could save enough redelivery to justify checking original receipts, citation eligibility, cycles and accumulating dependencies. Preserve fresh support until that question is resolved.

## Investigate multi-project repositories

Added: 2026-09-25
Origin: human request to understand interrelated projects in a monorepo
Area: project scope and repository-wide investigation

PostCode currently opens one configured project per session, even though the
enclosing repository may contain several related projects. Investigate how to
identify and present those projects as useful organizational boundaries while
also reasoning about the behavior and dependencies of the collection as a whole.
Account for relationships that cross project boundaries, shared or overlapping
module populations, and differing project configurations without treating
repository layout alone as proof of a project's semantic boundary. Preserve the
scope and evidence behind both project-level and collection-level conclusions.

<a id="review-the-investigation-ui-and-ux-as-a-whole"></a>
## Review the investigation UI and UX as a whole

Added: 2026-09-23
Origin: human exploratory use of the completed interactive session on another repository
Area: presentations and interaction

Earlier shell use exposed overly wordy output and difficulty finding important information across repeated investigation. The CLI and its Presentations retire; these observations inform future human-interface design rather than a shell-formatting task. Evaluate the supported journey across inventory, organization, dependencies, inspection, qualifications and detail, using the available core capabilities. Preserve precise navigation, evidence attribution, qualification and consequential omission disclosure. Coordinate the [more-details placement review](#review-more-details-information-placement) with this broader work.

The [milestone-4 progressive assessment](../records/validation/module-investigation/pass-04/report.md) supplies captured examples of repeated accounts and accounting/evidence metadata obscuring what changed, limited evidence navigation, and standalone interpretive Views omitting effective compiler/configuration attribution available in the surrounding assessment record. Assess whether intelligible evidence attribution and bounded navigation help the human identify and evaluate support under the human output boundary. Missing source excerpts are not by themselves a deficiency. These are formative observations, not measured human usability results.

The [milestone-5 integrated assessment](../records/validation/module-investigation/pass-05/report.md) adds original/current account distinctions, causal warning pages and explicit conflicts to this journey. Assess whether repeated empty revision status obscures important warnings, and how users discover qualifications learned in follow-ups when the retained summary has no explicit correction. Preserve exact historical selection and avoid implying automatic synthesis or reassessment. The [focused dependent-account sequence](../records/validation/module-investigation/pass-06/report.md) supplies further qualitative evidence about dense repeated context and demanding wording around compatible replacement accounts, structural conflicts and local versus family selection. Evaluate support and provenance intelligibility rather than treating absent source excerpts as the problem. These captures do not establish measured human misunderstanding.

For graphical-interface planning, use the [simple Workspace model](app-specification.md#workspaces-and-navigation): a collection and arrangement of Views, displayable in a tab or window. Decide bounded placement, focus, navigation/history, and transient inspection behavior using actual supported core capabilities. Keep exact retained-answer presentation and qualification visible. Shared Workspace purpose/defaults, specialized Workspace kinds, persistence, and a particular initial View are separate future choices, not prerequisites for this review. Opening a repository or subject is an explicit initial-View request when the action communicates that behavior; identify its scope and applicable resource constraints. Autonomous orientation outside that request requires an authorized resource policy before execution.

Reconcile the existing GUI design-kickoff and analysis-needs notes with those
application boundaries before using them to guide new work. Revisit linked
Workspaces, saved-workspace/return journeys, summary-first assumptions, agent
focus across windows, and the N14 persistence and N18 agent-context requirements.
Use the simple Workspace and existing investigation context as the starting
point; persistence, a particular initial View, and cross-window focus selection
remain design choices. Opening a subject requests its initial View when that
behavior is communicated. Update stale foundation links as part of this
reconciliation.

Decide how visible Lens terminology and identifiers should be to users, and how an interface offers the applicable questions for a selected subject, captions answers and exposes meaningful parameters. The [Lens request-model plan](plans/lens-request-model.md) supplies explicit applicability and question definitions; it does not choose GUI controls or require the interface to use the word “Lens”. Keep these interaction choices in the broader UX review.

## Investigate analysis parallelism and asynchronous I/O

Added: 2026-09-24
Origin: human observation that PostCode appears to use one CPU during analysis
Area: analysis execution and responsiveness

The surviving direct application executes one operation at a time in its caller's process. TypeScript construction/analysis and some filesystem work remain synchronous; owned Git work is asynchronous with explicit termination/exit monitoring. CLI retirement removes the private worker and its benchmark/profiling drivers without replacing them. This changes the measurement boundary, not evidence that analysis performance is sufficient or deficient.

When a concrete performance question warrants work, measure CPU use, stage-level wall time and memory on representative projects through the current direct boundary. Separate opening, first use and reuse; account for input validity, deterministic mechanical results, precise identity and resource ownership. Introduce successor measurement tooling only for that question. Do not assume asynchronous reads accelerate CPU-bound compiler work or that a new worker is required.

The [completed latency investigation](../records/validation/2026-09-21-analysis-latency.md), [processing audits](../records/audits/2026-09-27-foundation-readiness/README.md) and foundation-readiness measurements remain historical evidence. Their CLI publication and parent/worker costs do not describe the post-retirement runtime.

## Evaluate independent TypeScript versions for building and analysis

Added: 2026-09-14
Origin: human-directed process review of implementation conventions
Area: toolchain and TypeScript language integration

The current dependency layout uses one installed TypeScript version both to build and type-check PostCode and to analyze subject projects at runtime. Evaluate whether to separate those roles so the build-time compiler can evolve for development convenience while the runtime analyzer remains deliberately pinned and changes only with semantic fixtures and analysis-identity review. Preserve a clear account of which analyzer version establishes each result. If the roles are separated, revise the implementation convention so build-only TypeScript upgrades no longer require runtime-analyzer semantic verification.

## Assess dependency coverage beyond actual acquisition

Added: 2026-11-15
Origin: [Exposure limits](decisions/association-organization-and-exposure.md#exposure-and-reconsideration) and [selection and change](decisions/publication-dependencies.md#selection-and-change)
Area: retained analysis and reconsideration

Collect cases where meaningful dependence escapes supporting acquisitions and contract-defined current references. A later waiting case can affect an earlier admission judgment outside those scopes. Compare improved discovery, grouping and [targeted advice](decisions/reassessment-advisories.md#advisories) with additional declared dependencies or directed propagation. Respect acquisition and disclosure limits when evaluating how a producer could identify affected judgments. Fix defects in promised propagation independently.

Keep truthful receipts. A new entry can reuse an old item without acquiring its earlier use. Displacement of that earlier use alone creates no dependency through the shared literal data. Assess the usefulness of auditing existing references and deliveries before introducing a dedicated record or additional propagation rule.

## Investigate identity correspondence and organizing declaration challenge

Added: 2026-11-15
Origin: [Common identities](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results), [qualified declarations](decisions/association-organization-and-exposure.md#qualified-declarations-and-exact-uses) and [method authority](decisions/attributes-and-entries.md#method-authority)
Area: identity and retained information

Investigate needs for explicit Entity supersession, merge or split correspondence and resulting lookup or reconsideration effects. Independently identified things remain distinct. Qualified correspondence does not redirect IDs or merge histories. New Entities and entries can describe a conflation while preserving earlier references.

An investigator can contest a method finding in a separate account. For a maintained attribute or entry, an authorized agent that acquires that target can also [advise its maintainer](decisions/reassessment-advisories.md#advisories). This records the objection and a disposition. A mechanical maintainer immediately rejects it because the fixed method cannot adjudicate the challenge. Neither route reverses a declaration or reinstates a displaced entry. Re-adoption creates a new use under the maintainer's authority.

Assess whether any cases require challenging or reversing the declaration itself beyond these remedies. Preserve the designated method's production contract. Specify authority, exact targets, causes and competing interpretations before introducing reversal. Consider any need to limit deliberate reassertion separately from equivalent recomputation, which never renews a displaced use. A minimum-guarantee or ranking selector remains deferred. Preserve explicit changes of method, scope and guarantee in supersession grounds without assuming a universal ordering.

## Explore organization of contributions and architectural entities

Added: 2026-11-15
Origin: [Flat contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)
Area: retained-information organization

The common model has no investigram parent/child tree. Evaluate organizational needs before introducing nesting or other grouping, whether agent-authored, mechanically inferred, based on UI context, or combined. Keep contribution organization separate from the provenance of investigations of selected content, result membership and relationships in the system under study.

Also examine architectural Entity organization when concrete investigations need it. Existing qualified module/group organization can inform this without being conflated with a canonical architecture or a hierarchy of explanations. No new organization mechanism is required merely because the retained information grows.

## Explore concept-informed investigation relevance

Added: 2026-11-15
Origin: [Content and catalogue responsibilities](decisions/structured-architectural-explanation.md#content-and-catalogue-responsibilities)
Area: architectural concepts and investigation guidance

Qualified concept classifications and exact follow-up options permit future concept-specific behavior without an exhaustive ontology. Assess whether operation knowledge belongs in PostCode guidance, agent judgment or both. Optional icons and advisory relevance classifications can inform presentation but must not masquerade as hard applicability constraints.

Soft signatures listing recommended categories are one possible design, distinct from existing required subject signatures. A missing recommendation does not establish irrelevance, and an advisory mismatch does not make an operation invalid. Global catalogue selection, ranking, UI demotion and follow-up-option lifecycle/result-reuse advice need their own demonstrated need.

## Consider participant objections and semantic-policy assistance

Added: 2026-11-15
Origin: [Acquisition policy](decisions/association-organization-and-exposure.md#acquisition-baseline-context-and-discovery)
Area: investigator interaction and validation

Current inadequacy feedback goes to developers/researchers; it does not challenge retained information or instruct an investigating agent. A user-facing objection/reconciliation mechanism would need an explicit qualified input and resource contract rather than reusing observational feedback silently.

If live experience shows instruction-following problems, consider semantic-policy assistance in the dialog: point out a suspected omission, permit further acquisition or explanation, and then validate the final submission. Decide any completeness or prior-acquisition gates separately. Acknowledging a reminder does not establish understanding. Structural integrity and honest delivery remain mandatory regardless of assistance.

## Assess artifact capture and cleanup in failed trials

Added: 2026-11-25
Origin: [Nine controlled failure cases for the standard trial runner](https://github.com/ronen/postcode/blob/5db2cf19f0436d206aa5d5c05de7f022a03b45b9/notes/cli-shell-retirement-evidence.md#what-did-the-standard-trial-runner-save-on-failure) during [CLI shell retirement planning](plans/cli-shell-retirement.md)
Area: development trials, artifact capture and budget cleanup

A failed trial can contain attempt reports but lack a completed step record or final usage summary. In the standard runner, a Session close failure can mask the request error and skip closing the budget lease. The dialog14 runner attempts budget close even when Session close fails. CLI retirement preserved these behaviors.

Determine which completed artifacts and known usage a failed or interrupted trial should retain, how to identify incomplete capture, and how callers should learn both the original failure and any cleanup failure. Assess budget release separately from the accounting for requests already reserved before dispatch.

<a id="preserve-opening-and-cleanup-failures"></a>
## Preserve simultaneous application-opening and cleanup failures

Added: 2026-11-25
Origin: [CLI shell retirement lifecycle checkpoint](../records/validation/cli-shell-retirement/README.md)
Area: application opening and resource ownership

Before an application Session is returned, the existing opening catch awaits owned
Git cleanup before propagating the acquisition error. If both fail, the cleanup
failure replaces the acquisition error. Controlled process-creation and cleanup
substitutes reproduce this: an acquisition defect plus `CleanupIncomplete` returns
only `CleanupIncomplete`. Cleanup failure is visible, but the original cause is lost.

Assess preservation of both opening and cleanup causes without implying that a
cleanup deadline confirms resource exit. This is separate from the approved
active-Session terminal-abort correction; no new opening lifecycle is selected here.

## Retire the unused acceptance contract field

Added: 2027-01-02
Origin: [Integrated switch review, round 2](../records/reviews/retained-judgments/2027-01-02-integrated-switch-round-2-claude-findings.md)
Area: retained contribution records

Items, declarations and dynamic attribute origins still carry
`acceptanceContract: null`. The maintaining inquiry determines authority
and the ledger rejects supplied contracts. When these records next change,
consider omitting the field while preserving the refusal of attempts to
claim authority through a submission.
