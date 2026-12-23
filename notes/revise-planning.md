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
REVISE onward and [limiting each concern to one standing entry](#one-standing-entry).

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
explicit, manually sequenced execution. Plan 2 orchestrates settlement.
Apply the combined design's settlement requirements and failure semantics
in REVISE. Wherever automatic settlement would be necessary, handle its
failure with a distinguishable reason indicating that automatic settlement
is not yet implemented. Preserve actual failures such as communication
errors and budget stops with their own reasons.

This deliberately revises §15's allowance for [NEST's use of unsettled inputs](../docs/decisions/nested-evaluation-and-acquisition.md#changes).
No interim execution strategy is needed. Checks that establish settlement
from retained assessments and equivalent renewals can succeed in REVISE.

| When automatic settlement would be needed | Consequence of its failure |
| --- | --- |
| Required startup support | Report the blocked prerequisite before opening the execution. |
| Optional on-demand acquisition | Explain unavailability. The agent can continue on other evidence. The failed request establishes neither exposure nor absence. |
| Already delivered support requires refresh | Stop the affected execution, even if the caller's own advisory triggered the refresh. Preserve the accepted advisory. |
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

The exact grouping of attributes into inquiries and the representation of
shared execution history remain open. A single module dependency inquiry
maintaining relationships, occurrences and recognition coverage is an
example to check against the actual methods.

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
