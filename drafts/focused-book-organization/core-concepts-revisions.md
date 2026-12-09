# Proposed revisions to docs/core-concepts.md

Replace **Subject** with the following complete unit. Preserve its existing explicit anchor IDs.

### Subject

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results)]*

A **Subject** is what a Lens investigates or a claim concerns. It is a role, not another Entity kind. Entities, book objects, collections, architectural relationships, qualified changes, investigrams and exact selected information can be subjects where the method supports them. A configured project can be an inventory subject without denoting an executable entry point or a Workspace. [[Book-object subject extension](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

Subject designation does not establish a captured basis, input binding or correspondence. A question about a module across states preserves those separately identified states; a question about an identified removal preserves its change and supporting evidence. Subjects can concern implemented, hypothetical or intended architecture within the capability's supported modalities. [[Open-ended subjects](decisions/coordinated-views-and-qualified-results.md#keep-subject-open-ended-and-state-designation-explicit)]

An investigation of selected content preserves the exact selected investigram/content/designated answer as its subject, with its originating question/result and applicable standing available separately. It does not silently follow a Query result's latest designation. A selected phrase need not be registered as an Entity. [[Exact prior information](decisions/qualified-answers-over-contributions.md#exact-prior-information-as-a-subject)]

Book-object subjects carry typed identity and defining information, such as a node's underlying inquiry or a relationship's immutable endpoints. Their qualified attributes and support are acquired separately. Architectural Survey uses an unordered nonempty subject set. Node Characterization identifies one BookMapNode. Organizing Focus is explicitly established and its book-object outputs do not form an identity-bearing subject set. [[Focused book inquiries](decisions/focused-book-organization.md#investigation-contracts)] [[Book subjects](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)]

---

Replace **Query result** with the following complete unit. Preserve its existing explicit anchor IDs.

### Query result

*[decision: [Identified things and inquiry results](decisions/common-analysis-contributions.md#identified-things-and-inquiry-results); [Inquiry identity and establishment](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment); [Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]*

A **Query result** is the stable organizing identity for answers to an identified inquiry. It is neither a software Entity nor a Projection, and is distinct from each execution that addresses it. Ordinary inquiry identity uses operation, effective subjects, parameters, selected context and result requirements. Required analysis content participates in request equivalence; sharing useful supporting information does not make different requests the same. Explicit establishment allocates an identity for a continuing inquiry; later executions select it rather than reconstructing it from mutable answer content. The registered operation and result contract stay fixed for the inquiry's lifetime. [[Inquiry identity](decisions/inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment)]

An invocation records a particular request or execution context. A new action or fresh attempt does not by itself change the continuing inquiry. Equivalent ordinary requests reuse identity; equal prose does not merge explicitly established inquiries. Changing an operation or result contract identifies a different inquiry. When supplied together, a new inquiry and its first answer are established atomically; an operation's establishment contract can require that first answer. Discovery supplies identity and applicable defining information, while qualified briefs in answers require acquisition.

A **result designation** is an immutable qualified association selecting exact content or other associations as an answer, possibly across investigrams. Every accepted designation mechanically fulfills its identified inquiry's result contract; that does not establish truth or full semantic adequacy. Supplied answers retain their actual producer and exposure. Later designations add alternatives or supersede/withdraw exact earlier designations without rewriting membership, transferring content ownership or giving recency priority. A failed replacement leaves earlier answers standing. [[Answer acceptance](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

An application Lens may select designated information into a Projection under its own contract. Projection identity, exact historical access and ordinary reuse of supporting work remain distinct from inquiry identity. [[Qualified answers](decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)]

---

Replace **Evaluation** with the following complete unit. Preserve its existing explicit anchor IDs.

### Evaluation

*[decision: [Initial core concepts](decisions/initial-core-concepts-decisions.md#distinguish-claim-content-evidence-qualification-and-evaluation)]*

**Evaluation** is PostCode's attempt to materialize requested information through applicable analyses. Information requirements include those arising from lenses and standard expansions requested by Presentations or by explicit or default content requirements of the request. These requirements do not require a Presentation to be instantiated. [[Direct content requirements](decisions/internal-application-api.md#requirements-and-presentations)] Execution constraints describe the conditions under which the attempt is made, rather than the question the lens asks.

Requirements can also arise from system-initiated investigation serving an explicit parent request or authorized autonomous work. [[Investigation initiation](decisions/research-question-driven-observation.md#investigation-attribution)]

Applicable analyses include mechanical and agentic production of qualified investigrams through a shared contribution boundary. Operational protocols can differ; acceptance does not flatten their method guarantees. [[Production and execution](decisions/common-analysis-contributions.md#production-and-execution)]

An **evaluation outcome** describes what occurred in that attempt: applicability and availability, execution state, result materialization, relevant cost, and reasons for failure or stopping. **Materialization** is how much of the requested information has been produced. These dimensions are distinct from the epistemological status of any produced claim.

An outcome can exist without a produced claim or entity, and an incomplete attempt can have usable qualified results. An established empty result is therefore different from the absence of a result. Evaluation outcome and Claim context describe different things even when an outcome helps explain a projection's coverage or limitations.

Contribution validity, answer-contract fulfillment, attempt outcome and substantive correctness are distinct. Accepted answer designations fulfill their contracts, including explicitly permitted limited forms; conformance does not guarantee success or truth. Structural/reference and authority/capability failures reject a submission. Otherwise valid and authorized coverage or fulfillment shortfalls permit terminal content-only retention after bounded repair, with none of the submission's declarations or bundled inquiry establishments applied. Report retained findings, rejected declarations, host-detected shortfalls and producer-reported inability distinctly. Earlier accepted work remains intact. [[Answer acceptance and partial retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

---

Replace **Investigram** with the following complete unit. Preserve its existing explicit anchor IDs.

### Investigram

*[decision: [Immutable analysis contributions](decisions/common-analysis-contributions.md#immutable-analysis-contributions)]*

An **Investigram** is an immutable, addressable analysis contribution produced mechanically, agentically or by another supported mechanism. It contains or resolves to:

- **Analysis content:** keyed content items containing findings and explanations, including prose and specialized structured information.
- **Referent information:** explicitly identified things the contribution concerns, separately from its selected subject and evidence. A prose mention alone is not a referent reference. A separate free-form description of the investigation subject is not required; exact selected content and its recorded context identify a selected-content subject.
- **Evidence context:** supporting material and its claimed relationship to the information.
- **Provenance:** producing operation, selected subject/context, method, basis and actual input deliveries.
- **Qualifications:** attributable Claim context for content and organizing judgments, including narrower scope and limitations.
- **Organizing metadata:** where supplied, content-association declarations, qualified follow-up options, illustrations and inconsistency reports.

Successful submission acceptance is atomic, without parent/child nesting. A terminal coverage or fulfillment shortfall may instead retain only valid, reference-closed content after repair, without applying any declarations or establishing any identity proposed by the failed submission. This is reported as partial retention, not ordinary successful acceptance or selective application of declaration groups. Structural/reference and authority failures permit no partial retention from that submission. [[Acceptance boundary](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)] Different producers in one pool retain separate provenance/exposure. Content can be referenced across owners without copying or strengthening it. A declaration-only contribution is possible; no artificial substantive root is required. Conversely, a contribution can contain qualified addressable items without any association or result designation. Its items remain discoverable through the owning investigram and available for later acquisition and association; lack of an organizing use is not structural invalidity.

An investigram is not globally replaced. Later declarations can displace particular uses, leaving original items, metadata, qualifications and identity intact. The contribution is not a Query result, a Projection, a program Entity merely by being addressable, or an accepted architectural intention merely because it was retained. Arbitrary participant-supplied documents are not automatically investigrams; their intake and use remain separately qualified. Analysis content retains the actual epistemic guarantees of its method.

---

Replace **Analysis content and content items** with the following complete unit. Preserve its existing explicit anchor IDs.

### Analysis content and content items

*[decision: [Content contracts](decisions/structured-architectural-explanation.md#content-and-catalogue-responsibilities)]*

**Analysis content** is an investigram's substantive information. A **content item** is an addressable keyed portion of it. Its **content type** identifies a supported structure; its **content-type contract** specifies meaning, required information, references, qualifications, dependencies and partiality. A **schema** describes mechanically checkable shape. Neither structure nor schema validation establishes truth.

Items can contain several related claims; not every sentence is an independent proposition record. Local component keys enable exact references without introducing global Entities. A qualified prose item remains valid, but does not silently satisfy a requested specialized form. Architectural concepts guide interpretation; diagram types map compatible supplied information to pictures without adding architectural claims.

Content contracts may explicitly declare dependencies on exact qualified association uses, with permitted roles/targets and reconsideration semantics. Qualified uses of that content carry the declared dependency. These are distinct from content-item references, citations and actual acquisition; neither a bare reference nor answer assembly creates one. [[Declared dependencies](decisions/declared-association-dependencies.md#contract-declared-dependencies)]

---

Replace **Content association** with the following complete unit. Preserve its existing explicit anchor IDs.

### Content association

*[decision: [Qualified declarations](decisions/association-organization-and-exposure.md#qualified-declarations-and-exact-uses)]*

A **content association** is a qualified designated use of content for an Entity and information role, a Query result, or a book object and its supported information role. [[Book-object targets](decisions/book-map-and-qualified-access.md#book-objects-as-targets-and-subjects)] Identification is a recognized Entity role; other topical information uses meaningful local keys, and further understood roles can be added when justified. The protocol may encode generic topical associations without making `topic` a fixed governing role. A result designation targets a Query result. Topic labels are not global identities. Every association has its own address within its owning investigram.

**Association declarations** add a use, supersede exact earlier uses with a new one, or withdraw uses without replacement. They are qualified immutable organizing metadata. They may reference another investigram's content without transferring ownership, evidence or provenance. Displacing one use does not globally invalidate its content or other associations. Derived standing, qualifications and reconsideration are distinct; no last-writer priority or automatic reinstatement is implied.

An association is **standing** (non-displaced) until an accepted supersession or withdrawal targets it; it is then **displaced**. “Equally standing” means non-displaced alternatives without implicit priority, not equal confidence. Displacing a replacement does not reinstate an earlier use. Standing does not establish truth or clear reconsideration.

The extension to book-object targets preserves the [qualified declaration rules](decisions/association-organization-and-exposure.md#qualified-declarations-and-exact-uses): submission-wide atomic acceptance of declarations, eligible references, attributable grounds, compatible-target amendment, cross-owner reuse and exact immutable history. A change of target uses withdrawal plus addition, not cross-target supersession.

Terminal retention of valid partial content does not accept any declaration from the failed submission or change standing. A nonfulfilling answer designation prevents the submission's declarations from taking effect; content-only retention follows the separate acceptance outcome. [[Acceptance and retention](decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)]

---

Replace **Book map and book objects** with the following complete unit. Preserve its existing explicit anchor IDs.

### Book map and book objects

*[decision: [Book map objects](decisions/book-map-and-qualified-access.md#architecture-overview)]*

A **book map** situates investigations through nodes, tags and qualified relationships. Its **book objects** are identities in PostCode's organizing model, distinct from software Entities, Query results and immutable answers. They are supported association targets and investigation subjects. The initial book belongs to one application Session and configured project; a separate Book association target is not required.

A **BookMapNode** identifies a supported inquiry with its applicable defining information and fixed result requirements, whether ordinarily input-identified or explicitly established. Within a book, a Query result determines at most one node, which is a distinct association target. Repeated inquiry registration, new answer designation and fresh execution reuse that node. It can exist before evaluation where the inquiry's establishment contract permits it. The two node kinds are:

- **PageNode:** a node for a supported human-facing inquiry, providing a prospective page destination. Subsequent page composition adds page-specific properties; PageNode is not the immutable result of that composition.
- **AccountNode:** a node for an eligible agent-facing book account investigation, created only by book organizing investigations. Architectural Survey and Organizing Focus are eligible; Node Characterization is not. Retaining an account does not require map placement.

A **BookMapTag** is an identified organizing topic or perspective with qualified names and descriptions. It is referenced by independently qualified node assignments and relationship perspectives. It describes the mapped investigations, not a classification imposed on software Entities.

A **BookMapRelationship** has its own identity and two immutable endpoint-node references. Several objects can share an endpoint pair. A qualified operative assertion contains the type, direction/roles, perspectives and grounds as one revision unit. Its assertions may change or be withdrawn; endpoints cannot. A target without a standing assertion establishes no current connection. Both endpoints expose the same assertions; lookup direction does not reverse their meaning. Exact earlier uses preserve their earlier meaning, including after direction reversal.

Node Characterization assesses a node's description, tag selection, optional labels and its local relationships. Organizing Focus assesses a coherent rationale and any tags/relationships expressing it. Their qualified answer membership does not duplicate the operative map or assign maintenance responsibility. [[Focused assessments](decisions/focused-book-organization.md#investigation-contracts)]

---

Replace **Book organizing and account investigations** with the following complete unit. Preserve its existing explicit anchor IDs.

### Book organizing and account investigations

*[decision: [Book investigations](decisions/book-organizing-investigations.md#book-organizing-investigations)]*

**Book organizing investigations** develop organization: book-survey establishes a project-wide guide, and page-situation addresses a need concerning an existing PageNode. Both are agent-facing and book-domain. Accounts, tags, nodes and relationships are retained side effects, distinct from their designated coverage or situation answers.

**Book account investigations** identify independently revisitable questions whose first answers may be supplied during organizing work. Architectural Survey asks for a qualified architectural account of an unordered nonempty set of established Entities and/or the project; it remains agent-facing and architecture-domain. Organizing Focus is an explicitly established agent-facing book-domain inquiry with a title, continuing brief and rationale in its answer; it can jointly assess tag definitions and relationships. Node Characterization is an agent-facing book-domain inquiry identified by one BookMapNode, assessing its organizing description, whole tag selection and local relationships. These are separately executable investigations, not organizer modes or automatic consequences of reconsideration. [[Focused book investigations](decisions/focused-book-organization.md#investigation-contracts)]

Book-survey and page-situation additions/supersessions of specified map judgments require same-submission covering assessments. Membership and actual authorship remain distinct; other book-domain producers retain the permissions explicitly specified by their capabilities. Organizing Focus requires a first answer at establishment. The title and brief are qualified answer content, not optional fields added to every QueryResult. Changing the brief does not change identity; changing the operation or result contract does.

---

Replace **Exposure and reconsideration** with the following complete unit. Preserve its existing explicit anchor IDs.

### Exposure and reconsideration

*[decision: [Exposure and reconsideration](decisions/association-organization-and-exposure.md#exposure-and-reconsideration)]*

An **exposure index** records qualified information actually supplied to a producing investigation, including exact association/content deliveries and explicitly acquired inventory or selection scopes. It does not assert reliance, endorsement or comprehension. Per-investigram attribution follows its actual production history, not a shared acceptance batch. Bare references, host equality reuse, human browsing and answer assembly create no production exposure. Evidence citations are different from this index.

**Needs reconsideration** is derived cause-bearing status from relevant later changes to acquired information/scopes or exact designated membership and contract-declared association dependencies, including their specified transitive paths. Known context and exact change notices actually received during production follow the timing rules; receiving a notice need not include acquiring replacement content. Fixed result membership is not exposure, and an exact description is not a blanket inventory dependency. A warning does not prove error, suppress reuse, clear other causes or initiate investigation. Exact captured answers remain unchanged; fresh status access discloses current standing and causes, and displayed affected information carries its applicable qualification.

Status is derived for each exact designation, not one warning set on the Query result. Its own displacement is standing; the designation does not acquire the cause that created it. Independent membership and producing-context concerns remain applicable.

Producing-context concerns are derived for each investigram from its actual production inputs. An association has its own standing and exposes relevant content/producer concerns; each result designation has its own standing and membership/producer concerns. A Query result does not merge these into a single status. Neither an entire investigram nor its content item is globally superseded. [[Status bearers](decisions/association-organization-and-exposure.md#properties-facets-and-derived-status)]

Declared dependencies and designated membership propagate displacement and declared-dependency concerns only. They do not copy broader producing-context concerns, including those of referenced content's producers, merely because an association is selected. Those concerns remain inspectable and actual acquisition keeps its ordinary consequences. Known-change timing applies through these routes: a previously displaced reference is disclosed context, not a new later-change warning on a newly accepted use. There is no same-producer exemption for a later change to a declared dependency or member. Exact cause identity, terminating traversal and qualified history are preserved. [[Dependency causes and timing](decisions/declared-association-dependencies.md#cause-categories-and-timing)]

---
