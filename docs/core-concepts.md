# Core Concepts

This document states PostCode's governing cross-cutting architectural terminology and the relationships necessary to define it. It says what the terms mean now; accepted [decision records](decisions/) preserve why the concepts were adopted or changed. It conforms to the adopted [product design](../foundation/product-design.md), which establishes research concepts and commitments. The [application specification](app-specification.md) governs intended behavior and high-level application design. Binding cross-cutting rules that implementations must follow are stated separately in [architectural constraints](architectural-constraints.md).

This document is not an exhaustive ontology or an inventory of implementation types. It defines only concepts and distinctions that need to remain stable across plans and slices. Definitions do not prescribe classes, interfaces, schemas, storage, module boundaries, or language-specific representations. Examples illustrate meanings, not a list of implemented capabilities.

Semantic changes require explicit human agreement and a corresponding accepted decision record, with both updated in the same commit. For every defined term, include a term-level `*[decision: ...]*` link to the decision that established or most recently changed its general definition. When a later decision makes a localized semantic addition or change without replacing that term-level provenance, add a `[[...]]` decision link at the end of the affected sentence or paragraph. Follow the [development workflow](../dev/workflow.md#documentation) when changing this document. If this document and an accepted decision disagree, treat the inconsistency as an unexpected finding rather than silently choosing or reconciling them.

## Subjects and program information

### Entity

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

An **Entity** is an explicitly identified thing in the system under study, distinct from claims made about it. Modules, symbols, groups, states, instance roles and deliberately identified architectural relationships or patterns can be Entities. Not every relationship claim, edge, content item or addressable record is an Entity. Identification of a relationship does not establish its occurrence or behavioral conditions.

A common identity preserves explicit reference within the supported Session independently of names and descriptions. An Entity can have no attributes. Qualified names can coexist and their origins distinguish assigned labels from names in the system under study. Reusing identity does not endorse any description. [[Informands](decisions/attributes-and-entries.md#informands-and-definitions)] [[Names](decisions/attribute-acquisition.md#name-lookup)]

Provider-native identity is resolved under its method and scope before common identity allocation. Existing mechanical identity guarantees remain method-specific; interpreted identity is an explicit qualified identification, not a guarantee of unique discovery. Hypothetical and intended Entities inherit the account's modality and provenance. Correspondence across independent accounts or program states requires qualified analysis; matching names alone does not establish it.

Exact reference, native identity, implementation identifier, displayed label and continuity of human attention are distinct. Displacing identifying information does not change what an exact Entity ID denotes. Historical-name lookup preserves qualification and ambiguity rather than silently turning a remembered name into an authoritative current description.

### Subject

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

A **Subject** is what a Lens investigates or a claim concerns. It is a role, not another Entity kind. Entities, book objects, collections, architectural relationships, qualified changes, investigrams and exact selected information can be subjects where the method supports them. A configured project can be an inventory subject without denoting an executable entry point or a Workspace. [[Book-object subject extension](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

Subject designation does not establish a captured basis, input binding or correspondence. A question about a module across states preserves those separately identified states; a question about an identified removal preserves its change and supporting evidence. Subjects can concern implemented, hypothetical or intended architecture within the capability's supported modalities. [[Open-ended subjects](decisions/coordinated-views-and-qualified-results.md#keep-subject-open-ended-and-state-designation-explicit)]

An investigation of selected content preserves the exact selected investigram/content/designated answer as its subject, with its originating Inquiry and applicable standing available separately. It does not silently follow the Inquiry's current designations. A selected phrase need not be registered as an Entity. [[Exact prior information](decisions/qualified-answers-over-contributions.md#exact-prior-information-as-a-subject)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

Book-object subjects carry typed identity and defining information, including a node's underlying inquiry. Acquire their qualified attributes separately. Architectural Survey uses an unordered nonempty subject set. Node Characterization and Local Book Survey each identify one BookMapNode. Organizing Focus uses its stable brief key. Its outputs do not define a subject set. [[Book contracts](decisions/book-organization-maintenance.md#book)]

<a id="query-result"></a>
<a id="inquiry"></a>
### Inquiry

*[decision: [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Inquiry identity and establishment](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment); [Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]*

An **Inquiry** is a continuing identified application of an [Investigation](#investigator). It includes the informand retaining its answers and persists when the answers attribute is empty. The older term **Query result** denotes this same identity, distinct from a software Entity, each execution and any Projection. Ordinary inquiry identity uses operation, effective subjects, parameters, selected context and result requirements. Required analysis content participates in request equivalence. Sharing useful supporting information does not make different requests the same. Explicit establishment allocates an identity for a continuing inquiry. Later executions select it rather than reconstructing it from mutable answer content. The registered operation and result contract stay fixed for the inquiry's lifetime. [[Inquiry identity](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment)]

An invocation records a particular request or execution context. Fresh work preserves identity. Equivalent requests reuse identity. Equal prose cannot merge expressly established inquiries. Changing the operation or result contract changes the inquiry. **Registration** makes an identified inquiry discoverable, including before assessment. Binding a maintainer registers that inquiry. [[Registration](decisions/retained-attribute-maintenance.md#maintenance)]

A **result designation** is an immutable entry selecting exact content or entries, possibly across investigrams. At most one stands in the inquiry's answers concern. It can preserve separately qualified interpretations with exact membership. Every designation satisfies the mechanical result contract. Only the inquiry can establish, supersede or withdraw its designation. Earlier selections, ownership and history survive. Recency conveys no priority. [[Answer assessment](decisions/retained-attribute-maintenance.md#attribute-assessment)] [[Interpretations](decisions/retained-attribute-maintenance.md#data)]

An application Lens may select designated information into a Projection under its own contract. Projection identity, exact historical access and ordinary reuse of supporting work remain distinct from inquiry identity. [[Qualified answers](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)]

### Claim

*[decision: [Architectural subjects](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

A **Claim** is the information asserted by an analysis result. Its content is distinct from the Claim context that qualifies it and the outcomes of the request and any executions that helped produce it. Information about an entity and an assertion of a relationship are examples of claim content. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Claim does not mean proven fact. PostCode's qualified information distinguishes mechanically derived facts, recorded assertions, scoped observations, and interpretations. Establishing that documentation records a statement is different from establishing that the statement is true; establishing its association with a subject is another claim. This vocabulary does not require these distinctions to form one exhaustive record taxonomy.

### Property

*[decision: [Subject facets](decisions/association-organization-and-exposure.md#properties-facets-and-derived-status)]*

A **Property** is a characteristic of a subject about which information can be requested or asserted. A claim supplies information about such a characteristic in a particular context; naming the property alone does not establish its value or whether it holds. For example, rejection of duplicate identifiers may be investigated as a behavioral property, while test evidence and interpretation support different claims about it.

Property is descriptive vocabulary here. It does not imply a source-language field, an accessor, a separately addressable record, or a universal property schema.

### Relationship

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

An **architectural relationship** is a connection in the system under study, such as containment, dependency, a call or documentation about a subject. A relationship claim asserts a connection with its own Claim context; participants need not all be Entities. Its meaning is distinct from depiction as an edge.

A relationship may be deliberately identified as an Entity for continued reference, while claims about its occurrence, participants and conditions remain qualified content. A mechanical edge does not automatically receive that identity. References between records alone assert no architectural relationship.

**Investigram relationships** organize retained contributions through provenance, exposure and amendment information. **Entries** assert qualified uses of information in attributes. Both differ from relationships in the described architecture. Shared representation does not merge their meanings. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)]

A **Book relationship** situates inquiries in the book. It is a qualified entry maintained at one endpoint. It can express a connection with a direction independent of which endpoint maintains it. Its existence asserts no corresponding relationship in the software. [[Relationship entries](decisions/book-organization-maintenance.md#relationships)]

### Facet

*[decision: [Subject facets](decisions/association-organization-and-exposure.md#properties-facets-and-derived-status)]*

A **Facet** is a property used as a compact classification dimension for describing, filtering, grouping, or comparing subjects, including entities and investigrams. A claim supplies its value, and Claim context supplies its qualification. Different facets may overlap and need not share one representation or value type. For example, a module may be both external and declaration-only.

Facet names a role played by a property, not a separate record category or a special epistemological status. It does not imply a universal facet schema.

A conceptual facet describes the subject in terms useful to the investigation. A source facet describes its source-level representation or implementation mapping. Language-specific knowledge can establish a conceptual facet; language-specific does not by itself mean source-level. Facet names do not determine the strength of the supporting claim.

## Evidence and qualification

### Evidence

*[decision: [Initial core concepts](decisions/initial-core-concepts-decisions.md#distinguish-claim-content-evidence-qualification-and-evaluation)]*

**Evidence** is information or material used to support or assess a claim. Sources include program text and structure, recorded documentation and history, tests, and runtime observations. Evidence can also bear against an explanation. Its relevance and what it establishes depend on the claim and the method used to assess it.

**Evidence eligibility** is permission to use particular information for support under the recipient's contract. It requires maintained validity within the source's scope and detection limits. For program inputs this rests on the Session assumptions, best-effort checks and invalidation on detected relevant change. For supported inventories the host tracks membership and reported metadata. For a revisable judgment an inquiry maintains its assessment. Eligibility alone cannot establish a conclusion. [[Continued validity](decisions/evidence-and-guidance.md#support)]

Evidence is distinct from the conclusion drawn from it. A source reference identifies supporting material; it is not itself a guarantee that the material establishes the claim. Source evidence includes implementation mappings and locations, which are different from conceptual entity names or labels. Source acquisition and agent access are distinct from human presentation. Human-facing attribution, intelligible source-derived assertions and implementation mappings preserve provenance and epistemological status without requiring source-language literacy; captured source can remain available through defined machine evidence interfaces. [[Human output boundary](decisions/human-facing-architectural-representations.md#human-output-boundary)]

### Claim context

*[decision: [Initial core concepts](decisions/initial-core-concepts-decisions.md#distinguish-claim-content-evidence-qualification-and-evaluation)]*

**Claim context** is the qualification of a claim: its evidence or source references, provenance and method, scope, epistemological status or guarantee, and limitations. Context can apply to a result set, including a projection, with narrower context for particular claims or subjects.

**Provenance and method** describe where information came from and how it was obtained. **Scope** describes the program state, population, execution, or other circumstances to which the claim applies. **Epistemological status or guarantee** describes what can safely be concluded. **Limitations** describe relevant bounds on that conclusion. These are related aspects of qualification, not interchangeable measures of confidence.

Where a claim or result concerns multiple program states, its context preserves which captured states support which information, their meaningful order or roles, and capture or observation limitations. Presenting results together does not establish that they describe a synchronized snapshot. [[Bindings and refresh](decisions/coordinated-views-and-qualified-results.md#preserve-immutable-results-under-bindings-and-refresh)]

An observation about the investigated program concerns a particular observed execution or circumstance. An observation of PostCode use records an interaction or resulting view. The latter is evidence of that experience, not automatically a current claim about the investigated program.

<a id="architectural-modality"></a>
### Architectural modality

*[decision: [Architectural modalities](decisions/specialized-architectural-investigation.md#architectural-modalities)]*

**Architectural modality** distinguishes what an account concerns: implemented architecture describes actual software, supported and qualified by implementation evidence; hypothetical architecture describes alternatives without implying acceptance, feasibility or realization; intended architecture describes accepted requirements or design decisions. Modality is distinct from provenance, method and epistemological status. An implemented account can be interpretive, and exact recording of a proposal establishes neither its acceptance nor its feasibility. Observed behavior is execution-scoped evidence, not a further modality.

Lens applicability depends on method. A transition from proposal to intention preserves its provenance and history; sharing an account does not establish participant agreement or confer authority on PostCode's interpretation.

## Evaluation and analysis context

<a id="program-inputs-bindings-captured-states-and-projection-requests"></a>
<a id="captured-basis"></a>
### Captured bases, program inputs and Projection requests

*[decision: [Inputs and captured bases](decisions/qualified-answers-over-contributions.md#application-answers-and-captured-bases)]*

A **captured basis** identifies the specific input material used for a Lens application. It may contain one or more program states, observations, participant-supplied architectural material, earlier Projections or other retained qualified contributions. Preserve the contributions' provenance, scope and limitations, their associations with the information they support, and meaningful roles or order. Including material does not establish its truth or agreement with other material. Earlier PostCode output remains a qualified artifact, not independent repository evidence.

A **program input** is a designated source of program information, such as a repository revision, working tree, index, execution or observation stream. Its **binding policy** determines which state is used when a request is performed. For revision-oriented inputs, following resolves a changing input again and pinned continues to use the same captured program state.

A **captured program state** is program information captured from a designated input, with attributable scope, capture timing and limitations. It is one possible basis contribution and need not be exhaustive or atomic. An input designation or Session identifier alone is not a captured basis.

A **Projection request** designates applicable inputs, a subject, a Lens and Lens parameter values. Execution identifies the material actually used as the result's captured basis. Binding policies apply where the input supports them; participant material and earlier Projections do not acquire following or pinned policies by analogy. Repeating a request is distinct from presenting an exact retained Projection. A Session supplies analysis and reference context, not an input binding.

Retained content supplied to a producer contributes to its captured basis with its actual coverage, role, provenance, qualifications and limitations. Delivery alone establishes neither reliance nor evidential support. A reference alone supplies no content. The content, entries and status snapshots selected into a Projection contribute to its captured basis separately from production inputs and captured program states. Answer assembly and retrieval create no production exposure. [[Production and selection](decisions/qualified-answers-over-contributions.md#application-answers-and-captured-bases)] [[Delivery roles](decisions/evidence-and-guidance.md#acquisition-roles)]

### Request resolution

*[decision: [Lens application and request outcomes](decisions/lens-application-and-request-outcomes.md#coordinate-qualified-subject-resolution-outside-lens-implementations)]*

**Subject designation** is how a request identifies its subject, such as a literal name, precise Session reference, configured project or repository. It is distinct from the resolved subject and from Lens parameters. Request coordination uses qualified population information and Lens applicability/cardinality to resolve a valid application; it obtains missing program information through Evaluation and core construction.

A settled plan identifies resolved subjects, Lens and normalized parameters, applicable input context, and information/Presentation requirements and choices. Here settlement means resolving the Lens request. The plan can be settled while a supporting inquiry still has outstanding work. Resolution guarantees neither Evaluation success nor complete materialization. [[Inquiry settlement](decisions/inquiry-settlement.md#status)] Planning has an outcome even when no valid application can be settled. An unsettled planning outcome is delivered as a **resolution result** containing the request, candidates, reasons, consequential choices, qualifications and prerequisite attribution. This returned information can be retained by an interface without a Session-addressable planning object or observation storage. It does not become a Projection merely because it describes why an application cannot proceed. Existing qualified prerequisite results and valid-but-failed/unavailable answer selections retain their own semantics and lifetimes. [[Resolution-result lifetime](decisions/lens-application-and-request-outcomes.md#return-unsettled-applications-as-resolution-results)]

These definitions do not prescribe materialized planning stages, a general planner or a universal output schema. Reference validity remains governed by the Session lifecycle; keeping returned information does not extend it.

<a id="evaluation"></a>
### Request Evaluation and Inquiry Execution

*[decision: [Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]*

**Request Evaluation** (Evaluation) is PostCode's attempt to obtain requested information through applicable analyses, reuse and executions, including subsidiary work. Information requirements include those arising from lenses and standard expansions requested by Presentations or by explicit or default content requirements of the request. These requirements do not require a Presentation to be instantiated. [[Direct content requirements](decisions/internal-application-api.md#requirements-and-presentations)] Execution constraints describe the conditions under which the attempt is made, rather than the question the lens asks.

Requirements can also arise from system-initiated investigation serving an explicit parent request or authorized autonomous work. [[Investigation initiation](decisions/research-question-driven-observation.md#investigation-attribution)]

Applicable analyses include mechanical and agentic production of qualified investigrams through a shared contribution boundary. Operational protocols can differ. Acceptance does not flatten their method guarantees. [[Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]

A **Request Evaluation Outcome** describes the overall attempt, including applicability, availability, execution state, materialization, resource use and reasons for failure or stopping. **Materialization** is how much of the requested information has been produced.

An **Inquiry Execution** (Execution) is one run of an Investigation addressing an Inquiry. Its **Inquiry Execution Outcome** describes what happened in that run. An Evaluation can involve several runs or none. Reuse adds no run. Only the maintaining inquiry publishes its judgments. An **Inquiry Execution Record** preserves the run's inputs, activity, submissions, assessments, outcome and applicable explanation. Its **Execution Reports** are individually retrievable, typed, immutable accounts of work appended by the investigator. The [nested request report](#investigation-initiation) communicates the operational outcome separately from acquisition of findings. [[Execution history](decisions/assessment-execution.md#execution)] [[Investigator reports](decisions/evidence-and-guidance.md#execution-reports)]

An outcome can exist without a produced claim or entity, and an incomplete attempt can have usable qualified results. An established empty result is therefore different from the absence of a result. Operational outcomes and Claim context describe different things even when an outcome helps explain a projection's coverage or limitations.

Contribution validity, answer-contract fulfillment, request and execution outcomes and substantive correctness are distinct. Accepted answer designations fulfill their contracts, including explicitly permitted limited forms. Conformance does not guarantee success or truth. Structural/reference and authority/capability failures reject a submission. Otherwise valid and authorized coverage or fulfillment shortfalls permit terminal content-only retention after bounded repair, with none of the submission's declarations or bundled inquiry establishments, dispositions or advisories applied. Report retained findings, rejected declarations, host-detected shortfalls and producer-reported inability distinctly. Earlier accepted work remains intact. [[Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Publication](decisions/assessment-execution.md#execution)]

<a id="investigation-initiation"></a>
### Investigation initiation

*[decision: [Investigation attribution](decisions/research-question-driven-observation.md#investigation-attribution)]*

**System-initiated investigation** is additional investigation PostCode initiates without a separate human or external-agent request for that work. It can be **request-scoped**, serving an explicit parent request, or **autonomous**, with no parent request. The initiating actor is distinct from the actor authorizing the parent. Selecting unspecified elements to answer an expressed information need is request interpretation; the selected answer remains explicitly requested work. Obtaining additional qualified information needed to resolve the request can be system-initiated investigation.

Request-scoped work serves its parent. Work outside that purpose or continuing after the parent's satisfaction or cancellation is autonomous. A nested request from a running investigator initiates request-scoped work within the originating Evaluation. The calling execution, the inquiry requested and any execution that supplies an outcome are distinct. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Attribution](decisions/shared-request-budgets-and-stopping.md#attribution)]

A **nested request report** tells the waiting caller what happened to that subsidiary request, including any refusal, reuse or execution. It is distinct from an execution record, the overall outcome and acquisition of qualified findings. [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)] [[Reports and acquisition](decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)]

Resource governance and attribution obligations are in the [architectural constraints](architectural-constraints.md#investigation-initiation-and-request-attribution). These meanings do not prescribe a scheduler or separate visible View.

<a id="investigator"></a>
### Investigation and producer

*[decision: [Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity); [Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]*

An **Investigation** is a reusable procedure for answering a question, maintaining information or both. Its contract specifies its task, capabilities, classification and result requirements. In ordinary prose the word can also mean the work performed. A **producer** supplies contributions for validation and retention under its method's guarantees. Several subject-specific mechanical inquiries may share one evaluation. [[Investigation responsibilities](decisions/retained-attribute-maintenance.md#maintenance)] [[Mechanical production](decisions/retained-attribute-maintenance.md#mechanical)]

An **investigating agent** conducts a dialog with PostCode, uses supplied context, requests supported evidence and submits contributions. Interpretation describes the epistemic character of explanatory judgment, not every investigation's result. The agent boundary retains its restricted evidence access, resource and credential contracts. A mechanical producer retains its own analysis and failure contracts. The common mechanism accepts immutable investigrams with truthful method provenance and qualification.

<a id="investigation-audience-and-domain"></a>
### Investigation audience and domain

*[decision: [Investigation designations](decisions/investigation-audience-and-domain.md#investigation-designations)]*

An Investigation contract declares its **audience** as human-facing or agent-facing. Audience is independent of the caller or production mechanism and does not certify readability. Human-facing delivery remains subject to the human output boundary. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

An Investigation contract declares **Domain** directly or gives a rule for resolving it from supported subjects. Each Inquiry has a resolved Domain. Architecture concerns software architecture. Book concerns organization of accounts and pages. A supported mixed-content explanatory inquiry is in Book. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

**Mechanism** distinguishes mechanical from agentic investigation. **Book function** distinguishes Survey, Organizing principles, Node characterization and Book presentation. Where inapplicable it is N/A. These dimensions are independent of audience and Domain. Function constrains the evidential roles available to each Book recipient. Independently acquirable material retains its producer's classification through designation, scoping, selection and projection. An Architecture answer excludes Book content. A Book answer can include permitted Architecture content. [[Classification](decisions/evidence-and-guidance.md#support)]

An attribute's definition and entries share the Domain fixed by its acceptance contract. Declarations and their grounds must satisfy that Domain, including on displacement. Only producers in that Domain may author or revise them. An Entity can carry distinct attributes in both Domains. [[Attribute Domain](decisions/attributes-and-entries.md#domain-of-an-attribute)] [[Publication authority](decisions/independent-architectural-authorship.md#publication)]

An investigation can produce a new account for another audience without changing the domain of the information explained or relabeling the original account.

<a id="session"></a>
### Session

*[decision: [Transient analysis sessions](decisions/transient-analysis-sessions.md#session-as-the-analysis-and-reference-context)]*

A **Session** is a continuing context for investigation, retaining subject-reference bindings, captured evidence, analysis results, request and execution outcomes, and Projections. Its accumulated information can grow as requests require additional analysis or inputs. A session is not an immutable description of a fixed, completely observed input set, a workspace of managed views, or a following binding for changing program inputs. [[Input bindings and Session context](decisions/coordinated-views-and-qualified-results.md#define-request-inputs-and-captured-states)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Within a session, a reference once bound to an entity cannot be rebound. Evidence and published results retain their content, supporting context, and qualifications when later work adds information. Session membership alone does not establish a claim's evidence, completeness, or guarantee.

References bound to investigrams, items, attributes, entries, Inquiries and result designations retain their exact meanings. Later declarations change derived standing while preserving identity and captured content. [[Entries](decisions/attributes-and-entries.md#entries-and-declarations)] [[Immutable contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)] [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

The initial session opens one configured project and assumes its relevant inputs remain unchanged. Detection of a relevant change invalidates the session for further investigation; detection is best-effort and capture remains non-atomic. This does not establish earlier contents of an input first observed later.

A transient session ends with its process. References have meaning within the active session. Research records may use a Session identifier to correlate captured interactions; it does not establish the evidential basis or consistency of architectural claims. Research recording is distinct from the provenance and qualification required by retained results and may be absent in ordinary non-research use. Persistence and any future validity policy for reopening a session are separate decisions. [[Research capture](decisions/research-question-driven-observation.md#research-capture)]

Immutability is a property of retained information, distinct from retention duration, disposal, persistence, and availability after restart. It does not imply immutability of focus, layout, or derived current status. See the [retained-information constraints](architectural-constraints.md#session-references-and-retained-information) for the obligations. [[Immutability and retention](decisions/application-specification-boundaries.md#distinguish-immutable-information-from-retention-policy)]

## Investigation and representation

### Lens

*[decision: [Results over captured bases](decisions/research-question-driven-observation.md#results-over-captured-bases)]*

A **Lens** describes the aspect of a subject being investigated: the question being asked. Lens parameters refine the information requested, such as direct versus transitive callers. A Lens may use multiple analyses, evidence sources, reusable operation outcomes or qualified Projections to produce its answer. Its method preserves the provenance, qualifications and limitations of those contributions. “Composite Lens” is descriptive language for a method, not a separate architectural category or a requirement to use other Lenses for every analysis contribution.

A Lens is distinct from the operations supplying its information and from the Presentation coordinating its result with other results. Combining several Projections in a View need not produce another Lens answer. A summary Lens produces a qualified account; a summary View may instead coordinate separately qualified answers. [[Summary Views and navigation](decisions/coordinated-views-and-qualified-results.md#allow-summary-views-independently-of-summary-lenses)]

A Lens definition makes its question, applicability/cardinality, parameter meaning, requirements and prospective result contract explicit. The question is a conceptual information need rather than necessarily a user-supplied prose question. Subject-specific implementations can realize one Lens through different work and result contracts. The selected implementation remains attributable through its versioned method and provenance, separately from the Lens identity. Shared authoring declarations may define a Lens and its default operation conveniently; requirements and reusable operation identity remain distinct. [[Explicit Lens meaning](decisions/lens-application-and-request-outcomes.md#represent-lens-meaning-independently-of-lookup-and-implementation)]

A Lens invoking a follow-up option can delegate its specific question to an exact retained qualified follow-up option. The default result contract permits qualified supported content; a promised specialized form, such as a diagram, is explicit. The option's owner/key and meaning remain attributable. [[Guidance](decisions/structured-architectural-explanation.md#qualified-guidance-and-illustrations)]

### Projection

*[decision: [Results over captured bases](decisions/research-question-driven-observation.md#results-over-captured-bases)]*

A **Projection** is the qualified information produced by applying a Lens to a subject and a captured basis, with particular Lens parameter values. It includes its content and the qualifications needed to understand what that content establishes. The subject may be a collection. Requests designate applicable inputs; the result identifies the specific material actually used. Associations of basis contributions with claims and evidence, and meaningful ordering or roles among contributions, are part of interpreting the result.

A Projection is an object in PostCode's analysis model, addressable within its Session, identifying its subject, Lens, Lens parameters and session context, with references to selected claims, their captured supporting basis and method context, and relevant request and execution outcomes. Session membership and a branch designation do not themselves establish that basis. A Projection is distinct from the Evaluation and from a rendering of its result. [[Domain terminology](decisions/investigation-audience-and-domain.md#projection-terminology)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

Retain failure or unavailability diagnostics in request or execution history and attributed reporting. Failure to supply an answer does not make the diagnostics part of a Projection. A no-current-answer selection is distinct from established empty findings. Outcomes that qualify selected information, including mechanical unavailability and applicable limitations of partial content, remain part of the qualified answer. Exact answer presentation does not replay an attempt-only diagnostic. [[Attempt and answer outcomes](decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning)] [[Request and execution](decisions/investigation-lifecycle-and-outcomes.md#outcomes)]

A produced Projection retains the information selected for that result. Later accumulation or input changes do not mutate its captured basis, selected content or qualification. For revision-oriented inputs, a following binding resolves a changing input again on subsequent requests; a pinned binding continues to use the same captured program state. A result from newly captured input identifies that new basis without changing earlier results. Pinning the input does not mean redisplaying an exact retained Projection. Reusing or rendering a retained Projection need not establish a different answer. For mechanical analyses, equivalent inputs, methods, requirements and completed evaluation preserve deterministic semantic content. Later evaluation may add information missing from incomplete work without changing the earlier Projection or outcome. Presentation choices describe how supplied information is shown and do not redefine the Lens question. [[Immutable information](decisions/transient-analysis-sessions.md#immutable-information-within-an-accumulating-session)] [[Bindings and refresh](decisions/coordinated-views-and-qualified-results.md#preserve-immutable-results-under-bindings-and-refresh)]

A Lens selects engine information according to its question and method. It may select an inquiry's designation, including several qualified interpretations, or the findings of a particular method with applicable history. There is no required one-to-one mapping among Lens, invocation, investigram and Projection. A new selection captures applicable assessments, support, renewals, citations, qualification and status. A change to those captured inputs can change identity without changing entry standing. An exact Projection keeps its original selection. [[Captured identity](decisions/assessment-execution.md#projection-identity)]

Otherwise identical qualified answers have repeatable logical identity within the supported Session, independently of subject designation or lookup route. Equality uses the decision’s [canonical effective-input set](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse), including Session context, method version and meaningful subject order/roles. Invocation-specific resolution information has a separate owner; answer-relevant qualification remains in the Projection. This preserves full immutable payload consistency without requiring physical memoization or cross-session identity. [[Qualified answer identity](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)]

### Investigram

*[decision: [Immutable analysis contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)]*

An **Investigram** is an immutable, addressable analysis contribution. It contains or resolves to keyed Analysis content, references, evidence context, actual provenance and deliveries, qualifications, and applicable organizing information including definitions and declarations. Its producer may be mechanical or agentic. [[Retained judgments](decisions/retained-attribute-maintenance.md#maintenance)]

A **referent** is explicitly included by reference in a judgment. An investigram or item can list it even without naming it in the body. A prose mention alone creates no reference. A referent can name a continuing identity or exact material. It is independent of the question's subject, evidence acquisition and current dependencies. [[Inclusion by reference](decisions/evidence-and-guidance.md#referents)]

**Accompanying guidance** includes owner-specific follow-up options and illustrations, assessment-specific citations and Execution Reports. It always has the role of guidance. A **citation** identifies material offered in support of a finding or its grounds. A citation is distinct from the cited material and from the statement of grounds itself. [[Guidance records](decisions/evidence-and-guidance.md#accompanying-guidance)] [[Attribution](decisions/evidence-and-guidance.md#citations)]

Successful submission acceptance is atomic, with flat contribution ownership even in a nested request. A terminal coverage or fulfillment shortfall may instead retain only valid, reference-closed content after repair. No declaration, identity or attribute definition proposed by that failed submission takes effect. Report partial retention separately. Structural, reference and authority failures permit no partial retention from that submission. [[Acceptance boundary](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] [[Establishment](decisions/attributes-and-entries.md#informands-and-definitions)] [[Establishment and ordering](decisions/nested-evaluation-and-acquisition.md#ordering)]

Different producers in one pool retain separate provenance and exposure. Content can be referenced across owners without copying or strengthening it. A declaration-only contribution needs no artificial root. Addressable items without entries remain discoverable through their owning investigram and available for later acquisition and use. [[Qualified uses](decisions/attributes-and-entries.md#entries-and-declarations)]

An investigram is not globally replaced. Later declarations can displace particular uses, leaving original items, metadata, qualifications and identity intact. The contribution is not an Inquiry, a Projection, a program Entity merely by being addressable, or an accepted architectural intention merely because it was retained. Arbitrary participant-supplied documents are not automatically investigrams. Their intake and use remain separately qualified. Analysis content retains the actual epistemic guarantees of its method. [[Investigation and Inquiry](decisions/investigation-lifecycle-and-outcomes.md#identity)]

<a id="interpretation-content"></a>
<a id="analysis-content"></a>
### Analysis content and content items

*[decision: [Content contracts](decisions/structured-architectural-explanation.md#content-and-catalogue-responsibilities)]*

**Analysis content** is an investigram's substantive information. A **content item** is an addressable keyed portion of it. Its **content type** identifies a supported structure; its **content-type contract** specifies meaning, required information, references, qualifications, dependencies and partiality. A **schema** describes mechanically checkable shape. Neither structure nor schema validation establishes truth.

Items can contain several related claims; not every sentence is an independent proposition record. Local component keys enable exact references without introducing global Entities. A qualified prose item remains valid, but does not silently satisfy a requested specialized form. Architectural concepts guide interpretation; diagram types map compatible supplied information to pictures without adding architectural claims.

A **current reference** identifies information whose subsequent changes matter under the content or selection contract. It can select an exact entry, including through answer membership. Qualified uses of the data carry its applicable current references. Historical references, ordinary citations and structural locators carry no such implication. A reference alone does not establish acquisition. A selected current entry must stand in the resulting assessment. The entry can survive confirmation under a new assessment. [[Current references](decisions/assessment-execution.md#execution)]

### Informand and attribute

*[decision: [Attribute maintenance](decisions/retained-attribute-maintenance.md#maintenance)]*

An **informand** is the part of an Entity, identified inquiry or book object that contains its identified attributes. It uses the containing object's identity. The object's structural facts remain independent of attribute values.

An **attribute** has a stable key within its informand and a fixed **definition** giving its type, label, meaning, data restrictions and establishment provenance. Labels support discovery and can repeat. An **informand schema** specifies predefined attributes, dynamic extensions, structural compatibility, required definition fields and permitted data shapes. A predefined attribute exists with the applicable object. A dynamic attribute is established explicitly. Its key and definition survive withdrawal of its last entry.

The **maintainer** is the one inquiry responsible for assessing an attribute, including its initial value. Its **responsibility set** comprises all attributes so bound, including its answers concern. Its **review targets** include every current assessment, including collection membership, and every standing entry. Unassessed bindings still require assessment. [[Complete review](decisions/assessment-execution.md#execution)]

A **concern attribute** has at most one standing entry. A **collection attribute** groups independently revisable members. A qualified interpretation within a concern has no separate standing. Selection of one member differs from selection of the collection. [[Cardinality](decisions/retained-attribute-maintenance.md#one-entry)]

An **attribute assessment** records the qualified value, scope, grounds and basis established in a successful assessment. The **value** comprises the standing entries with their qualifications and grounds. **Value data** preserves correspondence and multiplicity. An assessed empty value has grounds and support just as a populated one does. Before assessment there is no established value. The **attribute catalogue** lists visible definitions and maintainers independently of values. [[Assessed values](decisions/retained-attribute-maintenance.md#attribute-assessment)] [[Inventories](decisions/evidence-and-guidance.md#inventories)]

<a id="content-association"></a>
### Entry and declaration

*[decision: [Entries and declarations](decisions/attributes-and-entries.md#entries-and-declarations)]*

An **entry** is an immutable qualified contribution to one attribute. It preserves attributable grounds, provenance and qualifications. Its data can select separately retained content, components or entries. The original owner, evidence and qualifications remain intact.

A **declaration** records an operation. **Addition** establishes an entry. **Supersession** establishes one while displacing specified earlier entries. **Withdrawal** displaces entries without replacement. The owning investigram and declaration key address the declaration and any resulting entry. Replacement and membership are distinct. Compatible moves within one informand require authority on both sides. [[Amendment](decisions/retained-attribute-maintenance.md#one-entry)]

An entry is **standing** until superseded or withdrawn. A **displaced** entry never regains standing. Re-adoption creates a new use. Standing is independent of truth, settlement and other uses of the content. [[Standing](decisions/retained-attribute-maintenance.md#one-entry)]

**Confirmation** preserves the judgment, including qualifications, grounds, scope and substantive references, with support established afresh. It can preserve an entry across successive assessments. **Revision** changes the judgment, including a change of grounds alone even for an empty value. Changing only citation attribution need not revise the judgment. [[Confirmation](decisions/inquiry-settlement.md#renewal)]

<a id="book-map"></a>
### Book map and book objects

*[decision: [Book objects and placement](decisions/book-organization-maintenance.md#relationships)]*

A **book map** situates inquiries through nodes, tags and qualified relationship entries. The configured project's book belongs to one Session and has an informand for organizing briefs. Nodes and tags are Book objects distinct from software Entities, inquiries and immutable answers. Each carries an informand and typed identity.

A **BookMapNode** represents one inquiry with its defining information and result requirements. Within a book an inquiry determines at most one node. The node can precede assessment and persists through repeated registration, execution and revision. It has description and map-label concerns and collections of assignments and relationships.

- **PageNode:** a node for a supported human-facing inquiry, providing a prospective page destination. Subsequent page composition adds page-specific properties; PageNode is not the immutable result of that composition.
- **AccountNode:** a node for an eligible agent-facing account inquiry. Only book organizing investigations can create AccountNodes. Architectural Survey and Organizing Focus are eligible. Node Characterization is not. Retaining an account does not require map placement. [[Node eligibility](decisions/book-organization-maintenance.md#book)]

A **BookMapTag** identifies an organizing topic or perspective. Its definition and map label are separate concerns maintained by one focus. Assignments and relationship perspectives select exact definitions. Withdrawal preserves identity. [[Tags](decisions/book-organization-maintenance.md#focus)]

A **relationship entry** belongs to one endpoint's collection. It combines both endpoints, type, roles or direction, perspectives and exact definitions, description and display labels where applicable, qualification and grounds. Several judgments can connect the same pair. Each changes as a whole.

<a id="book-investigations"></a>
### Book organizing and account investigations

*[decision: [Organizing investigations](decisions/book-organization-maintenance.md#book)]*

**Global Book Survey** addresses exploration and development across the project. **Local Book Survey** addresses organization around one node. Both are agent-facing Book investigations maintaining their own coverage judgments. Accepted changes and progress reports remain distinct from the coverage answer. [[Coverage](decisions/book-organization-maintenance.md#survey-coverage)]

**Book account investigations** are independently executable agent-facing procedures grouped by their use in organizing. **Architectural Survey** belongs to Architecture and examines established Entities and/or the configured project. **Organizing Focus** is a Book inquiry registered by establishing a brief attribute. Its fixed description states the enduring concern. The **organizing brief** is the revisable framing selected by the focus's answer, which gives the title and rationale. **Node Characterization** is a Book inquiry registered with one node to maintain its placement. [[Brief](decisions/book-organization-maintenance.md#focus)] [[Placement](decisions/book-organization-maintenance.md#relationships)]

The **destination repertoire** limits the human-facing Investigations an organizer can use for new destinations. The **evaluation repertoire** specifies Investigations a running caller may ask the host to evaluate, subject to further authorization. Neither grants the other's permissions. [[Nested evaluation](decisions/nested-evaluation-and-acquisition.md#calling)] [[Destinations](decisions/book-organizing-investigations.md#human-facing-investigation-repertoire)]

### Exposure and reconsideration

*[decision: [Settlement and change](decisions/inquiry-settlement.md#status)]*

An **exposure index** records qualified information actually delivered to each producing execution, including scope, route, position, coverage and purpose. Exposure is distinct from reliance, citation, selection and understanding. Shared acceptance, bare references, identity resolution, human browsing and answer assembly create no exposure.

An acquisition's **investigatory role** describes its purpose, such as fixed examination, required context, review or exploration. Its **evidential role** is guidance or supporting evidence. **Guidance** directs investigation without a supporting dependency. **Supporting acquisitions** contribute to the basis even when uncited. Fixed examination and historical review supply guidance. A current acquisition of the same information has its own role and receipt. [[Acquisition roles](decisions/evidence-and-guidance.md#acquisition-roles)]

**Displacement grounds** explain supersession or withdrawal. They accompany historical examination without supplying replacement content. The same reasoning can form part of current grounds acquired separately. [[Displacement](decisions/inquiry-settlement.md#displaced-support)]

**Publication** fixes each producer's actual supporting acquisitions through acceptance. Each maintained judgment's **current basis** combines the establishing or confirming execution's shared support with its applicable current references and equivalent renewals. Literal reuse alone conveys no dependency on the original producer's inputs. [[Current basis](decisions/evidence-and-guidance.md#basis)]

A **change cause** identifies a change reaching a judgment through an applicable route. A **warning** discloses it within access limits. Preserve historical producing-context causes per investigram and distinguish them from entry standing, membership and other current references. Displacement itself changes standing. Items have no independent standing or warning set.

A **reassessment advisory** is an attributed objection or proposal addressed to the maintainer of an attribute or entry. Its **disposition** records how the maintainer responded and why. Registration alone neither changes standing nor starts execution. [[Advisories](decisions/reassessment-advisories.md#advisories)]

**Inquiry settlement** is the absence of outstanding local and inherited obligations. Local work includes missing assessment, unmet contract, outstanding advice and applicable direct changes. **Needs reassessment** identifies local work on earlier assessments. A reader can be unsettled solely through its supporting dependencies. **Equivalent renewal** connects an existing dependency to equivalent eligible support while preserving original exposure. **Refresh** delivers changed support to an active investigator for reconsideration. [[Obligations](decisions/inquiry-settlement.md#local-work)] [[Renewal](decisions/inquiry-settlement.md#renewal)] [[Refresh](decisions/assessment-execution.md#refresh)]

Knowing of a direct change need not settle its indirect effects. Warnings neither prove error nor initiate work or preclude reuse. Their absence cannot certify currentness. Exact captures preserve earlier status.

<a id="presentation-and-view"></a>
### Presentation and View

*[decision: [Results over captured bases](decisions/research-question-driven-observation.md#results-over-captured-bases)]*

A **Presentation** describes how one or more Projections are rendered, interacted with or exposed through a PostCode interface. Presentation parameters describe choices such as layout, sorting, grouping, filtering and disclosure of detail. A Presentation can be graphical, human-readable text or structured machine-readable data.

A **View** is an instantiated Presentation of a nonempty collection of Projections. Each Projection retains its identity, subject, Lens, parameters, captured basis, content and qualification. Different Presentations or parameter values can give different Views over the same Projection or collection. Presentation context supplies rendering circumstances, such as available space or the surrounding investigation; it does not change the supplied answers.

One coordinating Presentation can relate several Projections through shared alignment, axes, anchoring or linked selection. Several independent Views placed together remain several Views; a common container or visual proximity alone does not make them one. Presentation relationships do not establish new architectural relationships. Alignment requires established correspondence or an exact identity guarantee supplied by the inputs; deriving further correspondence or a new architectural claim requires core analysis and a qualified Projection. [[Architectural scope](decisions/research-question-driven-observation.md#results-over-captured-bases)] [[Interface boundary](decisions/coordinated-views-and-qualified-results.md#coordinate-supplied-information-without-deriving-new-program-claims)]

Adding or removing an underlying Projection changes View composition, rather than merely rendering context. Such changes must be visible. Replacing displayed information with a result based on newly captured material must likewise expose the change of basis. Preserve the lineage needed by the investigation; research recording of these changes depends on the research question. These distinctions preserve investigation lineage and define meaning rather than requiring independently stored stages, a managed-View lifecycle or a universal View identity formula.

Presentation-only actions, including paging and reformatting, preserve the selected answer and its qualifications. If an interaction instead refreshes the answer, its refresh behavior must be apparent and consequential changes in the answer, selection or qualifications disclosed. Disclosed reselection is distinct from the continuity of presenting the exact retained result with different presentation inputs. This does not require a warning for every identifier change or a comparison notice for every independently requested fresh investigation. [[Presentation continuity](decisions/coordinated-views-and-qualified-results.md#preserve-the-selected-answer-during-presentation-changes)]

When the human has not expressed a more specific information need, PostCode may suggest a summary View as an initial View. Summary can also support recursive navigation; it is not a required default. A summary View may coordinate existing qualified results, show a synthesized summary Projection, or combine both. It does not require a summary Lens. [[Summary Views and navigation](decisions/coordinated-views-and-qualified-results.md#allow-summary-views-independently-of-summary-lenses)]

Result/Presentation compatibility is an explicit contract between the qualified content a Lens implementation exposes and the inputs, options, preconditions and standard expansions a Presentation supports. Compatibility includes semantic meaning and qualified partial/unavailable cases, not only data shape or Lens identity. Planning uses it before Evaluation and validates the materialized result before arrangement. A missing compatible Presentation or failed materialization-dependent precondition without a permitted fallback returns a resolution result with a presentation-failure reason and references to any retained answers; it does not make the Lens inapplicable. Further required information returns through request coordination. Usage reports and resolution results are not Views merely because they are rendered. [[Compatibility](decisions/lens-application-and-request-outcomes.md#match-qualified-results-to-presentations-explicitly)] [[Reporting](decisions/research-question-driven-observation.md#request-reporting)]

<a id="investigation-context"></a>
### Investigation context

*[decision: [Application specification boundaries](decisions/application-specification-boundaries.md#start-with-a-workspace-as-a-collection-and-arrangement-of-views)]*

An **investigation context** comprises the Views accumulated while following subjects, relationships, and questions, together with their captured bases and relevant lineage. It identifies what each View shows and how it relates to the investigation. It can span Workspace arrangements and does not imply a separately stored context object, common captured state, or persistent Session. The [application specification](app-specification.md#workspaces-and-navigation) states the retained-lineage contract.

This is local application terminology for Views, bases and lineage, not the definition of all [retained architectural understanding](../foundation/product-design.md#retained-architectural-understanding-and-continuity). It is distinct from an observation archive and the context supplied during an execution by an investigating agent. Those responsibilities may refer to overlapping information without requiring one shared object. [[Retained understanding and context](decisions/research-question-driven-observation.md#retained-understanding-and-context)]

<a id="workspace"></a>
### Workspace

*[decision: [Application specification boundaries](decisions/application-specification-boundaries.md#start-with-a-workspace-as-a-collection-and-arrangement-of-views)]*

A **Workspace** is a collection and arrangement of Views. It is a UX organization, distinct from a Session, a program subject, and a single View coordinating several Projections. Views in a Workspace need not share a subject, captured state, or evidence. Placement is distinct from discovery, derivation, and program relationships.

The initial model does not require a permanent root subject, name, formal task, shared-context object, or persistence. Shared Workspace purpose and defaults remain future UX possibilities, distinct from the investigation context already represented by Views, their bases, and lineage. Ordinary interface focus is sufficient for the initial model.

### Expansion

*[decision: [Subject-kind standard expansion](decisions/subject-kind-standard-expansion-decision.md#define-standard-expansions-for-kinds-of-subject)]*

An **Expansion** exposes additional detail within a Presentation. A **standard expansion** is related information defined for a kind of subject that can be requested as supporting content without applying another Lens, and that a Presentation can include as inline detail. Standard expansion requirements may come from a Presentation or from explicit or default content requirements of the request. A direct content requirement selects only expansions supported by the answer's content contract; it does not instantiate a Presentation. [[Direct content requirements](decisions/internal-application-api.md#requirements-and-presentations)] Effective exported-symbol relationships and associated in-source documentation assertions are initial module-entity examples. Module composition and a dependency relationship's organization context are examples added by the module-dependency slice.

Standard expansions concern the subject kind's related-detail semantics, independently of the Lens that selected the subject or the interface consuming the result. Supporting implementation detail can include evidence attribution and mappings, subject to the human output boundary. [[Human output boundary](decisions/human-facing-architectural-representations.md#human-output-boundary)] Exposing another Lens's answer may add its Projection to a coordinating Presentation or embed another View. Requesting that answer goes through Evaluation and core construction; presenting an already supplied result does not require reevaluation. Inline placement alone does not make an additional Lens question a standard expansion. Dependency children and dependency parents, for example, remain separately meaningful Lens questions rather than standard module expansions. [[Coordinated expansion](decisions/coordinated-views-and-qualified-results.md#keep-evaluation-and-qualified-construction-independent-of-presentation)]
