# Maintenance of attributes and answers

Status: in preparation
Decided: pending
Arising from: [Maintenance and revision of retained judgments](../plans/retained-judgments.md)
Scope: Registration, exclusive authority, assessed values, answer contracts and mechanical production
Supersedes:

- [Informands and definitions](attributes-and-entries.md#informands-and-definitions), establishment without a registered, contract-bound maintainer, by [Maintenance of attributes and answers](#maintenance).
- [Informands and definitions](attributes-and-entries.md#informands-and-definitions) and [Domain of an attribute](attributes-and-entries.md#domain-of-an-attribute), concurrent standing alternatives on one concern and their role in defining the reader's population, preserving the single Domain per attribute, by [Maintenance of attributes and answers](#one-entry).
- [Informands and definitions](attributes-and-entries.md#informands-and-definitions), treatment of an empty listing as the value before assessment, by [Maintenance of attributes and answers](#attribute-assessment).
- [Entries and declarations](attributes-and-entries.md#entries-and-declarations) and [Compatible amendment](attributes-and-entries.md#compatible-amendment), competing entries and successors for one concern and amendment authority across maintainers, by [Maintenance of attributes and answers](#one-entry).
- [Inquiry and book attributes](attributes-and-entries.md#inquiry-and-book-attributes), first-answer requirements, concurrent designations, current selection of historical members and the interpretation of an empty answers concern, by [Maintenance of attributes and answers](#attribute-assessment).
- [Method authority](attributes-and-entries.md#method-authority), the sufficiency of method authority alone for changing maintained uses, by [Maintenance of attributes and answers](#mechanical).
- [Inherited contract disposition](association-organization-and-exposure.md#inherited-contract-disposition) and [Properties, facets and derived status](association-organization-and-exposure.md#properties-facets-and-derived-status), equally standing alternatives on a single concern, preserving separate qualified interpretations, by [Maintenance of attributes and answers](#one-entry).
- [Qualified declarations and exact uses](association-organization-and-exposure.md#qualified-declarations-and-exact-uses) and [Result designation and historical selection](association-organization-and-exposure.md#result-designation-and-historical-selection), concurrent designations and authority to amend another inquiry's retained uses, by [Maintenance of attributes and answers](#one-entry).
- [Identified things and inquiry results](common-analysis-contributions.md#identified-things-and-inquiry-results), responsibility for inquiry results and registration independent of maintenance, by [Maintenance of attributes and answers](#maintenance).
- [Investigation and Inquiry](investigation-lifecycle-and-outcomes.md#identity), inquiry registration, focus identity and authority to supply answers for another inquiry, by [Maintenance of attributes and answers](#maintenance).
- [Application answers and captured bases](qualified-answers-over-contributions.md#application-answers-and-captured-bases) and [Lens answers and engine selection](qualified-answers-over-contributions.md#lens-answers-and-engine-selection), multiple standing answers and treating absence of a designation as the complete account of an empty value, by [Maintenance of attributes and answers](#attribute-assessment).
- [Answer identity and request reuse](qualified-answers-over-contributions.md#answer-identity-and-request-reuse), adding competing designations on a fresh run and returning all of them together, by [Maintenance of attributes and answers](#attribute-assessment).
- [Accumulate qualified accounts](structured-architectural-explanation.md#accumulate-qualified-accounts) and [Content and catalogue responsibilities](structured-architectural-explanation.md#content-and-catalogue-responsibilities), competing standing answers, exact selection of interpretations and cross-inquiry revision of retained content, by [Maintenance of attributes and answers](#data).
- [Bounded state-diagram capability](structured-architectural-explanation.md#bounded-state-diagram-capability) and [Validation and application scope](structured-architectural-explanation.md#validation-and-application-scope), the state-behavior Lens and explicit diagram fulfillment requirements, including interpretation-specific coverage, by [Maintenance of attributes and answers](#diagram-requirements).
- [Name lookup](attribute-acquisition.md#name-lookup), independently standing names for a single concern, by [Maintenance of attributes and answers](#data).
- [Publication and revision](independent-architectural-authorship.md#publication), same-Domain revision authority without exclusive maintenance, including establishment of competing entries on one concern, by [Maintenance of attributes and answers](#maintenance).
- [Inquiry identity and establishment](inquiry-establishment-and-answer-acceptance.md#inquiry-identity-and-establishment), first-answer establishment, focus identity, optional registration of a maintainer and authority to supply another inquiry, by [Maintenance of attributes and answers](#maintenance).
- [Architectural Survey](focused-book-organization.md#architectural-survey), deferral of responsibility for maintaining the Entity attributes established by Architectural Survey, by [Maintenance of attributes and answers](#maintenance).
- [Interim restriction](focused-answer-revision-authority.md#interim-restriction), the entire interim restriction on who can revise focused work, by [Maintenance of attributes and answers](#maintenance).

## Context

An investigator reading two standing answers cannot infer which use to
reconsider or who is responsible for it. In the earlier organizing workflow
the agent that supplied a judgment could differ from the inquiry expected
to revise it. Give each attribute a continuing maintainer from establishment.
A judgment can still describe several readings. The binding identifies who
must decide what to retain even when no entry stands.

<a id="maintenance"></a>
## Who maintains what

### Inquiries and registration

Keep the [Investigation and Inquiry distinction](investigation-lifecycle-and-outcomes.md#identity).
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
target](reassessment-advisories.md#advisories). Registration can return the definition and binding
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
Keep [compatible amendment](attributes-and-entries.md#compatible-amendment),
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
Keep per-member dispositions and [member versus set sensitivity](evidence-and-guidance.md#basis).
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

**Answers follow the same rule.** Check the [operation](../../src/lib/contributions/operations.ts)
as well as any specialized [result contract](../../src/lib/application/lenses.ts).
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
**Two diagram requirements.** Today the [`state-behavior` entry in `contributionLenses`](../../src/lib/application/lenses.ts)
uses the unconditional [`stateDiagramContractId`](../../src/lib/contributions/state-model.ts)
also offered by [`followUpInstructions`](../../src/lib/contributions/operations.ts).
Distinguish the two promises throughout the application.

- The Lens asks whether behavior depends on state. Give it a conditional
  requirement. A grounded explanation of statelessness is a populated
  answer in its own right. Require a drawable model with states for each
  affirmative interpretation in scope. Inability to establish either
  outcome is a shortfall.
- Keep a [supported explicit request](structured-architectural-explanation.md#bounded-state-diagram-capability)
  through a follow-up promising a diagram. Each interpretation in scope
  must supply a drawable model to fulfill that promise.

Carry the applicable requirement through capability descriptions, agent
instructions, request identity, reuse checks and assessment of the
selected answer.

Examination and decomposition both have a null `resultContract` today.
That alone permits no inference about emptiness. An inability report,
historical return or reused attempt alone establishes
no new assessment. Preserve [attempt reporting](investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning),
no answer yet, withdrawal of the last answer, an assessed empty answer
and earlier captured Projections as distinct observations. An absence of
current designations says nothing by itself about the existence of findings.

<a id="data"></a>
### Attribute and answer contracts

Start with the [current schemas](../../src/lib/contributions/attributes.ts)
and [method inventory](../../records/validation/information-model/establish-and-amend.md#method-inventory).

| Family | Mapping |
| --- | --- |
| Method concerns | Keep module, group and symbol identification, module export surface, composition and placement, group properties and per-module recognition coverage. Preserve anonymity, materialization, method and population. Coverage selects the ordered records attributable to the module together. |
| Method collections | Keep individual exports distinct from the surface. Preserve documentation associations, dependency relationships and occurrences, group containment, artifact placements and group documentation. Keep claim-subject analysis with its owner. |
| Dynamic Entity attributes | Define by meaning at establishment. An account or naming judgment may select several qualified items. Keep distinct recommendations, independently meaningful members and separate Domains discoverable. |
| Book attributes | Keep node and tag concerns and tag assignment collections. Replace shared relationship objects with [node-owned collections](book-organization-maintenance.md#relationships). Introduce the brief concern. |
| Answers | At most one designation for structured, explanatory, survey, focused and follow-up results. Preserve exact selection. Specify when each operation permits an [assessed empty value](#attribute-assessment) and apply the [Book changes](book-organization-maintenance.md#book). |

For [the information model’s naming example](attribute-acquisition.md#name-lookup),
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
[fulfillment check](../../src/lib/contributions/outcomes.ts) can accept any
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
analysis](../../src/lib/evidence-access.ts), including first evaluation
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
[controlled exports case](../../test/contribution-modules.test.ts) constructs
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
[access to that finding](qualified-answers-over-contributions.md#lens-answers-and-engine-selection)
even after withdrawal of an organizing use. Separately acquiring the
maintained use supplies its current assessment under ordinary change
and renewal rules.

For example, [the `dependents` query in `evidenceAccess`](../../src/lib/evidence-access.ts) selects
incoming relationships from a dependency pass. An empty selection
establishes only what that pass found within its limits. It creates no
inventory of current incoming relationships. The [`prepareDependencies` pass](../../src/lib/typescript/dependencies.ts)
can complete with unresolved requests. The [`dependencyCache` in `openTypeScriptProject`](../../src/lib/typescript/project.ts)
reuses that result in the Session. The [test of partial, stopped and failed dependency attempts](../../test/dependencies.test.ts)
simulates interruption. We have no example of repeating the same completed pass
in production and discovering a new edge.

<a id="method-map"></a>
#### Which mechanical inquiries share an evaluation?

Bind the [provider attributes](../../src/lib/contributions/attributes.ts)
as follows. Each row identifies a continuing inquiry per subject and
applicable method contract. Separate subjects have separate assessments.
The [module adapter](../../src/lib/contributions/modules.ts) delegates module
identification and the aggregate export surface to their respective
policies. The [native adapter](../../src/lib/contributions/native.ts) uses
the native finding policy for the other rows. Preserve the exact finding
producer and [policy checks](../../src/lib/contributions/method-authority.ts)
on every operation, including displacement.

| Subject and task | Maintained keys | Evaluation and limits |
| --- | --- | --- |
| Module identification | `name` | Module discovery. Retain explicit anonymity and separate navigation handle provenance. |
| Module export surface | `exports` | An exports outcome for this module. Preserve ordered claims, contexts, evaluation state and limitations. Only a full empty surface establishes no exports. |
| Individual module exports | `export` | Separate collection of [compiler claims](../../src/lib/typescript/expansions.ts) with roles, origins and routes. A documentation expansion can carry export claims without an aggregate exports outcome. |
| Symbol identification | `name` | One compiler symbol, including its declarations and roles, even if reached through several modules. |
| Module or symbol documentation | `documentation-association` | One inquiry for each actual subject covered by documentation analysis. Preserve assertion status. Finding a symbol while expanding exports alone establishes no documentation coverage. |
| Module composition | `module-composition` | The [syntax check](../../src/lib/typescript/composition.ts) maintains a positive re-exports-only finding where established. Distinguish completed inspection without a positive finding from incomplete inspection. Never infer the inverse from a missing entry. |
| Module dependencies | `dependency`, `dependency-occurrence` | One [dependency evaluation](../../src/lib/dependencies/evaluate.ts) can assess both collections for each examined project owner. Keep independent relationships and occurrences. |
| Module dependency recognition coverage | `dependency-coverage` | A separate concern per module and method. Preserve [ordered records](dependency-recognition-coverage.md#coverage-entry) attributable to the owner, including exclusions. An empty value adds no recognition guarantee. |
| Group identification | `name` | Captured repository region, including root anonymity. |
| Group layout | `group-containment`, `artifact-placement`, `group-documentation` | Direct collections for the containing group on the same repository capture. Documentation here describes a layout association. |
| Module placement | `module-placement` | [Organization analysis](../../src/lib/organization/evaluate.ts) on the captured layout and module evaluation. Preserve multiple, unplaced and limited outcomes. |
| Group properties | `group-properties` | Same organization pass, distinct group subject and population. Retain unknown module presence when incomplete placement prevents a conclusion. |

Export-alias documentation and [dependency organization](../../src/lib/dependencies/organization.ts)
have claim subjects. Keep them with their owners, as with unowned recognition
records. They create no additional Entity attribute.

Use the two dependency inquiries uniformly. In the [augmentation case](../../test/dependencies.test.ts)
the [provider](../../src/lib/typescript/dependencies.ts) identifies an external
owner in a project file but excludes that module from project analysis.
The [policy](../../src/lib/contributions/native.ts) can settle its `external-owner`
coverage record without assessing either dependency collection as empty.
The shared pass incurs one charge. An external owner with no attributable
record has no assessment merely from being known. An examined project
module with no requests can have assessed empty collections.

For example, a [shared module evaluation](../../src/lib/evaluation.ts) with
exports and documentation can serve both export inquiries and several
symbol inquiries. Attribute the provider pass once. Link each assessment
to the actual evaluation, covered subject, relevant records, inputs and
policy action. Distinguish new work from [provider reuse](../../src/lib/typescript/project.ts).
Sharing a pass confers no authority over another inquiry's entries.
Retaining an incidental claim does not by itself complete a collection
assessment. Require coverage of the subject and every binding and a
disposition for every review target. A cache hit or unchanged finding
can support an explicit assessment even without a new native publication.

## Transition and conformance

The ledger currently admits competing concern entries and supplied answers. It lacks complete assessments and registration with each binding. Mechanical policies need per-subject assessments even when sharing a provider pass. Follow the [implementation and verification sequence](../plans/retained-judgments.md#delivery). Until the supported contracts switch together, keep these changes confined to isolated trials and describe production behavior under the earlier contracts. Verify conformance before advertising the new behavior.
