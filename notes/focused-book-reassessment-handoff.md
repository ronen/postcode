# RECONSIDER handoff from focused book organization

The [focused-book plan](../docs/plans/focused-book-organization.md) is implemented. The [integrated implementation and validation report](../records/validation/focused-book-organization/m6-integrated.md) describes the delivered inquiry and answer contracts, direct focused executions, qualified map captures and trial limits. This note carries the remaining maintenance, advisory and execution questions into RECONSIDER design and evaluation.

The authoritative starting points are:

- [Inquiry establishment and contract-conforming answers](../docs/decisions/inquiry-establishment-and-answer-acceptance.md): stable inquiry identity, fixed operation/result contract, atomic supplied first answers, terminal partial retention and reuse.
- [Declared association dependencies and answer membership](../docs/decisions/declared-association-dependencies.md): exact association dependencies, narrow cause propagation and known-change timing.
- [Focused book organization investigations](../docs/decisions/focused-book-organization.md): Organizing Focus and Node Characterization, capability boundaries, same-submission coverage and final atomic direct execution.
- [Reassessment integration](../docs/plans/focused-book-organization.md#reassessment-integration): the adopted plan's integration boundary and obligations for subsequent work.

Retain this handoff through RECONSIDER design and integrated validation. Revisit it when that work has incorporated, resolved or explicitly deferred the integration questions; it need not become a permanent second statement of the contracts.

## Responsibility, support and integration boundaries

Maintenance responsibility, cross-investigation revision policy, review targets,
successful omission handling and operational invocation are deferred to RECONSIDER.
The following describes anticipated integration rather than requirements on its
eventual design. Broad organizers now supply focused answers in their own
productions, and the focused investigations also execute independently.

One anticipated approach is contract-defined maintenance scopes corresponding to
these inquiries, with advisories for external additions, revisions and withdrawals.
Such a policy would need to cover additions to an established characterization,
not merely modifications of existing assignments. Since the title and brief are
part of the Organizing Focus answer, responsibility for that designated answer
could cover them without a separate metadata responsibility rule.

### Authority to revise inquiry answers

Generalize or replace the [interim focused answer restriction](../docs/decisions/focused-answer-revision-authority.md)
when introducing inquiry-level revision authority. M4 binds direct focus and
characterization answer changes to the executing inquiry’s exact result. A
candidate broader policy would allow producers to revise their own inquiry’s
answers and to supply a first answer to another inquiry when expressly permitted.
Decide separately who can subsequently revise or withdraw that supplied answer.

Exercise two inquiries of the same operation, an organizer-supplied first answer,
and a withdrawal that names designations from several inquiries. Check map
association authority separately, including permitted revisions of associations
established by another producer.

### Overlapping assessment coverage

Assessment coverage does not uniquely identify a future maintainer. A survey can
create a relationship assertion selected into both an Organizing Focus answer and
a Node Characterization answer; both may satisfy the coverage contract. RECONSIDER
must distinguish the initial assessment on whose behalf the association was
established from other answers that select it, with a contract-validated binding
rather than choosing the first or latest covering designation. ORG-ROLES does not
require exclusive coverage or implement that binding. Under a stable-responsibility
policy, later selecting an existing association into a different focus's answer
does not transfer responsibility. Regrouping must respect that binding; a transfer
capability, if needed, requires a separate design.

### Known change versus resolved support

The known-change rule in the [declared-dependency contract](../docs/decisions/declared-association-dependencies.md) does not establish that current support has been
settled. For an ordinary current-map tag assignment, its tag-definition dependency
is support for a current organizing judgment. If definition d₀ is superseded by
d₁, a new assignment referring to d₀ and disclosing the change does not by itself
constitute successful reassessment. The intended RECONSIDER integration must ensure
the current definition and relevant change have been assessed. This does not
require accepting the newest definition uncritically; disagreement can be addressed
through the proposed advisory mechanism if adopted.

Material explicitly examined as historical information is different: an inquiry
about organization under d₀ may preserve that interpretation. The historical role
must follow its contract or identified question, not merely an exact reference in
a newly authored output. ORG-ROLES still does not generate a new reconsideration
cause from a displacement already known at acceptance; absence of that cause is
not evidence of completed reassessment. RECONSIDER must reconcile and validate this
boundary with its current-support rules. Include a controlled d₀/d₁ case with an
earlier assignment needing reassessment and a new assignment deliberately referring
to d₀. Later publication alone must not settle either the supporting-information
issue or a pending advisory. This is an integration handoff, not implementation of
reassessment completion in ORG-ROLES.

### Dependency and discovery integration

RECONSIDER must explicitly integrate the declared-dependency and membership routes
from the [declared-dependency contract](../docs/decisions/declared-association-dependencies.md), including concerns whose sources were never acquired. Its completion
checks must account for those causes, and unchanged delivered inputs alone cannot
justify mechanical confirmation when a declared dependency needs assessment.
Source-renewal equivalence must preserve relevant dependency behavior. Specify
which declared-dependency paths enter downstream-support checks: filtering a known
cause from current status must not erase the retained path used to recognize
circular support. Status propagation and evidential independence remain distinct.

That integration must preserve the narrow cause categories in the [declared-dependency contract](../docs/decisions/declared-association-dependencies.md), rather than
treating every dependency as production exposure or inferring narrower actual
exposure from them. Direct immutable content and qualified associations with
contract-declared dependencies remain distinct; ordinary citations do not acquire
declared-dependency semantics. Reconcile historical-guidance and exact-identity
selection roles with these routes. Keep ORG-ROLES' general non-book dependency
validation; add cross-mechanism settlement, downstream-support and confirmation
cases in RECONSIDER. These are handoff obligations, not additional reassessment
implementation within ORG-ROLES.

Architectural-account discovery associations are another RECONSIDER integration
question. An organizer may have created Entity uses exposing an Architectural
Survey account independently of its answer designation. When determining who
maintains those uses, assess whether the account inquiry needs additional guidance,
answer membership or discovery support. Its existing inventory, acquisition and
revision tools may suffice, and the responsibility mechanism may itself supply
the relevant associations. ORG-ROLES does not prescribe a new lookup mechanism or
extend the account investigation's assessment obligations in advance.

## Possible advisory destinations

If advisories are introduced, Node Characterization could propose changes to the
vocabulary when existing tags do not adequately express the node's situation.
Selecting tags for the node remains distinct from defining those tags: proposals
to add, redefine or withdraw vocabulary can be directed to the relevant
organizing-focus inquiry. This does not grant Node Characterization direct tag-creation
authority or introduce advisories within ORG-ROLES.

If an Organizing Focus inquiry identifies a concern requiring new organizing
inquiries, it can record that need in its answer. An anticipated advisory mechanism
could also let it submit
an advisory about a relevant upstream Organizing Focus answer when the concern
challenges that focus's brief. The recipient can revise its own focus but likewise
cannot establish new inquiries.

Book-survey's coverage answer, which includes limitations and unresolved leads,
could provide an advisory target for a broader organizing gap. A page-situation
answer could be the target when the gap concerns its particular page and request.
On assessment, those organizing investigations can establish any warranted new
inquiries. Recording such a need would not itself authorize background work or
promise immediate action. Whether and when an advisory causes reassessment,
including during acquisition by another inquiry, is deferred to RECONSIDER.

For example, a node assessment might find that the existing state-sharing tags do not distinguish the concern its page needs to explain. It could propose refining the relevant focus's tags. If that focus instead finds a genuinely separate concern is needed, it can report the need to the broader organizer through a survey or situation answer, if RECONSIDER provides that advisory route. It cannot solve the limitation by establishing another focus itself.

## Publication and integrated reassessment

ORG-ROLES completion will establish that the focused inquiries are implemented,
organizers can supply their answers, and their independent assessment capabilities
are verified. Approval of the plan does not itself establish those capabilities. Binding maintenance responsibility and operating the reassessment
process remain separate work.

Two risks remain separate from the inquiry decomposition:

- Initial answers may share broad actual survey exposure. No narrower independent
  evidence history follows from naming a focused inquiry.
- Publishing organizing changes can affect collections that acquired accounts or
  rationale depend on. Automatic refresh could therefore cause nested work or
  cycles. Focused inquiries alone do not establish convergence or affordable total
  work.

### Reciprocal reassessment trial

An integrated RECONSIDER trial should exercise tag changes that make node
characterizations need reassessment, followed by those characterizations finding
evidence that warrants revisiting the focus. Start with iteration between completed,
atomically published assessments, using advisories for proposed changes if
RECONSIDER adopts advisory-only revision. Distinguish
independently discovered evidence from conclusions inherited from the revised tags.
If this cannot obtain necessary feedback or causes excessive repeated work, revisit
intermediate publication on that evidence; ORG-ROLES does not add a tags-only
publication exception.

A concrete fixture can follow this sequence; the labels below identify retained objects, not particular source-code facts:

1. A survey supplies an Organizing Focus answer defining a Shared state tag and a Node Characterization answer assigning that tag to a PageNode. The assignment depends on the exact tag definition. Both answers retain the survey's actual production exposure; supplying them does not require two extra agent executions.
2. A later direct execution of the focus acquires new evidence and publishes a revised definition with its answer in one final atomic contribution. The earlier assignment and the characterization answer selecting it acquire the applicable dependency concerns, even if the definition was originally supplied alongside the assignment without a separate acquisition.
3. Node Characterization reassesses the page against qualified evidence. If it finds the revised definition inadequate, it may propose a change to the focus through an advisory, if that mechanism is adopted. Merely repeating a conclusion inherited from the old tag definition does not make it independent evidence for changing the new definition. Node Characterization still cannot define the tag itself.
4. The focus assesses the proposal; any resulting answer and organizing changes are published atomically. The operational mechanism must determine which concerns or advisories remain unresolved and which inquiries need further work. Test that a new publication, known-change disclosure or unchanged acquired inputs do not alone count as settlement.

Compare this with the historical-reference case above: a revised assignment can deliberately cite an old definition without that citation proving that current support was reassessed. Observe accepted outputs, exact concerns, advisory disposition, collection-triggered refresh and total work throughout the sequence. The aim is to test useful progress and expose loops, not to assume that narrowing inquiry scope guarantees convergence.

Evaluation of these risks with an operational reassessment mechanism is deferred
to RECONSIDER. ORG-ROLES trials can record relevant observations but should not claim
to validate machinery that does not yet exist.

## RECONSIDER integration checklist

Carry these compatible changes into RECONSIDER's design and validation, alongside
the responsibility and dependency interfaces above:

- **Inquiry identity and historical briefs:** select the retained inquiry rather
  than reconstructing it from its current brief. Preserve its fixed operation and
  contract, actual delivery history and qualified alternatives. Apply any adopted
  historical-information dependency treatment without erasing receipt history.
  Exercise alternative briefs and withdrawn standing answers without inventing a
  new inquiry or choosing the newest brief by default.
- **Outcomes and partial retention:** update the completion baseline and fixtures
  for the [answer-acceptance rules](../docs/decisions/inquiry-establishment-and-answer-acceptance.md#answer-acceptance-and-partial-retention). Content-only retention is not successful reassessment
  and must not trigger omission-based withdrawal or advisory rejection by omission.
  A contract-conforming limited or unable-to-answer form does not by itself decide
  the execution outcome. Earlier accepted submissions survive later failure.
- **Publication and advisories:** distinguish recording an advisory during an open
  evaluation from publishing standing outputs. Preserve final atomic publication
  for focused investigations and successive complete submissions for broad
  organizers; apply the adopted refresh rules after accepted publication. Advisory
  support alone does not require a tags-only intermediate-publication exception.
- **Membership and maintained outputs:** if omission-based withdrawal is adopted,
  apply it to unaddressed maintained review targets, not merely associations absent
  from the new answer. An inquiry may explicitly confirm a maintained association
  outside its answer membership; an independently maintained association is not
  its withdrawal target. Controlled regression verified that a revised answer can
  omit a still-standing assignment. The live trials did not demonstrate that
  deliberate choice. The human accepted this limitation for the completed
  implementation. For reassessment evaluation, compare the investigator’s
  grounds, its answer membership and the placement’s standing as described in
  the [watchlist entry on excluded standing placements](evaluation-watchlist.md#excluded-standing-placement).
- **Discovery uses and integration evidence:** specify the maintenance scope and
  access for Architectural Survey discovery associations discussed above. Validate
  shared-exposure and refresh behavior with the operational reassessment mechanism;
  focused ORG-ROLES trials do not establish integrated cost or convergence. Update
  RECONSIDER's names, descriptions and governing revision references to Organizing
  Focus and Node Characterization to match the adopted focused-book contracts.

## Acceptance and reuse changes adopted during package review

Terminal coverage or fulfillment shortfalls are reusable outcomes even when no eligible new content survives reference closure. An ordinary equivalent request reports the retained shortfall; explicit fresh execution permits another attempt. Content-only retention neither supplies a fulfilled answer nor opens the survey gate, and cannot complete reassessment. Preserve the distinction between attempt reporting and the standing of earlier accepted answers.

If repair ends without an eligible final submission, the adopted fallback preserves reference-closed content from the most recent eligible earlier submission, never a union of attempts. No identity proposed by a failed submission is established, including answer-free registrations. Other termination causes retain their existing reuse policy; retaining earlier content does not reclassify a final invalid or unauthorized attempt. RECONSIDER's completion and retry logic must integrate these outcomes without treating them as successful assessment, omission withdrawal or advisory disposition.
