# REVISE planning discussion — Maintenance and revision of retained judgments

Started 2026-12-22 on `codex/revise-planning` from main at `4db0157f`.

These are working conclusions for proposal preparation. They remain open
to review and carry no governing or implementation authority.

The starting material is in `notes/` on `codex/reconsider-planning` at
`fe8e2994`. Read `reconsider-revise-handoff.md`, §§15–17 of
`reconsider-proposal.md` and “Two plans after NEST” in
`reconsider-planning.md`. The combined proposal often describes both
plans within one rule. Departures from the handoff include keeping Book
material out of Architecture advisories, requiring settled support from
REVISE onward, [limiting each concern to one standing entry](#one-standing-entry)
and [restricting the evidential use of historical judgments](#historical-inputs).

<a id="status"></a>
## 1. What still needs attention?

**Planning conclusion.** Preserve MODEL's [timing by route](../docs/decisions/publication-dependencies.md#timing-by-route).
Derive one authoritative answer about an inquiry's outstanding work.
A change that predates acquisition can be disclosed to the reader without
becoming a subsequent change on the reader's new basis. The supporting
judgment can still need reassessment.

For example, F maintains X and Y. N relies on X. An advisory questioning
Y requires F to reassess its responsibility set. The advisory creates
no cause on X merely because F maintains both attributes. Nevertheless,
settling N's support requires settling F. Extending change propagation
would still leave this case to explain.

Derive the unsettled inquiries as the smallest set satisfying both rules.

1. Include every inquiry with an originating obligation, such as a missing
   assessment, an unmet result contract, an applicable change cause or an
   outstanding advisory.
2. Include every inquiry that depends on an unsettled inquiry through an
   applicable supporting dependency on its current basis.

This least fixed point gives cycles a straightforward interpretation.
If A and B depend on each other and have no outstanding obligations,
both are settled. An advisory to A makes both unsettled. Once A resolves
the advisory, both can settle if nothing else requires work. A derived
obligation must remain traceable to an outstanding origin. The two
inquiries cannot keep each other unsettled after the last origin disappears.

Show the origins and dependency routes so a caller can decide where to
begin. An unsettled consumer may never need to execute. Equivalent
confirmation of its source can renew the dependency and clear that route.
Preserve independent causes and the original delivery and publication
history. Downstream guidance addresses circular justification. Active
request checks address recursive execution. Neither determines this
fixed point. The distinction between status and change timing does not
require separate traversal implementations.

<a id="domain"></a>
## 2. What can an organizer communicate to Architecture?

**Planning conclusion.** Preserve [independent architectural authorship](../docs/decisions/independent-architectural-authorship.md#permissions)
and Domain isolation. Exclude Book-to-Architecture advisories, including
reference-only objections, before and after the first assessment. Keep
[NEST's response to disputed claims](../docs/decisions/independent-architectural-authorship.md#disputed-claims).
An organizer can qualify its Book use, record a Book inconsistency,
request fresh evaluation or select different subjects. The report remains
restricted and creates no reassessment cause.

The [false cancellation guarantee](../records/validation/nested-investigations/controls.md#disputed-items)
was a directed test of a dispute. Organizers can encounter contradictions
incidentally. Their main reason to request architectural investigation is
to fill gaps in the understanding needed to organize the book. Routine
verification of architectural findings would duplicate investigative work.

We considered checked references and allowing prose as guidance with
instructions to omit editorial context. References alone can fail to convey
a missing distinction, especially before an answer exists. Guidance rules
could exclude Book material from evidence and dependencies while still
exposing architectural investigators to editorial judgments. We chose to
retain the mechanical separation and investigate how well named questions
and subject selection express the need.

<a id="repertoire"></a>
## 3. Is Architectural Survey expressive enough?

**Planning conclusion.** Evaluate this in REVISE. Leave production
repertoire development to separate planning if the evidence warrants it.

[Architectural Survey](../src/lib/contributions/book-accounts.ts) already
examines one or more established Entities or the project together.
[NEST's five-module example](../records/validation/nested-investigations/application.md)
shows how the choice of subjects can elicit an account of interactions.
Record what the organizer wanted to learn, what it could ask, what it
actually acquired and which organizing choices the answer helped it make.

Keep the [evaluation and destination repertoires](../docs/decisions/nested-evaluation-and-acquisition.md#calling)
distinct. Organizers can acquire an account without placing it. An
[AccountNode](../docs/decisions/book-map-and-qualified-access.md#accountnodes-and-pagenodes)
situates an eligible account for future organizing work. A PageNode offers
a human-facing destination, potentially before evaluation. Agents can also
use eligible human-facing answers.

Trials may inject temporary investigations. Stubs can test selection,
routing and access. Assess substantive usefulness with real answers.
Try a few perspective choices such as cooperation, state or contrast if
needs recur. The [earlier trial repertoire](../scripts/book-organization/representative-repertoire.json)
provides examples. Another possible need is a joint explanation of exact
selections from different accounts. Whether perspectives affect inquiry
identity remains open.

Report findings for later planning, including possible overlap with
[INVEST](../steering/upcoming-work.md#invest). We have yet to establish
a need for a separate agent-facing repertoire or steering item.

<a id="settlement"></a>
## 4. What happens before automatic settlement is implemented?

**Planning conclusion.** REVISE derives outstanding work and supports
[explicitly sequenced validation trials](#trial-orchestration).
Plan 2 orchestrates settlement.
Apply the combined design's settlement requirements and failure semantics
in REVISE. Wherever automatic settlement would be necessary, handle its
failure with a distinguishable reason indicating that automatic settlement
is not yet implemented. Preserve actual failures such as communication
errors and budget stops with their own reasons.

This deliberately revises §15's allowance for [NEST's use of unsettled inputs](../docs/decisions/nested-evaluation-and-acquisition.md#changes).
No interim execution strategy is needed. REVISE can check retained
assessments, renew equivalent support, recapture inventories and
[deliver changed evidence that is already settled](#settled-refresh).
Plan 2 coordinates any further executions needed to settle support.

| When automatic settlement would be needed | Consequence of its failure |
| --- | --- |
| Required startup support | Report the blocked prerequisite before opening the execution. |
| Optional on-demand acquisition | Explain unavailability. The agent can continue on other evidence. The failed request establishes neither exposure nor absence. |
| Already delivered support cannot be refreshed from settled information | Stop the affected execution, even if the caller's own advisory triggered the need for further work. Preserve the accepted advisory. |
| Dependency introduced only by a proposed output | Allow bounded repair before acceptance. Existing support obligations remain in force. |
| Further work required after publication | Preserve the accepted assessment and successful Inquiry Execution. Report the settlement failure and remaining work separately in the Request Evaluation Outcome. |

Preserve permitted retained inspection, guidance and fixed examination.
A request to settle guidance is a separate operation. An unassessed
attribute with no standing entries supplies no assessed judgment of absence.

**Manual trial.** An architectural account A supports focus F's tag
definition, which supports characterization N. After a change K affects A,
explicitly reassess A and inspect F, then N. Equivalent confirmation can
avoid either or both later executions. Compare a revision and a separate
advisory on a consumer.

In reverse order, F's attempt to acquire unsettled A as support fails.
The earlier example where F confirms on that input explains the distinction
between known changes and remaining work, but is no longer an expected
successful REVISE execution. If a REVISE capability cannot otherwise be
exercised, consider a settlement substitute injected only for that test.
Identify what the substitute supplied and what remains to verify in Plan 2.

<a id="mechanical-maintenance"></a>
## Mechanical maintenance and registration

**Planning conclusion.** Identifying an inquiry as an attribute's maintainer
constitutes registration. Establish the attribute and register or reuse
its maintaining inquiry atomically. This revises the option in §3 of the
combined proposal to defer registration after identifying the maintainer.

For example, establishing a book node registers its Node Characterization.
Establishing an organizing brief attribute registers its Organizing Focus.
Establishing a module registers the mechanical inquiries responsible for
its applicable predefined attributes. Several attributes can share one
maintainer. An inquiry maintains its own answers attribute.

Registration makes the inquiry discoverable and addressable, including
for advisories. A new registration affects the applicable registered-inquiry
inventories at establishment. Neither reusing an inquiry for another binding
nor inspecting a binding introduces a second registration. Large populations
may warrant compact or lazy storage. The observable result must be the same
as registration at establishment. Test discovery and change tracking before
anyone looks up the individual inquiry, including rollback on rejected
establishment.

**Registration alone leaves an inquiry unassessed.** A mechanical inquiry
remains unassessed until its method actually assesses its subject under
the applicable contract. The method can immediately reject an advisory
and explain its limits even before that first assessment. This disposition
does not establish a finding or complete an assessment.

### Individual inquiries backed by a bulk operation

[Mechanical production can currently lack a registered inquiry](../docs/decisions/investigation-lifecycle-and-outcomes.md#mapping).
[Predefined provider attributes](../src/lib/contributions/attributes.ts)
can exist before evaluation. The working direction is to keep one kind
of maintainer across mechanical and agentic work. Individual mechanical
inquiries can share a bulk computation. This avoids a separate maintenance
model for authorized methods while preserving method authority and the
separate attribution of findings and organizing policy.

For example, one dependency analysis might examine many modules. Each
module's inquiry can account for the assessment of that module, including
work completed before any individual request. Preserve the actual shared
work, cost and provenance. A successful batch alone cannot establish
coverage for each subject. Distinguish a completed assessment with an
empty value from partial coverage, failure and a subject outside the
evaluated scope. Use the method's scope and outcome to interpret emptiness.
See [dependency recognition coverage](../docs/decisions/dependency-recognition-coverage.md#coverage-entry),
[native policies](../src/lib/contributions/native.ts) and
[module export findings](../src/lib/contributions/modules.ts).

The initial example grouped module dependencies, occurrences and
recognition coverage together. [Checking the actual populations](#dependency-coverage)
led us to separate coverage.

<a id="local-survey"></a>
## Local Book Survey

**Planning conclusion.** Identify a continuing Local Book Survey by its
PageNode or AccountNode alone. It assesses and develops the organization
around that node, even before the underlying inquiry has an answer.
Neither a particular need nor a selection of answer material enters its
identity. This deliberately gives up Page Situation's independently
executable questions about situating historical selections. See the
RECONSIDER discussion at `reconsider-planning.md` line 6541.

Keep precision in the advisory. For example, a page's answer covers
concurrency and failure recovery. The composer can identify the exact
recovery material that lacks context when advising Node Characterization.
The characterization can advise the node's Local Book Survey, carrying
those references through where permitted. The survey considers the gap
alongside the rest of the node's coverage. Each recipient must acquire
its own eligible support. A reference in guidance grants no access and
establishes no evidential dependency.

If a later designation drops the recovery material, the earlier designation,
its exact members, the advisory, its disposition and the survey's execution
remain inspectable under the access rules. An advisory can identify already
displaced material too. Omission from a new answer does not withdraw the
member's separate uses. Historical analysis of the organization, if needed,
would be a different investigation.

<a id="one-standing-entry"></a>
## One standing entry per concern

**Decision for REVISE planning.** A concern attribute has at most one
standing entry. This reverses the handoff's instruction to preserve
multiple standing alternatives. An inquiry's answers attribute is a
concern. Its standing designation can select many exact entries and items.
Collections retain multiple independently revisable standing entries.
A result or establishment contract can still require a value.

Exclusive maintenance makes one inquiry responsible for what it judges
warranted about the concern, including disagreement and uncertainty.
Exclusivity alone would not force this limit. We choose it because we
have found uses for several interpretations but no requirement to maintain
their *standing* independently as competing resolutions of one question.
The [foundation's comparison requirement](../foundation/product-design.md)
still applies to qualified accounts, including competing hypotheticals.

**Cost.** Changing one interpretation revises the containing judgment.
For example, an answer selects A and B. Dropping B requires superseding
the designation, even if A remains exactly as before. A reader relying
on the answer is affected even if it saw only A. A reader relying
independently on collection member A has no such route through the
designation alone. Check other actual dependencies and [the maintainer's
settlement](#status) separately. Use a collection when A and B have
independent lives. Use separate concerns for different questions or
methods. A new key for every attempt would defeat continuing maintenance.

### Revision and confirmation

- Check the whole proposed publication against the retained state at
  acceptance, per informand and key, including pooled producers, local
  definitions and supplied initial answers. Reject two initial entries,
  an additional entry alongside a standing one, or two competing successors,
  independently of submission order. Publication recency confers no priority.
- Replace a standing judgment by explicitly superseding that exact entry
  with grounds. Withdrawal leaves the concern empty. Never choose a winner
  by processing order, implicitly displace an entry, or restore an older
  one. Re-adoption needs a new authorized use. Preserve historical targets
  and links. Naming only a displaced predecessor cannot replace or stand
  alongside its current successor. Check compatibility, occupancy and
  authority at both ends of a move between dynamic concerns. Use advisories
  across maintenance boundaries.
- Retain explicit dispositions for all standing review targets. Confirm
  only unchanged qualified information, including exact selection, grouping,
  grounds and qualifications. Revalidate citations on the fresh basis.
  A changed limitation on just B requires revision. Confirmation can renew
  eligible dependencies without changing the designation. A new designation
  cannot inherit that renewal merely by reusing some members.
- Keep MODEL's concern-wide sensitivity and timing. A supporting read of
  part of a concern depends on the concern, including causes reaching its
  standing entry. Preserve first additions to assessed empty values,
  replacement, withdrawal and applicable catalogue changes. Retire the
  route through a *different standing entry on the same concern*. Omitted
  content does not enter actual delivery history or become evidence.
  Preserve collection member versus set sensitivity and the distinction
  between a change cause and outstanding supporting work.
- Keep exact access within the Session to each displaced entry, designation,
  ordered membership graph, item, component, owner, grounds, qualification,
  basis and displacement history. Retain earlier captures and their status
  as captured. Replacing a member never rewrites a selection. Withdrawing
  an answer leaves the standing of its members unchanged. An execution report can still
  identify historical material without making it current or confirming it.
  Distinguish no answer yet, no remaining answer, a failed attempt and
  an assessed empty value where the contract permits it.

<a id="attribute-mapping"></a>
### Mapping against current contracts

Checked the [schemas](../src/lib/contributions/attributes.ts),
[acceptance checks](../src/lib/contributions/ledger.ts),
[method inventory](../records/validation/information-model/establish-and-amend.md#method-inventory)
and [operation catalogue](../src/lib/contributions/operations.ts). No
existing predefined concern needs conversion to a collection solely to
accommodate the limit. The relationship change below already belongs to
the Book redesign.

| Area | Classification and consequences |
| --- | --- |
| Mechanical Entity concerns | Keep module, group and symbol identification, module export surface, composition, placement, group properties and dependency recognition coverage as concerns on their respective subjects. Preserve explicit anonymity, evaluation scope, limitations and population. Absence of a positive composition finding proves no inverse. Coverage selects the module's ordered exclusions together under one method. Preserve unattributed records at the evaluation. |
| Mechanical collections | Keep individual exports, module and symbol documentation associations, module dependencies and occurrences, group containment, artifact placements and group documentation independent. Dependency organization findings on claim subjects need no new Entity entry. |
| Dynamic Entity attributes | Choose by the question at establishment. One architectural account, naming judgment or recommendation can have several qualified parts. Independently maintained associations can form a collection. Preserve separate Domain and method keys even with identical labels. Keep accounts discoverable from relevant Entities independently of answer or map placement. |
| PageNode and AccountNode | Description and map label remain separate concerns. Tag assignments remain a collection. Node Characterization maintains each. Preserve alternative wording within a qualified label judgment where needed. |
| Tag and Organizing Focus | Keep definition including name and description, and map label, as separate concerns on the tag. Keep atomic tag creation with its definition. Assignments and perspectives retain exact definition references. A new definition requires reassessing those uses. The focus's separate brief concern has one current formulation, possibly qualified. Its answer selects that exact brief. A materially different question needs another focus. |
| Book relationships | Replace the current relationship object's assertion, description and label concerns with each node's relationships collection as already planned. Each entry carries the whole connection, including any description and labels. Keep parallel connections and independent endpoint judgments. Changing the wording revises that entry. |
| Book answers | Global and Local Book Surveys each maintain one coverage judgment per inquiry. Preserve prior explorations and limitations across runs. Node Characterization and Organizing Focus explain their judgments without duplicating the host's inventory. Adapt today's one focused account item plus exact eligible map uses, embedded brief, and arrangement coverage checks. Keep explicit dispositions for maintained entries even when omitted from the answer. Test Page Composition through its fixture. |
| Architectural and follow-up answers | Preserve multiple findings in Architectural Survey, functionality, clarification, decomposition, examination, state behavior and examination of exact content. Keep separately selectable aspects, follow-ups and illustration inputs. Apply the actual result contract, including when no specialized form is required. A fresh execution can extend an account by explicitly revising its designation and reusing unchanged members. |

**Names and typed data.** In [MODEL's example](../docs/decisions/attribute-acquisition.md#name-lookup),
keep “Circuit Breaker” and “Recovery Controller” as two structured items
in one architectural naming entry. Keep the method's `breaker` and the
operations name “Request Guard” on their own keys. The index already
examines each selected item. Retain exact item matches, origins, ambiguity,
qualifications and historical lookup after a name is dropped. Dynamic
`itemType` currently restricts an entry to one item. Use a group where
permitted or extend the typed contract for a qualified group. Never bury
searchable names in prose or change a retained definition in place.

**Distinct grounds.** [Items](../src/lib/contributions/model.ts) can carry
qualification, evidence and support. The declaration has one set of grounds
and one qualification for its use. An undifferentiated list cannot always
say which rationale, caveat, citations and illustration go with which
interpretation. Reuse exact qualified entries where appropriate. Where
those are insufficient, provide explicit grouping and attributable grounds
within the entry data. Preserve exact selection and bounded disclosure of
each part without giving it separate standing. Check single-item Book
descriptions and [account fields](../src/lib/contributions/book-accounts.ts)
especially. Parallel lists of alternatives and grounds do not establish
their correspondence.

<a id="interpretations"></a>
### Contract risk — competing interpretations and diagrams

The [diagram decision](../docs/decisions/structured-architectural-explanation.md#bounded-state-diagram-capability)
checks every alternative in scope. Today [fulfillment](../src/lib/contributions/outcomes.ts)
checks each designation separately and accepts a required content type
when *any* selected item of that type satisfies the requirement.
[Presentation](../scripts/structured-accounts/support/answers.ts) already
draws several models in one answer. It groups qualifications and reports
diagram availability by designation.

Consider two submissions with the same item types. In the first, a model
and prose together explain one interpretation. In the second, the prose
advances a competing interpretation for which there is no model. Simply
combining the items lets the first model fulfill the diagram requirement
in both cases. Requiring a diagram for every item would reject ordinary
explanatory prose.

**Planning conclusion.** Let the answer's data contract distinguish
interpretations explicitly where meaning, qualification, grounds or
fulfillment depend on that distinction. Leave general grouping across
concern attributes out of REVISE unless another contract demonstrates
a need. Check each interpretation within the requested scope, including
through nested selections. Shared material can be referenced precisely. Preserve
which model, rationale, support, limitations and follow-ups belong together
in exact and bounded presentation. A group is part of the designation,
with no separate standing, maintainer or confirmation.

Test both submissions above, two drawable interpretations with different
grounds, several complementary models in one interpretation, and reuse
of an unchanged model after revising the other interpretation. Under a
diagram requirement, repair a deficient proposed answer or apply existing
terminal shortfall rules. Without that requirement, retain both readings
and disclose actual diagram availability. Distinguish rendering failure
from missing content. See the [current mixed cases](../test/contribution-answers.test.ts).
Check the same risk for other required account aspects. Do not infer
interpretations from item count or require grouping for ordinary lists.

<a id="method-bases"></a>
### Mechanical findings and the maintained account

**Planning conclusion.** Retaining a finding records what an evaluation
established. Completing the maintaining inquiry's assessment requires
adequate support for the judgment it maintains. The two can come apart.

**Controlled example.** A full evaluation establishes exports A, B and C.
A later partial evaluation of the same scope establishes only A. Retain
both findings with their limitations and [method-specific access](../src/lib/exports/content.ts).
The [entry rules](../docs/decisions/attributes-and-entries.md#entries-and-declarations)
allow a finding to remain accessible without a standing use.

Leave the full account standing if its basis remains valid. Ordinary
confirmation rules apply. A alone supplies no fresh support for B or C.
Recording that attempt leaves any outstanding reassessment obligation
unresolved and renews no dependencies. A partial finding on a changed
basis could warrant revision or withdrawal.

REVISE needs no separate mechanical confirmation rule,
no mechanism for ranking or choosing findings by completeness, and no
provision for combining multiple evaluation bases in one entry.

**How realistic is this example?** The [controlled comparison](../test/contribution-modules.test.ts)
takes a real export expansion, keeps one claim, sets materialization to
partial and supplies that constructed outcome to the evaluation recorder.
It exercises the real [adapter](../src/lib/contributions/modules.ts), which
adds a use for each distinct basis, and a controlled revision grant.
It demonstrates an assumption in the publication path. It supplies no
evidence of declining compiler coverage on the same basis.

The current [TypeScript provider](../src/lib/typescript/project.ts) reuses
completed expansion batches within a Session. A different request mix or
a retry of a batch containing partial results can revisit the module.
[Export partiality](../src/lib/typescript/expansions.ts) comes from specific
issues such as unresolved re-exports or conflicting wildcard origins. These
also qualify the module's expansion context. Changing those limitations
under the same context identity would fail the [immutable store check](../src/lib/memory-store.ts).
There is no ordinary path here from full to partial exports for the same
module on unchanged inputs. Full module discovery can coexist with
[partial exports](../test/expansions.test.ts). [Additional input acquisition](../test/session-inputs.test.ts)
can permit a retry of partial work. Neither case demonstrates that transition.

Keep the full-to-partial case as a controlled check of the distinction
between retention and confirmation. Start with an outstanding obligation,
verify that the partial attempt leaves it unresolved, then establish
sufficient support and verify renewal. Also check genuine partial exports,
equivalent recomputation after withdrawal and per-subject outcomes in bulk
work. Preserve [method authority](../src/lib/contributions/method-authority.ts)
for new and displaced uses.

<a id="decision-impact"></a>
### Governing changes and validation to carry forward

At drafting, map the affected provisions in the [application specification](../docs/app-specification.md),
[core concepts](../docs/core-concepts.md) and [architectural constraints](../docs/architectural-constraints.md)
to accepted decisions through the normal review process. In particular
revise the meanings of concern, value, designation and standing, current
Lens selection, sensitivity, tag dependencies and Book results. Preserve
comparison across accounts, methods and modalities.

| Decision provisions to supersede or qualify | Scope of change |
| --- | --- |
| [Attributes and entries](../docs/decisions/attributes-and-entries.md), [association organization](../docs/decisions/association-organization-and-exposure.md), [investigation lifecycle](../docs/decisions/investigation-lifecycle-and-outcomes.md#identity) | Concern cardinality, competing successors, historical targets and multiple simultaneous designations. Retain exact uses and explicit amendment. |
| [Qualified answers](../docs/decisions/qualified-answers-over-contributions.md), [nested evaluation](../docs/decisions/nested-evaluation-and-acquisition.md#reuse), [structured explanation](../docs/decisions/structured-architectural-explanation.md) | Current selection, additive fresh work, reuse, interpretation scope and fulfillment. Keep reports, selection and exact presentation distinct. |
| [Attribute acquisition](../docs/decisions/attribute-acquisition.md), [publication dependencies](../docs/decisions/publication-dependencies.md), [displacement grounds](../docs/decisions/displacement-grounds.md), [independent authorship](../docs/decisions/independent-architectural-authorship.md) | Replace alternative-based lookup, change routes and examples. Preserve displacement delivery roles, restricted disclosure and Domain isolation. The earlier [declared dependency](../docs/decisions/declared-association-dependencies.md) exception for tag alternatives is already superseded. |
| [Book map](../docs/decisions/book-map-and-qualified-access.md), [organizing investigations](../docs/decisions/book-organizing-investigations.md), [focused work](../docs/decisions/focused-book-organization.md), [relationship descriptions](../docs/decisions/book-relationship-descriptions.md) | Complementary standing coverage answers, Page Situation selections, competing briefs, arrangement membership, map results and the separate relationship object. Coordinate with the wider authority changes. |

Keep [contract-conforming acceptance](../docs/decisions/inquiry-establishment-and-answer-acceptance.md),
[attempt separation](../docs/decisions/investigation-attempts-and-answer-outcomes.md),
[exact presentation](../docs/decisions/exact-retained-answer-presentation.md)
and [coverage grouping](../docs/decisions/dependency-recognition-coverage.md)
as checks on the changes. Review affected method versions, request and
Projection identity, hosted schemas, guidance, inspection, continuation,
scripted producers and live trials together. A limit on current selection
does not justify truncating history, execution reports or member lists.

Replace the combined proposal's examples and acceptance cases that require
two standing concern entries, including unread alternatives, renewal,
mixed guidance and evidence, and alternative tag definitions. Exercise
omitted parts of one entry, separate concerns with the same maintainer,
a selected collection member versus its set, and independent guidance
without inventing a second entry. Include rejected pooled and stale
revisions, exact historical follow-ups after withdrawal and re-adoption,
and a failed fresh run preserving the earlier standing answer.

In [NEST's dispute and propagation controls](../records/validation/nested-investigations/controls.md),
explicitly supersede the erroneous answer. Compare the displaced claim
and current correction by exact item, retaining Book restrictions and
the inert report. The five additions reaching a reader via a second
standing answer can no longer be reproduced on that route. Measure the
replacement and subsequent changes to the current account separately,
with a fixed historical examination as a control. Preserve the earlier
validation as evidence of the old behavior.

<a id="proposal-review"></a>
## Independent proposal review

Working conclusions on the [proposal](revise-proposal.md). The numbered
findings below refer to the first review at `1b61543f`. See also the
[second](#settled-refresh) and [third](#third-review) rounds.

### 2. When a caller questions its own support

Keep the [settlement failure rule](#settlement). If an accepted advisory
leaves previously delivered support unsettled and refreshing it requires
automatic settlement, stop the execution with the specific reason. Keep
the advisory and independent accepted work. The survey loses its unpublished
coverage. Authority to request a fresh assessment does not suspend the check.

Test both orders. A survey that knows a focus by identity can advise it,
explicitly request reassessment if authorized, acquire the settled definition
and finish in one run. When it relies on that definition first and its
advice triggers the stop, reassess the focus manually and start a new survey.
Check confirmation and revision, including effects on earlier consumers.
The earlier decision to register advice from a mixed submission before
accepting the assessment is [superseded](#bundled-advisories).

<a id="catalogue-discovery"></a>
### 3. Discovering attributes and relying on a catalogue

Use **guidance** for ordinary attribute discovery. This includes the
catalogue supplied for a subject Entity or additional Entity context,
an on-demand discovery request and continuation through the last page.
Keep visibility, capture, delivery and coverage records. Continuing a
listing preserves its role. Delivery at startup and explicit request are
both independent of evidential role.

| Use of Policy information | Supporting dependency |
| --- | --- |
| Browse definitions to choose a line of inquiry | None from browsing, even if the catalogue is empty. |
| Acquire a cancellation account as evidence | The selected value under its ordinary acquisition rules. |
| Establish that no matching attribute is defined in the visible scope | A distinct supporting acquisition of the catalogue with sufficient coverage of that scope. |

A complete list of definitions alone cannot establish that no relevant
account exists among the values. A request for all visible standing values
still depends on the catalogue and the values. Never promote earlier
guidance retroactively. Preserve ordinary change sensitivity over the
whole requested scope of a supporting inventory, including first matches.

This revises [MODEL's deliberate baseline](../docs/decisions/attribute-acquisition.md#attribute-catalogue).
An investigator may miss a useful new attribute just as it can miss a
changed value it chose never to acquire. An authorized investigator can
draw attention to a relevant finding by advisory. Accept the remaining
risk. Keep one rule for applicable supporting causes and settlement.

Revisit [NEST's Policy addition](../records/validation/nested-investigations/application.md#which-earlier-judgments-were-affected)
and [bulkhead and timeout additions](../records/validation/nested-investigations/controls.md#where-later-warnings-came-from).
Compare ordinary discovery with supporting catalogue acquisition. Trace
the waiting parent's access, later consumers, refusals and stops. Isolate
independent changes such as the breaker association. In the proposal's
indirect change example, specify which inquiries relied on catalogue
membership as evidence.

<a id="book-startup"></a>
### 4. Book startup and selective discovery

Revise the [startup roles](../docs/decisions/attribute-acquisition.md#delivery-roles)
and [shared organizing guidance](../docs/decisions/book-organizing-investigations.md#shared-guidance-and-startup-context).
Keep task identity, instructions, permissions and bounds. For every
investigation supply the inventory of its responsibilities, including
empty values, applicable causes, outstanding advisories and all standing
review targets. Supply the previous assessment and explanation when
present. This is required review material delivered as guidance. Prioritize
implicated entries, disclose omissions and require complete examination of
each target before publication. Make earlier bases, relevance notes and
displaced history available on demand. An initial assessment can have
advisories without previous targets.

| Investigation | Required identity and scope | Additional startup material |
| --- | --- | --- |
| Global Book Survey | Configured project | Retain bounded mechanical project orientation as support for structural facts within its coverage. Supply vocabulary and registered focuses as guidance. Earlier coverage belongs to the survey's own review. |
| Local Book Survey | PageNode or AccountNode and represented inquiry | Supply bounded local placements, including incoming and outgoing links, vocabulary, registered focuses and available global coverage as guidance. Advisories can identify exact answer material. Neither a stated need nor a fixed selection defines this survey. |
| Organizing Focus | Brief attribute, fixed question and scope | Review its own brief, answer, tag definitions and labels through the maintenance bindings. A new focus can start before its first brief value or answer. Acquire wider context on demand. |
| Node Characterization | PageNode or AccountNode and represented inquiry | Supply tag families and fixed focus descriptions as guidance. Review its own description, label, assignments and relationships through its bindings. Acquire eligible principles and definitions separately as evidence. |

No other Book judgment is a mandatory startup prerequisite for these
four investigations. The additional guidance is bounded and optional.
Local work can start while Global Book Survey is active. A node can be
characterized before its represented inquiry has an answer. Test both
paths and startup with an unsettled focus. Keep qualifications and status
visible. Missing or omitted material establishes no absence.

#### Discovery and substantive previews

Extend the [catalogue distinction](#catalogue-discovery) to registered
inquiries, nodes, tags, tag families and tags within a family. Ordinary
discovery guides exploration. A judgment relying on membership, coverage
or another property of an inventory requires supporting acquisition of
that inventory and adequate coverage. Preserve the distinction between
membership and the meaning of each listed judgment.

The surveys' vocabulary preview can include qualified definitions as
guidance. Continuation preserves that role. Applying a tag requires
acquiring its exact eligible definition as evidence. The contract fixes
these roles. An investigator cannot elect guidance for arbitrary sources,
disavow exposure or promote a preview retrospectively. Check actual use
in validation, including a claim supported only by a preview.

#### What warrants reconsidering a tag selection?

Assess the node's complete selection, including a justified empty one.
Choosing the assignments warranted by the evidence does not require
exhaustive exploration. Claiming that no other available tag applies
requires sufficient evidence about the vocabulary and its meaning.

For example, Retry acquires the Failure Recovery principle and selected
definitions. A change to an acquired principle matters even if Retry
decided against exploring that family. A new Resource Consumption family
creates no obligation through ordinary discovery. It does affect a
supporting acquisition of the family inventory. Likewise a new tag in
an existing family affects consumers relying on that family's membership.
Test each route separately, holding other inputs constant.

Accept that a relevant new principle can be missed. Instruct focuses and
surveys developing a new principle, refining one substantively or adding
tags to consider which existing nodes might benefit and advise their
characterizations. A concern about an omitted tag can target the assignment
collection even when empty. Each recipient decides on its own evidence.
This calls for judgment about affected nodes without requiring a scan or
automatic reassessment of the entire book.

<a id="settled-refresh"></a>
## Second review — Refreshing settled support

Reviewed at `5652c5b9`. The original handoff left host-driven refresh
to Plan 2. We brought [delivery of already settled changes](revise-proposal.md#refresh)
forward because the assessment needed to settle the source has already
happened. Stopping the caller here would lose work without resolving
any outstanding obligation.

For example, an organizer acquires an architectural account and explicitly
requests a fresh investigation. If the investigator confirms the account
and the support remains equivalent and eligible, renew the dependency.
If the account changes and settles, retain the first receipt, deliver
the change as a linked supporting acquisition and require reconsideration
before publication. Check every affected input. A caller that still needs
automatic settlement stops. This includes the earlier case of advising a
focus whose judgments it relies on before the focus can reassess.

Use a refreshed vocabulary preview when a survey needs only to see what
the focus did. The characterization acquires its own evidence. For an
already completed consumer, revision of its input creates local work.
Keep causes inherited through another inquiry's current basis distinct.
Record shared provider work once while preserving the [separate maintenance
bindings](revise-proposal.md#method-map), including distinct policies for
the aggregate export surface and individual export claims.

<a id="third-review"></a>
## Third review — Withdrawal and displaced evidence

Reviewed at `e36ef78a`. Two cases clarify who can continue or settle.

- **Withdrawal.** A settled assessment of an empty concern can answer
  a request for its current value, just as an assessed empty collection
  can answer a request for the set. Where the input contract permits
  emptiness, deliver the withdrawal, grounds and assessment. A
  characterization can then reconsider its tag selection. An assignment
  still requires a standing definition. Stop if the required input itself
  must be nonempty. An unassessed empty attribute cannot serve either use.
- **Reliance on a displaced entry** (superseded by the [historical input
  decision](#historical-inputs)). A replaces a₀ with a₁ on a different
  basis. B subsequently uses a₀ as evidence and justifies its continuing
  applicability. If an input to a₀ alone then changes, B must reassess
  that justification. Preserve [MODEL's route and timing](../docs/decisions/publication-dependencies.md#timing-by-route).
  The work is local to B even though the route is indirect. A stays
  settled and a reader relying on B inherits the obligation. Fixed
  examination or guidance alone creates no such work.

Keep separate [Book and non-Book review points](revise-proposal.md#delivery)
in slice 4, followed by integrated verification of a single switch.

## Fresh independent assessment

Reviewed at `70efbdb7`.

<a id="trial-orchestration"></a>
### 1. Who sequences reassessment?

“Manual orchestration” means a purpose-built validation trial with an
explicit sequence. The trial can select known inquiries and request
individual executions through the [internal execution mechanism](../docs/decisions/focused-book-organization.md#independent-execution-and-access)
in one retained Session. It can inspect outstanding work after each step.
No human needs to direct the trial. Plan 2 will determine and execute
the necessary work automatically.

Exercise the architectural account, focus and characterization chain
and recovery after a stopped survey. The trial can select the focus
directly without replaying the survey to elicit that choice. Preserve
normal authorization, advisory authorship, evidence checks, accepted
effects, costs and outcomes. Exercise the actual application operations
for surveys and inspection. Keep investigator repertoires intact.
The trial introduces no general client operation to direct arbitrary
maintainers or author advisories.

<a id="dependency-coverage"></a>
### 2. Which responsibilities can share a mechanical inquiry?

Sharing an evaluation is insufficient grounds for grouping attributes.
Check that the method assesses them over the same population. Otherwise
a legitimate result for one attribute may be impossible to settle
without claiming an assessment the method never made for another.

In the [external augmentation fixture](../test/dependencies.test.ts),
the [TypeScript provider](../src/lib/typescript/dependencies.ts) identifies
an external owner but excludes its interior from project analysis.
The [native policy](../src/lib/contributions/native.ts) can publish an
`external-owner` record against that module. The exclusion can be settled
without assessing either dependency collection as empty.

Use the same split for every module. One inquiry maintains `dependency`
and `dependency-occurrence`. A separate inquiry maintains
[`dependency-coverage`](../docs/decisions/dependency-recognition-coverage.md#coverage-entry)
for the module and method. Preserve ordered recognition records. Both
inquiries can use the same pass, charged once. Each assessment requires
evidence of its own coverage, including on reuse without new publication.

Test the external owner with and without an augmentation, an ownerless
record retained on the evaluation alone and an examined project module
with no requests. Neither registration nor the absence of records proves
inspection or complete recognition.

<a id="attribute-assessment"></a>
### 3. What does the maintainer review when no entries stand?

An **attribute assessment** establishes the qualified value of a maintained
attribute. Distinguish three cases.

| State | Meaning |
| --- | --- |
| Unassessed | There is no current assessment. |
| Assessed empty value | The maintainer has established an empty value under the attribute's contract, with grounds, qualifications and a supporting basis. |
| Assessed nonempty value | The maintainer has established a value with one or more standing entries, subject to the attribute's cardinality. |

Reserve **assessed absence** for a conclusion that actually establishes
absence. An empty tag assignment collection can mean that the evidence
warranted no assignments. Establishing that no tag applies would require
adequate coverage of the vocabulary. An assessed empty answer need make
no claim about the absence of architectural findings.

The distinction between `undefined` and `null` helped explain the idea.
Keep representation open. An assessed empty value needs no synthetic
entry, collection member or answer designation. Withdrawal displaces a
use. Withdrawing the last use alone supplies no assessment of what should
now stand.

**Completion.** Account for every bound attribute, including on first
assessment. Review every current attribute assessment and dispose of
every standing entry. For a collection, assess the membership as a whole
even when populated. Confirming A and B individually still leaves the
question of whether the set should also include C. Preserve the
[different dependencies of member and set readers](../docs/decisions/publication-dependencies.md#selection-and-change).
Allow unambiguous grouped dispositions. Silence about a bound attribute
blocks completion, including when no entries stand anywhere in the
responsibility set.

**Supporting access and renewal.** While a focus reassesses tag Y,
its earlier assessed empty value for X is also under review. Apply the
temporary restriction on supporting access directly and through retained
consumers of X. To renew a reader's dependency, explicitly establish
emptiness afresh with equivalent scope, guarantees and eligibility.
Test weaker guarantees and an intervening addition followed by withdrawal.
Returning to the empty value cannot erase intervening changes. A failed
fresh run leaves the earlier successful basis and outstanding work intact.

**Answers.** Apply the same rule to the answers concern. Separate the
[attempt report from the current answer](../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning).
An inability report, historical return or reusable outcome alone supplies
no assessment. Check the [operation's actual requirements](../src/lib/contributions/operations.ts)
even when the [Lens](../src/lib/application/lenses.ts) specifies no
specialized result contract.

I propose validating the distinction with two existing operations.

- **Examination** can report that it established nothing useful to add.
  Allow it to withdraw its earlier answer with grounds and explicitly
  establish that no answer should currently stand. “Nothing further”
  alone leaves open whether the earlier answer remains warranted.
- **Decomposition** explicitly calls for designated aspects. Withdrawing
  its only designation without a replacement cannot complete reassessment.
  Apply the same check when a diagram is required.

Preserve exact historical access in each case.

<a id="material-outside-entries"></a>
### 4. What can a reader rely on outside a standing entry?

**Content retained after a shortfall.** An investigator asked for a
diagram leaves behind prose after failing the result contract. Apply
[MODEL's literal-data rules](../docs/decisions/publication-dependencies.md#literal-data)
as for an undesignated item from a successful execution. Preserve
[eligible content](../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention),
provenance, qualifications, applicable embedded current references and
any separate acquisition through an entry. The item has no standing of
its own. A reader can inspect it, examine it as an exact subject or reuse
the words with independent support for the claim. Neither retention nor
the producer's later success establishes the claim. Test both direct
lookup and the [nested partial-item route](../src/lib/contributions/nested.ts).

**Follow-up options.** Keep [qualified options attached to their originating
investigrams](../docs/decisions/structured-architectural-explanation.md#qualified-guidance-and-illustrations).
[Answer assembly](../src/lib/contributions/answers.ts) collects options
from the owners of selected uses and items. Replacing all that material
can leave the old options accessible only historically. Reusing an item
can bring its owner's options along. They describe available questions
without implying renewed endorsement. Preserve exact owner and key.
No separate maintenance lifecycle or backlog item is needed.

Revise [MODEL's delivery role for option metadata](../docs/decisions/attribute-acquisition.md#delivery-roles).
The option defines the question when invoked. Incidental assertions in
its wording can guide investigation. Reading the option alone, at startup
or separately, supplies no evidence for those assertions. If A suggests
B, that fact alone gives B no dependency on A or A's underlying sources.
Apply ordinary roles to B's subjects, context and further acquisitions.
Distinguish examining A's exact earlier answer from acquiring A's current
judgment as evidence. Only the latter creates a supporting route through
that acquisition.

**Withdrawal grounds.** Apply the [attribute assessment decision](#attribute-assessment).
Suppose A withdraws “Retries are safe” and establishes an empty value
because retrying might charge a customer twice. B acquires the assessed
empty value with its grounds. If A later retains the empty value with
different grounds, B has a change to reconsider. The same rule applies
to a populated value. Confirmation preserves the value, qualifications
and grounds while establishing support afresh. Changing any of the three
is revision, even if the supporting basis could otherwise be renewed.

**Earlier conclusion, superseded by the [historical input decision](#historical-inputs).**
Separately acquiring [historical displacement grounds](../docs/decisions/displacement-grounds.md#role-of-displacement-grounds)
as evidence preserves the route through the declaring publication and
timing from actual receipt. If that basis is no longer maintained and
one of its inputs subsequently changes, B has local work to reconsider
its reliance, as with [displaced evidence](revise-proposal.md#displaced-support).
A reader of B inherits that obligation. Ownership of the old publication
alone gives A no work. A notice, guidance or fixed examination alone
creates no such supporting route.

<a id="support-loss"></a>
### 5. When does loss of support stop work?

**A waiting caller.** Check the execution about to proceed. Node
Characterization N has acquired definition D and waits for Local Book
Survey. The survey knows the focus F through guidance, advises F and
explicitly requests F's reassessment. N stays suspended while F is
unsettled. Before resuming N, account for all intervening effects. If F
has settled, renew equivalent support or [deliver the revised definition](revise-proposal.md#refresh)
for reconsideration. If D still requires automatic settlement, stop N.

Check the survey's own support when it acts. If advising F leaves the
survey's own evidence unsettled, the survey stops before it can request
F. Preserve the advisory. The host never selects F to rescue either
caller. Shared stops still apply to the whole request.

**Delivery.** [NEST](../docs/decisions/nested-evaluation-and-acquisition.md#ordering)
already specifies ordered requests, independent accepted effects and
delivery at dispatch. An agent can ask for retained information, program
evidence or evaluation of another inquiry. The [current dialog](../src/lib/contributions/dialog.ts)
can collect several responses for one exchange. REVISE needs no rule
requiring bundled delivery or atomic treatment of the requests.

Check eligibility at dispatch. If the host captures D for an optional
read and later work makes it ineligible before dispatch, withhold it
and explain unavailability. Preserve capture position and costs. No
delivery means no exposure or supporting dependency. If D was already
dispatched as support, apply the ordinary refresh and stop rules. Test
both timings. An old inventory continuation still describes its captured
population. Refresh a retained mechanical selection from available
records without rerunning the tool that originally performed the analysis.

**Ordinary repeat.** A stop solely because automatic settlement is
unavailable creates no reusable failure. Give it its own reason and the
same [reuse treatment as communication failure](../docs/decisions/shared-request-budgets-and-stopping.md#stops).
Preserve history, costs, independent effects and earlier compatible
outcomes. A subsequent ordinary request can reuse such an outcome or
start work if none exists. No automatic retry. Keep existing rules for
individual limits and terminal shortfalls. If publication succeeded
before further settlement was needed, preserve the reusable success
even for an optional child. Report current settlement separately.

<a id="same-assessment-citations"></a>
### Clarification — Citations within an assessment

An investigator may cite eligible evidence actually delivered to that
execution or content **established or reaffirmed by that same producer
in the same assessment**. Apply this to citations in content and grounds.
This qualifies RECONSIDER's earlier delivery rule (discussion F8).

For example, an investigator explains the retry mechanism in X and
cites X in Y's conclusion about duplicate charges. It can establish both
together. On [confirmation](revise-proposal.md#renewal), it can keep
the citation if it reaffirms X with fresh support in that assessment.
Reaffirming content as part of the judgment gives the item no separate
standing or confirmation lifecycle.

Validate the references and evidence roles together. Authorship supplies
neither a delivery nor independent corroboration. Assess reasoning in
the trials. Circular citations cannot supply
missing grounds. Prior authorship, seeing X in review material or receiving
an address alone is insufficient. A peer's output in a joint submission
does not qualify. Ordinary evidence citations still require eligible
delivery to the citing execution, including when unchanged. A citation
alone creates no [contract-defined current reference](revise-proposal.md#basis).

Exercise [an item citing local content](../test/contribution-answers.test.ts)
and [grounds citing local content](../test/contribution-modules.test.ts).
Contrast joint reaffirmation with merely reviewing the earlier text.
Keep missing eligible evidence subject to bounded repair. Preserve the
rules for invalid references and authority violations. Repair fallback
cannot turn undelivered material or guidance into acquired evidence.

<a id="placement-recipients"></a>
### Clarification — Who receives a placement advisory?

Use the [placement rule](revise-proposal.md#relationships) as a
[controlled fixture for REVISE](#placement-fixture). For each
affected PageNode, direct the advisory to the answers attribute of the
inquiry that node identifies, subject to Domain eligibility. This works
before the inquiry's first assessment. An AccountNode's placement creates
no automatic advisory to its underlying inquiry.

In the controlled example, Storage's PageNode identifies its Book-domain
Page Composition inquiry. When Cache adds a link to Storage, that inquiry
receives the advisory even if its earlier inspection found no inbound
links. The node's identity determines the recipient. Inspection creates
no subscription to later matches.

Test the distinction with a [PageNode for an architectural investigation](../records/validation/nested-investigations/application.md#a-real-page-and-an-independent-comparison),
which cannot receive Book advice. Also check that a separate composer
that merely inspected the endpoint learns of a new match only on another
lookup unless informed independently. Preserve any dependencies through
actual supporting acquisitions.

Leave the eventual PageNode contract, additional page-specific attributes
and registration requirements to PAGE. REVISE needs no operation-specific
routing rule or change to [current PageNode eligibility](../docs/decisions/book-map-and-qualified-access.md#pagenode).

<a id="discovery-and-capacity"></a>
### Validation — Discovery and capacity

**Discovery.** Introduce a new tag family relevant to an already
characterized node. Compare otherwise equivalent trials with and without
targeted advice. Have an independent assessor check which placements were
warranted. Record missed placements alongside reassessments avoided. In
the [survey trials](revise-proposal.md#survey-run), check whether agents
use a preview as evidence in their reasoning even when they never cite it.
Acquiring evidence can force a survey to stop after advising the focus,
which gives it an incentive to rely on the preview alone.

**Capacity.** Keep [full reassessment](#attribute-assessment). Grow a
focus's family over successive assessments, then object to one definition.
Measure the cost of reviewing the whole responsibility set. Record when
required material alone first exceeds the execution allowance, what
remains usable and which recovery options are available. Paging and
repeating the same work under the same limits cannot increase that allowance.

Distinguish a stress test from representative book organization. A family
of a hundred tags and growing would first prompt us to ask whether it
still helps readers navigate or groups too many concerns together. The
example sets no numerical limit. Assess editorial coherence and the
[adequacy of the allowance](../steering/design-principles.md#agent-resource-budgets)
before drawing conclusions about the mechanism. Repeated inability to
reassess a useful, coherent family would warrant revisiting the design.

<a id="projection-identity"></a>
### Clarification — Projection identity after confirmation

Apply the [qualified answer identity rule](../docs/decisions/qualified-answers-over-contributions.md#answer-identity-and-request-reuse)
to the basis and status at selection. Suppose A establishes an answer
using X and Y. Capture a Projection, then confirm the same designation
on X and Z. Neither Y nor Z was cited. The designation, content, grounds,
qualifications and citations stay unchanged. The new Projection has a
different identity because its captured supporting basis changed. Exact
retrieval of the first Projection preserves its earlier basis and status.

Exercise the same distinction when a consumer's dependency is renewed
without rerunning the consumer. Preserve original authorship and the
history of assessments and renewals. Keep the [identity calculation](../src/lib/contributions/support-identity.ts)
consistent with the immutable Projection payload. A further execution
alone, including a failed attempt, leaves the identity of an otherwise
identical selection unchanged.

For qualified interpretations, distinguish prose complementing a diagram
from a second reading lacking a required model. Test a shared model with
different limitations and a follow-up relevant only to the second reading.
Preserve the earlier capture after changing one reading's qualification.

<a id="historical-inputs"></a>
## After review of `652ec27f` — Exact inputs and historical judgments

**Decision.** Preserve exact historical delivery. Only an eligible,
current, settled assessment can supply a maintained judgment as evidence
for a current finding. This reverses the [third review's displaced
evidence case](#third-review), the separate supporting use of historical
withdrawal grounds above and the historical supporting selection proposed
at `652ec27f`. It departs from RECONSIDER's displaced evidence policy.
The [revised proposal](revise-proposal.md#assessment-selection) applies
the rule across investigations.

### Why change the rule?

[MODEL's acquisition decision](../docs/decisions/attribute-acquisition.md#delivery-roles)
distinguishes past reasoning from evidence for present validity. It also
allowed a separate supporting read of displaced material. The [original
review question](../records/reviews/information-model/2026-12-18-derive-and-disclose-round-1-findings.md#question-requiring-human-direction)
identified an existing consequence. Automatically delivered grounds for
displacement brought the declaring producer's inputs into the reader's
support. The [human clarification](../records/tasks/2026-12-17-information-model.md#follow-ups)
deliberately preserved that behavior for both withdrawal and supersession.
An investigator could rely on a warning about double charging even if the
host supplied it without a separate request. [Validation](../records/validation/information-model/complete-system.md)
found additional routes in a characterization and isolated the effect in
controlled readers.

We keep the principle that actual supporting exposure counts. We changed
our view of what can supply that evidence. REVISE assigns responsibility
for the current judgment and its grounds. B can learn why A withdrew
“Retries are safe” and trace the earlier evidence. To assert a risk of
double charging today, B needs eligible evidence. That can include A's
current assessment if its grounds still establish the risk within scope.
B can also investigate independently and reach a different conclusion.
The fact of withdrawal and its explanation remain available in either case.

We had tried to resolve which basis a reader of a displaced entry should
depend on after confirmation changed its support from X to Y. Both are
worth preserving. Neither can be selected anew as evidence through the
historical judgment. This removes the need for special reassessment and
refresh of historical reliance. Keep exact access to earlier bases,
including renewals without a Lens capture.

### Consequences for the proposal

- **One assessment rule.** Empty and populated values have identical
  requirements for evidence, grounds, settlement, review, confirmation
  and renewal. An empty value has no entry. A missing assessment has no
  established value. A contract can require a diagram or distinguish an
  empty selection from a supported conclusion of absence.
- **Order matters.** If B acquired a₀ while current and published, its
  subsequent displacement gives B local work. Keep the original receipt,
  causes and timing. A first reading after displacement creates no such
  route. During execution apply [ordinary refresh](revise-proposal.md#refresh)
  to support already received. Historical inspection cannot erase exposure.
- **Current references.** Supersede permission to establish a new
  [declared dependency](../test/association-dependencies.test.ts) on a
  displaced entry or [select it into a new answer](../test/contribution-answers.test.ts)
  as a current member. Keep exact historical references and earlier
  membership. An investigator can establish a new authorized use of the
  same words with independent grounds.
- **Required delivery.** The follow-up review exposed an option naming
  an exact designation as additional context. Requiring that designation
  to remain authoritative could make the inquiry permanently impossible
  to reassess. Preserve the exact request and determine the role at each
  execution. A historical selection can still be supplied and examined,
  including alongside other eligible inputs. Preserve fixed subjects,
  guidance restrictions, separate requirements for current support and
  the ordinary failure rules. Apply this to all investigation inputs.
  Choosing a new question or silently substituting a successor would
  change what the investigator was asked to examine.

<a id="maintained-evidence"></a>
## After review of `9c7199b6` — What can serve as supporting evidence?

**Information can serve as supporting evidence only if its continued
validity is maintained.** This is a necessary condition. Apply the ordinary
access, eligibility, settlement and qualification checks as well.

- An identified inquiry maintains each revisable judgment, including
  [mechanical assessments](revise-proposal.md#mechanical). It can confirm,
  revise or withdraw the judgment when its basis changes.
- The host applies the [Session input validity rules](../docs/decisions/research-question-driven-observation.md#validity-and-recording).
  Capture on first observation is non-atomic and detection of relevant
  changes is best effort. A detected relevant change invalidates the
  Session. Further investigation requires a restart. Within a valid
  Session the host can track membership and metadata changes within an
  inventory's scope and [recapture it](revise-proposal.md#recapture)
  directly. Neither task requires a new inquiry for each capture.
- Historical records are available for guidance and fixed examination.
  A survey can check what action the host recorded. A claim about the
  current result of that action requires eligible evidence.

### Owner-specific metadata

Apply the [follow-up option rule](#material-outside-entries) to
[inconsistency reports](../docs/decisions/association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
and [illustrations](../docs/decisions/structured-architectural-explanation.md#qualified-guidance-and-illustrations).
All three stay with their original investigram. None has independent
standing or a maintainer. Supply them as guidance or for fixed examination
on direct reads, in a whole investigram and on continuation. Preserve
exact endpoints, grounds, diagram inputs, qualifications, provenance and
Domain restrictions as applicable. Acquire eligible sources separately
to establish a current finding.

Filing a report leaves its targets unchanged. Reading it raises a separate
question. Today a [supporting metadata read](../src/lib/contributions/status.ts)
can make B depend on the inputs of A's original publication. Suppose A
then confirms its maintained account on Y instead of X. That confirmation
does nothing to the report or illustration. If X changes, nobody can
reassess the metadata or renew B's dependency on it. Remove that route
through metadata. Preserve any independent supporting acquisition of X
by B and any eligible renewal through A's maintained account.

Revise the [qualified metadata rule](../docs/decisions/publication-dependencies.md#literal-data)
explicitly in the planning package. Compare the routes above in status
tests and through the [investigator dialog](../test/attribute-acquisition.test.ts).

<a id="exact-input-settlement"></a>
### When required exact context is still current

**Decision.** Require settlement before delivering a current judgment
as ordinary additional supporting context. After settlement, check the
original selection and its eligibility again. Apply this to all
investigations, including follow-up options.

We considered supplying an unsettled input as guidance whenever the
request required only delivery of the exact material. That would bypass
the opportunity to settle it before the investigator proceeds. The
contract already determines which inputs supply support. An outstanding
advisory can change whether a judgment is ready to use without changing
its standing or the purpose for which it was requested.

Suppose an option requires A's exact designation as additional context.
With an advisory pending, the designation still stands. If automatic
settlement is needed, REVISE reports
`automatic-settlement-not-implemented` before opening the target
execution. In a trial, explicitly reassess A and invoke the option
afresh. Confirmation can leave the designation eligible on its renewed
basis. Supersession or withdrawal makes it historical, so supply the
requested designation as guidance. Never substitute the successor.
Any independent requirement for current support must still be met.

When [two distinct inputs coincide](#investigatory-and-evidential-roles),
supplying a fixed subject alone cannot satisfy a blocked requirement
for current support. Preserve both purposes even in one response. Keep
[startup checks](revise-proposal.md#assessment-selection) distinct from
[refresh of support already received](revise-proposal.md#refresh).

### Which rule governs a new reference?

The earlier proposal cited an already superseded timing provision.
Use [MODEL's timing by route](../docs/decisions/publication-dependencies.md#timing-by-route)
and [answer membership](../docs/decisions/attributes-and-entries.md#inquiry-and-book-attributes).
Eligibility of a new current reference depends on standing after all
effects of the proposed publication. Reject a new answer selecting an
entry displaced in that same publication, in either declaration order.
Keep the original membership of earlier answers and the consequences
of subsequent displacement.

### Re-review of `81a352f4` — Evidence checks and catalogue timing

The review clarified the limits of [continued validity](#maintained-evidence).
Settlement cannot repair an invalidated Session. The host's checks give
no guarantee of continuous freshness.

Keep a positive test for indirect changes when revising the
[catalogue knowledge test](../test/publication-dependencies.test.ts).
Today the test uses a follow-up option to give B a route through C.
Under REVISE only the [comparison in which B acquires C's judgment](revise-proposal.md#catalogue-timing)
retains that route. Hold both supporting catalogue acquisitions and B's
establishment of K fixed. Verify that C's cause remains visible even
when B reads only the option and therefore inherits no work.

## After review of `90d3b84f` — Citations and accompanying guidance

<a id="investigatory-and-evidential-roles"></a>
### Two dimensions of an acquisition

Keep two questions distinct in the [delivery rules](revise-proposal.md#support).

- **Investigatory role.** Why does the question call for this input?
  It might be the fixed subject of examination, additional context or
  material consulted during investigation.
- **Evidential role.** May the investigator rely on it to substantiate
  a finding? Each acquisition of substantive information supplies
  guidance or supporting evidence. The contract and eligibility at
  execution determine which.

The dimensions are constrained. **A fixed subject always supplies
guidance**, even when current and settled. Examining a record can
establish what it says or what the host recorded. It cannot by itself
establish the truth of the assertions under examination.

| B's question | Input and consequences |
| --- | --- |
| If retry behavior is as described in a₀, what follows for concurrency? | Keep a₀ fixed. The conclusion is conditional. Revising A alone gives B no work through this input. |
| Given A's maintained assessment of retry behavior, what follows for concurrency? | Acquire A's current assessment as settled supporting evidence. Its revision can affect B. |

Replace the test that names a₀ twice merely to exercise two roles.
Ask B to compare the implications of a₀ with those of A's current
assessment. Initially both inputs can resolve to a₀. Preserve their
distinct purposes even if delivered together. With an advisory pending,
the fixed input remains available but cannot satisfy the requirement for
settled support. After revision, compare a₀ with a₁. Keep the separate
[exact additional context tests](#exact-input-settlement), including
the prohibition on silently substituting a successor.

<a id="accompanying-guidance"></a>
### What can change on confirmation?

Propose defining **accompanying guidance** in Core Concepts as information
an investigator provides alongside judgments to help others understand,
examine or pursue them. It includes citations, follow-up options,
illustrations, inconsistency reports and source relevance notes. It has
no independent standing. Preserve each kind's ownership and acceptance
rules, including [original investigram ownership](revise-proposal.md#owner-metadata).

**Accompanying guidance always supplies guidance**, even when itself
the fixed subject. Other information can also serve as guidance.
The broader term “metadata” includes inventory information that can
be acquired as evidence.

Revise the [confirmation and renewal rules](revise-proposal.md#renewal).
Confirmation preserves the judgment, including grounds and qualifications,
and establishes support afresh. Accompanying guidance may differ. Preserve
which sources the investigator cites for each finding or its grounds
on each assessment. Check every citation against [eligible delivery or
same-assessment establishment or reaffirmation](#same-assessment-citations).
Receiving a citation creates no supporting dependency. A consumer must
acquire the source separately to rely on it. Keep substantive references
in the judgment under their existing contracts.

In the [worked case](revise-proposal.md#worked-case), let F cite a₀
for definition D. After A revises its account, F can confirm D citing
a₁. Adding, removing or replacing a citation alone neither requires
supersession nor prevents eligible renewal for N. Restricting replacement
to the same attribute would still penalize citing evidence when an
equally good source becomes available elsewhere. Test changed attribution
even with unchanged acquisitions. A new [Projection](revise-proposal.md#projection-identity)
reflects the changed citations in its identity and resolved support.
Preserve earlier assessments, receipts and Projections exactly.

### 1. Inventory claims and fresh receipts

The judgment identifies the [inventory](revise-proposal.md#inventories)
and scope its claim concerns. The assessment records the actual supporting
acquisition. Keep the check that the acquisition covers the claim. In the
worked case, A can confirm that no visible attribute concerns recovery
policy after examining the catalogue with the new logging attribute K.
A fresh receipt alone changes no claim. Retain both receipts with their
respective assessments. A change to the claimed scope or finding requires
revision.

### 2. Live trial before switching contracts

Add a small real-agent trial at the end of slice 3 using the controlled
contracts and isolated Sessions. Exercise A, F and N in the
[bottom-up example](revise-proposal.md#worked-case). Record whether
investigators confirm or reword unchanged judgments, distinguish citation
updates from revisions, and complete the whole review within budget.
Inspect stops, reacquisition costs and which consumers needed to run.
Review the results before switching all supported contracts in slice 4.
Keep the integrated Book trials in slice 5.

<a id="survey-coverage-eligibility"></a>
### 3. Survey coverage and collaboration

**Global and Local Book Survey each maintain a qualified coverage
judgment.** Mechanical history records deliveries, actions and outcomes.
It cannot say whether someone explored cancellation while examining a
timeout account. The surveyor explains what they explored, from which
perspectives, how adequately and with what limitations and remaining
leads. Preserve relevant earlier work across reassessments through
[Execution Reports](#execution-reports) and exact assessment history.

The surveyors are peers. Global scope gives no supervisory responsibility
for the local assessments. They can consult one another's coverage when
deciding where to explore and send each other advisories when a concern
warrants a response. Acquire the resulting architectural accounts and
organizing principles from their respective maintainers as eligible.
Inspect placements as guidance. A survey cannot certify their adequacy.

Give Survey its own value in the existing [Book function dimension](revise-proposal.md#support).
It covers both Book surveys. Architectural Survey remains in Architecture
with Book function N/A. Read rows as recipients and columns as sources.
Eligible means subject to all other checks.

| Recipient | Survey | Organizing principles | Node characterization | Book presentation |
| --- | --- | --- | --- | --- |
| Survey | Guidance only | Eligible | Guidance only | Guidance only |
| Organizing principles | Guidance only | Eligible | Guidance only | Guidance only |
| Node characterization | Guidance only | Eligible | Guidance only | Guidance only |
| Book presentation | Eligible | Eligible | Eligible | Guidance only |

Apply this to every delivery route, including on-demand reads. Test that
a focus consulting global coverage for leads can establish a definition
on independent support. When the global survey runs again, the coverage
read alone must leave that definition available to Node Characterization.
The coverage assessment retains its own standing and reassessment duties.

REVISE supplies the matrix and initial policy. RECONSIDER should use the
eligibility result in settlement. Revisit permissions in PAGE and BOOK,
including the provisional eligibility of coverage for Book presentation.
Carry a discovery question to BOOK. The [registered inquiry inventory](revise-proposal.md#inventories)
can identify surveys and their nodes. Can a surveyor deciding what to
explore find which colleagues already examined cancellation across those
nodes without reading every coverage answer? Assess that in use before
introducing richer discovery. It is independent of evidence eligibility.

### 4. A blocked follow-up can have no direct remedy

Keep the [ordinary settlement failure rule](revise-proposal.md#failure).
A public follow-up can require a still-current Architectural Survey
account as supporting context. If settling it requires another execution,
REVISE reports the blocked input, permitted routes and
`automatic-settlement-not-implemented`. The client may have no way to
request that internal inquiry directly. An authorized trial can sequence
the work explicitly. Mention this temporary consequence without adding
a public reassessment operation or a separate failure case.

<a id="advisory-authority"></a>
### 5. Who can register an advisory?

Distinguish two sources of authority under the [advisory rules](revise-proposal.md#advisories).

- **Agent-initiated.** An agent may register an advisory with the
  maintainer of any maintained information it has acquired, in any role.
  Acquisition identifies whom the agent may advise. The agent still
  names the affected attribute or exact entry and gives its grounds.
  For example, a surveyor who saw a tag definition in a guidance preview
  may suggest an additional tag to its focus. Acquiring the established
  attribute itself suffices before its first assessment. A surveyor can
  establish a brief and advise its newly registered focus immediately.
- **Host-generated.** A contract specifies the triggering event and
  recipient. For a [placement change](#placement-recipients), the host
  resolves the eligible PageNodes from the accepted change. The notice
  can reach an inquiry before its first assessment. No prior acquisition
  by the agent or host is required. This rule also covers an advisory
  generated by a mechanical investigation under an explicit contract.

Check sender access and the recipient's eligibility to receive the entire
communication as guidance. Acquiring an architectural account gives a
Book investigator no permission to send Book material to Architecture.
Use the classification rules across investigations without a separate
table of sender and recipient pairs. Both origins carry the ordinary
reassessment and disposition obligations. Permission to advise confers
no authority to request execution.

### 6. Grounds and the explanation of confirmation

Confirmation refers to the existing grounds without asking the investigator
to restate them. Establish support afresh and record why the investigator
confirmed the judgment in the Inquiry Execution Record. If the reasons
offered to consumers for the judgment itself change, revise it even if
the value stays the same. Apply this to empty and populated values alike.

For a populated concern the standing entry's grounds can also justify
the [attribute assessment](revise-proposal.md#attribute-assessment).
Require no duplicate explanation. For a collection distinguish why each
member belongs from why the set as a whole is warranted. Confirming each
member leaves open whether another belongs. Explicitly assess membership
and refer to its existing grounds when confirming the set.

### 7. Revisit the cost of reacquiring support

Keep fresh support and full reassessment in REVISE. Carry forward
RECONSIDER §18's option of reusing a validated prior basis for confirmation
if the [trials](revise-proposal.md#validation) show substantial repeated
work. For example, how much does a focus spend reacquiring support for
unchanged definitions after an advisory about one tag?

In Plan 2 weigh possible savings from avoiding redelivery against the
cost of checking settlement, eligibility, citations against original
deliveries and active inquiry cycles. Account for any retained basis
alongside new supporting acquisitions and specified dependencies.
Consider how dependencies might accumulate across confirmations.
Citations alone cannot reconstruct the earlier basis.

### Advice followed by an explicit evaluation

The [later decision](#evaluation-with-advice) brings the convenience
operation into REVISE while preserving the order of the two actions.

Keep advisory registration and evaluation separate. A future API might
offer “advise and reassess” as a convenience. An accepted advisory must
survive a refused or failed evaluation. REVISE needs no combined operation
or exception to the [support check](#support-loss).

If the survey consulted a focus only as guidance, it can advise the
focus and then request an authorized fresh evaluation. If the advisory
unsettles support already used by the survey, check that support before
the survey proceeds. In REVISE the survey stops if automatic settlement
is required. Keep the advisory and independent accepted work.

With automatic settlement, refreshing that support may already have
settled the focus by the time the survey resumes. A request for settled
work can then use the result. An explicit fresh evaluation would force
another execution. Preserve that distinction in any future convenience
operation.

<a id="placement-fixture"></a>
### Host-generated advisories in REVISE and placement policy in PAGE

Keep the [host-generated advisory mechanism](#advisory-authority) in
REVISE. Exercise it with the [placement example](#placement-recipients)
and a controlled Book-domain Page Composition recipient. Check that a
rejected publication generates nothing, that an accepted change generates
the prescribed advisory only after acceptance, and that a prior disposition
cannot clear the new obligation. Cover attribution, recipient eligibility,
delivery before first assessment and ordinary disposition handling.

Leave production policy to PAGE, including which changes warrant advice,
which endpoints and inquiries receive it and how the composer responds.
This narrows the handoff's inclusion of PageNode advisories. The fixture
does not commit PAGE to those choices.

Keep the [discovery decision](#catalogue-discovery) separate. Under the
[existing map rules](../docs/decisions/book-map-and-qualified-access.md#reconsideration-across-relationships-and-tags),
a new match could flag the work of a producer that looked up an endpoint
or tag, even after an empty result. Under REVISE [placement inspection](revise-proposal.md#relationships)
is guidance. Adapt the [endpoint and tag tests](../test/book-foundation.test.ts)
to show that a repeat lookup finds the change and the earlier inspection
alone creates no cause. Check dependencies from separately acquired
eligible support independently. The fixture advises a page because its
placement changed, regardless of who inspected it.

### Advisories to mechanical inquiries

Keep [immediate mechanical disposition](revise-proposal.md#advisories).
Register an otherwise valid advisory and record its rejection together.
The method explains its fixed scope and inability to adjudicate the
concern. This preserves the objection and response under the ordinary
advisory contract without a special prohibition on mechanical recipients.
No execution is invented, no pending obligation becomes visible to
consumers and independent causes remain. Test this before and after
the first assessment.

## Re-review of `80755055`

<a id="execution-reports"></a>
### 1. Preserving earlier exploration across survey executions

**Execution Reports.** Provide an append-only mechanism for immutable,
individually addressable records supplied by an investigator during an
[Inquiry Execution](../docs/core-concepts.md#evaluation).
An execution can append several reports as work proceeds. Record each
report's inquiry, execution, author, type and Session position. Distinguish
what the investigator reports from the host's record of deliveries,
accepted actions and execution outcome.

PostCode defines the [source relevance note](revise-proposal.md#execution-reports)
as a generally available report type linked to an acquisition.
Investigation contracts can define other types with their own structure,
required information, permitted references and validation. Check each
append against its contract, access rules and references available at
that position. Retain accepted reports through failure or interruption
and disclose the execution's outcome when known. Appending a report
establishes no standing, discharges no advisory and cannot substitute
for the single final assessment.

**Discovery and use.** Provide bounded discovery by inquiry, execution
and recording position, including historical cutoffs and ranges.
Distinguish reports in existence at a particular assessment's publication
from those actually delivered to its investigator. A confirmation can
have a later cutoff even when the same entry stands.

Report contents, individually or together, are [accompanying guidance](#accompanying-guidance).
They have no maintenance lifecycle. An exact historical reference can
identify what was reported. Even Book presentation can rely on that
attribution only for what the record says. Apply the [inventory rules](revise-proposal.md#inventories)
separately. Discovery supplies guidance. A supporting inventory acquisition
can establish facts about visible membership and host-recorded metadata
within its coverage. Later matching reports affect a current inventory
but cannot change a fixed historical range. An empty inventory alone
cannot establish that no exploration occurred.

**Survey application.** Exercise an investigation-specific progress
report recording territory explored, perspectives and limitations.
Keep the [maintained survey answer](#survey-coverage-eligibility) for
REVISE. Replace the requirement to confirm or revise all earlier
exploration with preservation of the reports and exact earlier answers.
Review the whole current judgment, including unresolved limitations.
Explicitly revise any claim that can no longer be maintained. Require
fresh eligible support for claims of present adequacy. Keep full
reassessment and ordinary collection semantics. Leave the eventual
purpose of survey answers and richer coverage discovery to BOOK.

**Control.** The first execution reports exploring Retry and Timeout
for cancellation. The second consults that report and explores Bulkhead.
Recover both reports without repeating the first exploration. Check that
the second execution distinguishes attribution from current endorsement.
A later Timeout change gives the survey no work through that historical
mention alone. Check any independent supporting route separately. Repeat
with interruption after an accepted report and verify that the previous
standing assessment survives.

<a id="human-facing-advisory-stop"></a>
### 2. Advisories during human-facing work

**Later refinement.** The stop below applies to independently registered
advice. See [bundled advisories](#bundled-advisories) for the revised
state diagram example.

Apply the [ordinary settlement failure rule](revise-proposal.md#failure)
to human-facing investigations too. A state behavior investigator uses
a functionality answer as evidence and advises its maintainer in the
same submission as a proposed state diagram. If the advisory leaves that
support unsettled and refreshing it requires another execution, retain
the accepted advisory and stop before publishing the assessment. Even
if the investigator thinks the flaw immaterial to the diagram, it cannot
disregard support already received.

Extend the advisory control through the public request. Verify that the
user gets the blocked input and `automatic-settlement-not-implemented`,
the proposed diagram remains unpublished and the investigator does not
restart automatically. Reassess the functionality answer and explicitly
request the state model again. Compare advice about material acquired
only as guidance, where this route creates no supporting obligation.

<a id="retire-inconsistency-reports"></a>
#### Retire dedicated inconsistency reports

This supersedes earlier proposals to keep inconsistency reports as
accompanying guidance in either Domain. Investigators must still disclose
material disagreements and limitations in their own judgments. They can
advise an eligible maintainer when reconsideration is warranted. Keep
the existing Domain boundary, including the prohibition on Book advice
to Architecture.

The loss is discovery of a comparison from either disputed item or entry.
The [NEST cancellation control](../records/validation/nested-investigations/controls.md#disputed-items)
demonstrated that route for Book readers. We found no compelling use by
other investigators that warrants maintaining a separate reporting
mechanism. Distinct inquiries can still disagree.

Retire the specialized type, submission and validation rules, reverse
lookup, retrieval, answer assembly and presentation support. Revisit
the [disputed claims](../docs/decisions/independent-architectural-authorship.md#disputed-claims)
and [qualified inconsistency](../docs/decisions/association-organization-and-exposure.md#qualified-inconsistency-without-displacement)
decisions, [access rules](../docs/architectural-constraints.md#investigator-access)
and affected controls when drafting. Preserve the historical validation
record. Require no migration or replacement. Future investigation
contracts could use [Execution Reports](#execution-reports) for a
demonstrated need to record disagreements. REVISE defines no such type.

<a id="confirmation-citation-default"></a>
### 3. Citations omitted from a confirmation

When confirming by reference, keep each existing citation unless the
investigator explicitly removes or replaces it. Silence preserves the
attribution. It cannot carry an earlier receipt into the new assessment.
Check every retained citation under the [ordinary citation rules](revise-proposal.md#citations),
including establishment or reaffirmation within the same assessment.

Return a missing citation source for bounded repair. The investigator
can acquire the required material if still eligible, replace the citation
or explicitly remove it. The judgment still needs fresh support. Removing
a citation cannot erase an actual supporting acquisition or bypass a
blocked refresh. Preserve earlier assessments with their exact citations.

In the slice 3 trial, count explicit removals alongside replacements.
Check that confirming several definitions by reference cannot silently
strip citations from the ones whose sources the investigator omitted.

<a id="generalized-referents"></a>
### 4. How does a finding point to what it examines?

Generalize [explicit referents](revise-proposal.md#referents) beyond
Entities. B can identify the two exact assessments it compares without
citing either as evidence. The investigation's subjects specify its
question. The referents specify what a particular judgment concerns.
The same target can serve both purposes. Preserve substantive referents
on confirmation. A changed referent changes the judgment.

Use the identity of the thing named. An Entity, attribute or inquiry
can have different information available on successive reads. An exact
assessment, content selection, host action or [Execution Report](#execution-reports)
continues to identify the same record. Permit precise attribution of what
was said or done within the portion examined. Require independent support
for a claim that it holds today. Clarify the publication acknowledgment.

Provide reverse discovery for every supported kind, subject to access
in both directions. A Book comparison may be discoverable from either
account by Book readers even after one is displaced. This recovers a
useful consequence of the [retired comparison mechanism](#retire-inconsistency-reports)
when an ordinary judgment identifies both referents. It creates no
requirement to produce that judgment or to migrate earlier reports.
Leave [inline links and destination choices](../docs/backlog.md#inline-page-links)
to PAGE.

<a id="catalogue-advice"></a>
### 5a. Does a catalogue listing permit advice?

Yes, when the agent receives the attribute definition and maintenance
binding. The [acquisition rule](revise-proposal.md#advisories) applies
equally to automatic delivery and requested pages. Accept the broader
authority this grants over subject Entities. No value read is required,
including before first assessment. An identifier, a referent or the
ability to request an omitted definition alone is insufficient. The
communication still has to pass the Domain and guidance checks.

<a id="reused-citations"></a>
### 5b. Whose citations accompany a reused item?

Distinguish the investigator's receipt from the reader's [Projection](revise-proposal.md#projection-identity).
If B includes A's maintained judgment and A confirms it citing T in
place of S, a new Projection of B shows A's citation of T through the
renewed use. B's execution record and earlier Projection still show S.
Keep B's own attributions distinct. This corrects our initial inclination
to use B's receipt for both purposes. A current reader should see the
citations applicable to the basis the reader gets.

An item reused independently as immutable content carries its original
citations, if any. Several maintained uses can share that item without
sharing their citations. Never infer a single current use from the item
address. Changing citations alone gives B no reassessment work.

## Re-review of `70aea24d`

<a id="dispute-warnings"></a>
### 1. What readers lose when inconsistency reports go away

Accept the full consequence of [retiring inconsistency reports](#retire-inconsistency-reports).
Today investigators reading affected material receive a reference to the
comparison. The [visible qualification rule](../docs/decisions/qualified-answers-over-contributions.md#visible-qualification-and-historical-navigation)
also requires human readers to see an unresolved inconsistency with
access to its grounds. Retire both automatic notices. Record the change
explicitly in the proposal and the governing revisions. Preserve visible
qualifications, material limitations and outstanding reassessment status.

The warning predates advisories. With exclusive maintenance, expect an
investigator who discovers a material problem to advise the responsible
inquiry where permitted. Accept the cost of reassessment to get a
considered response. The maintainer may reject the objection with
grounds. Investigators can still disagree and must qualify their own
judgments accordingly. A reader of one account may never see a contrary
view expressed only in another.

Keep Book-to-Architecture advice closed. A Book investigator can qualify
its own use and request authorized independent architectural work.
Keep [reverse discovery](#generalized-referents) available on demand.
Naming a referent does not signal disagreement, so omit automatic lists
of related discussions from answers and maintainer review material.

<a id="advisory-target-acquisition"></a>
### 2. What must an agent acquire before advising?

Require acquisition of the particular target of an agent-initiated
advisory. This revises the [recipient-based permission](#advisory-authority)
and supersedes [catalogue authority](#catalogue-advice) for assessed
attributes. The maintainer must consider an objection across its whole
responsibility set. Asking it to do so without examining the target risks
needless work, especially when successive investigators repeat a concern
the maintainer has already addressed.

| Advisory target | Required acquisition |
| --- | --- |
| Exact entry | That entry through its assessment. Preserve the exact historical target when displaced. |
| Assessed attribute as a whole | Its assessment, including when the assessed value is empty. |
| Unassessed attribute | Its definition and maintenance binding. Catalogue delivery or establishment can supply both. |

Check actual delivery in any role permitted by the acquisition contract.
Acquiring a different attribute of the same inquiry is insufficient.
Keep ordinary supporting dependencies and [stop behavior](#human-facing-advisory-stop).
Do not introduce discretionary guidance reads to prepare advice.
Preserve Domain and communication checks and the separate authority
for host-generated advisories.

Revisit the [tag family example](revise-proposal.md#survey-run). A
preview of a tag definition alone cannot authorize advice on the focus's
assessed brief. To preserve the example's uninterrupted path, the survey
must receive the brief assessment in a permitted guidance role. Exercise
the supporting route separately. Check advice before and after the first
assessment, including an assessed empty value.

**Advisory history.** Give investigators acquiring the information,
including its maintainer during reassessment, bounded access to earlier
advisories from all permitted authors and their dispositions. Include
pending concerns, rejected objections, reasons and resulting changes
across assessments and displaced entries. Make details available on
demand as historical guidance. Reading them creates no supporting
dependency.

An advisory and its disposition are immutable records of what their
authors thought at the time. A later reassessment of the sender neither
withdraws pending advice nor reopens disposed advice. Only outstanding
advisories require explicit disposition. A maintainer can revisit its
earlier reasoning without reconfirming each disposition. Acquire the
sender's current judgment separately when it matters.

Instruct agents to check relevant history before advising. Repeat a
concern only with a reason to expect reconsideration to help, such as
new evidence, changed circumstances or a flaw in the earlier response.
Exercise the case where C already raised B's concern and A rejected it.
Check whether fresh runs repeat the objection without justification.
Leave that judgment to the investigator.

<a id="report-discovery"></a>
### 3. Execution Reports and their listings are guidance

Withdraw the [earlier provision](#execution-reports) for supporting
acquisition of a report inventory. No current investigation needs it.
If two investigators relied on open listings of each other's reports,
each could trigger another reassessment simply by recording progress,
even while confirming every judgment.

Keep bounded discovery by inquiry, execution and position, including
which reports existed at a particular publication. A later outcome can
be shown separately without changing that history. Allow exact reference
and attribution. Neither the reports nor their listings supply evidence
or create a dependency on further reports.

#### Producer reports and survey startup

Keep the [producer report](../src/lib/contributions/model.ts#L307)
for reporting inability and identifying returned answer designations.
Retire its optional free-form `statement` field. Use [Execution Reports](#execution-reports)
for the investigator's notes about its work. Preserve material limitations
with the qualified answer and keep the [nested request report](../docs/decisions/nested-evaluation-and-acquisition.md#report-and-acquisition)
separate from the investigator's own words.

At startup give both Global and Local Book Survey a bounded listing of
their own earlier progress reports, including reports from interrupted
work. Provide continuation and exact retrieval on demand. This helps a
fresh investigator discover earlier exploration without making every
report a mandatory review target.

<a id="referent-meaning"></a>
### 4. What makes something a referent?

A referent is something explicitly included by reference in the content
of a judgment. Its identity contributes to the judgment's meaning.
This refines the [earlier formulation](#generalized-referents). An
explicit list on an Investigram or item can include a referent even
when the reference is absent from the prose or structured body. The
[Entity discovery test](../test/contribution-exposure.test.ts#L315)
illustrates this with a module named on the enclosing Investigram.

**Choosing a target.** Identify the thing actually included. This may
be an enduring Entity, attribute or inquiry, or the exact assessments
in a comparison. F can cite a₀ in support of a tag definition without
including a₀ in the definition. In that case a change of source alone
need not change the judgment. Changing a referent requires revision.
Count revisions caused solely by referent changes in the slice 3 trial.
Check whether the choice was warranted and review instructions where
investigators routinely include sources as referents just to credit them.

**Reverse discovery.** Keep it for every supported kind, including
host actions and Execution Reports. Discovery follows explicit inclusion.
Apply the same access rules in both directions and preserve the scope of
the reference.

**Naming and describing.** The host validates target identity and access
and records the selection actually delivered. Naming alone requires no
content acquisition. Describing what a record says requires examination
of the relevant material. Enforce delivery mechanically where a structured
contract identifies that requirement. For prose, use instructions,
the publication acknowledgment and independent evaluation to check that
the investigator respected the scope of what it received.

<a id="confirmation-review"></a>
### What does confirmation by reference cover?

Confirmation by reference covers the judgment the investigator reviewed,
including its grounds, qualifications, [referents](#referent-meaning)
and the citations attached to each finding or its grounds. Require
delivery of those citations with their precise attribution before
accepting confirmation. The investigator can specify changes to the
accompanying guidance without restating unchanged citations. Retention
follows from the scope of confirmation. This replaces the separate
[default based on silence](#confirmation-citation-default).

Show which cited sources still need fresh acquisition with the review
material. Distinguish content the producer can establish or reaffirm
in the [same assessment](#same-assessment-citations). Check every
resulting citation against the fresh basis at acceptance. Keep bounded
repair and explicit removal or replacement. Review of a citation alone
cannot supply the material cited.

Test the converse too. F previously cited S for D. Deliver D and
independently supply S as eligible evidence, but omit the fact that D
cites S. Require delivery of the missing attribution and an opportunity
to reconsider before accepting confirmation. The host can verify
delivery. The investigator remains responsible for judging whether S
supports D.

<a id="accompanying-guidance-scope"></a>
### Accompanying guidance without a completed judgment

Broaden the [definition of accompanying guidance](#accompanying-guidance)
to information an investigator provides in connection with its
investigation to help others understand, examine or pursue its work.
It has no independent standing and is always supplied as guidance.
This includes [Execution Reports](#execution-reports) accepted before
an interruption, even when the investigation publishes no judgment.

## Re-review of `eed15a91`

<a id="survey-principles-guidance"></a>
### 1. Organizing principles guide both Book surveys

Change the [initial Book function matrix](#survey-coverage-eligibility)
for REVISE. Global and Local Book Survey receive organizing principles
as guidance only. This covers focus answers, briefs, tag definitions
and family inventories, including complete reads and continuations.
Preserve the other permissions, including eligible architectural evidence
and separately classified host inventories. BOOK can revisit the matrix
and the purpose of survey coverage.

The surveyor can use the organization to decide where to explore and
what development to propose. Ground the coverage judgment in eligible
evidence about the territory explored and the work warranted. A survey
can attribute what a focus established but cannot rely on that principle
to certify the adequacy of the resulting organization. A change to the
principle alone gives the survey no reassessment work through that read.

Keep the [target acquisition requirement](#advisory-target-acquisition).
In the [tag example](revise-proposal.md#survey-run) the survey acquires
the brief assessment before advising on it. Even a full read introduces
no supporting dependency. Remove the alternative in which the survey
takes the brief or another definition as evidence and stops itself.

Preserve validation of the general mechanism. Use Node Characterization
to exercise advice after relying on a definition, the resulting stop
and explicit recovery. Exercise supporting family membership and inventory
refresh with a characterization waiting for a Local Book Survey while
the focus adds a tag. Check the survey's guidance and the caller's
support separately.

<a id="advisory-excerpts"></a>
### 2. Advising on the strength of an excerpt

Allow partial delivery through the [target assessment](#advisory-target-acquisition)
for an objection to a particular claim. Link the advisory to the exact
selection received so the maintainer can see which portion the sender
examined and what was omitted, subject to access restrictions. A bare
item or handle still cannot establish receipt through the target.

The host checks actual delivery and scope. The investigator must examine
enough context and applicable qualifications to justify the objection.
An objection to a collection's completeness requires coverage of the
whole membership. A complete membership inventory through the assessment
can suffice when it identifies the members well enough to establish the
gap. Require further examination where the objection depends on what
particular members say. Keep full review for the maintainer.

Adapt the [NEST cancellation case](../records/validation/nested-investigations/controls.md#disputed-items)
with an eligible sender. Exercise an objection to the guarantee in the
opening excerpt of a large answer. Compare an unsupported inference
about omitted content and preserve the Book-to-Architecture restriction.

<a id="execution-report-types"></a>
### 3. Typed contents for Execution Reports

Use one [Execution Report mechanism](#execution-reports). The host
records identity, author, inquiry, execution and Session position.
The investigator supplies a type keyword and contents. PostCode defines
two generally available types. Investigation contracts can add keywords
and specify the schema and validation rules for each.

| Keyword | Defined by | Contents |
| --- | --- | --- |
| `work-note` | PostCode | Free text about the work, with no required link to an acquisition. |
| `source-relevance` | PostCode | A reference to an actual acquisition in this execution and an explanation of its relevance. |
| `book-survey` | Global and Local Book Survey contracts | Structured progress describing territory explored, perspectives and limitations, with references as specified by the contracts. |

Check that the keyword is available to the investigation, validate the
contents against its schema and check references against the permitted
records at append time. For example, a well-formed acquisition reference
to another execution fails the source relevance check. A work note cannot
satisfy a requirement for a different report type by discussing the same
subject.

Support filtering [bounded discovery](#report-discovery) by keyword.
Use it to supply each survey's own earlier progress reports at startup.
Apply the same retention, attribution and guidance rules to every type.
Exercise a work note from an investigation ending without an answer and
recover it through application inspection. This preserves the ability
to leave a general note when retiring the producer's `statement` field.
Keep material limitations with the answer and inability with the attempt.

<a id="reverse-discovery-scope"></a>
### 4. Selectable scope for reverse referent discovery

Preserve [exact lookup](#referent-meaning) and let callers request
inclusive lookup for an entry or answer. Exact lookup finds explicit
references to the selected identity. Inclusive lookup also finds
references to its structural members and their components. Use the
membership of the selection being examined, including for a historical
answer. Do not follow citations, supporting dependencies or the referents
themselves to expand the search.

Identify the exact target of each match. If B compares item X from A's
answer with another account, inclusive lookup on A's answer finds B
through X. Exact lookup on the answer does not, unless B explicitly
includes the answer itself by reference. This addresses the navigation
gap illustrated by [NEST's disputed items](../records/validation/nested-investigations/controls.md#disputed-items)
without treating a reference to X as a reference to the whole answer.

Keep both scopes on demand and guidance only. Apply access restrictions
to the selected material and matches, with bounded results, permitted
omission disclosure and continuation. Neither scope introduces automatic
notices or dependencies on later matches.

<a id="architecture-advisory-stop"></a>
### 5. Advice between Architecture investigators

**Later refinement.** [Bundled advisories](#bundled-advisories) supersede
the equivalence of independent registration and publication below.

Make the [temporary consequence](revise-proposal.md#failure) explicit.
An Architecture agent ordinarily acquires another agent's current
assessment as evidence to advise on it. If the advisory leaves that
support unsettled and refreshing it requires another execution, REVISE
stops the sender before publication. Moving the advice earlier changes
how much work the sender loses but cannot avoid the stop. Preserve the
advisory and exercise explicit recovery.

Keep agent instructions appropriate for the completed design. Give no
special direction to send advice early during REVISE. Check the failure
and recovery in controlled cases and retain ordinary execution and cost
records. We already need Plan 2, so omit the proposed count of stops
by operation for deciding its priority.

## Re-review of `c6a39054`

<a id="coverage-recommendations"></a>
### 1. What a settled survey recommendation establishes

Keep [organizing principles as guidance](#survey-principles-guidance)
for both Book surveys. The architecture can warrant treating retry
limits separately even after a focus adds the recommended tag. The
survey can maintain that judgment and describe the vocabulary it saw
at the time. A lead open then may since have been addressed.

Even where Book presentation can rely on [settled coverage](revise-proposal.md#survey-coverage),
that coverage cannot establish the current organization. Check the
advisory and its disposition for the response and the current vocabulary
and standing entries for what is in place. Exercise the addition of the
tag after the survey finishes. Isolate the guidance read from independent
supporting routes. Automatic settlement would have no reason to revisit
the survey through that read either.

<a id="referents-and-assessments"></a>
### 2. References to assessments containing an entry

Keep [inclusive lookup](#reverse-discovery-scope) within the selected
entry or answer. A comparison may name an assessment of the collection
X, Y and Z because it disputes completeness. Returning it for each
member would suggest a connection to individual claims the comparison
may never have examined.

Ask investigators to name the entry or item when including a claim by
reference and the assessment when including that particular assessment.
Receipt through an assessment does not determine the referent. A reader
can separately [discover assessments containing the entry](revise-proposal.md#inventories)
and look up references to each. Check that confirmation preserves this
route to the earlier assessment without retargeting the comparison.

### Other clarifications

State the [stop rule](#architecture-advisory-stop) for any sender whose
advisory leaves its support in need of another execution. Explain why a
Book survey's read of organizing principles creates no such dependency.
Use inclusion by reference in the PAGE follow-up and exercise all three
[Execution Report types](#execution-report-types) in slice 2.

## Independent review of `f759d982`

<a id="failed-fresh-assessment"></a>
### 1. Failure, negative findings and earlier standing answers

Keep the [existing failure rule](revise-proposal.md#execution).
An unsuccessful assessment preserves the prior assessment and any
outstanding obligations. If an advisory prompted reassessment, it still
needs a disposition. If a voluntary fresh investigation fails with no
other cause, the earlier answer can remain settled and eligible as
evidence. Accept this consequence even when the failed investigator
expresses doubt about that answer. Failure alone neither withdraws it
nor registers an advisory.

Review each operation and result contract for the negative findings
that can answer its question, on initial assessment and reassessment
alike. A request to draw a diagram can fail when none can be drawn.
The [state-behavior Lens](../src/lib/application/lenses.ts#L50) asks
whether behavior depends on state and requests a diagram if so.
A grounded explanation of statelessness can answer that question.
Reconcile the [diagram requirement and investigator guidance](../src/lib/contributions/state-model.ts#L77)
accordingly. Preserve the diagram requirement for an affirmative
finding. A negative finding can itself be a designated answer.
Keep inability to establish either outcome distinct.

Use ordinary acceptance, revision and [attempt reporting](../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning).
Check failure with and without a prior obligation, ordinary reuse,
downstream access and exact presentation. An application can show a
later failure and its permitted explanation alongside the standing
answer without changing the answer's identity.

<a id="execution-inventory"></a>
### Execution history as a host-maintained inventory

The [later decision on operational history](#operational-history)
supersedes the supporting acquisition proposed here.

Add executions of a given inquiry and their operational outcomes to the
[ordinary inventories](revise-proposal.md#inventories). Let an authorized
investigator discover another inquiry's executions on demand, including
failures with no published answer or investigator-authored report.
Respect Domain, access, disclosure and delivery limits. Reuse or refusal
before execution adds no execution.

Discovery supplies guidance. Permit separate supporting acquisition
for claims about the inventory, with the usual scope, coverage,
continuation, change and recapture rules. Track new executions and
changes to reported outcome metadata within the selected scope.

For example, a page composer can attribute a particular failed attempt
to its exact host record. To say that the most recent completed
investigation failed, it needs supporting coverage of that selection.
A later successful execution affects the latter claim while leaving
the earlier event intact. Exercise both cases with a controlled composer.
Leave presentation choices to PAGE.

Keep [investigator-authored reports and their listings](#report-discovery)
as guidance. The host can establish who reported a concern and the
operational outcome. An investigator needs independent eligible
evidence to conclude that the earlier diagram was wrong.

<a id="fixed-context-and-current-support"></a>
### 2a. Fixed context and current support

Replace the [earlier rule for exact additional context](#exact-input-settlement).
The investigation contract determines the requirement for each contextual
input independently. Preserve [both dimensions of acquisition](#investigatory-and-evidential-roles).

- A particular assessment α is fixed material. Supply it as guidance
  even while current and settled. Confirmation, revision or withdrawal
  creates no supporting obligation through that input. Preserve the
  exact selection on every execution, including a retained follow-up.
- A requirement for maintained judgment X calls for its current
  assessment as evidence. Apply the usual eligibility and settlement
  checks. If mandatory support is blocked, receiving α cannot satisfy
  the requirement.

An investigation can require both. B can also acquire X independently
while investigating a question that specifies only α, even on the first
run. When both resolve to α the host can share delivery while preserving
the distinct roles and receipts. An agent cannot elect to treat an
ordinary evidence acquisition as fixed context to bypass its dependency.

If A confirms X in β, renew eligible support for X under the
[ordinary rules](revise-proposal.md#renewal). Preserve what B actually
received, including α's citations. A fresh B still receives α as fixed
context and obtains X through β if required or independently acquired.
Test both orders, including a waiting caller, a completed consumer and
several contextual inputs with different requirements.

Revise [MODEL's additional input rule](../docs/decisions/attribute-acquisition.md#delivery-roles)
and adapt the [fixed input controls](../test/attribute-acquisition.test.ts#L625).
Distinguish existing designation references from a reference to one
particular assessment. Keep the exact question and any separately required
current support explicit. Never silently substitute a successor for
fixed material.

<a id="keep-organizing-brief"></a>
### 2b. Keep the organizing brief as a separate concern

Explain the motivation in the [Organizing Focus contract](revise-proposal.md#focus).
Today the [first supplied answer](../docs/decisions/focused-book-organization.md#title-and-organizing-brief-in-the-answer)
gives the focus its question. Under exclusive maintenance a survey
needs to establish a focus that has yet to answer. Other organizers
must be able to discover its purpose before its first assessment and
without reconstructing its advisory history.

Keep RECONSIDER's organizing brief attribute on the book. Its stable
key identifies the focus with the operation. Its fixed description
states the enduring concern and scope. Its value is the focus's
revisable judgment about how to frame the question. The answer explains
the organization the focus recommends and why. A survey can suggest
an initial framing by advisory. Only the focus can establish the brief
or revise it. A different concern requires a new focus.

For example, the fixed description might concern how components share
state. The brief could ask how to organize ownership and lifetime, then
expand to include synchronization. Each answer should preserve the
formulation it addresses. Keeping the brief separate also lets an agent
advise on the question itself or acquire that framing on its own.

Simplify the selection. With [one standing entry](#one-standing-entry)
per concern and atomic reassessment of all bindings, the host can derive
the answer's required reference to the sole resulting standing brief
entry. The agent need not repeat that selection. Apply ordinary joint
validation, including review of the referenced material on confirmation.
The link identifies the entry, so equivalent confirmation under a new
assessment preserves the link. Revising the brief requires revising
the answer to select the new entry. Earlier answers retain their exact
selections. The selection supplies no independent evidence for the
rationale.

<a id="mechanical-evidence-delivery"></a>
### 3a. What mechanical evidence tools supply

Keep the [distinction between a finding and its maintained use](#method-bases).
An evidence tool supplies what the method established on the captured
inputs, with the evaluation's scope, coverage and limitations. Apply
Session validity and the method's ordinary retry and reuse rules.
A separately acquired maintained use follows its current assessment
and ordinary change and renewal rules. Preserve [method-specific
access](../docs/decisions/qualified-answers-over-contributions.md#lens-answers-and-engine-selection)
after withdrawal of an organizing use.

For example, [dependents](../src/lib/evidence-access.ts#L92) selects
incoming relationships from a particular dependency evaluation. An
empty selection establishes only what that pass found within its
limits. The [TypeScript pass](../src/lib/typescript/dependencies.ts#L211)
completes its bounded analysis even when some requests are unresolved.
The [provider](../src/lib/typescript/project.ts#L264) reuses the completed
result within the Session. The [partial dependency test](../test/dependencies.test.ts#L284)
constructs an interruption. We found no production example of the
same pass acquiring a new edge on repetition. A hypothetical retry
with more information would still leave the earlier finding on its
actual basis.

Do not introduce an inventory of current incoming relationships for
this query. Check delivery through inspection and analysis tools,
including continuation and [omission of a retained export use](../src/lib/contributions/dialog.ts#L427)
when the response is bounded. Count only the actual acquisitions.
Omission of the use leaves the delivered method finding available.
Refresh a separately acquired use without replaying the analysis.

<a id="mechanical-empty-answers"></a>
### 3b. When does an investigation need a designated answer?

An investigation can answer a question, maintain other retained
information, or do both. Require a designated answer only when it
communicates something useful beyond the other maintained attributes.
That can include explanation, synthesis, qualification or guidance.
For example, Organizing Focus explains the rationale behind its brief
and tags. Node Characterization explains why the node fits where it
does. A reader can use those explanations without reconstructing them
from the individual entries.

Express the distinction in investigation contracts. Keep one inquiry
model and the ordinary answers concern for every inquiry. No additional
classification dimension is needed.

For the [mechanical maintenance inquiries](revise-proposal.md#method-map),
prescribe an [assessed empty answer](#attribute-assessment) on successful
assessment. The method's contract explains why the findings are supplied
through other attributes. The host can record that assessment with the
ordinary grounds, scope and basis without creating a redundant designation
or copying any findings.

Exercise the dependency inquiry with an examined module having many
dependencies and one having none. Both have an assessed empty answers
concern. Inspect the two dependency collections and their qualifications
to learn what the pass established. Preserve the distinction from an
unassessed module or a failed attempt. Apply ordinary confirmation and
settlement rules. An empty answers concern alone neither establishes
an absence of findings nor calls for another execution.

<a id="targeted-page-situation"></a>
### 4. Retire the direct request for targeted organizing help

Keep one [Local Book Survey](#local-survey) per node. Explicitly
retire Page Situation's targeted request for current answer material
as well as historical selections. A direct caller loses the ability
to specify a need and exact selections and obtain a response tailored
to them, including candidate destinations, their underlying questions
and answer availability. A fresh survey asks the same broad question.
Do not silently discard the old request's parameters.

The [original decision](../docs/decisions/book-organizing-investigations.md#page-situation)
anticipated Page Composition as the production caller. The direct
callers we found are [validation code](../scripts/book-organization/run-organizing-trial.mjs#L56)
and [tests](../test/book-organizing.test.ts#L86). We found no existing
human-facing interface offering the operation. Update the [application
integration surface](../docs/decisions/book-map-and-qualified-access.md#integration-surface)
and adapt the harness. Keep direct survey requests and inspection
within ordinary client authority.

Exercise two needs on the same current page, such as concurrency and
failure recovery. Check what a direct caller can request and recover.
Separately exercise [targeted organizing help](revise-proposal.md#a-precise-gap-without-a-new-inquiry-per-need)
through the controlled composer, Node Characterization and Local Book
Survey. Carry the particular need and permitted exact references in
advisories. Where a disposition is needed, request fresh evaluation
to avoid reuse of an earlier outcome. Check the resulting responses
and organization. Keep production Page Composition with PAGE.

<a id="bundled-advisories"></a>
### 5. Independent registration and atomic publication of advisories

Supersede the [earlier ordering for mixed submissions](#architecture-advisory-stop).
The point at which the advisory takes effect determines when to check
its consequences. Keep the same [authorship and access rules](#advisory-authority)
and disposition requirements in both cases.

- **Independent registration.** Advice takes effect immediately and
  survives repair or failure of the sender's assessment. Recheck existing
  support before proceeding. If refresh requires automatic settlement,
  REVISE stops the affected execution before publication.
- **Bundled advice.** Validate the advisory and assessment together.
  Accept both atomically or neither. Allow exact references to material
  established in that publication. An objection still requires prior
  acquisition of its target. Check all incoming obligations, eligible
  support and justification before acceptance. The sender cannot rely
  on a claim it has found unwarranted.

An Organizing Focus that examined a node's assignment assessment can
publish a new tag and advise the characterization about those assignments
with an exact reference to the new tag. Exercise acceptance, rejection
and repair that removes the tag. No advisory from an unaccepted version
survives. The agent remains the author. Keep contract-generated placement
notices distinct.

Check settlement after all publication effects. A state investigator
can publish a justified diagram and advise the functionality investigator
whose answer it used. The advisory can leave the functionality inquiry
unsettled and the diagram unsettled through that dependency. Preserve
both the publication and the advisory. If further execution is needed,
REVISE reports `automatic-settlement-not-implemented` for settlement
separately from successful publication. An explicit trial sequence can
reassess the source. Plan 2 will coordinate that work. Eligible renewal
after confirmation can settle the diagram without another run. A relevant
revision gives its maintainer work.

Contrast both timings in the human-facing and characterization controls.
Also check a sender that received the target only as guidance. Recheck
any independent supporting routes.

<a id="advisory-capacity"></a>
### 6. Accumulated advisories and full review

Retain full reassessment and extend the existing [capacity validation](#discovery-and-capacity).
Alongside the growing family, keep a useful family small and vary the
outstanding advisories. Include distinct objections, repeated concerns
from different authors and an unsuccessful attempt that leaves the work
outstanding. Check how much material must be delivered and how much work
it takes to investigate and dispose of the objections. Related concerns
can share a reason where appropriate. Every accepted advisory still
requires a disposition.

We have no observed rate of accumulation. The [NEST focus trial](../records/validation/nested-investigations/README.md#L80)
shows the cost of an ordinary reassessment without advisories. We expect
the effort of investigating several distinct objections to be a more
plausible constraint than the size of the advisory records alone.
One investigator can send several advisories. Other investigators can
still acquire unsettled material as guidance and advise on it.

Accept the risk that at fixed limits a maintainer may be unable to
complete review for the rest of the Session. Even unaffected entries
then remain unavailable as settled support. Show what remains readable,
the limiting resource and any supported recovery. Retrying with the
same insufficient total allowance cannot resolve mandatory input that
exceeds it. Revisit the design if representative work exposes a practical
problem. Defer admission limits and incremental disposition. No separate
stress-testing program is needed.

<a id="report-use-and-review-controls"></a>
### Execution Reports and remaining validation recommendations

Keep [typed Execution Reports](#execution-report-types). The Book surveys
already need a contract-defined type for progress. Let their contracts
define it through the common mechanism. Retain the optional PostCode
`source-relevance` note. An acquisition receipt identifies what arrived.
The note can explain why the investigator looked there and what it
learned, which can help a later investigator decide what to examine.

The [report history checks](revise-proposal.md#validation) cover the
acquisition link and its validation. Also exercise its usefulness.
During reassessment let the investigator consult an earlier relevance
note and follow the link to identify a source worth examining again.
Compare what the investigator can recover from the receipt alone.
Check whether the note helped direct the work and whether the resulting
judgment has fresh eligible support. Reading the note neither reacquires
the source nor establishes its claims.

Carry the remaining controls into the proposal.

- Select each interpretation exactly when two share the same model
  but have different grounds or follow-up options. Preserve attribution
  when one Projection includes both a maintained use and a literal reuse
  of the same item after a citation change.
- Exercise [independent advice](#bundled-advisories) followed by an
  evaluation request in one ordered batch. Check the sender's support
  before the second action. Compare advice bundled with publication.
- Exercise two settled, incompatible accounts where only a Book reader
  recognizes the conflict and a fresh Architecture investigation leaves
  it unresolved. Check whether a second permitted reader discovers the
  contrary account after [retirement of automatic warnings](#retire-inconsistency-reports).
  Preserve Domain isolation throughout.
- Move a bounded [capacity check](#advisory-capacity) and review of a
  large prior judgment into slice 3 before the switch. Put a decisive
  qualification beyond the first excerpt. Distinguish a missing
  continuation from exhaustion of the total allowance. Keep broader
  live comparisons in slice 5.

## Independent re-review of `be91e1a1`

<a id="standing-and-startup"></a>
### 1. A specified input can remain required after displacement

Clarify [fixed context and current support](#fixed-context-and-current-support).
B can require a₀ on every execution. It cannot require a₀ to remain
standing. A controls that decision and displacing a₀ could otherwise
permanently prevent B from reassessing its own work. Reject such a
prerequisite when validating a contract or proposed follow-up.

Supply fixed a₀ as guidance throughout. If B needs current support,
require the assessment of X separately, including its assessed empty
value. Preserve standing checks on particular on-demand reads and on
proposed outputs. A lost supporting input can still stop a running
investigation when refresh is impossible. It does not become a
prerequisite for starting again. Exercise the [same option](revise-proposal.md#assessment-selection)
after supersession, withdrawal and re-adoption.

<a id="operational-history"></a>
### 2. Operational history is always guidance

Withdraw the [earlier proposal](#execution-inventory) to let investigators
acquire execution listings as evidence. The host can accurately report
what ran and how it ended. Every execution changes that history even
when all judgments stand unchanged. Two inquiries relying on each other's
latest attempt could keep creating work for each other indefinitely.
Even opening a survey could disrupt use of a focus's definitions if the
focus had relied on the survey's full execution listing.

Keep bounded discovery and exact historical attribution across Domains,
subject to existing access restrictions. A composer can identify a
particular failed attempt. The application can show the latest outcome
from host records alongside the maintained answer. No demonstrated need
justifies a special grant to Page Composition or a separate Domain for
investigations of operational history. Keep the evidence rules for
maintained judgments and entry inventories unchanged.

<a id="evaluation-with-advice"></a>
### Acquiring a new advisory target and requesting evaluation

Keep the [target acquisition rule](#advisory-target-acquisition) uniform.
The survey that establishes an organizing brief must receive the accepted
definition and maintenance binding before advising on it. Likewise a
characterization seeking help can first register or resolve a Local Book
Survey and receive the definition and binding of its unassessed answers
attribute. An attempted registration alone supplies neither. If resolution
finds an assessed attribute, acquire its assessment as usual.

These cases justify offering [evaluation with an advisory](revise-proposal.md#evaluation-with-advice)
in REVISE. After receiving the target, the agent can suggest an initial
framing or explain a gap and request evaluation in one exchange. Preserve
the semantics of independent advisory registration followed by an explicit
evaluation request, including the intervening support check. Accepted
advice survives a stop or a refused or failed evaluation. Preserve both
permissions and the choice of ordinary or fresh evaluation. Advice alone
remains available.
