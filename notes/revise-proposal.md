# REVISE — Maintenance and revision of retained judgments

**Revised proposal for independent review** · First of two remaining RECONSIDER plans after NEST

This note proposes changes to the governing contracts and a way to implement
and verify them. It carries no adoption or implementation authority. The
baseline is main at `4db0157f`. The [planning discussion](revise-planning.md)
records the choices made while extracting REVISE from the combined proposal
and handoff on `codex/reconsider-planning` at `fe8e2994`.

Read [the boundary](#boundary) and [worked case](#worked-case) first.
Review [maintenance](#maintenance), [advisories](#advisories),
[evidence](#support), [inquiry settlement](#status) and [execution](#execution)
together, then [Book organization](#book). [Delivery](#delivery),
[validation](#validation) and [governing changes](#governance) describe
the work and the evidence needed for acceptance. [Questions for review](#review)
identify choices still worth challenging.

<a id="boundary"></a>
## 1. What the caller should be able to do

An organizer discovers that a tag called “Failure isolation” conflates
preventing a failure with limiting its consequences. Several pages use
the tag. Who can change its meaning? What evidence supports that meaning?
Which uses would need another look? If the responsible investigator
examines the objection and upholds the definition, can the pages stand
without rerunning every investigator?

[MODEL](../docs/plans/information-model.md) records exact selections,
exposure and changes. [NEST](../docs/plans/nested-investigations.md)
lets an investigator request another investigation and separately obtain
its findings. Neither gives the caller a reliable way to discharge a
particular outstanding obligation and see which other work that resolves.
Today an organizer can also supply focused Book judgments whose inputs
and later revision authority differ from those of the focused investigation.

REVISE identifies who maintains a judgment. An authorized investigator
can object to it, request fresh work within its repertoire and see what
remains afterwards. The host can also register advisories for specified
publication events. Use [placement changes](#placement-fixture) as a
controlled example. PAGE will determine production notification policy.
Application clients can inspect outstanding work and request supported
investigations, including both Book surveys. REVISE applies the same
responsibility, evidence, publication and outcome rules from the first
assessment onward. Book integration belongs in this plan because
today's organizing workflow depends on cross-inquiry authorship.

| Intent | REVISE behavior |
| --- | --- |
| Inspect an exact capture, entry or earlier execution | Return the permitted historical selection and distinguish captured from subsequently known status. No execution. |
| Require an exact assessment as input | [Supply the fixed selection](#assessment-selection) as guidance with its qualifications and status. Check any requirement for current support separately. |
| Inspect current retained information | Return standing information, qualifications, omissions and status, including any outstanding work. No execution or claim of settlement. |
| Evaluate ordinarily | Preserve compatible reuse, including reusable shortfalls. When a run is needed, apply the assessment rules below. Reuse alone discharges nothing. |
| Assess explicitly afresh | Where the request permits fresh execution, bypass reuse for the named inquiry, even when settled. Check prerequisites, review the entire responsibility set and account for the result. |
| Obtain settled support | Use settled retained work. Renew equivalent support and deliver changed, already settled evidence to active callers. Where further automatic settlement is needed, take the applicable failure path with a distinct reason. |

**Explicit sequencing in validation.** A purpose-built trial can request
individual executions of known inquiries through the [internal execution
mechanism](../docs/decisions/focused-book-organization.md#independent-execution-and-access)
and inspect status between steps in one retained Session. The trial
specifies the sequence. No human needs to direct it. It uses normal
authorization, advisory authorship, evidence checks, costs and outcomes.
This adds no general client operation to direct arbitrary maintainers
or submit advice. Clients stay within the [application boundary](../docs/decisions/internal-application-api.md#shared-application-boundary).

REVISE determines inquiry settlement, enforces it for supporting inputs,
reports what blocks progress and refreshes inputs from retained state.
Plan 2 will choose and run prerequisite work, coordinate resumption
across that work, repeat checks and executions after publication,
and provide the end-to-end request to obtain a settled assessment.
There is no interim scheduler, permissive use of unsettled support or
fallback that silently runs a producer. Explicit nested evaluation stays
available within its repertoire. See [failure behavior](#failure).

Stay within the supported Session, its captured inputs, existing operational
limits and authorization. Preserve immutable history, independent architectural
authorship, qualified partial results and exact inspection. Exclude maintenance
transfer, cross-Session migration, changed-worktree analysis, retry-policy
redesign, background reassessment, production Page Composition (PAGE) and
development of a new production investigation repertoire.

<a id="worked-case"></a>
## 2. A bottom-up reassessment trial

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

<a id="maintenance"></a>
## 3. Who maintains what

### Inquiries and registration

Keep the [Investigation and Inquiry distinction](../docs/decisions/investigation-lifecycle-and-outcomes.md#identity).
An inquiry is the continuing application of a contract to its normalized
subjects, parameters, selected context and result requirements, including
any explicit identity specified by that contract. Fresh execution preserves
identity. A caller selecting a page resolves to its represented inquiry.
A caller selecting an entry for revision resolves to its maintainer.
Exact retained material can itself be a subject of examination. The caller
does not select a subset of causes for the maintainer to clear.

On first valid reference with established inputs, resolve or register the
inquiry. Registration can precede execution and requires no separate
first answer. Enforce structural, Domain and action permissions.
To advise a new inquiry, first register it and obtain the [advisory
target](#advisories). Registration can return the definition and binding
of its unassessed answers attribute without starting an evaluation.
A nested request refused before admission leaves no new registration or
invocation. A separately accepted registration survives later refusal.
Record who initiated registration. Registration alone grants
no power to evaluate, acquire, place or publish. Keep new destination
creation subject to its own repertoire.

Each established attribute has exactly one maintaining inquiry. **Binding
the maintainer constitutes registration.** Derive the binding from the
contract and record it atomically with the attribute, including when empty.
Keep defining provenance, actual producer and owning informand distinct
from maintenance. Expose the binding and include newly registered
inquiries in discovery immediately. Reusing an identity introduces no
second registration. Reject conflicting bindings and roll back the
entire establishment on failure.

- An inquiry maintains its own answers concern. Establish it with the
  inquiry. Establishing a node registers its Node Characterization,
  distinct from the inquiry the node represents. Establishing a brief
  attribute registers its Organizing Focus. A native subject brings
  its applicable mechanical inquiries. Establish the necessary identities
  and predefined attributes together without recursive creation of new
  answer maintainers.
- A contract may let an inquiry extend its own responsibilities during
  assessment. Establish each additional attribute and assess its initial
  value in that inquiry's final publication. An Architectural Survey may
  maintain an account on an Entity. Another inquiry may maintain its own
  recommendation referring to that exact account.
- A producer cannot choose another maintainer or enlarge another existing
  inquiry's responsibilities by declaration. It can propose the work by
  advisory. The binding survives withdrawal of the last entry. Sharing
  an Entity, selecting an entry or originating a request confers no
  maintenance authority.

Only the maintainer can add, confirm, supersede or withdraw, including
initial publication, optional outputs and re-adoption. Validate the actual
producer, Domain, method, operation and each target even through local
references, mixed pools or named output contracts. Preserve the designated
policy's authority for mechanical findings. A caller cannot supply
another inquiry's answer, even in the same Domain.

<a id="one-entry"></a>
### One standing entry per concern

A **concern** holds zero or one standing entry. A **collection** holds
independently revisable members. Either can have an empty value where
its contract permits. Counting entries cannot establish whether the
attribute has been assessed.

Exclusive maintenance gives one inquiry the job of expressing its best
qualified judgment, including competing interpretations and uncertainty.
We found no case requiring independently standing alternatives for
the same concern under that responsibility. The choice costs some
revision granularity. Changing one interpretation revises the containing
judgment. Use a collection for
independently meaningful members and separate attributes for genuinely
different concerns, methods or scopes. Do not mint a new key per attempt.
A key's meaning and Domain stay fixed. Labels carry no identity or priority.

| Operation | Required effect |
| --- | --- |
| Add | Establish an entry in an empty concern or another independent collection member. |
| Supersede | Establish a new entry and displace exactly the named earlier uses with qualified reasons. Replacing an occupied concern requires targeting its standing entry. |
| Withdraw | Displace the named uses with grounds. No replacement or revival of a predecessor. |
| Confirm | Preserve the qualified assessment and identity of each entry being confirmed. Establish support afresh and record the confirmation. |

Validate the whole candidate against the state at acceptance. Reject
two initial entries for a concern, competing successors in one pool,
an add beside a standing entry, conflicting dispositions and a stale
replacement naming only a displaced predecessor while a successor stands.
Do not resolve conflicts by declaration order or publication recency.
Keep [compatible amendment](../docs/decisions/attributes-and-entries.md#compatible-amendment),
including checks on historical targets, exact links and grounds. A move
between dynamic Entity concerns requires authority at both ends and a
valid destination value. Different maintainers must decide their own
changes separately. Omission changes no standing.

An inquiry's **answers** concern has at most one standing result
designation. It can designate multiple exact entries and items across
investigrams. Preserve finite, acyclic membership, order and roles where
meaningful, separately qualified uses and exact component addresses.
Revising a member never rewrites an answer. Removing B from an answer
selecting A and B supersedes the designation and leaves the independent
uses of both members alone. Withdrawing the designation also leaves them
alone. A consumer of the answer sees the change even if only A was shown.
An independent reader of collection member A has no such route.

An attempt can report earlier designations, including displaced ones,
without making them current. Re-adoption requires a new authorized use.

<a id="attribute-assessment"></a>
### Assessing an attribute as a whole

An **attribute assessment** establishes the qualified value for a bound
attribute. Require one for every binding in a complete assessment of
the inquiry, including optional outputs once bound. Record the scope,
grounds, qualifications and basis needed to understand that value.

Before assessment an attribute has no established value. Registration
and an empty listing alone establish no judgment. Once assessed, its
value can be empty or populated. **Both follow the same rules** for
grounds, qualifications, evidence, change, review, confirmation, renewal
and settlement. Either can be unsettled. The contract determines which
values fulfill the requirement and what each establishes.

The standing entry's grounds can justify the entire value of a populated
concern. One explanation can serve both purposes. For a collection,
assess membership as a whole even when populated.
Confirming X and Y individually leaves open whether Z belongs too.
Keep per-member dispositions and [member versus set sensitivity](#basis).
An empty tag assignment collection may mean the evidence warranted no
assignments. Reserve **assessed absence** for a conclusion that actually
establishes absence, such as finding no applicable tag after adequate
examination of the relevant vocabulary.

Withdrawal displaces a use. Justify the resulting value as well as the
operation. The same grounds can serve both purposes if explicit. Preserve
the withdrawal as declared even when later assessments change the grounds
for the value. An empty value needs no synthetic entry or null member.
Silence or an admission that an attribute went unassessed cannot complete
the inquiry. A failed run leaves earlier successful assessments intact.

**Answers follow the same rule.** Check the [operation](../src/lib/contributions/operations.ts)
as well as any specialized [result contract](../src/lib/application/lenses.ts).
An investigation may answer a question, maintain other attributes or
do both. Require a designation when it adds useful information beyond
those attributes, such as explanation, synthesis, qualification or
guidance. Express this in each contract. All inquiries retain the same
answers concern and assessment rules.

An examination can conclude that no useful addition was established.
If the investigator finds an earlier explanation unwarranted, it may
withdraw that designation and justify why no answer should now stand.
“Nothing further” alone cannot decide whether to confirm the earlier
answer, replace it or withdraw it. An explicit qualified finding of
limits can itself be designated when permitted.

Check what negative findings can answer each question, initially and
on reassessment. Decomposition requires designated aspects.

<a id="diagram-requirements"></a>
**Two diagram requirements.** Today the [state-behavior Lens](../src/lib/application/lenses.ts#L50)
uses the [unconditional diagram contract](../src/lib/contributions/state-model.ts#L84)
also available to [follow-ups](../src/lib/contributions/operations.ts#L84).
Distinguish the two promises throughout the application.

- The Lens asks whether behavior depends on state. Give it a conditional
  requirement. A grounded explanation of statelessness is a populated
  answer in its own right. Require a drawable model with states for each
  affirmative interpretation in scope. Inability to establish either
  outcome is a shortfall.
- Keep a [supported explicit request](../docs/decisions/structured-architectural-explanation.md#L76)
  through a follow-up promising a diagram. Each interpretation in scope
  must supply a drawable model to fulfill that promise.

Carry the applicable requirement through capability descriptions, agent
instructions, request identity, reuse checks and assessment of the
selected answer.

Examination and decomposition both have a null `resultContract` today.
That alone permits no inference about emptiness. An inability report,
historical return or reused attempt alone establishes
no new assessment. Preserve [attempt reporting](../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning),
no answer yet, withdrawal of the last answer, an assessed empty answer
and earlier captured Projections as distinct observations. An absence of
current designations says nothing by itself about the existence of findings.

<a id="data"></a>
### Attribute and answer contracts

Start with the [current schemas](../src/lib/contributions/attributes.ts)
and [method inventory](../records/validation/information-model/establish-and-amend.md#method-inventory).

| Family | Mapping |
| --- | --- |
| Method concerns | Keep module, group and symbol identification, module export surface, composition and placement, group properties and per-module recognition coverage. Preserve anonymity, materialization, method and population. Coverage selects the ordered records attributable to the module together. |
| Method collections | Keep individual exports distinct from the surface. Preserve documentation associations, dependency relationships and occurrences, group containment, artifact placements and group documentation. Keep claim-subject analysis with its owner. |
| Dynamic Entity attributes | Define by meaning at establishment. An account or naming judgment may select several qualified items. Keep distinct recommendations, independently meaningful members and separate Domains discoverable. |
| Book attributes | Keep node and tag concerns and tag assignment collections. Replace shared relationship objects with [node-owned collections](#relationships). Introduce the brief concern. |
| Answers | At most one designation for structured, explanatory, survey, focused and follow-up results. Preserve exact selection. Specify when each operation permits an [assessed empty value](#attribute-assessment) and apply the [Book changes](#book). |

For [MODEL's naming example](../docs/decisions/attribute-acquisition.md#name-lookup),
“Circuit Breaker” and “Recovery Controller” can be two structured items in
one architectural naming entry. The provider's `breaker` and operations'
“Request Guard” belong to distinct concerns. Index every eligible item under
the exact label `name` with origin, qualification, entry and item addresses.
Preserve ambiguity, historical matching and generated-handle exclusions.
Use ordered items where allowed. A contract restricted to one typed item
needs richer typed data if it must carry several names. Never extract names
from arbitrary prose or change an established type in place.

Preserve distinct evidence, uncertainty and grounds for competing readings.
Use qualified items and exact member uses where sufficient. Where a result
depends on which claims, limitations, grounds, citations or illustrations go
together, let **that answer contract** identify the interpretations and their
members explicitly. They have no separate standing, maintenance or
confirmation. There is no general grouping mechanism for concerns.

For example, a state model and prose may explain one interpretation, or
the prose may propose another interpretation with no diagram. Today's
[fulfillment check](../src/lib/contributions/outcomes.ts) can accept any
one suitable model in a designation. Check the actual requirements for
each interpretation in scope, including nested selections, while allowing
complementary models and shared material. Where a diagram is required
for an interpretation, repair the deficient answer or apply the existing
shortfall rules. Without that requirement preserve both readings and
disclose diagram availability
separately. Keep rendering failure distinct. Carry these distinctions
through exact and bounded presentation, illustration inputs, decomposition
and follow-up selection. Do not infer alternatives from item count or
require a diagram for explanatory prose. Make each interpretation
selectable even when two share every item but differ in qualifications,
grounds or follow-up options. Carry the distinction through typed Book
descriptions. An identifier local to the designation would suffice.

<a id="mechanical"></a>
### Mechanical inquiries and shared work

Use individually addressable inquiries backed by the existing bulk
methods. A method's contract identifies its subject, scope, inputs,
covered attributes and what counts as completing an assessment, including
what an empty value establishes. Group attributes only when the operation
can assess them together over the same population. A dependency pass can
report exclusions for owners whose interiors it never examines. Module
discovery alone cannot complete an exports assessment.

Register each applicable inquiry with its attributes, even if storage is
compact. Link subject-specific assessments to the actual shared work,
record cost once, and distinguish finding production from the policy
organizing the finding. Preserve reuse, subject coverage, partiality,
failure and out-of-scope results. A completed bulk operation alone proves
no individual assessment. Preserve explicitly requested [mechanical
analysis](../src/lib/evidence-access.ts), including first evaluation
through an authorized evidence tool. Attribute the method's actual
work and check what it established before supplying support. Reading
an unassessed retained attribute by key cannot quietly invoke that method.
Reuse of an equivalent finding cannot silently renew a withdrawn use.
No synthetic agent conversation or duplicate run is required.

For the [methods below](#method-map), the maintained attributes already
convey the useful results. On successful assessment the host records an
assessed empty answers concern with the ordinary grounds, scope and basis.
The method contract explains where to find the results. This applies
even when many findings stand. It requires neither a duplicate designation
nor another execution.

**Completion is per subject and contract.** A method that finishes normally,
accounts for its scope and meets its contract by reporting a qualified
partial result has completed an assessment. For example, exports known
despite an unresolved re-export can support a claim about those exports.
Preserve the limitation through acquisition and renewal. They cannot
establish that the list is exhaustive. The inquiry can settle without
retrying an enduring limitation. A failed, skipped or out-of-scope subject
gets no new assessment. Preserve any earlier valid assessment and any
outstanding work. A subject never assessed remains unsettled.

What a method evaluated and what it maintains can differ. The
[controlled exports case](../test/contribution-modules.test.ts) constructs
a partial finding A after a full finding A, B, C. Preserve access to each
finding on its evaluation basis. If the full account remains valid it can
stand. A alone cannot confirm B and C. Ordinary confirmation rules leave
any outstanding work unresolved. A changed basis may warrant revision.
This fixture supplies no evidence of such regression in the current
TypeScript provider and warrants no special ranking, selection or
multiple-basis machinery.

**What an evidence tool supplies.** The finding describes a particular
evaluation on captured inputs, with its coverage and limitations. Apply
Session validity and method-specific retry and reuse. Preserve
[access to that finding](../docs/decisions/qualified-answers-over-contributions.md#lens-answers-and-engine-selection)
even after withdrawal of an organizing use. Separately acquiring the
maintained use supplies its current assessment under ordinary change
and renewal rules.

For example, [dependents](../src/lib/evidence-access.ts#L92) selects
incoming relationships from a dependency pass. An empty selection
establishes only what that pass found within its limits. It creates no
inventory of current incoming relationships. The [TypeScript pass](../src/lib/typescript/dependencies.ts#L211)
can complete with unresolved requests. The [provider](../src/lib/typescript/project.ts#L264)
reuses that result in the Session. The [interruption test](../test/dependencies.test.ts#L284)
is synthetic. We have no example of repeating the same completed pass
in production and discovering a new edge.

<a id="method-map"></a>
#### Which mechanical inquiries share an evaluation?

Bind the [provider attributes](../src/lib/contributions/attributes.ts)
as follows. Each row identifies a continuing inquiry per subject and
applicable method contract. Separate subjects have separate assessments.
The [module adapter](../src/lib/contributions/modules.ts) delegates module
identification and the aggregate export surface to their respective
policies. The [native adapter](../src/lib/contributions/native.ts) uses
the native finding policy for the other rows. Preserve the exact finding
producer and [policy checks](../src/lib/contributions/method-authority.ts)
on every operation, including displacement.

| Subject and task | Maintained keys | Evaluation and limits |
| --- | --- | --- |
| Module identification | `name` | Module discovery. Retain explicit anonymity and separate navigation handle provenance. |
| Module export surface | `exports` | An exports outcome for this module. Preserve ordered claims, contexts, evaluation state and limitations. Only a full empty surface establishes no exports. |
| Individual module exports | `export` | Separate collection of [compiler claims](../src/lib/typescript/expansions.ts) with roles, origins and routes. A documentation expansion can carry export claims without an aggregate exports outcome. |
| Symbol identification | `name` | One compiler symbol, including its declarations and roles, even if reached through several modules. |
| Module or symbol documentation | `documentation-association` | One inquiry for each actual subject covered by documentation analysis. Preserve assertion status. Finding a symbol while expanding exports alone establishes no documentation coverage. |
| Module composition | `module-composition` | The [syntax check](../src/lib/typescript/composition.ts) maintains a positive re-exports-only finding where established. Distinguish completed inspection without a positive finding from incomplete inspection. Never infer the inverse from a missing entry. |
| Module dependencies | `dependency`, `dependency-occurrence` | One [dependency evaluation](../src/lib/dependencies/evaluate.ts) can assess both collections for each examined project owner. Keep independent relationships and occurrences. |
| Module dependency recognition coverage | `dependency-coverage` | A separate concern per module and method. Preserve [ordered records](../docs/decisions/dependency-recognition-coverage.md#coverage-entry) attributable to the owner, including exclusions. An empty value adds no recognition guarantee. |
| Group identification | `name` | Captured repository region, including root anonymity. |
| Group layout | `group-containment`, `artifact-placement`, `group-documentation` | Direct collections for the containing group on the same repository capture. Documentation here describes a layout association. |
| Module placement | `module-placement` | [Organization analysis](../src/lib/organization/evaluate.ts) on the captured layout and module evaluation. Preserve multiple, unplaced and limited outcomes. |
| Group properties | `group-properties` | Same organization pass, distinct group subject and population. Retain unknown module presence when incomplete placement prevents a conclusion. |

Export-alias documentation and [dependency organization](../src/lib/dependencies/organization.ts)
have claim subjects. Keep them with their owners, as with unowned recognition
records. They create no additional Entity attribute.

Use the two dependency inquiries uniformly. In the [augmentation case](../test/dependencies.test.ts)
the [provider](../src/lib/typescript/dependencies.ts) identifies an external
owner in a project file but excludes that module from project analysis.
The [policy](../src/lib/contributions/native.ts) can settle its `external-owner`
coverage record without assessing either dependency collection as empty.
The shared pass incurs one charge. An external owner with no attributable
record has no assessment merely from being known. An examined project
module with no requests can have assessed empty collections.

For example, a [shared module evaluation](../src/lib/evaluation.ts) with
exports and documentation can serve both export inquiries and several
symbol inquiries. Attribute the provider pass once. Link each assessment
to the actual evaluation, covered subject, relevant records, inputs and
policy action. Distinguish new work from [provider reuse](../src/lib/typescript/project.ts).
Sharing a pass confers no authority over another inquiry's entries.
Retaining an incidental claim does not by itself complete a collection
assessment. Require coverage of the subject and every binding and a
disposition for every review target. A cache hit or unchanged finding
can support an explicit assessment even without a new native publication.

<a id="advisories"></a>
## 4. Advisories and authorship

Register a **reassessment advisory** against an established attribute
or exact entry, including a concern with no answer yet. Record the
originating action, author, target, qualified grounds, references and
optional proposal. The proposal can include an interpretation or wording.
Guidance can justify raising an objection. The recipient must reach its
own conclusion on eligible evidence before publishing anything in response.

### Who may register an advisory?

**Agent-initiated.** The maintainer must respond even when it has already
addressed the concern. Require the agent to acquire the particular target
in the sending execution and check actual delivery at registration.

| Target | What the agent must have received |
| --- | --- |
| Exact entry | That entry through its assessment. Preserve the exact use even when displaced. A bare item shared by several entries cannot identify which use was examined. |
| Assessed attribute as a whole | The attribute's assessment, including an assessed empty value. One member alone cannot establish receipt of the collection assessment. |
| Attribute still unassessed | Its definition and maintenance binding. A catalogue page or the response to establishment or resolution can supply both. |

Dispatch the definition and binding before the agent advises on a new
attribute. Proposing a definition or requesting registration establishes
no receipt. If resolution finds an existing attribute, apply the same
acquisition rules according to its actual assessment status.

For an objection to a particular claim, an excerpt delivered through
the assessment can suffice. Link the advisory to the delivery receipt.
Show the maintainer the exact selection, what the sender received and
the disclosed omissions, subject to access restrictions. The host
checks delivery and scope. The sender must examine enough context and
applicable qualifications to justify the objection.

An objection to a collection's completeness requires coverage of its
whole membership through the assessment. A complete membership inventory
can suffice if it identifies the members well enough to establish the
gap. Examine the relevant content when the objection turns on what those
members say. The maintainer still reviews its full responsibility set.

Acquisition in any [permitted role](#acquisition-roles) counts.
An identifier, permission to look something up or receipt of another
attribute of the same maintainer is insufficient. After first assessment
a catalogue page alone no longer qualifies. For a preview check the
actual target and scope delivered. Keep ordinary supporting
dependencies and [stop behavior](#failure). There is no
discretionary guidance read for preparing advice.

**Host-generated.** A contract specifies the triggering event and
recipients. For an accepted publication, derive the notices from
its actual effects and attribute them to that publication and rule.
This requires no prior acquisition. Exercise the rule with a
[controlled placement change](#placement-fixture).

Both origins have the same effect on reassessment and require a disposition.
Neither confers authority to request evaluation. Apply the [classification
rules](#support) to what the sender can acquire and what the recipient
can receive as guidance. For example, a state behavior
investigator that acquired a functionality answer can advise its maintainer.
A Book organizer can acquire the same answer but cannot send Book advice
to its architectural maintainer.

Validate the entire communication for sender access and recipient
eligibility as guidance. Apply the same checks to batched actions,
registration, references, excerpts, labels, free text, metadata and
diagnostics. **Keep Book-to-Architecture advisories closed**, including
reference-only objections, before and after assessment. Do not relay
Book advice through an Entity kind, destination, question parameter or
the nested conversation. Only Architecture producers can [introduce Entities](../docs/decisions/entity-introduction-authority.md).
Book producers can maintain eligible Book attributes on existing Entities.

### Disagreements and visible warnings

Disclose material disagreements and limitations in the affected
judgments. Expect an eligible investigator who finds a material problem
to advise the maintainer. Accept the cost of reassessment to get a
considered response. The investigators can still disagree. A Book
investigator can qualify its use of an architectural account, identify
the [exact claims compared](#referents), request an authorized fresh
evaluation or choose different subjects.

Retire dedicated [inconsistency reports](../docs/decisions/association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
in both Domains. Today [investigators reading a disputed item or entry](../docs/decisions/independent-architectural-authorship.md#disputed-claims)
receive notice of the comparison. [Human readers see an unresolved
inconsistency warning](../docs/decisions/qualified-answers-over-contributions.md#visible-qualification-and-historical-navigation)
with access to its grounds. Retire both automatic notices and the
separate lookup from disputed endpoints. A reader of one account may
never see a contrary view expressed only in another. Preserve visible
qualifications, limitations and outstanding reassessment status.
Reverse referent discovery stays on demand. A reference need not signal
disagreement, so omit automatic lists of related discussions from answers
and review material. Require no replacement report or migration.

### What becomes outstanding

- Registration changes no entry's standing. Before assessment, include
  the advisory in the initial work. After assessment, an applicable
  outstanding advisory is a reassessment cause even with unchanged inputs.
  No background investigation starts.
- An objection to an entry affects that entry and its applicable consumers.
  An attribute-wide objection can question the whole value, including
  completeness or an assessed empty value. Apply concern-wide sensitivity.
  For a collection, a completeness objection reaches set consumers.
  It gives no particular member a defect by implication. Even a member
  reader needs the responsible inquiry settled before taking support.
- Preserve exact historical targets. For a displaced target require the
  maintainer to assess ongoing applicability, including any implications
  for successors, and record its reasons. Never silently retarget advice.
- Record an immutable disposition linked to the advisory, outcome, reason,
  responsible execution or mechanical action and applicable declarations.
  Allow acceptance, partial adoption, rejection or a reasoned finding of
  inapplicability. Acknowledgment alone resolves nothing. Rejecting an
  objection does not confirm a judgment or clear independent causes.

For every **mechanical** recipient, register valid advice and record an
attributed rejection in the same operation, even before first assessment.
Explain the fixed method's inability to adjudicate the concern and identify
relevant sources or responsible inquiries where possible. Return the
disposition. No mechanical execution or transient outstanding advisory
results. Preserve the objection, response and any independent obligations.
Agentic recipients dispose of advisories in their complete assessment.

<a id="advisory-history"></a>
### Learning from earlier objections

Give investigators acquiring the target, including its maintainer on
reassessment, bounded access to relevant advisory history from all
permitted authors. Include pending concerns, dispositions with reasons
and resulting changes across assessments and displaced entries. Identify
omissions and make details available on demand. The history supplies
guidance and creates no supporting dependency. The outstanding advisory
itself still requires a response.

Advisories and dispositions are immutable records of what their authors
thought at the time. Reassessing the sender neither withdraws outstanding
advice nor reopens a resolved concern. Acquire the sender's current judgment
separately when needed. A maintainer can revisit its own reasoning, including
rejections, without reconfirming past dispositions.

Instruct agents to examine enough related information and check relevant
history before advising. If C already raised B's concern and A rejected
it, B should explain why another look would help. New evidence, changed
circumstances or a flaw in A's reasoning may warrant repeating it. Assess
that judgment in validation. Do not mechanically bar repeated concerns.

### Advice and publication

**Independent registration** takes effect immediately. Preserve accepted
advice across repair or failure without registering it twice. [Recheck
existing support](#failure) before proceeding, including before the next
action in an ordered batch.

<a id="evaluation-with-advice"></a>
**Request evaluation with an advisory.** After acquiring the target,
an authorized agent can ask the maintainer to consider a particular
concern and request evaluation in one exchange. Report the two outcomes
separately.

1. Register the advice independently. If registration fails, report the
   reason and that evaluation never started. The caller can correct the
   problem and try again. Immediate rejection by a mechanical maintainer
   is a disposition of successfully registered advice.
2. After registration, recheck the sender's support and remaining allowance.
   If the sender can proceed, process the evaluation request under ordinary
   repertoire, active-chain, reuse and fresh evaluation rules. Preserve
   the accepted advisory exactly once through a stop, refusal or failed
   evaluation.

Agents can still advise alone or independently request evaluation in an
ordered batch. Only the combined request makes successful registration
a prerequisite for that evaluation.

**Advice bundled with the final assessment** takes effect at publication.
Validate the whole submission together and accept both or neither.
An advisory can refer to material established in that publication.
The sender must still have acquired the particular target as specified
[above](#advisories). Apply the same authorship, access and eligibility
rules. Check incoming obligations,
eligible support and justification before acceptance. The sender cannot
rely on a claim it has found unwarranted. No advisory from a rejected
version survives repair.

In both cases the agent is the author. Distinguish notices generated by
the host under a contract. After publication check settlement including
all resulting obligations, even those affecting the publisher's support.

<a id="support"></a>
## 5. What can substantiate a judgment

**Information can serve as supporting evidence only if its continued
validity is maintained.** Within the source's declared scope, identify
which changes can be detected and who responds to them. The scope and
limits of those checks are part of the evidence's qualification.

- An inquiry maintains each revisable judgment, including a
  [mechanical assessment](#mechanical). It can confirm, revise or
  withdraw the judgment when its support changes.
- For captured program evidence the host applies the [Session input
  validity rules](../docs/decisions/research-question-driven-observation.md#validity-and-recording).
  Relevant project and analysis-environment inputs are assumed stable.
  The host captures each input when first observed. Capture is non-atomic
  and change detection is best effort. An undetected change is possible
  even when every check passes. A detected relevant change invalidates
  the Session for further investigation. Recovery requires a new Session.
  Settling an inquiry cannot restore validity.
- Within a valid Session the host tracks changes to the membership and
  reported metadata of each supporting inventory within its scope. It
  can [recapture the inventory](#recapture) directly. No inquiry per
  capture is needed.

Maintenance alone does not establish eligibility. Apply the following
rules to the actual selection and its intended use.

### Classification and actual delivery

Resolve four independent dimensions before execution. Preserve the
actual producer and classify independently acquirable material, including
its Domain and applicable Book function, under its output contract.
Selection cannot reclassify a member.

| Dimension | Values and purpose |
| --- | --- |
| Audience | Human-facing or agent-facing. Controls whom the investigation serves, independently of who can consult it. |
| Mechanism | Mechanical or agentic. Determines assessment and advisory handling. |
| Domain | Architecture or Book. Architecture receives Architecture only. Book may receive either. Enforce on every delivery and on actual publication authority. |
| Book function | Survey, Organizing principles, Node characterization, Book presentation or N/A. Limits what a Book investigator can take as support. |

Read rows as recipients and columns as information sources. Eligible
means the other evidence checks still apply. Guidance only precludes
support even on an explicit request for the full answer.

| Recipient | Survey | Organizing principles | Node characterization | Book presentation |
| --- | --- | --- | --- | --- |
| Survey | Guidance only | Guidance only | Guidance only | Guidance only |
| Organizing principles | Guidance only | Eligible | Guidance only | Guidance only |
| Node characterization | Guidance only | Eligible | Guidance only | Guidance only |
| Book presentation | Eligible | Eligible | Eligible | Guidance only |

N/A adds no restriction. Architectural inquiries, including Architectural
Survey, have function N/A. Global and Local Book Survey have function
Survey. Organizing Focus develops organizing principles.
Node Characterization assesses placement. Page Composition and
human-facing explanations of Book material serve Book presentation.
Resolve subject-derived investigations on the actual selection. A
permitted mixed Book and Architecture explanation has Domain Book
and function Book presentation. An architectural explanation on
Architecture subjects alone stays in Architecture.

For both Book surveys, focus answers, briefs, rationales, tag definitions
and family inventories guide exploration and proposals for development.
Even a complete read creates no supporting dependency on the principle.
The surveys can still rely on eligible architectural evidence and
separately classified host inventories.

REVISE establishes this matrix and its initial permissions. Plan 2
uses the eligibility result when settling inputs. PAGE and BOOK can
revisit the entries, including survey coverage for Book presentation.

Check prohibition first, then guidance restrictions, then eligibility
and settlement for the intended use. Apply per judgment at startup,
on demand, on continuation and on any updated delivery. An answer's
contract governs its use while the restrictions on its members remain.
Disclose withheld material and limits without leaking details or
recording receipt. Preserve independent permitted routes.

<a id="acquisition-roles"></a>
### Why an input is supplied and how it may be used

Record two dimensions for each acquisition of substantive information.

- **Investigatory role.** What purpose does this input serve in the
  question or investigation? Distinguish a fixed subject of examination,
  required additional context, review material and further exploration.
- **Evidential role.** The contract and eligibility at execution determine
  whether the input supplies guidance or supporting evidence.

**Supporting evidence** can justify a finding within its qualifications.
Only current, settled assessments can supply maintained judgments as
evidence. Every actual supporting acquisition through publication counts,
including uncited exploration.

**Guidance** can direct investigation. Supply it with qualifications and
status. It creates no supporting dependency and requires no settlement.
This includes ordinary discovery, previews, advisories, dispositions,
review of earlier work and [operational history](#operational-history). Record the reason for
guidance, including any downstream path.

**A fixed subject always supplies guidance.** Preserve exactly what
the question examines. A record can establish what it said or what the
host recorded at the time. Examining it cannot by itself establish that
its claims hold. Displacement alone leaves the question unchanged and
creates no cause through that input. For survey claims of work done,
check the host's exact accepted actions and outcomes.

**Downstream guidance.** A judgment whose supporting basis reaches an
earlier judgment of the recipient can guide the recipient's investigation.
Disclose the path. Examine the reasoning and acquire independent sources.

Follow actual supporting ancestry, including uncited exposure,
contract-specified dependencies, renewals and assessments of empty values.
Use the exact applicable versions. A prior judgment need not have an
outstanding cause to be an ancestor. If B used A's assessed empty value,
B's conclusion is downstream when A returns. Merely seeing A's key or
an empty address inventory creates no such path. Classify individual
members separately. Another member of the same collection may still be
eligible. Disclose incomplete or restricted paths and withhold supporting
use when eligibility cannot be established.

<a id="literal-data"></a>
An immutable item's literal data carries no inherited change causes
merely from its owner. Preserve applicable current references and any
actual acquisition through an entry. Check the intended use and provenance
when the same claim is reached as a bare item, through a member, through
earlier partial content or by excerpt. A different locator cannot turn
a downstream claim into independent corroboration. Quoting what an
earlier record said and relying on the claim today are different uses.
To endorse an earlier claim, acquire eligible evidence independently.
The investigator can examine the earlier reasoning, follow its leads
and reuse its words. Apply the [assessment selection rules](#assessment-selection)
even when the request starts from an exact entry or member address.

**Content retained after a shortfall.** Apply the same [literal-data
rules](../docs/decisions/publication-dependencies.md#literal-data) to
prose left after a missing diagram and to an undesignated item from a
successful run. Permit inspection, exact examination and reuse of the
words with independently established support for the claim. Preserve
provenance, qualifications and applicable embedded references. Neither
retention nor a later successful answer gives the item standing or
establishes the claim. Use the same rules through [nested partial-item
discovery](../src/lib/contributions/nested.ts) and direct lookup.

<a id="referents"></a>
### What does the judgment include by reference?

Generalize [explicit referents](../docs/core-concepts.md#investigram)
beyond Entities. **A referent is something explicitly included by
reference in the content of a judgment.** Its identity contributes to
the judgment's meaning. An explicit list on an Investigram or content
item can include a referent even when its prose or structured body
does not name it. A prose mention alone creates no such reference.

The subject specifies what the investigator was asked to examine.
A citation identifies what the producer offers in support. The same
thing can serve several roles. Instruct investigators to identify what
the judgment actually includes. F can cite a₀ in support of a tag
definition without including that account in the definition. A comparison
of a₀ and a₁ can include both exact accounts as referents.

Name the entry or item when including its claim by reference. Name the
assessment when including that particular assessment, for example to
discuss how the investigator judged a collection's completeness. Receiving
an entry through an assessment leaves this choice open.

| Referent | What the reference preserves |
| --- | --- |
| Entity, Book object, attribute or inquiry | The particular identity. A later lookup can reveal a different value, answer or status, or no assessment yet. |
| Exact assessment, entry, designated answer, investigram or content selection | The particular record or selection, including any selected component. Preserve the distinction between an entry and an assessment of it. Later displacement or confirmation cannot retarget the reference. |
| Accepted host action or outcome, or [Execution Report](#execution-reports) | The exact event or report. A later account of the event has its own identity. |

Validate the target's kind, identity, scope and access. Naming it
requires no content acquisition or settlement. Record actual delivery.
Describing what a₀ said requires examining the relevant portion, even
when supplied as a fixed subject. To assert that retries are safe today,
require eligible evidence. A surveyor can point to the host's acceptance
of a node registration. A surveyor's own report establishes only what
it reported. Enforce receipt where a structured contract identifies the
required selection. For prose use instructions, acknowledgment and
independent evaluation to check compliance.

Changing a referent requires revision. A change to information about
the same referent alone creates no cause. Apply ordinary acquisition
rules when following it. Preserve independent support, membership and
[current reference](#basis) obligations.

Offer two scopes for reverse discovery on demand.

- **Exact** for every supported kind finds explicit references to the
  selected identity. An inquiry and an exact answer are different targets.
- **Inclusive** for an entry or answer also finds explicit references
  to its structural members and their components. Use the exact selection's
  membership, including for a displaced answer. Do not expand the search
  through citations, supporting dependencies or further referents.

Neither scope on an entry matches references solely to assessments
containing it.
To find references to those assessments, [discover them](#inventories)
and look up each exact assessment of interest.

Return bounded handles to matching contributions or items. Identify
where each reference was made and which exact target matched. Check
Domain and access in both directions, with permitted omission disclosure
and continuation. Both scopes supply guidance. Later matches trigger
no notices or reassessment.
Keep Entity discovery and association lookup distinct. Leave [inline
page links](../docs/backlog.md#inline-page-links) to PAGE.

<a id="accompanying-guidance"></a>
### Accompanying guidance

**Accompanying guidance** is information an investigator provides in
connection with its investigation to help others understand, examine
or pursue its work. It includes citations, follow-up options,
illustrations and Execution Reports, even when an interruption prevents
publication. It has no independent standing and is always supplied as
guidance, including as a fixed subject. Other information, including a
maintained judgment, can also supply guidance in particular circumstances.

<a id="owner-metadata"></a>
Preserve each kind's ownership, identity and acceptance checks.
Follow-up options and illustrations stay with their original
investigram. Preserve exact keys, qualifications,
evidence references and Domain restrictions. Reading these records
creates no dependency on the owner's publication inputs. Apply this at
startup, on direct reads, within a whole investigram and on continuation.
Require separate eligible acquisition to substantiate a current finding,
even when the host supplies the guidance and evidence together.

| Record | What it can do |
| --- | --- |
| Follow-up option | Define the exact delegated question. If A suggests B, the suggestion alone gives B no dependency on A or its sources. Incidental assertions can guide B. |
| Illustration | Identify a diagram type and its exact content inputs. Preserve the association with the interpretation illustrated. Check the underlying model independently for architectural claims and diagram fulfillment. |

Reusing material can bring its owner's options and illustrations along.
Preserve the meaning of an invoked option and apply ordinary roles to
its subjects, parameters, additional context and actual acquisitions.
Preserve each fixed selection and each requirement for current support
in the question, resolving submission-local references at joint acceptance.
Retaining the option alone neither registers nor runs B. At invocation
apply the [selection rules](#assessment-selection) to each input.

<a id="citations"></a>
### Citations

A citation identifies program evidence or Analysis content the producer
offers in support of a particular finding or its grounds. Keep that
attribution with the assessment, including which item, interpretation or
grounds it accompanies. Preserve the original publication and the exact
citations of each later assessment. A reader can follow a citation to
investigate the source. Receiving the citation alone supplies no evidence
and creates no dependency on its target.

Check each citation, including unchanged ones on confirmation, against
one of two sources.

1. **Eligible evidence delivered to this producer in this execution.**
   Check the exact portion received. An address, a citation in prior work
   or receipt of grounds alone cannot establish receipt of the data.
   Citing a survey requires the relevant material. Citing its underlying
   source independently requires receiving that source.
2. **Content established or reaffirmed by this producer in this same
   assessment.** An investigator explains the retry mechanism in X and
   cites X in Y's conclusion about duplicate charges. Validate both
   together. On confirmation the citation can stand if the investigator
   reaffirms X on fresh support. This creates no separate confirmation
   lifecycle for an item. Prior authorship, earlier material delivered
   for review alone and a peer's output in the same pool do not qualify.

Record no invented receipt or independent corroboration for a local
citation. Require eligible grounding for the reasoning. Circular
citations cannot supply it. Preserve the distinction between a citation
and a [current reference](#basis) even within one submission. When the
claim itself identifies a particular source or algorithm, preserve that
meaning in the judgment under its content contract. Changing the claim
requires revision.

<a id="execution-reports"></a>
### Execution Reports

Let an investigator append immutable, individually addressable reports
as work proceeds, including during reassessment. The host records each
report's identity, author, inquiry, execution and Session position.
The investigator supplies a type keyword and contents. The host's
[Inquiry Execution Record](#execution) identifies what was delivered,
accepted and completed. An Execution Report records what the investigator
says about its work.

Keep the submission's [producer report](../src/lib/contributions/model.ts#L307)
for reporting inability and identifying returned answer designations.
Retire its optional free-form `statement` field. Use Execution Reports
for notes about the work. Keep material limitations with the qualified
answer and preserve [attempt reporting](../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning).
The host's [nested request report](../docs/decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)
still describes operational results without forwarding the investigator's
free text.

PostCode defines two generally available types. Investigation contracts
can add keywords with their own schemas and validation rules.

| Keyword | Defined by | Contents |
| --- | --- | --- |
| `work-note` | PostCode | Free text about the work. No acquisition required. |
| `source-relevance` | PostCode | Reference to an actual acquisition in this execution and an explanation of why the source was consulted and what it revealed. |
| `book-survey` | Global and Local Book Survey contracts | Structured [progress](#survey-coverage) identifying territory explored, perspectives and limitations, with references as specified by the contracts. |

At each append check keyword availability, schema, contract requirements,
access and references available at that position. Similar prose in a
work note cannot fulfill a requirement for another type. Accept each
report independently. Retain accepted reports through failure and
interruption.
Display the execution outcome when known, separately from the immutable
report and any earlier capture of its history.

Reports are accompanying guidance individually and together. They never
establish standing, discharge an advisory, erase exposure or substitute
for grounds or final publication. Provide bounded discovery by inquiry,
execution, keyword and recording position, including historical ranges.
Recover which reports existed at each publication, including confirmation of
an unchanged entry. Distinguish those from reports actually delivered
to that investigator. Report listings are also guidance only. A later
append creates no reassessment obligation through an earlier listing.
An empty listing alone cannot show that nobody explored the subject.

### Publication acknowledgment

Require one agent acknowledgment per proposed publication covering
all its judgments, including confirmations. The agent attests that it
used eligible evidence for substantive conclusions and respected
guidance roles. Permit exact attribution of what was examined or
recorded within the delivered scope, including [fixed subjects](#referents)
and host actions. Apply these rules to prose, paraphrases, quotations
and structured claims. An agent can
reuse suggested wording when independent evidence warrants it. A lead
supported solely by guidance stays in history or an advisory. Registering
an advisory requires no evidence acknowledgment. An assessment still
needs one when it [includes advice](#advisories). The host checks
access, roles, references, delivery, coverage and the acknowledgment.
Assess reasoning and actual adherence
separately in validation.

<a id="basis"></a>
### What constitutes the current basis

The successful Inquiry Execution Record links the actual producer to
its complete **shared supporting basis** through acceptance. The
**current basis** of an attribute assessment or standing entry comprises
the shared basis from the execution establishing or last confirming it,
plus applicable contract-specified dependencies, followed through
subsequent eligible renewals. Keep that basis for empty values and
collection membership as well as individual entries. A tag
assignment depends on the exact definition it applies. An answer
depends on the entries it selects. A producer cannot nominate arbitrary
edges. An ordinary mention, historical locator or bare citation alone
creates no current reference. Separate actual supporting acquisition
still counts.

Keep distinct producers' histories separate in a pool. A nested request
report supplies no substantive evidence and transfers none of the child's
underlying receipts. Check survey claims about actions against the
corresponding host records. Preserve original provenance, obsolete bases,
failed attempts, retained content at its actual submission boundary,
exact deliveries, roles, coverage and positions. Keep the current grounds
with the judgment. Record why the investigator confirmed or changed
the assessment on its Execution Record. This explanation cannot replace
or amend the grounds supplied to consumers.

<a id="assessment-selection"></a>
### What does an exact selection require?

Specify each contextual input independently in the investigation
contract. Apply this to subjects, parameters, additional context and
retained follow-up options. Preserve both [acquisition roles](#acquisition-roles).
The question determines what is required. The host checks eligibility
at delivery.

**An inquiry cannot require a specified entry to remain standing.**
Reject that prerequisite when validating the contract or a proposed
follow-up. The inquiry has no control over another maintainer's decision
to displace the entry. Losing the ability to start would leave it unable
to reassess its own work or dispose of advisories.

For required context, specify the exact material to examine, the stable
attribute whose current assessment is needed, or both. A settled assessment
of an empty value satisfies the request for that attribute's assessment.
An investigator can still seek a particular standing entry on demand,
and a proposed output can require it.

| Selection | What the investigator receives |
| --- | --- |
| Fixed entry a₀ or assessment α, even as required additional context | Exactly the specified material as guidance, with grounds, qualifications, status and applicable displacement context. This holds while settled, while unsettled and after displacement. |
| Maintained judgment X | The current assessment of X as evidence. Require eligibility and settlement. After settlement resolve the original requirement again. |
| On-demand request for a particular entry or collection member through its maintained use | The entry within the current assessment while standing. Preserve member sensitivity without assuming coverage of the collection. Historical inspection after displacement cannot supply that standing use. |
| Exact earlier capture | The recorded selection on its captured basis as guidance. Preserve subsequent status separately. |

Suppose A maintains a retry account X. Assessment α establishes entry
a₀. Consider two questions for B.

| Question | Required input |
| --- | --- |
| If retries behave as described in α, what follows for concurrency? | Examine a₀ and its grounds in α as fixed material. The conclusion is conditional. |
| Given A's maintained assessment of retries, what follows for concurrency? | Acquire the current assessment as settled support. Changes to it can affect the conclusion. |

A comparison can require both. B can also acquire X independently on
the first run of a question specifying only α. When both inputs resolve
to α the host can share delivery. Preserve distinct purposes, roles
and receipts. Supplying α alone cannot meet a requirement for X. If
mandatory current support needs automatic settlement, [block startup
in REVISE](#failure). An agent cannot elect fixed context to bypass a
supporting acquisition.

For example, an option asks B to examine α in light of program evidence.
Confirmation, revision or withdrawal of X creates no obligation through
α. A fresh B still receives α and can investigate where the earlier
reasoning fails. Never substitute a successor for fixed material. Missing
required delivery remains a failure.

If B also acquired X and A confirms X in β, [renew eligible support](#renewal)
for X. Preserve what B saw, including α's citations. A fresh B obtains
X through β if required or independently acquired, alongside the same
fixed α. A substantive revision affects the route through X in the
ordinary way.

Keep [entry lookup](../src/lib/contributions/dialog.ts) and exact
assessment history, including establishment, confirmations and renewed
bases even without a [Projection](#projection-identity). An entry may
stand through several assessments. Preserve the distinction between
examining its original basis and acquiring the same entry through the
current assessment. Record the actual selection, portion delivered,
original producer, applicable basis and renewals, citations, both
[acquisition roles](#acquisition-roles) and capture position.
An entry address alone establishes no receipt of its content.

**Displacement grounds** explain an operation. Deliver them with the
historical material as applicable. A notice alone supplies no grounds,
and receiving grounds alone supplies no replacement. Where the same
reason also forms part of a current assessment, acquiring it through
that assessment establishes the ordinary supporting dependency.
[Compare the two roles](#displaced-support).

### Which changes affect the reader?

For every maintained value, include changes to its grounds, scope,
guarantees and qualifications, and applicable causes through its basis.
Apply the following sensitivity within the selected scope.

| Supporting selection | Changes that matter |
| --- | --- |
| Concern, including an entry, excerpt or grounds through it | Changes to the concern's value, including addition to an empty concern and withdrawal of its last entry. |
| Collection member | Its displacement and applicable causes. An unrelated addition or revision has no route through membership alone. |
| Whole collection | The qualified assessment of membership, additions, removals and applicable member changes. Acquiring each visible member individually establishes no completeness dependency. |
| Inventory | Membership and reported metadata within the captured visible scope. Acquire listed judgments separately. |

Apply the same sensitivity to current references. A change confined to
one specified dependency does not attach to every output. A supporting
acquisition shared by the execution can affect all its judgments. Never
substitute sensitivity for evidence of delivery.

<a id="inventories"></a>
### Inventories and bounded inspection

**Discovery ordinarily supplies guidance.** This applies to attribute
catalogues, registered inquiries, their executions, nodes, tags, tag
families and tags within a family. Keep supplying the visible catalogue
for subject Entities and
Entities supplied as additional context, even when empty. A bare reference
does not trigger that delivery. Discovery on request, including the last
page, has the same role as discovery at startup.

To rely on membership, coverage, absence or another property of a listing,
acquire the inventory separately **as support** where eligible. The
contract defines these operations. An investigator cannot elect guidance
for arbitrary sources, convert an earlier preview into evidence or disavow
supporting exposure. The host can bundle operations while preserving
distinct receipts.

| What the investigator does | What enters the supporting basis |
| --- | --- |
| Browses Policy's catalogue to choose a direction | Nothing from that discovery. |
| Acquires a cancellation account found there | The selected value under its ordinary sensitivity rules. |
| Reports that no matching attribute is defined | The supporting catalogue with adequate coverage of the claimed visible scope. Definitions alone cannot rule out relevant content within other values. |

Where a structured field claims something about an inventory's population
or metadata, including absence or completeness, identify the inventory
and claimed scope in the judgment. Link the actual supporting acquisition
to the assessment. On confirmation require a fresh receipt covering that
scope. A different receipt alone leaves the claim unchanged. Check
role, visibility, coverage, capture position and delivery. Require any
further value evidence the claim entails. Reject a preview, an omitted
page needed for the claim or a failed lookup as proof. A claim about the
resulting inventory must account for the publication's own effects. A
claim about the inventory at inspection can stand on the earlier receipt.
Assess unstructured prose and semantic judgments of relevance independently
in validation.

This changes [MODEL's deliberate choice](../docs/decisions/attribute-acquisition.md#attribute-catalogue).
A newly established attribute might have changed an earlier investigation's
direction. Accept that missed opportunity, as already happens with revisions
to values the investigator never acquired. Authorized investigators can
raise relevant findings by advisory. This keeps ordinary discovery from
making earlier work unusable whenever someone opens another question.

For both roles record selection, visibility, Domain, function, position,
coverage, omissions and actual delivery. Continuation preserves the capture
and role. For supporting acquisitions track changes over the entire requested
scope, including omitted pages and first matches. Only delivered material
can substantiate claims. A current listing can identify unsettled judgments.
A failed lookup establishes no absence. Limit claims to the visible scope
actually covered. Preserve [explicit referent navigation](#referents). A locator
alone creates no continuing dependency on future matches.

| Inventory | Membership or metadata events |
| --- | --- |
| Attribute catalogue | Visible establishment, including an empty attribute. Expose key, fixed definition, classification, origin and maintainer. A value revision alone leaves the catalogue unchanged. |
| All entry history in scope | Report addresses and standing. Addition and supersession introduce addresses. Supersession and withdrawal affect standing. Confirmation changes neither. |
| Registered inquiries by investigation | First matching registration within project and Domain scope, including unassessed inquiries. List identity, subjects and parameters once. Execution alone changes nothing. |
| All nodes or all tags | Establishment of stable identities, including uncharacterized nodes and tags without a current definition. |
| Tag families | A focus joins when it maintains its first tag. Withdrawing a definition leaves that binding intact. |
| Tags in one family | Tags maintained by the focus with a standing definition. Revision retaining eligibility leaves membership unchanged. |

Catalogue, registration and all-node and all-tag inventories have function
N/A, subject to visibility. Both the inventory of tag families and the
tags in one family convey organizing principles. Book surveys receive
both as guidance only, even when they request complete membership.
Entry history respects the requested scope's restrictions, including when empty.
The maintainer's review inventory is guidance. Separate supporting
acquisitions of the entry history inventory track the address and standing
changes above. They establish facts about the listing. The historical
judgments it lists remain ineligible as evidence for current findings.
Discovering which assessments contain an entry supplies guidance for
[selecting one](#assessment-selection). Confirmation adds an assessment
without changing the entry inventory. [Execution Report listings](#execution-reports)
allow discovery only. Preserve the visibility restrictions of their scope.

Distinguish a request for entry history from a request for all standing values
returning only addresses. The latter still depends on the values, including
empty ones, and on the catalogue when asking across the informand. Check
eligibility per value and record only material supplied. Do not claim a
complete supporting result when part is unavailable. [Placement lookups](#relationships)
are separate guidance operations.

<a id="operational-history"></a>
### Operational history

**Operational history is always guidance for investigators.** This
applies to individual attempts, their outcomes and listings of any
scope, including the latest completed attempt. Every execution changes
the history even when it confirms every judgment. If two investigators
relied on each other's latest attempt, each completion could give the
other fresh work indefinitely.

Let authorized investigators discover executions by inquiry on demand,
including failures without a published answer or investigator-authored
report. Preserve bounded continuation, capture positions and exact access.
Apply Domain, access and disclosure limits to records and explanations.
Reuse and refusal before execution add no execution. Reading history
creates no supporting dependency. Acquiring a maintained judgment found
through it follows the ordinary evidence rules.

A composer can attribute a failure to a particular attempt by reference
to the host record. That record cannot establish that an earlier diagram
was wrong. If readers need to know how the latest attempt ended, the
application can show the host's current information alongside the answer.
The composer has no responsibility to keep that status current. Leave
presentation choices to PAGE.

<a id="status"></a>
## 6. One answer about outstanding work

**Inquiry settlement** answers whether work remains under these rules.
It gives no guarantee of truth, exhaustiveness or discovery of every
relevant lead. A [settled application plan](../docs/core-concepts.md)
means request resolution succeeded. The resulting evaluation can return
a qualified Projection while its inquiry remains unsettled. Preserve
the [resolution result](../docs/decisions/lens-application-and-request-outcomes.md#return-unsettled-applications-as-resolution-results)
for actual resolution failure.

Report **settled** or **unsettled** for the inquiry. Show separately
what requires its own attention and what depends on work elsewhere.
Reserve `needs-reassessment` for local reassessment work. Identify a
missing initial assessment explicitly. A propagated warning alone is
insufficient reason to execute the reader. Recheck after renewing its
inputs. Callers get one answer with reasons and routes.

### Changes and supporting obligations

Keep [MODEL's timing by route](../docs/decisions/publication-dependencies.md#timing-by-route).
For delivered support, measure changes from capture. Start a dependency
established solely by reference at publication. Disclose earlier changes
as context. Account for exact knowledge before publication, earlier
accepted actions of the same continuing execution and its own publication
on their direct routes only.
Neither a peer in the pool nor a later execution inherits that exemption.
Apply timing before deduplication. A known event supplies no replacement
evidence. Preserve indirect routes.

<a id="catalogue-timing"></a>
Suppose B and C each acquired E's catalogue as evidence. C published c
and B acquired c as settled support. B establishes a new attribute K on
E with its judgment b.
B accounts for K directly. The route through c to C's earlier catalogue
still carries K. B can publish successfully yet be unsettled. Its waiting
parent receives the nested request report but cannot acquire b as
support. An authorized caller can run C and check whether renewal
settles B. If B received
only C's follow-up option, C still has the cause but B has no route to
it through the option. If C only browsed the catalogue, K has no route
through c in the first place.

<a id="local-work"></a>
### Local work and inherited obligations

Derive **unsettled** as the smallest set closed under two rules.

1. **Local.** Include every inquiry missing a complete assessment or
   with an unmet contract, an applicable outstanding advisory addressed
   to its work or an outstanding change on a direct route. Check the
   shared basis, every attribute assessment, standing entries and specified
   dependencies. Direct changes include revised values, changed membership
   and loss of eligibility as support. Preserve [the timing of
   displacement](#displaced-support).
2. **Inherited.** Include every inquiry with an applicable supporting
   dependency on an unsettled inquiry. Requiring a single member as
   support requires settlement of its maintainer's entire responsibility
   set. A cause reaching the reader only through that inquiry's current
   supporting basis remains visible in MODEL's change history. It creates
   no additional local obligation merely by propagating.

Classify routes before combining them. In the [trial](#worked-case),
K reaches all three judgments through MODEL's propagation. The table
assumes no independent obligations and shows what the caller should do.

| State | Local work | Unsettled through support alone |
| --- | --- | --- |
| K changes A's supporting catalogue | A | F through A, N through F |
| A confirms and eligible renewal succeeds | None | None |
| A instead revises the account F used and settles | F, because its input changed | N through F |
| F confirms D on fresh evidence, cites a₁ in place of a₀ and N can renew | None | None |
| F instead revises D and settles | N, because its assignment uses the earlier D | None |

If F also relied directly on the catalogue, that route survives A's
confirmation. If a settled source cannot renew a consumer's input because
its supporting role changed, the consumer has local work. Never infer
that the consumer is settled solely because the source is now settled.

Keep one authoritative inquiry status derived from both rules. Expose
origins, immediate routes, responsible inquiries and outstanding local
work sufficiently to choose the next explicit step, subject to disclosure
limits. Preserve entry standing, producing-context and membership or
other current-reference causes separately. A disclosure restriction does
not erase an obligation.

For example, when F maintains D and Y in the [trial](#worked-case),
an advisory against Y makes F and N unsettled. F has the advisory. N has
only the route through F. If F confirms D and resolves the objection,
that route clears without a new execution of N.

<a id="displaced-support"></a>
#### Did the reader acquire support before displacement?

A withdraws a₀ and settles on a different basis. Consider B's assessment
in each order, holding other routes fixed.

| Order | Consequence |
| --- | --- |
| B acquired a₀ as current evidence and published before withdrawal | Withdrawal gives B local work. Preserve its original exposure, applicable causes and timing. A reader relying on B inherits the obligation. B still needs reassessment when A settles. |
| B first receives a₀ after withdrawal | B can examine a₀ and its withdrawal grounds. Neither creates a supporting route. Later changes confined to their former bases give B no work. |
| B received support before withdrawal and is still running | [Recheck before continuing](#refresh). Preserve the earlier receipt and account for the change. |

A later historical reading cannot cancel an earlier supporting acquisition.
Apply the same distinction to supersession. Preserve MODEL's history of
causes on earlier judgments. Changes confined to displaced history alone
give the maintainer no work.

**One explanation in two roles.** A withdraws “Retries are safe” because
retrying might charge a customer twice. That risk also explains its
current assessment of the concern as empty. B can inspect the withdrawal
to explain why A acted. If B acquires the current assessment as support,
its judgment depends on those current grounds within their qualifications.
A revision of the grounds affects B even if the value stays empty, just
as it would for an unchanged populated value. An equivalent confirmation
can renew the dependency. Once A no longer maintains that explanation,
B must independently establish any claim about double charging it endorses.

#### Cycles

Test the least fixed point defensively on a graph where A and B depend
on each other. With no origin both are settled, an advisory to A makes
both unsettled, and removing the last origin clears both. Every derived
route must remain traceable to an origin. This graph is a status test.
Ordinary acquisition cannot construct that mutual justification. Once
G relies on F, F receives G's dependent judgment only as guidance.
Use independent evidence or report a block. Check circular execution
requests separately against the active chain.

<a id="renewal"></a>
### Confirmation and equivalent dependency renewal

Confirmation preserves the value, qualifications and grounds and
establishes support afresh. Apply this to empty and populated assessments,
including collection membership. Confirm by referring to the exact prior
assessment and existing grounds. Supply no replacement grounds. Explain
the confirmation in the Execution Record. If the grounds offered to
consumers change, revise the judgment even if the value is unchanged.
This requires supersession for a changed entry and a revised assessment
without a synthetic entry for an empty value.

When confirming an entry, identify the exact standing use. Preserve typed
data, explicit [referents](#referents), selected membership and roles,
interpretation groupings, scope and guarantees. Changing a substantive
reference or qualification requires revision even if the words stay the same.

**Confirmation by reference covers what the investigator reviewed.**
Require delivery of the citations and their precise attribution to
findings and grounds. The investigator can confirm them together without
restating each one, specifying any additions, removals or replacements.
Never carry forward an unseen citation. Even if F acquired S independently,
F must see that the previous assessment cited S for D before confirming
D by reference. Conversely, seeing that attribution alone cannot
establish receipt of S. Validate every resulting citation under the
[fresh delivery or local reaffirmation rules](#citations).
Return a missing source for bounded repair. The investigator can acquire
it if still eligible, replace the citation or explicitly remove it.
Removal cannot excuse missing support, erase an acquisition or bypass
a required refresh. A citation change alone requires neither supersession nor
reassessment by readers. Preserve the original producer, earlier bases
and receipts.

For a consumer of a confirmed source, compare the same attribute,
selected value, referents, relevant membership, grounds, qualifications,
scope and guarantees across both assessments. Check continued eligibility
on the new basis, including downstream paths. Exclude citations from
this equivalence check. Check intervening events independently. An
addition followed by withdrawal still matters to a reader of the set.

When equivalence is established mechanically, link the existing consumer
input to the renewed basis. Apply this to exposure and specified
dependencies, on demand and at startup, for active and retained consumers.
Renewing a dependency on a current value preserves the original receipt.
Keep exact historical captures on their recorded bases.

Recompute applicable obligations through all dependent routes. Resolve
only the concerns discharged by that renewal. Preserve unrelated causes,
changes in set membership, direct exposures and advisories. If the role
becomes guidance only, or equivalence cannot be shown, the consumer
cannot rely on renewal. For completed consumers derive outstanding work.
For active consumers [check for a usable refresh](#refresh).
No confirmation by expectation, prose similarity or
recomputation alone. Never record a fictitious delivery, execution or
change of answer membership.

For example, A originally examined E and F and cited only E. A confirms
on E and S. B's eligible dependency can follow the confirmation without
another run. Later changes to S can reach B through A. Changes confined
to F lose that route. The same renewal is possible if A originally
cited F and now cites S instead. B's original receipt still shows
what it saw.
If B acquired F separately, that input retains its own consequences.

<a id="execution"></a>
## 7. Executing and publishing an assessment

### From request to acceptance

1. **Resolve and admit.** Apply the captured contract, authorization,
   Domain and repertoire before dispatch or reuse. Compare inquiry identity
   across fresh invocations. Refuse a nested ordinary or fresh request
   already on the active chain, including pending context preparation.
   Preserve the visible path and reason. No cycles of fixed supporting
   prerequisites are permissible at establishment. Fixed examination alone
   adds no prerequisite. A completed sibling can be reused.
2. **Prepare context.** Check required delivery before opening the execution.
   Apply the [selection rules](#assessment-selection) per input. Deliver
   fixed context as guidance regardless of standing. Require settlement
   for current support and resolve the original requirement again after
   settlement. Check the current assessment, qualifications and scope.
   Capture current inventory facts directly.
   Refuse support requiring an unsettled active inquiry. Preserve
   permitted guidance, including fixed subjects. Explicit fresh intent
   forces only the target.
3. **Supply review material.** Derive the inventory from maintenance bindings.
   Supply the containing objects, all bound attributes, applicable causes,
   outstanding advisories and previous assessment with its explanation.
   Include explicit referents and the citations attached to each finding
   and its grounds. Identify external sources still needed to retain
   those citations. Distinguish content the investigator can establish
   or reaffirm locally. Listing a source does not acquire it.
   This required review material is guidance. Review targets include
   every current [attribute assessment](#attribute-assessment), including
   collection membership, and each standing entry.
   Identify unassessed bindings too. An initial run can have advisories
   before it has prior judgments. When delivery is bounded, prioritize
   implicated targets. Identify omissions, support continuation beyond
   the first excerpt and expose [advisory history](#advisory-history),
   displaced material, executions, previous bases and Execution Reports
   on demand as guidance.
4. **Investigate.** Each agentic execution has its own conversation and
   receipts. Permit ordered acquisitions, independently authorized
   establishment, [report appends](#execution-reports), advisories and
   explicit nested work. Suspend the caller for nested evaluation.
   The [nested request report](../docs/decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)
   identifies actual work, reuse and outcomes. The caller must separately obtain dispositions,
   judgments or permitted map information it needs. Process requests in
   order under [NEST](../docs/decisions/nested-evaluation-and-acquisition.md#ordering).
   Preserve capture positions and independent effects. Check eligibility
   at dispatch. Only dispatched responses count as delivered.
5. **Recheck the execution about to proceed.** After nested work, accepted
   structural changes, advisory batches or other intervening effects,
   check its previously delivered support, even if the requested operation
   failed. A suspended caller waits until its turn to resume. Include all
   intervening effects and earlier on-demand exploration then. Account
   for direct changes, recapture affected supporting inventories and
   [refresh changed evidence](#refresh) where already settled. Recheck
   after independent registration of advice before the next action,
   before dispatching pending responses and before acceptance.
   Never silently replace a capture, erase exposure or
   downgrade required support to guidance. Apply [the failure rules](#failure)
   whenever a required refresh cannot be completed.
6. **Validate the whole candidate.** Deliver new advisories on the next
   exchange, including resumption. Immediately before acceptance check
   outstanding advisories again. Pause to supply anything missing and
   allow reconsideration. Require an explicit disposition for each
   outstanding advisory and each review target. Require an assessment
   of every binding, including new ones. Omission blocks completion
   even when the inquiry has no standing entries. Verify receipt of each
   prior target's data, grounds, qualifications and referents, including
   the exact selection and material required by its contract. Before
   confirmation check receipt of the [attributed citations](#renewal).
   If attribution was omitted, deliver it and allow reconsideration
   before accepting confirmation.
   An address or prefix cannot establish complete receipt.
   Allow unambiguous groups of dispositions and one shared explanation.
   Apply corresponding method checks to mechanical work.
7. **Publish once.** Validate the final result contract, identities,
   maintainers, permissions, standing, supporting basis, referents, citations,
   guidance acknowledgment, current references, dispositions and any
   [bundled advice](#advisories) together. Publish the complete assessment
   and that advice atomically. A limited or empty result can succeed
   under its contract. Withdrawing a required answer without fulfilling
   the contract cannot. Check settlement after all effects, including
   bundled and host-generated advisories. These new obligations fall
   outside the just-completed assessment.

### Active assessments and supporting access

While an inquiry is reassessing, treat all its review targets
as unsettled for supporting access. This applies
even to a fresh run with no prior causes. Check direct and indirect
paths through current bases and renewals. If A waits for B, and retained S
depends on a target under A's review, B cannot use S as settled support.
Report the path and apply the caller's failure rule. B can explore a
permitted lead independently. A jointly proposed confirmation makes
nothing available early.

This temporary restriction creates no historical cause. End it when the
work finishes or stops. A failed execution leaves the previous assessment
and any actual outstanding obligations in force, including advisories
awaiting disposition. Failure of a voluntary fresh attempt alone leaves
a previously settled answer eligible, even if the investigator expressed
doubt. Failure itself neither withdraws the answer nor raises an advisory.
An application may show the attempt and its permitted explanation alongside
the answer without changing its identity.

A completed child can supply settled evidence while its parent continues.
Test this distinction with an indirect cycle and two siblings using
the same completed source.

### Current references and repair

Validate every new or reaffirmed current reference to a maintained
judgment against its eligible current assessment. An entry selected
as a dependency or as an answer member must stand in that assessment.
The reference can identify the entry across equivalent confirmations.
Check nested membership too. A new answer can explain a withdrawn claim
using a historical reference. To endorse the claim again, establish a
new authorized use on eligible evidence. Preserve existing designations
and their exact membership when a member later changes.

Check the resulting state of the entire proposed publication. If it
withdraws an entry and also designates that entry as a current member,
reject the combination regardless of declaration order. The same check
applies to supersession and to references across producers in a pool.

When a publication establishes or confirms both ends of a current
reference, validate the resulting entries and bases jointly, including
their role permissions. The host derives the [focus answer's selection](#focus)
of the sole resulting brief entry. Keep the dependency without requiring the focus
to acquire its own unsettled work or treating the brief as independent
evidence. Check each producer even within a pool. Reject circular
membership and unsupported joint justification.

For an external current dependency, check settlement and supply any required
qualified material the producer has yet to receive, including relevant
displacement information. Give the agent the opportunity to reconsider
after new delivery. A tag assignment cannot silently follow a new
definition or use a displaced one. Require an explicit choice.

Identify missing dispositions, incomplete review coverage and gaps in
eligible evidence for bounded repair. For example, a citation to a real
item seen only in guidance requires eligible support or a change to the
proposal. A dangling reference is structurally invalid. An unauthorized
target or prohibited Domain crossing violates authority. On failure
publish none of the proposed assessment, confirmations, dispositions
or bundled advice.
Preserve the [content-only retention rules](../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention)
and repair fallback for otherwise valid terminal coverage or fulfillment
shortfalls. Require reference closure and check eligibility at the actual
submission boundary. Never retain a claim with an unsupported citation
as if delivery occurred. Structural errors, invalid references and
authority violations preclude partial retention from that submission.
Preserve actual producer-reported inability separately
from contract fulfillment. A permitted limited form alone cannot establish
that a run succeeded.

Accepted registrations, advisories, Execution Reports, independent
establishments, previous assessments and completed child work survive
failure of the enclosing execution, subject to Session validity. No
proposed output or unanswered objection is silently accepted.

<a id="refresh"></a>
### When a judgment changes while the caller is running

**Refresh from settled information before resuming.** Recheck each
previously delivered supporting input at its original scope, including
on-demand exploration. Apply this after explicit nested work even when
another investigator requested the change. Distinguish three outcomes.

| State at the check | Effect on the active caller |
| --- | --- |
| Confirmed equivalent, settled and still eligible | [Renew the dependency](#renewal) without redelivery. |
| Substantively changed, with settled, eligible support available for the selection | Deliver the change and the qualified replacement as a new supporting acquisition. Require reconsideration before publication. Continue if all required inputs pass. |
| Required support cannot be supplied | [Stop the execution](#failure). Preserve the actual reason, including unsettled work requiring automatic settlement, withdrawal without usable support, loss of eligibility or a delivery failure. |

**A waiting caller.** Suppose N from the [trial](#worked-case) has
acquired D from focus F and waits for Local Book Survey. The survey
receives D's assessment in the [vocabulary preview](#book-startup)
as guidance. It advises F about D, explicitly requests F's assessment
and returns after F settles with D revised. N was suspended
throughout. Deliver the revised D before N continues.
If the survey returns while D still requires automatic
settlement, stop N. The survey's own evidence is checked immediately
after its advisory. Its read of D adds no supporting obligation.
Shared stops still reach waiting callers.

**A pending response.** Suppose the host captures D for an optional
read, then a nested request leaves F unsettled before dispatch of D.
Withhold the ineligible result and explain unavailability. Preserve
the capture and cost. No exposure or supporting obligation arises from
the undelivered data. If F instead revises D and settles before dispatch,
preserve the original capture and disclose the change. Require eligible
current evidence for a claim about the current value. If D was already
dispatched as support, apply the table above. This distinction holds
whether responses are delivered separately or together.

Resolve the original selection under its acquisition contract. A concern's
current value can replace its earlier value. For a collection acquired as
a set, show relevant additions, revisions and withdrawals. For a selected
member follow only an applicable explicit successor. Never substitute a
sibling or infer a successor from recency. Preserve fixed examinations
and historical selections exactly. A refresh never rewrites the
producer's proposed citations or other exact references. The producer
must reconsider any that have lost eligible support.

Refresh retained mechanical selections from available records. An
[exports request](../src/lib/evidence-access.ts) can run analysis and the
[dialog](../src/lib/contributions/dialog.ts#L427) can also supply a retained
export surface. Refresh that use only if actually acquired. A bounded
response omitting it can still supply the method finding.
Never replay an analysis tool to reconstruct a response during refresh.

**Refresh the assessed value.** After supersession or withdrawal, deliver
the change and its reasons as context. Supply the current assessment
with its own grounds as fresh support when settled, eligible and sufficient
for the input contract. One delivery can serve both purposes. Record
each role. A bare withdrawal or listing alone supplies no assessment.

For example, Node Characterization acquires the current value of a tag's
definition as evidence to decide whether to apply the tag. This input
permits an assessed empty value. While it waits for a Local Book Survey,
the focus withdraws the definition and settles. The characterization
receives the assessed empty value and can finish without assigning the tag.
An assignment still requires a standing definition. Drop a proposed
assignment or explicitly withdraw an existing one. A vocabulary preview
alone would have created no supporting input to refresh.

Link the new supporting acquisition to the receipts it replaces on the
current basis. Changes after refresh follow the refreshed input. Keep
the original exposure and timing, changed qualifications, displacement
grounds and independent routes. Record the new delivery
separately from the nested report, under the same Domain, ancestry,
coverage, continuation and budget checks as ordinary acquisition. A
notice alone cannot supply replacement content. Give the investigator
the changed material and require it to revisit reasoning, grounds,
citations and any pending submission before accepting an assessment.
An earlier acknowledgment cannot cover a later delivery.

**Context during a run.** Suppose B received fixed α and acquired X as
evidence. While B waits, A replaces X. Keep α unchanged. Disclose the
displacement and refresh X under the original scope. B must reconsider
its draft on eligible evidence. Apply the ordinary stop rule if X cannot
be refreshed. A B that received only fixed α has no supporting exposure
to refresh through that input.

For example, an organizer questions a claim it acquired and requests a
fresh Architectural Survey on the same subjects without communicating
the objection to Architecture. If the survey corrects the account and
settles, the host can deliver the correction immediately. A separate
account still unsettled by that correction can block the organizer if
it also used that account. Check all routes. No execution is launched
to complete a refresh. An accepted advisory that leaves the maintainer
needing execution still stops a caller relying on its work, even if
the caller intended to request that execution next.

This brings delivery of already settled updates forward from Plan 2.
It applies only to running consumers. A completed judgment whose input
was revised requires its own [local assessment](#local-work). Refresh
cannot rewrite that judgment or revive an execution that already stopped.

<a id="recapture"></a>
### When an inventory changes during execution

The host can recapture an inventory mechanically. When a visible change
affects a live supporting inventory acquired by the caller, retain the
original receipt, apply [direct and indirect timing](#status) and capture
the current selection under the same scope and access rules. Deliver the
change and updated inventory with coverage and continuation before the
caller relies on it again or publishes. Give the investigator a chance
to reconsider. Account for the work and record what was actually seen.
Continuing an old page still reads the original population and cannot
establish current membership after the change. Preserve
ordinary bounds, access failures and stop reasons.

For example, a focus adds a tag while a survey waits. If the survey had
acquired the host inventory of all tag identities as support, supply
the changed membership. The survey can continue without assessing the
focus again. The new identity supplies no definition.
If the survey had only browsed the vocabulary,
it has no supporting inventory to refresh. A later request can discover
the new tag. Neither case clears a separate route through an earlier
judgment that relied on the old inventory. Completed consumers retain
their normal change causes.

<a id="failure"></a>
### Where automatic settlement would be needed

Keep the checks and consequences of a failed settlement attempt wherever
the combined design needs automatic work. Report what remains required
(for example, `requires-reassessment-of-support`), the affected input
and permitted routes. Give the distinct underlying reason
`automatic-settlement-not-implemented` when that capability is missing.
Preserve actual refusals, cycles, missing authority, communication errors,
contract failures and budget stops under their own reasons. REVISE can
recapture inventories, renew equivalent inputs and [deliver substantive
updates](#refresh) from settled work. The failure boundary is whether
required support can be supplied without coordinating further executions.

| Point of failure | Required behavior |
| --- | --- |
| Required startup material unavailable or mandatory current support blocked | Report the actual missing input or blocked prerequisite. No target Inquiry Execution Record. Unsettled or historical status alone does not prevent fixed delivery. |
| Optional acquisition, optional nested request or request to refresh guidance | Explain unavailability. No exposure to undelivered material and no inference of absence. Let the investigator use other eligible sources or earlier permitted guidance. Refreshed guidance stays guidance. |
| Required input unavailable during execution or previously delivered support that cannot be refreshed | Stop the affected execution. Preserve its history and independently accepted effects. This includes a caller whose independently registered advisory left its evidence unsettled. |
| Obligation arising only from a proposed output | Permit bounded repair, including a different eligible reference, revision or permitted withdrawal. Existing supporting obligations cannot be dropped by changing the proposal. |
| Further settlement needed after successful publication | Keep the successful execution and accepted assessment. Report the Request Evaluation's settlement failure and remaining work separately. A later explicit request can proceed from that state. |

Apply the distinction at each level. A child's blocked prerequisite can
leave a caller free to continue if the child was optional and the caller's
existing support remains valid. A shared stop, cancellation, invalidation
or defect retains its existing consequences. No automatic retry, restart
or continuation of a stopped agent occurs in REVISE.

**Advising on supporting evidence.** A state behavior investigator
relies on a functionality answer and has a concern about its scope.
Suppose the part used to justify the diagram remains warranted.

- Registering advice independently leaves the functionality inquiry
  unsettled. If refresh needs another execution, stop before publication.
  Preserve the advisory and report the blocked input and reason. An
  explicit request can reassess functionality before a new diagram attempt.
- Bundling the same advice with a valid diagram publishes both. The
  resulting obligation can leave the diagram unsettled through its
  support. Keep both effects and report `automatic-settlement-not-implemented`
  for required further settlement separately from publication success.
  Confirmation can renew eligible support and settle the diagram without
  another run. A relevant revision gives its maintainer work.

Apply the same distinction when one focus relies on another's definition.
Both Book surveys receive organizing principles only as guidance. Advice
based solely on guidance, including a fixed subject or a downstream
judgment, creates no such dependency. Check other supporting routes
independently. An immediate mechanical rejection leaves no outstanding
advisory to block the sender.

**Temporary client limitation.** A public follow-up may require an
Architectural Survey's maintained judgment as current support.
If settlement needs further execution, report the blocking input and
permitted routes with the missing-capability reason. The client may
have no direct way to request that internal assessment. The [public
follow-up boundary](../src/lib/application/executor.ts) excludes
agent-facing operations. A trial can explicitly arrange authorized
work, but the client cannot count on a Book survey choosing it.
Keep the ordinary failure behavior until Plan 2.

**Ordinary repeat.** A block or stop solely because automatic settlement
is unavailable creates no reusable failure. Keep its distinct reason,
history, costs and accepted effects. A new ordinary request selects any
earlier compatible reusable outcome under the [existing rules](../docs/decisions/shared-request-budgets-and-stopping.md#stops)
or can run if none exists, subject to admission and prerequisites.
Preserve the rules for individual limits and terminal shortfalls.
If publication succeeded, the success remains reusable, including for
an optional child. Report current inquiry settlement separately.

The [survey example](#survey-run) shows how a survey can continue
after its optional characterization stops.

### Records, cost and application access

Use the [existing lifecycle](../docs/decisions/investigation-lifecycle-and-outcomes.md#outcomes).
Extend the existing record of production with the judgments established
by each assessment and derive status from the retained history.

| Retained or derived information | What the caller can inspect |
| --- | --- |
| Inquiry Execution Record | Actual producer and contract, inputs and deliveries by role, review targets, submissions, retained content, linked reports, agent acknowledgment, accepted scope and basis, missing obligations, terminal outcome and shared reassessment explanation. |
| Host execution history | Discover permitted attempts and operational outcomes by inquiry, including attempts without Execution Reports. Inspect exact events and distinguish earlier captures from current status. |
| Execution Reports | Inspect typed contents, author, execution, position and outcome. Filter by keyword and recover the visible history up to a selected assessment, including reports from incomplete work. |
| Delivery receipt | Distinguish required context from on-demand exploration. Recover the [selected assessment](#assessment-selection), portion delivered, investigatory and evidential roles, applicable citations and renewals. Preserve displacement grounds and their declaring publication separately from the grounds acquired through a current assessment. |
| Attribute, entry and advisory records | Exact assessed values including empty ones, assessment scope and grounds, operations, confirmation links to the confirming execution, advisory authorship, dispositions, reasons and references to applied changes. The explanation of a transition cannot replace grounds for a current claim. |
| Renewals and refreshes | Exact previous input, confirming assessment or new delivery, affected receipts and resulting basis. Distinguish equivalent renewals for retained consumers from substantive updates delivered to a running caller. Preserve captured receipts and earlier status. |
| Request Evaluation Outcome | Requested intent, admission, linked executions and reused outcomes, nested work, checks, renewals, costs, stops, available selections and remaining obligations. A check alone creates no invented execution. |
| Read-only application access | Resolve an attribute or entry to its maintainer, inspect status and visible routes, recover exact earlier assessments, answers and members, and distinguish current selections from a report of what an attempt supplied. Retain bounded delivery and continuation. |

<a id="projection-identity"></a>
**Projection identity.** A new selection captures the supporting basis
and answer-relevant status then applicable, including eligible renewals.
Keep exact earlier captures immutable. In the [confirmation example](#renewal),
A's designation stays the same when its basis changes from E and F to
E and S. The new Projection has a different identity even though only E
was cited. Apply the same test to B when its selected support changes
through renewal without another execution of B. Preserve original
authorship and make the applicable basis traceable at each capture.

Also vary citations alone while keeping the supporting acquisitions
fixed. A changed attribution changes the Projection of the affected
answer even when the same entry stands and the same sources are present.
Resolve citations for each selected use through the applicable assessment
at capture. Preserve which producer, claim and grounds each accompanies.
Follow those citations to capture the applicable support and qualifications.
Keep the earlier Projection, its citations and resolved support immutable.

Suppose B includes A's maintained explanation X. A confirms X, replacing
its citation of S with T. After eligible renewal a new Projection of B
shows A's citation of T. B's receipt and earlier Projection still show S.
B's own citations remain B's. A citation change alone gives B no work.
If B instead reused X independently as immutable content, preserve its
original publication citations, if any, with their provenance. Never
choose among several maintained uses by item address or recency.
Apply the [literal-data rule](#literal-data) to B's own conclusions.

Follow [qualified answer identity](../docs/decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse).
An extra execution or attempt-only failure leaves an otherwise identical
selection unchanged. Keep invocation-specific explanations, costs and
diagnostics in execution and request history. Ensure the [identity
calculation](../src/lib/contributions/support-identity.ts) and immutable
payload agree on every captured distinction.

Preserve [shared budgeting and stopping](../docs/decisions/shared-request-budgets-and-stopping.md).
Derive coverage from actual permitted nesting and prerequisites. Charge
work from admission across the originating request, including checks,
child requests, reuse overhead, repair and delivery. Preserve individual
guards and shared exhaustion semantics. Do not reset on resumption or
double-charge shared work. Bound mechanical traversals and preserve
interruption, attribution and cleanup. Each explicit trial request has
its ordinary authorization. Inspection authorizes no inference. Plan 2
must revisit coverage when automatic work can arise without agent calls.

<a id="book"></a>
## 8. Book organization under exclusive maintenance

The organizing agent's purpose is to develop a useful guide. It asks
architectural questions to fill gaps in understanding. It can encounter
an apparent contradiction without taking responsibility for reviewing
the Architecture Domain. Preserve the independent investigator's own
evidence and conclusions.

### Work that moves between investigations

| Investigation | Continuing question and maintained outputs | Explicit evaluation routes for this workflow |
| --- | --- | --- |
| Global Book Survey | Coverage of architectural exploration for the configured project. What did we examine, what development was justified and what remains? | Architectural Survey, Organizing Focus, Node Characterization |
| Local Book Survey | Coverage and development around one PageNode or AccountNode, wherever that leads in the project. | Architectural Survey, Organizing Focus, Node Characterization |
| Organizing Focus | Interpretation of one organizing concern, its brief, rationale and any coherent family of tag definitions and labels. | No new evaluation route required. May advise a survey or another eligible maintainer. |
| Node Characterization | How one node fits into the book. Its description, labels, assignments and relationships. | Local Book Survey for organizing help |
| Architectural Survey | Independent architectural understanding of a nonempty unordered set of established Entities and/or the configured project. Its answer and any associated accounts on Entities. | Preserve the existing independent contract and empty evaluation repertoire. |
| Page Composition fixture | Reader treatment and choice of navigation for a page. | Use Node Characterization from the first composition. Exercise with controlled contracts only. |

Treat these as capabilities checked against the supplied repertoire,
particular subjects, Domain, purpose and budget. Keep registration,
evaluation, acquisition, placement and authorship separate. Preserve
independent direct execution of account investigations. Validate
repertoires at assembly and check each request before reuse or dispatch.
Document the normal collaboration in shared Book guidance separately
from the actual tools available to each agent.

Rename Book Survey to **Global Book Survey**. Replace Page Situation with
**Local Book Survey**. Expose both through the application boundary.
Retire the mandatory standing global-survey prerequisite for local work
and page composition. Ordinarily develop a global guide first. Neither
local work nor page opening starts it implicitly.

<a id="survey-coverage"></a>
**What has been surveyed?** Distinguish three questions.

| Question | Where to look |
| --- | --- |
| What did the host deliver or accept? | The execution history can show that a surveyor opened a timeout account or registered a node. |
| What did the surveyor say it explored? | Both surveys can append [`book-survey` reports](#execution-reports) identifying territory, perspectives and limitations as they go. |
| How adequate is the exploration now and what treatment does the architecture warrant? | Each survey maintains one qualified coverage answer. The global survey has project-wide scope and no supervisory responsibility for local assessments. |

All four organizing investigations receive survey coverage as guidance,
including on demand. Surveyors can discover their peers through the
[registered inquiry inventory](#inventories), consult coverage to plan
work and advise one another. Ground coverage and recommendations in
eligible evidence about the territory explored, such as architectural
accounts. A surveyor can describe the organization as examined and use
it to identify leads. It cannot rely on organizing principles to certify
the resulting organization. Attribution of earlier exploration still
establishes only what the surveyor reported.

For example, retry limits may warrant a distinct tag. That judgment
can remain sound after a focus adds the tag. Where the [matrix](#support)
permits Book presentation to use coverage as evidence, require settlement
as usual. Even settled coverage cannot establish the current state of
the organization. Inspect advisories and dispositions for recommendations
responses. To establish whether the recommended tag is now defined,
check the current vocabulary and standing definitions.

Both surveys can identify gaps, establish eligible nodes and brief
attributes, register advisories, request independent assessments and
continue with separately acquired results. They can inspect placements
as guidance. Each publishes one qualified coverage answer only at
successful completion. Explain examined scope, development warranted,
limitations, stopping reason and evidence-backed leads still open at
the time of examination. For work established, use
[fixed examination](#acquisition-roles) of the host's records
of accepted actions and outcomes at their actual positions. Check claims
such as “registered this node” against those records. They cannot substantiate
the child's conclusions, the adequacy of a placement or its continuing
standing.

A fresh run reviews the whole current judgment, including unresolved
limitations. It can attribute earlier exploration to exact reports
without repeating it. Preserve those reports and exact earlier answers.
Require fresh evidence for present adequacy. Explicitly revise claims
the investigator can no longer maintain. If an earlier report mentions
Timeout, a later change to Timeout creates no work through that mention
alone. Check any actual supporting acquisition separately.

Retire intermediate assessment publication, including interim coverage
that could previously survive interruption. Preserve separately accepted
registrations, node and brief establishment, advisories, progress reports
and complete nested work. Permit a survey to establish an AccountNode
mid-run and request its characterization before publishing its coverage.

<a id="book-startup"></a>
### What each Book investigator receives at startup

All four require their identity and scope, instructions, available
operations, bounds and the [common review material](#execution). Supply
review targets in full where possible. Bounded delivery can defer parts
until later in the run. All targets still require examination and disposition
before publication. No other Book judgment has to settle for these
investigations to start.

| Investigation | Required identity and task context | Additional startup delivery and role |
| --- | --- | --- |
| Global Book Survey | Configured project | Supply bounded mechanical module and hierarchy orientation as support for structural facts within its coverage. Preview the vocabulary and registered focuses as guidance. List earlier progress reports. Prior survey coverage is its own review material. |
| Local Book Survey | PageNode or AccountNode and represented inquiry | Preview local characterization, tag assignments, incoming and outgoing links, vocabulary, registered focuses and available global coverage as guidance. List earlier progress reports. No underlying answer required. |
| Organizing Focus | Stable brief attribute with fixed description of the concern and scope | Review its own brief, answer, definitions and labels through the bindings. A new focus can begin with no brief value and no answer. Obtain wider context on demand. |
| Node Characterization | PageNode or AccountNode and represented inquiry | Preview tag families and fixed focus descriptions as guidance. Its own prior answer, description, label, assignments and relationships are review targets. A prospective page can be situated before it has an answer. |

Give each survey a bounded listing of its own
[`book-survey` reports](#execution-reports), including interrupted work.
Provide continuation and exact retrieval on demand. The listing and
reports guide exploration. They add no mandatory review targets.

The previews are optional. Bound them, identify omissions, retain exact
access and disclose qualifications and status even for unsettled material.
Continue to request mechanical orientation by default for the global survey.
Charge authorized provider work at startup. Rereading a retained value
or refreshing its receipt gives no authority to repeat that work.
If unavailable, disclose the gap and allow investigation from other sources
within the coverage contract. Any structural evidence actually supplied
must be eligible and counts as support. Containment alone establishes
no architectural responsibility.

For both surveys the vocabulary preview can deliver the assessments
of selected tag definitions and organizing briefs as guidance. Include
the qualified value and grounds and identify the exact target. Allow
selective retrieval and continuation within that preview. A tag name,
a fixed description of a focus or the definition of a different tag
cannot authorize advice on an assessed brief. Organizing principles
remain guidance on every route, including full reads and refreshed
deliveries. These permissions do not extend to arbitrary judgments.

A local survey may consult available global coverage for leads
even while the global survey is running. Neither the preview nor a
subsequent read of the survey answer can supply evidence to a local
surveyor. Placement inspection also stays guidance for all four.

<a id="survey-run"></a>
### A survey develops a tag family

1. Global Book Survey sees a Failure Recovery definition in its
   vocabulary preview. Source evidence suggests that retry limits merit
   a distinct tag. The survey follows the preview to the responsible
   focus's brief assessment, checks its scope and consults relevant
   [advisory history](#advisory-history). Even the full brief is guidance.
2. The survey advises the focus about the brief and explicitly requests
   a fresh assessment. The focus considers the proposal on its
   own evidence, establishes a tag with a definition and records its
   disposition. If the survey separately relied on the host inventory
   of all tag identities, [recapture it](#recapture).
3. The survey resumes, inspects the disposition and requests an updated
   vocabulary preview. The new definition is guidance. The survey requests
   characterization of a Retry page. The characterization independently
   acquires the settled definition and other evidence and assigns the tag.
   In the [placement fixture](#placement-fixture), acceptance generates
   a separate advisory for the eligible represented inquiry.
4. With its own support still settled, the survey can finish in the same
   run. It can report the accepted work and explain the gap it investigated.
   Seeing the placement gives it no basis to certify the characterization.

**If the characterization objects.** Suppose it independently registers
advice about a definition acquired as evidence. If the focus now needs
another execution, the characterization [stops](#failure) before
publication. Its advisory, reports and independently accepted work
survive. The survey can continue after this optional child's failure
if its own inputs remain settled. It cannot report a successful placement.

With advice bundled into an otherwise warranted placement, both can
stand on acceptance. The survey can report the accepted placement and
the remaining work separately. It cannot treat the placement as settled
while the focus remains unsettled.

For the stopped case in the [trial](#boundary), request the focus
directly, inspect the result and explicitly request a fresh characterization
in the same Session. An ordinary request could reuse an earlier outcome.
REVISE cannot resume the stopped conversation. This sequence gives
the characterization no authority to request the focus.

The survey can [request evaluation with its advisory](#evaluation-with-advice)
in step 2 because it has already received the brief assessment. The
explicit request suspends the survey during evaluation.

### A precise gap without a new inquiry per need

In a controlled Page Composition case the answer covers concurrency
and failure recovery. The composer acquires the assessment of the
node's characterization answer as support and discovers missing
context for recovery. It independently registers advice about that
answer. If refresh requires further execution, the composer
[stops](#failure). Keep the advisory. In the trial explicitly request
the characterization afresh, then request a fresh composition after
the necessary work settles.

During reassessment the characterization resolves or registers the
Local Book Survey. It acquires the survey's coverage assessment as
guidance or, if still unassessed, receives the definition and maintenance
binding of the survey's answers attribute.
It then requests fresh evaluation with an advisory on the answers
attribute to obtain a disposition. An ordinary
request may reuse an earlier outcome. Preserve exact references to affected answer
material along this route where access permits. The survey can acquire
the caller's assessment of a particular placement as guidance, advise
that active caller about the entry and request a different node's
characterization. It cannot re-enter the caller. On resumption the
caller addresses the new advice on its own evidence.

The node alone identifies the Local Book Survey. It can run before the
underlying answer exists. A later answer may omit recovery entirely.
The earlier selection, advisory, response and executions remain exact.
An advisory can also point to already displaced material. No advisory
implicitly makes that material a fixed subject or supporting input.

**Direct requests lose precision.** Retire [Page Situation](../docs/decisions/book-organizing-investigations.md#page-situation)
for current and historical selections alike. A caller can no longer
specify a need and exact material and ask for tailored destinations,
their underlying questions and answer availability. Even a fresh local
request asks the same broad question. Reject obsolete request forms
explicitly.

Page Composition was the anticipated production caller and remains with
PAGE. The direct callers found were [validation code](../scripts/book-organization/run-organizing-trial.mjs#L56)
and [tests](../test/book-organizing.test.ts#L86). We found no human-facing
interface offering the operation. Adapt the harness to the ordinary
client's survey and inspection authority. Keep targeted collaboration
within the investigators' advisory permissions.

### Architectural accounts and repertoire

Keep Architectural Survey's subject-only request and explicit referents.
Preserve discovery of an account from relevant Entities independently
of placement. An organizer can acquire an account without placing it,
establish an eligible AccountNode for organizing work, or create a
PageNode for useful human-facing context before its investigation runs.
Only organizers create AccountNodes. Retain destination checks on new
PageNodes and reuse of existing eligible pages outside the supplied
destination repertoire. Agents may consult eligible human-facing accounts.

Evaluate whether named investigations and subject selection can express
recurring needs such as explaining several collaborators jointly.
Use the injectable repertoire for controlled temporary investigations or
a few bounded perspective choices. Keep Book prose out of Architecture.
Record what was needed, expressible, actually learned and used. Stubs can
prove routing and permissions. Use real answers to assess usefulness.
Report findings for separate repertoire planning, including overlap with
human-facing investigations. This plan neither adopts new perspective
parameters nor decides how they would affect identity.

<a id="focus"></a>
### Organizing principles and tags

Today the [first supplied answer](../docs/decisions/focused-book-organization.md#title-and-organizing-brief-in-the-answer)
gives a focus its question. Exclusive maintenance removes that way of
starting a focus. A survey needs to register one before it answers.
Other organizers must be able to discover its purpose without reading
its advisory history.

Give the Session's book an informand permitting dynamic organizing brief
concerns. A Book investigation establishes one with a fixed description
of the enduring concern and scope. The operation and stable attribute key
identify and register its Organizing Focus. Once the survey receives
the definition and binding, it can request evaluation with an advisory
suggesting an initial framing.
Only the focus establishes or revises the brief's value, its current
judgment about how to frame the question. For a concern about shared
state, the brief might first ask about ownership and lifetime, then
expand to include synchronization. A different concern requires another
attribute.

The answer explains the recommended organization, with title, rationale,
alternatives and uncertainties. The host derives its required reference
to the sole resulting standing brief entry. Validate both together,
including review of the brief on confirmation. The agent need not
repeat the selection. Equivalent confirmation preserves the entry link.
Revising the brief requires revising the answer to select the new entry.
Earlier answers retain their exact selections. Selecting the brief
supplies no independent evidence for the rationale.

The separate concern lets organizers acquire or advise on the framing
itself. For a new principle normally acquire the relevant survey's answers
attribute and advise on its coverage so it can check existing concerns
first. For an existing principle acquire the brief assessment before
proposing a new tag through it. A focus can explain a principle across
many nodes and maintain no tags.

Establish a tag identity and its qualified definition atomically under
the responsible focus. Bind the definition (name and description) and
map label as separate concerns on the tag to that focus. Withdrawal
leaves the tag and bindings intact. Preserve exact definition references
on assignments and relationship perspectives. Reassess affected uses
when a definition changes. Other focuses can use a tag or suggest changes.
They cannot adopt its maintenance.

In Node Characterization discover tag families and acquire selected
focuses' answers to understand their principles. Every answer acquired
as evidence contributes to the basis, even for families subsequently
set aside. Discover eligible tags in selected families and acquire
definitions separately. Assess the node's
whole tag selection, including a justified empty selection. The claim
that no other tag applies requires adequate evidence of vocabulary coverage
and meaning. Choosing the assignments warranted by the evidence does not
require exhaustive exploration.

For example, Retry acquires the Failure Recovery principle. Changing it
matters even if Retry selected none of its tags. A new Resource Consumption
family may also be relevant. It affects a supporting acquisition of family
membership but creates no obligation through a discovery preview alone.
The same distinction applies to a new tag within an existing family.

Accept the risk of missing a relevant addition. In shared organizing
guidance, ask focuses developing principles or adding tags and surveys
proposing that work to consider which nodes might benefit. For an
omitted tag, acquire the selected node's assignment collection assessment
as guidance, including an assessed empty value. A lookup by tag alone
cannot supply it. If still unassessed, obtain the definition and binding.
Check relevant advice and object selectively. The node's characterization
judges the case independently. No book-wide scan or automatic reassessment
is required.

A focus that examined the node's assignments can bundle advice on that
collection with publication of a new tag. The advice can identify the
new tag exactly. Its target remains the previously acquired collection.
If repair drops the tag, remove or correct the reference before accepting
the submission.

<a id="relationships"></a>
### Node judgments, inspection and page navigation

Each PageNode or AccountNode registers its own Node Characterization.
Bind separate description and map-label concerns and two collections,
tag assignments and relationships. The node's characterization alone
maintains them. Its answer explains placement, reasons and uncertainty.
Neither focused answer has to enumerate a second formal arrangement of
map uses. Replace coverage by mandatory answer membership with coverage
of every bound review target. Qualify tentative placements on the entries
themselves. Omission from prose neither withdraws nor confirms anything.

Replace each shared relationship object's independently revised assertion,
description and label with a **whole relationship entry** in the maintaining
node's collection. Include both endpoints, type, roles or direction,
perspectives and exact definitions, grounds, qualification and any
description or display labels. Require the owning node as one endpoint.
Changing only a label still supersedes the entry. Withdrawal ends the
whole use. Preserve earlier wording and context. Parallel links and
different endpoint judgments remain distinct. A focus can recommend a
coherent arrangement whose endpoints adopt only part of it.

- Inspect by stable tag identity for guidance. Return each matching node
  once with every standing matching assignment. Inspect by one endpoint
  for all standing links maintained there or pointing there from another
  node. Preserve location, provenance, direction, qualifications, status,
  coverage and unassessed nodes. Retire relationship-object and endpoint
  pair lookup. Neither inspection tracks later matches. An empty result
  describes the inspected scope only.
- In the controlled Page Composition fixture the composer can acquire
  local relationships as a collection and separately acquire selected
  inbound entries as support. Distinguish who asserted
  a connection from its semantic direction. Reconcile reciprocal,
  asymmetric or conflicting judgments and preserve material disagreement.
  An inbound-only link can be displayed. Inspection alone cannot prove
  completeness. The composer never takes over endpoint maintenance.

<a id="placement-fixture"></a>
### Testing host-generated advisories with placement changes

Use a **controlled contract** for the following notifications. REVISE
establishes the host's ability to register advisories from accepted
publication events. PAGE will decide which placement changes warrant
notification in production, which endpoints and inquiries to advise and
how the composer should respond. Preserve [current PageNode eligibility](../docs/decisions/book-map-and-qualified-access.md#pagenode).
Leave additional page properties and registration requirements to PAGE.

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

### Client map access

Keep the [Book-map Lens](../docs/decisions/book-map-and-qualified-access.md#book-map-lens-and-client-access)
read-only. Preserve page-only coverage and include every standing
relationship entry connecting two PageNodes across their collections.
Keep distinct uses, qualifications and coverage. Expose exact entries,
support and history through client inspection. A captured Projection
does not change when an endpoint later withdraws a link. Applying the
Lens again selects then-standing entries without executing investigators.

<a id="delivery"></a>
## 9. Delivery and reconciliation

Plan one adoption with separately reviewable work on the mechanism and
the Book application. **Slices 1–3 exercise the new rules only through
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
| 2. Advisory and assessment | Exercise two independent investigators from registration through an advisory, explicit fresh run and complete publication. Use a real application caller to request a survey under controlled contracts. Append and retrieve `work-note`, `source-relevance` and `book-survey` reports through interruption. Apply classification, delivery, ancestry, citation and review checks. Verify blocked support, missing obligations, bounded repair and preserved independent effects. |
| 3. Status and renewal | Extend status and current bases across the full dependency graph, including empty values and inventories. Demonstrate confirmation and consumer renewal on the [trial chain](#worked-case). Have the application caller inspect routes, history, selections and costs. Validate cycles and changed eligibility. Review a small live trial and bounded capacity checks before the switch. |
| 4. Switch all supported contracts | Integrate Global and Local Book Survey, brief identity, independent focused work, map access and host-generated advisory support. Exercise placement notifications only in the fixture. Switch these together with Architectural Survey, functionality, state behavior, selected-content and follow-up investigations and mechanical production. Retire inconsistency reports, superseded supply, gates and relationship operations. Require the cross-contract evidence below. |
| 5. Integrated evaluation | Run the cross-cutting controls, substantive Book trials and independent assessments below. Reconcile documentation, fixtures and outstanding review findings. Report gaps and evidence for Plan 2. |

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
waits, structured answers with follow-ups, and [shared mechanical work](#method-map)
under the real policy grants. Mechanical checks use actual finding and
evaluation records. Run the existing regression suites, identify each
intentional change of contract and retain positive continuation cases.

Use the [contribution architecture](../docs/architecture/contributions.md)
and [Book architecture](../docs/architecture/book-organization.md) to
trace all paths, including scripted and hosted producers. Key changes are
concentrated in the following areas.

- [Attributes](../src/lib/contributions/attributes.ts), [ledger](../src/lib/contributions/ledger.ts)
  and [method authority](../src/lib/contributions/method-authority.ts)
  currently admit alternatives, separate registration from some
  production and lack maintainer checks. Cover establishment, replay,
  repair, pooled submissions, authorization, confirmation, withdrawal
  and immediate dispositions. Check advisory targets against deliveries
  and expose qualified [history](#advisory-history) across assessments.
  Keep delegated policy privileges narrow.
- [Item and investigram referents](../src/lib/contributions/model.ts)
  and [reverse discovery](../src/lib/contributions/production.ts) currently
  assume Entity identities. Extend submission, validation, storage,
  delivery and both scopes of reverse discovery. Keep Entity-specific
  checks in method authority
  and [native selection](../src/lib/contributions/native-selection.ts)
  confined to actual Entity references. Check both item and owner scope.
  Add keyword and schema checks, ordered append, history and bounded
  access for [Execution Reports](#execution-reports) in the investigator protocol
  and ledger. Include report traffic in existing budgets and traces.
  Remove `statement` from producer submissions, including the
  [hosted schema](../src/lib/investigation/openai/contribution-protocol.ts),
  and its withholding flag from [nested reports](../src/lib/contributions/nested.ts).
- [Production](../src/lib/contributions/production.ts), [acquisition](../src/lib/contributions/acquisition.ts),
  [discovery](../src/lib/contributions/discovery.ts) and [status](../src/lib/contributions/status.ts)
  need role-aware delivery and reproducible supporting paths. Today's
  traversal follows the entry's original owner. Preserve that provenance
  and follow the current assessment's basis for eligible supporting reads.
  Distinguish fixed material from requirements for maintained judgments
  per input in the [executor](../src/lib/application/executor.ts) and
  [dialog](../src/lib/contributions/dialog.ts). Preserve the exact stored
  question across executions. Retain
  [cause timing](../src/lib/contributions/association-causes.ts). Share
  graph work where useful while keeping the different inquiries about
  change, ancestry, responsibility and settlement independently testable.
- [Evaluation](../src/lib/contributions/evaluation.ts) and [nested requests](../src/lib/contributions/nested.ts)
  need preparation, rechecks and outcomes at each boundary. Use the same
  [ordered dispatch](../src/lib/contributions/dialog.ts#L776) and
  [nested admission checks](../src/lib/contributions/nested.ts#L100)
  for separate actions and [evaluation with an advisory](#evaluation-with-advice).
  Preserve budget checks between actions, shared attribution and truthful
  failure reasons.
  Exercise mandatory checks through explicit fresh, ordinary, direct and
  nested calls. Reuse of an earlier terminal failure cannot supply a
  missing assessment.
- [Answers](../src/lib/contributions/answers.ts), contract checks, retained
  support, presentation, application results, agent protocols and guidance
  must agree on answer cardinality, exact selection, partial delivery,
  confirmation, [captured basis and identity](#projection-identity),
  status and history. Today's [answer assembly](../src/lib/contributions/answer-support.ts)
  follows citations on original content and grounds. Resolve the selected
  assessment's attribution in delivery, inspection, answer assembly and
  [identity](../src/lib/contributions/support-identity.ts). Preserve
  qualification and provenance throughout cited support. Version affected
  methods and captured contracts. Remove the inconsistency report type,
  agent instructions, submission and validation paths, endpoint indexes,
  status and retrieval fields, assembly, identity and presentation logic.
  Update controlled providers, scripts,
  documentation and validation renderers. Preserve exact old captures
  without adding a persistent compatibility format.
- Reconcile [organizing operations](../src/lib/contributions/book-organizing.ts),
  [focused accounts](../src/lib/contributions/book-accounts.ts),
  [assessment checks](../src/lib/contributions/book-assessment.ts),
  [tools](../src/lib/contributions/book-tools.ts) and [map access](../src/lib/application/book.ts).
  Check direct clients as well as investigator access. Eliminate any
  caller that still infers authority or completion from map membership,
  supplied answers or the latest invocation.

<a id="validation"></a>
## 10. How to tell whether it works

### Controlled cases

Exercise public and internal integration paths, malformed submissions
and realistic delivery limits. Use the actual application contracts for
the behavior under test. Record exact identities, before and after status,
actual receipts, reasons and surviving changes. These are proposed tests,
not observations of REVISE.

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
| Operational failures | Cover every [failure point](#failure), including advice against already acquired support, successful publication followed by new work, pending context recursion, active caller refusal, completed sibling reuse, optional child failure and shared exhaustion. Distinguish cancellation, invalidation, provider failure and a missing capability. |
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
- **Answers.** Exercise [examination and decomposition](#attribute-assessment)
  through the application. Accept justified withdrawal to an empty answer
  in the former. Reject completion without the required designation in
  the latter and without a required diagram. Check inability, a report
  of no further findings and a historical return separately. Preserve
  earlier answers, grounds, exact selections and attempts.
- **Diagram requirements.** Exercise the [two promises](#diagram-requirements)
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
  when just one qualification changes. Compare [Projection identities](#projection-identity)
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
- **Citations and repair.** Exercise [content](../test/contribution-answers.test.ts)
  and [grounds](../test/contribution-modules.test.ts) citing local work.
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
  Check that [repair fallback](../src/lib/contributions/partial-retention.ts)
  cannot turn guidance or a missing receipt into eligible support.
- **Partial content and options.** Reach prose from a failed diagram
  through both item routes before and after an unrelated successful
  answer. Check literal reuse with independent support. Invoke an exact
  option, withdraw the offering answer and reuse an earlier item.
  Compare changes to the original producer's inputs with changes to a
  separately acquired supporting input. Repeat with a direct metadata read.

### Evidence and startup controls

- **Catalogue timing.** Adapt the [catalogue knowledge test](../test/publication-dependencies.test.ts)
  to the [K example](#catalogue-timing). In both runs B and C explicitly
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
  [Entity discovery](../test/contribution-exposure.test.ts).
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
  Repeat through the [dialog](../test/attribute-acquisition.test.ts)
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
- **Retained consumers.** Check each row of the [local work table](#local-work)
  against both entry causes and inquiry status. Repeat with direct and
  inherited routes for the same event. Confirming the source must leave
  the direct obligation. Verify that a substantive update to a running
  caller never refreshes a completed consumer by implication.
- **Before and after displacement.** Exercise [both orders](#displaced-support)
  for supersession and withdrawal. A completed reader that acquired the
  standing entry keeps its causes, including later applicable indirect
  changes. A historical reading neither clears them nor creates a new
  route. A first reading after displacement gives no supporting receipt
  through the entry or its grounds. Change inputs unique to each. Compare
  a separate acquisition of the current value and its grounds, including
  where the same explanation serves both roles. Check the [MODEL
  comparisons](../records/validation/information-model/derive-and-disclose.md#displacement-grounds)
  with these changed expectations.
- **Fixed subject and current assessment.** Compare the implications
  of a₀ and A's current assessment using a controlled investigation.
  Initially both inputs resolve to a₀. Check the distinct investigatory
  and evidential roles even on shared delivery. With an advisory against
  A pending, a₀ remains available as a fixed subject alone. The comparison
  blocks if its supporting input requires automatic settlement. After
  revision, verify that the comparison receives a₀ and a₁.
- **Additional context.** Extend the [application option case](../test/contribution-application.test.ts)
  and [fixed input controls](../test/attribute-acquisition.test.ts#L625).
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
- **Current references.** Adapt the [declared dependency](../test/association-dependencies.test.ts)
  and [answer membership](../test/contribution-answers.test.ts) cases.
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
  new publication. Exercise the remaining [bindings](#method-map) on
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
  [survey sequence](#survey-run) contrast the survey's guidance with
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
  and check the [indirect route](#status) independently. A preview alone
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
  For the [missing tag](#survey-run) refuse advice on the assessed brief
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
- **Advice about supporting evidence.** Run the [diagram example](#failure)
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
  [evaluation with an advisory](#evaluation-with-advice) against the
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
  Separately run the [composer route](#a-precise-gap-without-a-new-inquiry-per-need)
  for both needs. Check exact advice, dispositions and resulting organization.
- **Startup.** Check all [four contracts](#book-startup) with empty,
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
- **Producer reporting.** Adapt [attempt outcomes](../test/investigation-answer-outcomes.test.ts)
  and [nested reporting](../test/nested-investigations.test.ts). Check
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
  through these reads. In the [survey run](#survey-run) let the
  characterization independently advise the focus after relying on the
  definition. With its own support settled the survey can continue after
  the optional child's stop. Repeat with advice bundled with placement.
  Distinguish successful publication from failure to obtain settlement.
  Verify operational claims against exact accepted actions, with
  no ongoing dependency or inference from a proposed action.
- **Inspection and change.** Adapt [endpoint and tag discovery](../test/book-foundation.test.ts).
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
  before first assessment, a [real Architecture page](../records/validation/nested-investigations/application.md#a-real-page-and-an-independent-comparison)
  and a distinct composer that merely inspected the endpoint. Check first
  inbound discovery on repeat inspection independently of notification.

### NEST comparisons

Checked the [stored trace](../records/validation/nested-investigations/trace.json)
against the [event conventions](../records/validation/nested-investigations/method.md#what-the-trace-preserves)
and the two Session accounts. The calls, reads and establishment positions
below are recorded. The outcomes under REVISE are predictions for those
routes with other inputs held fixed.

| Recorded sequence | Expected effect of treating ordinary discovery as guidance |
| --- | --- |
| [Application](../records/validation/nested-investigations/application.md#which-earlier-judgments-were-affected) · Parent and child read the project account at calls 29 and 35. The child's Policy establishment at position 23 reached the new five-module account via the earlier account. | No stop at resumption 36 or refusal of either read at 38 from that catalogue route alone. The two reads reached one item. Check the separate breaker association change independently. |
| [Controls](../records/validation/nested-investigations/controls.md#where-later-warnings-came-from) · The organizer read the six-module account at 74. Retry, bulkhead and timeout added attributes at positions 26, 34 and 36. The breaker investigation read that account at 98. | No stop at 81 from the retry catalogue, and no refusal at 98 from those three catalogue additions alone. Isolate the fresh retry answer change and acquisitions of actual values. |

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

Adapt [NEST's cancellation case](../records/validation/nested-investigations/controls.md#disputed-items).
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
to investigators and [displayed inconsistency warnings](../test/contribution-answers.test.ts).
Check that other material qualifications, outstanding work and disclosure
of restricted omissions remain visible. Refuse
Book-to-Architecture advice through every route. A subjects-only fresh
request cannot carry the expected correction. Check what the investigator
actually recovered. Include two settled, incompatible accounts where
only a Book reader notices the conflict and fresh Architecture work
leaves it unresolved. Can a second authorized reader discover the contrary
account without an automatic warning? Check both a matching reverse lookup
and one that misses it. Record the loss of visibility without disclosing
restricted information.

Revisit [registration versus execution](../records/validation/nested-investigations/controls.md#where-later-warnings-came-from).
Reproduce the five mechanical additions where the fixture permits.
The route through a second standing answer is gone. Measure replacement
and subsequent change to the current account separately, with fixed
historical examination and [Book-only change](../records/validation/nested-investigations/controls.md#the-book-only-change)
as controls. Compare ordinary focus discovery with a supporting acquisition
of the registered focus inventory.
Count distinct events, routes, originating obligations, executions,
confirmations, revisions, qualifications changed and remaining work.
Do not demand the old warning count after changing the model.

<a id="live-book"></a>
### Live Book work and independent evaluation

Use a comparable captured project and the [NEST application sequence](../records/validation/nested-investigations/application.md)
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
reader and whether the [allowance](../steering/design-principles.md#agent-resource-budgets)
is adequate for representative work. A hundred tags in one family would
first prompt scrutiny of the organizing judgment. This sets no numerical
limit. Bring repeated inability to assess a useful family back for design
review. Preserve the full review requirement throughout the trial.

Compare with [separate initial assessments](../records/validation/initial-assessments/README.md),
[MODEL's crowded catalogue](../records/validation/information-model/crowded-startup.md)
and [NEST's overlapping source reads](../records/validation/nested-investigations/README.md#two-concerns-for-follow-up).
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
real failure and explicit sequence. Only if needed to isolate a REVISE
capability, inject a test-only substitute for that step. Record precisely
what it supplied. Never count a stub as evidence of orchestration or
substantive usefulness. Bring unresolved verification gaps to the human
for acceptance with evidence and a specific Plan 2 follow-up. Defects
in REVISE's own rules remain in scope.

### Questions to carry forward

- **Plan 2.** If confirmation involves substantial repeated work, assess
  whether a validated prior basis could be retained alongside the new
  execution's eligible acquisitions and specified dependencies. Compare
  the savings from avoiding redelivery with the cost of settlement,
  eligibility and citation checks against original receipts, active
  inquiry cycles and accumulating dependencies. Citations alone cannot
  reconstruct earlier support. REVISE requires fresh support throughout.
- **PAGE.** Decide production placement notifications and review the
  permissions for Book presentation against actual composition needs.
  Consider [inline navigation](../docs/backlog.md#inline-page-links)
  separately from identifying what a judgment includes by reference.
- **BOOK.** Can a surveyor deciding what to explore find prior coverage of
  cancellation across several local surveys without reading every answer?
  Revisit what the maintained answer should assess and whether organizing
  principles should remain guidance only for surveys. Evaluate discovery
  by registered inquiry, node and progress report, missed relevant work
  and duplication before choosing richer discovery. Coverage can be
  useful for discovery while remaining guidance for organizers.

<a id="governance"></a>
## 11. Changes to governing documents

Prepare the following together in a later planning package. Preserve
unaffected provisions and record the exact partial supersessions in
the decisions and their index. These are consequential changes requiring
human agreement. The current implementation is known to diverge in the
areas below. Record those gaps at adoption, link reconciliation to the
plan and keep capability claims limited to verified behavior through
the [single switch](#delivery). In particular, today's production paths
allow multiple concern entries and cross-inquiry publication, enforce
different receipt and delivery rules and lack assessment renewal. Tests
in isolated Sessions do not establish conformance for those paths.

| Governing destination | Required changes |
| --- | --- |
| [Application specification](../docs/app-specification.md) | Keep visible catalogues in initial Entity context as discovery guidance. Limit catalogue change dependencies to supporting acquisition. Generalize referent discovery, retire inconsistency reporting and expose survey progress separately from coverage. Revise Book organization and requests, structured explanations, answers and history, naming, map access, reassessment, settled updates, failures and costs. Account for blocked requests before execution and for resource use and settlement after successful publication. Preserve exact historical examination, qualified alternatives and application control of work. |
| [Core concepts](../docs/core-concepts.md) | Define [continued validity](#support) within the scope and detection limits of each evidence source. Distinguish inquiry responsibility, best-effort checks on Session inputs, invalidation and inventory recapture. Define cardinality, attribute assessments including empty values and set membership, answer selection, classification, [investigatory and evidential roles](#acquisition-roles), [accompanying guidance](#accompanying-guidance), assessment-specific citations, advisories, review targets, confirmation, current basis and renewal. Revise Investigram metadata and referents. Distinguish Execution Reports from execution records and nested request reports, and inquiry settlement from application resolution, entry standing, change and execution outcomes. |
| [Architectural constraints](../docs/architectural-constraints.md#investigator-access) | Replace mandatory supporting acquisition of subject and additional-context Entity catalogues with guidance. Retire inconsistency report requirements. Bind referent access and reverse discovery, report acceptance and history. Specify supporting inventories, delivery and citation checks, change sensitivity, settled refresh and authority for both advisory origins. Bind registration, method and Domain authority, atomic publication, eligibility, disclosure, timing, local and inherited work, history, Book ownership, nested checks and failure handling. |

**Decision changes by subject**

- **Identity, standing and authority.** Amend [attributes and entries](../docs/decisions/attributes-and-entries.md),
  [association organization](../docs/decisions/association-organization-and-exposure.md),
  [common contributions](../docs/decisions/common-analysis-contributions.md)
  and [lifecycle](../docs/decisions/investigation-lifecycle-and-outcomes.md)
  for exclusive maintenance, registration, competing successors,
  complete attribute assessments, at most one standing designation and
  a single final publication. Preserve [recognition coverage](../docs/decisions/dependency-recognition-coverage.md)
  under its own maintainer, distinct from dependency collections.
  Specify method findings on captured inputs, access after withdrawal
  of maintained uses and assessed empty answers for the [mapped
  inquiries](#method-map).
- **Answers and explanations.** Revise [qualified answers](../docs/decisions/qualified-answers-over-contributions.md)
  and [structured explanation](../docs/decisions/structured-architectural-explanation.md)
  for fresh work, contract-specific interpretations, permitted empty
  answers and [captured basis and status](#projection-identity).
  Distinguish the [conditional Lens and explicit diagram promise](#diagram-requirements)
  in capability descriptions, reuse and fulfillment. Preserve owner-specific
  follow-up identity. Revise [MODEL's additional input rule](../docs/decisions/attribute-acquisition.md#delivery-roles)
  per [contextual input](#assessment-selection). Fixed material always
  supplies guidance. Exclude startup prerequisites that depend on a
  specified entry retaining standing. Check maintained support separately even when both
  resolve to the same data. Preserve [attempt separation](../docs/decisions/investigation-attempts-and-answer-outcomes.md)
  and [exact presentation](../docs/decisions/exact-retained-answer-presentation.md),
  including after voluntary fresh failure.
- **Referents and disagreements.** Extend [discovery](../docs/decisions/association-organization-and-exposure.md#acquisition-baseline-context-and-discovery)
  and [selection](../docs/decisions/attribute-acquisition.md#selecting-values-and-history)
  to [all supported referent kinds](#referents). Define explicit
  inclusion by reference, including lists on owners and items. Preserve
  exact subjects and substantive references through confirmation.
  Separate target validation from assessing descriptions in prose. Retire
  [qualified inconsistency](../docs/decisions/association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
  and its obligations in [disputed claims](../docs/decisions/independent-architectural-authorship.md#disputed-claims),
  contribution metadata, status disclosure and qualified answers.
  Remove the automatic comparison notice for investigators and the
  unresolved inconsistency requirement from [visible qualification](../docs/decisions/qualified-answers-over-contributions.md#visible-qualification-and-historical-navigation).
  Preserve other material qualifications, disclosure of outstanding
  work and Domain restrictions. Specify exact and inclusive scopes for
  reverse discovery on demand.
- **Accompanying guidance.** Supersede the [supporting metadata provision](../docs/decisions/publication-dependencies.md#literal-data)
  and [ordinary supporting delivery](../docs/decisions/attribute-acquisition.md#delivery-roles)
  for [options and illustrations](../docs/decisions/structured-architectural-explanation.md#qualified-guidance-and-illustrations).
  Preserve their qualified records and functions, including invocation
  of retained options. Require guidance on every path, including fixed
  examination. Cover guidance from work without a published judgment.
  Distinguish original ownership from assessment-specific citations.
  Specify confirmation of reviewed attributions, explicit changes,
  fresh validation and [attribution on reuse](#projection-identity).
  Define [Execution Reports](#execution-reports) alongside the
  [execution lifecycle](../docs/decisions/investigation-lifecycle-and-outcomes.md#request-and-execution),
  with immutable appends, general work notes and source relevance notes,
  contract-defined extensions, validation by keyword, historical cutoffs
  and guidance-only discovery. Revise
  [producer and nested reporting](../docs/decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)
  to remove the producer's free statement while retaining inability,
  answer selection and qualified attempt history. Define [operational
  history](#operational-history) as guidance only across all investigations.
  Preserve bounded discovery, exact attribution and separate application
  access to current outcomes.
- **Inputs and status.** Extend [attribute acquisition](../docs/decisions/attribute-acquisition.md),
  [publication dependencies](../docs/decisions/publication-dependencies.md),
  [displacement grounds](../docs/decisions/displacement-grounds.md) and
  [declared dependencies](../docs/decisions/declared-association-dependencies.md)
  where still applicable. Replace automatic supporting catalogue acquisition
  and ordinary discovery dependencies with guidance and separate supporting
  inventory operations. Supersede the [catalogue restriction](../docs/decisions/attribute-acquisition.md#attribute-catalogue)
  on identifying maintainers. Define continuation, recapture and direct timing.
  Retire routes through standing alternatives, track standing in history
  inventories and add advisory and assessment causes. Specify current
  references, renewal, inquiry settlement and local work separately.
  Revise [selection by entry](../docs/decisions/attribute-acquisition.md#selecting-values-and-history)
  to resolve current judgments through their assessments. Preserve exact
  lookup. Supersede [support through displacement grounds](../docs/decisions/displacement-grounds.md#role-of-displacement-grounds).
  Reconcile [timing by route](../docs/decisions/publication-dependencies.md#timing-by-route),
  [current references](../docs/decisions/publication-dependencies.md#selection-and-change)
  and [answer membership](../docs/decisions/attributes-and-entries.md#inquiry-and-book-attributes).
  Require an entry to stand in the resulting state when selected as a
  current dependency or answer member. Preserve earlier selections and their
  timing and effects. Keep current assessment grounds, historical
  explanation and literal data distinct. Allow grounds shared between
  a concern and its entry. Confirm by reference. Separate inventory claims
  from assessment receipts and citation changes from changes to judgments.
- **Receipt and reasoning.** Supersede the relevant parts of the
  [prior acquisition policy](../docs/decisions/association-organization-and-exposure.md#acquisition-baseline-context-and-discovery)
  and [investigator constraints](../docs/architectural-constraints.md#investigator-access).
  Require the host to verify complete review receipts, including the
  attribution being confirmed, and check [cited sources](#citations)
  separately, including the same-assessment rule.
  Require independent evidence for current claims encountered in
  historical material. Receipt proves neither understanding nor adequate
  reasoning. Preserve independent evaluation of both.
- **Authorship and execution.** Reconcile [classifications and discovery](../docs/decisions/investigation-audience-and-domain.md),
  [independent authorship](../docs/decisions/independent-architectural-authorship.md),
  [nested evaluation](../docs/decisions/nested-evaluation-and-acquisition.md)
  and [shared budgets](../docs/decisions/shared-request-budgets-and-stopping.md).
  Keep Domain isolation and entity authority. Require acquisition of the
  [advisory target](#advisories). Preserve exact excerpt receipts and
  require complete membership for objections to collection completeness.
  Limit catalogue authority to unassessed attributes. Require actual
  delivery even after establishment. In [evaluation with an advisory](#evaluation-with-advice)
  require successful registration before evaluation and recheck support
  and budget between actions. Specify access to advisory history as guidance
  and preserve obligations until disposition. Specify contract-defined host events
  separately. Preserve immediate mechanical disposition. Distinguish
  independent registration and its immediate support check from advice
  accepted atomically with an assessment. Check settlement after both
  bundled advice and host-generated notices take effect.
  Replace permission to consume unsettled support and the remaining
  within-Book supply rules.
  Revise [changes while the caller waits](../docs/decisions/nested-evaluation-and-acquisition.md#changes)
  to check the caller at resumption and permit delivery of already
  settled replacements. Preserve the separation of reports and
  acquisitions. Extend [stopping and reuse](../docs/decisions/shared-request-budgets-and-stopping.md#stops)
  for unavailable automatic settlement and post-publication outcomes.
  Replace [early survey publication guidance](../docs/decisions/shared-request-budgets-and-stopping.md#dispatch)
  with final-only coverage. Budget for completion before requesting
  costly work. Preserve independently accepted effects if the survey stops.
- **Book.** Revise [establishment and acceptance](../docs/decisions/inquiry-establishment-and-answer-acceptance.md),
  [organizing investigations](../docs/decisions/book-organizing-investigations.md),
  [organizing authority](../docs/decisions/book-organizing-authority.md),
  [focused investigations](../docs/decisions/focused-book-organization.md)
  and [focused answer revision](../docs/decisions/focused-answer-revision-authority.md).
  Replace first-answer supply, survey gate, Page Situation identity,
  intermediate coverage and selected-arrangement checks. Define the
  enduring concern, revisable brief and host-derived answer selection.
  Retire targeted direct requests for both current and historical material
  from the [integration surface](../docs/decisions/book-map-and-qualified-access.md#integration-surface).
  Specify startup
  roles, guidance-only organizing principles for surveys, selective
  supporting acquisition by characterizations, host records for survey
  actions, typed progress listings at startup, maintained coverage and
  targeted advice about new organizing principles. Reconcile
  [Book map and access](../docs/decisions/book-map-and-qualified-access.md)
  and [relationship descriptions](../docs/decisions/book-relationship-descriptions.md)
  with endpoint ownership, guidance-only inspection and page-only map
  coverage. Supersede the [earlier discovery causes](../docs/decisions/book-map-and-qualified-access.md#reconsideration-across-relationships-and-tags)
  for endpoint and tag lookups. Specify Survey as a separate Book
  function. Keep production placement notification policy with PAGE.

Update architecture and capability references, agent instructions,
method versions and validation documentation with implementation.
Reconcile affected backlog entries at planning-package preparation.
Keep historical decisions and validation evidence intelligible on their
original terms. Leave steering changes to separate human direction.

<a id="review"></a>
## 12. Questions for independent review

The [discussion record](revise-planning.md) explains the departures from
the handoff. In particular, retain Domain isolation, register maintainers
at establishment, use one standing concern entry and enforce settled
support before automatic execution is available. Review the mechanism
and Book separately, then test their interaction against these questions.
Look for conflicting rules left by successive revisions, mechanisms
that can be combined or omitted, and work better left to Plan 2, BOOK
or PAGE. Distinguish contradictions in the model from details suitable
for drafting.

1. Can the [trial](#worked-case) identify and exercise each necessary
   step with existing authority? Challenge the fixed point, eligibility
   of renewed paths and equivalent treatment of empty and populated
   values. Check both orders of acquisition and displacement. Can any
   delivery path still create a supporting dependency on information
   whose continued validity nobody maintains?
2. Does the single-entry rule lose any independently meaningful judgment
   or exact historical selection? Can each result contract express the
   distinct grounds and limitations its users need? Trace a citation
   change through confirmation, consumer renewal, active delivery and
   Projection identity. Compare a maintained use with literal reuse of
   the same item. Does [referent discovery](#referents) preserve exact
   attribution and Domain isolation without creating dependencies?
   Check delivery of the prior citation and its source separately,
   [accompanying guidance](#accompanying-guidance),
   same-assessment citations and the boundary with grounds and current
   references. Check [fixed and maintained inputs](#assessment-selection)
   separately and together at startup, renewal and refresh.
3. Trace [advice by a survey and by a characterization](#survey-run) and an
   [already settled correction](#refresh). Can a caller continue after
   receiving changed evidence, and does a real loss of support stop the
   right execution at dispatch, resumption and final submission? Check
   ordinary reuse after recovery. Challenge the cost of missed
   discoveries and the distinction between previews and evidence. Identify
   any reliance on automatic settlement, hidden delegation or unsupported
   claims about coverage. Does the Book function matrix keep coverage
   reads from disabling a focus during a survey? Can each agent acquire
   the particular advisory target under its contract and Domain checks?
   Can it discover earlier dispositions and avoid needless repetition?
   Compare independent registration, bundled publication and host-generated
   events independently of PAGE policy. Can
   [Execution Reports](#execution-reports) preserve what was explored
   without requiring repeated work or implying current endorsement?
   Is the mechanism proportionate to the demonstrated need?
4. Do the [mechanical bindings](#method-map) cover the provider inventory
   without attributing an assessment to an unevaluated subject or charging
   for work twice? Challenge the two export policies and separate
   recognition coverage. Leave storage layout to implementation.
5. Are the milestones independently verifiable without a period of mixed
   authority? Will the early live trial catch confirmation problems
   before the switch? Will the integrated trials expose impractical
   review requirements for a growing family or a small one facing many
   objections? Identify remaining governance gaps
   or unjustified losses of capability before preparing the package.

Bring consequential changes to scope, authority, evidence rules or the
two-plan boundary back to the human after review and before drafting.
Production repertoire choices, automatic coordination and page composition
remain separate planning work.
