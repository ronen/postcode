# Information model and dependency tracking

Status: completed
Created: 2026-12-17
Updated: 2026-12-18
Superseded by:

## What the work should make possible

An investigator uses one account of a queue's threading assumptions.
Another producer adds a competing account. Show why the first judgment
deserves another look, even though the first account still stands.
Contrast a page with two independent tag assignments. Adding a third
should reach a reader of the set. Show why it need not reach a reader of
one assignment, and why a particular investigation might still have
received the set at startup.

For each case let a reviewer reconstruct what was delivered, what was
selected, what changed and how the change reached a particular judgment.
Keep earlier captures exact. Give investigators a practical way to find
the right information without forcing them to receive every account.

## Decisions and boundaries

The [attributes and entries decision](../decisions/attributes-and-entries.md) defines
how producers establish and revise qualified information. [Attribute
acquisition](../decisions/attribute-acquisition.md) defines what investigators
can discover and receive. [Publication dependencies](../decisions/publication-dependencies.md)
specifies how later changes reach earlier work. The [controlled comparisons](#controlled-comparisons)
exercise these rules together.

Coordinate [application behavior](../app-specification.md#immutable-results-and-interpretation-history),
[terminology](../core-concepts.md#informand-and-attribute) and
[constraints](../architectural-constraints.md#retained-interpretation).
Preserve the [foundation](../../foundation/product-design.md#retained-architectural-understanding-and-continuity),
[common contributions](../decisions/common-analysis-contributions.md),
[exact application answers](../decisions/qualified-answers-over-contributions.md),
[answer acceptance](../decisions/inquiry-establishment-and-answer-acceptance.md),
[structured content](../decisions/structured-architectural-explanation.md)
and [Domain boundary](../decisions/investigation-audience-and-domain.md#investigation-designations)
outside the decisions' explicit changes.

One implementation plan keeps the meaning of new acquisitions and their
consequences together. Splitting delivery and derivation into separately
released contracts would require temporary rules for an empty attribute
catalogue, alternatives, answer membership and literal data. Review the
mechanisms separately during development. Reconcile them before claiming
conformance. Approval does not authorize implementation or hosted work.

Stay within the unchanged-input Session. Preserve reuse, exact presentation,
internal application access, explicit fresh investigation, existing book
operations and qualified history. No persisted-book migration, change of
inquiry lifecycle, mandatory refresh, automatic execution, generalized
evidence eligibility, maintenance assignment, advisory handling, Book
function or Mechanism classification, confirmation, renewal, cause clearing,
budget coordinator or page composition. No temporary substitute for any
of these. Keep the existing brief, fixed relationship objects, endpoint-pair
lookup and organizer permissions where applicable.

### Risks and implementation discretion

The Domain rule makes each attribute a single population. It excludes a
Book entry on an Architecture key even when the reader could filter that
entry out. Check that separate accounts and permitted cross-producer work
remain practical. Assess the loss of agentic displacement of mechanical
findings using the [four readers of an exports challenge](#exports-challenge).

Implementation can choose representation, traversal strategy, retrieval of
omitted review material and delivery sizes within the contracts. Escalate
any need to change publication semantics, compatibility, access or supported
workflows to the human before proceeding with that change.

## Success criteria

- A producer can establish an unnamed Entity, add a discoverable question
  or collection, supply alternatives and amend qualified entries atomically.
  Another investigator can find and use them without guessing keys.
- The host rejects forbidden publications on every path. Mechanical
  answers retain their method, limitations and history. Independent
  interpretations are discoverable and cannot revise a method's account.
- Exact receipts and publication boundaries explain why the same selection
  can lead to different warnings. Every controlled change below has the
  expected cause identities and surviving routes, including expected absences.
  An omitted alternative is never reported as delivered.
- Current inspection, captured answers, status, agent notices and displayed
  qualification agree at their respective positions, within Domain and access
  limits. Warning status alone changes neither standing nor ordinary reuse.
- Real investigators can discover and distinguish relevant accounts,
  revise qualified work and produce useful book assessments. Report missed
  accounts, excessive warnings, repair and cost alongside successes. Resolve
  material failures or present them for human disposition before closure.

## Milestones

Use the [task protocol](../../dev/task-protocol.md) when implementation is
authorized. Preserve buildable slices, existing public paths, cancellation,
Session validity, resource guards, credentials and disclosure boundaries.
If a slice requires a temporary adapter, identify its consumers and removal
point. Keep incomplete semantics internal. Never use compatibility paths
to bypass authority or silently report complete status.

### Establish and amend

Start at the [ledger](../../src/lib/contributions/ledger.ts) and
[contribution model](../../src/lib/contributions/model.ts). Introduce schemas,
reserved and dynamic keys, exact definitions, typed entries and atomic
establishment events. Carry local references through validation, replay,
repair and terminal retention. Preserve owner access and stable designation
addresses. Exercise an unnamed Entity through a qualified answer.

Map every current target and declared reference, including book roles,
answers and agent-created uses. Check which producers publish Book-domain
Entity topics. Distinguish supported workflows from the [controlled Book
annotation](../../test/book-foundation.test.ts) and identify any that now
need a separate Book key. Verify that the annotation remains possible
without affecting Architecture attribute catalogue membership.

Audit [module](../../src/lib/contributions/modules.ts)
and [native](../../src/lib/contributions/native.ts) producers against the
[method table](../decisions/attributes-and-entries.md#method-authority).
Record each family's actual target, basis, scope, grouping, designated
producer and delegated policy. Check the [native identity boundary](../../src/lib/contributions/native-identity.ts)
independently of amendment rights. Bring a material mismatch back for design
resolution before weakening a method guarantee.

**Exit.** Demonstrate atomic cross-producer acceptance, rejection, authorized
and unauthorized revision, history and recomputation. Review acceptance
and production authority independently before wider integration.

### Discover and deliver

Replace identification and topic selection across startup, on-demand
[acquisition](../../src/lib/contributions/production.ts), [discovery](../../src/lib/contributions/discovery.ts),
[dialog](../../src/lib/contributions/dialog.ts), tool and submission schemas,
guidance, validation, repair and transport. Coordinate the [wire protocol](../../src/lib/investigation/openai/contribution-protocol.ts),
versioning, reference translation, fixtures, evidence tools and usage reports.
Use consistent entry, attribute catalogue, cause and warning vocabulary.
Keep internal naming discretionary. Verify the replacement of `association` in requests and membership,
`concerns` in qualified responses and `restricted-concerns` in notices.
Verify bounded responses and omissions,
including unavailable required material and mixed contributions.

Record delivery purpose, exact notices and per-publication inputs. Integrate
[name resolution](../../src/lib/subject-resolution.ts), inspection, state-model
bearers, map labels and [exports construction](../../src/lib/exports/content.ts).
Replace role-based method selection with precise keys and basis checks.
Check every other method-specific consumer, application result contract,
identity method and presentation affected by changed selections. Preserve
private investigator handles, exact client access and source-output limits.

**Exit.** Audit each supported operation against the [delivery roles](../decisions/attribute-acquisition.md#delivery-roles).
Check subjects, parameters, additional context, startup and subsequent
acquisitions against recorded receipts. Include identical selections that
share a response in different roles. Trace an actual protocol exchange
through retention, subsequent acquisition and application inspection.
Demonstrate frozen continuations and independent access to earlier and
current answers. Verify actual receipts before using them for causality.

Once these paths work, the implementation agent may run the [live discovery
trial](#live-verification) early under separate authorization. Check whether
agents can recognize an Entity and find a dynamic account from structural
information and the attribute catalogue alone. Use the result to refine
delivery and guidance. Include the trial in request estimates and limits.
Verify the final production instructions in the integrated system.

### Derive and disclose

Integrate [status](../../src/lib/contributions/status.ts) and
[dependency traversal](../../src/lib/contributions/association-causes.ts)
with attribute, declaration and discovery events. Derive from the actual
publication boundary. Apply timing and knowledge of direct changes
separately on each route. Preserve historical selections, producing-context
routes, typed dependencies and exact cause identity. Replace inherited literal status
throughout notices, acquisition, client snapshots, displays and reports.
Review invalidation and cache keys against captured state and method versions.

**Exit.** Run the controlled comparisons through host acceptance and public
read paths. Inspect routes, restricted disclosures and negative controls.
Obtain intermediate independent review of timing, propagation, termination
and information access before drawing conclusions from integrated trials.

### Exercise the complete system

Run the focused contribution, provider, dialog, application, book and
presentation suites, then `npm run check` and `npm test`. Review changed
expectations individually. Retire transitional selectors, representations
and protocol aliases. Verify no supported operation bypasses new acceptance,
emits obsolete protocol terms or relies on stale status derivation.
Run [live verification](#live-verification) on the final affected production
instructions. Update descriptive architecture, capabilities, examples and
operational documentation to describe observed behavior and limits.

**Exit.** Preserve a qualified validation report with evidence, failures
and uncertainties. Review the integrated behavior independently under the
task protocol. The human determines review sufficiency and disposition of
consequential findings. Report unresolved verification gaps explicitly.

## Controlled comparisons

Use small histories with named producers, acceptance positions, exact
receipts and frozen before/after captures. Hold unrelated inputs fixed.
For each expected warning inspect the original change and immediate routes.
For every expected absence check that no independent route was accidentally
removed. Compare cached and uncached reads and different acquisition orders.

### Structure and authority

| Exercise | Required observations |
| --- | --- |
| Empty and atomic establishment | Zero attributes where allowed, predefined empty values where applicable, same-pool references across producers, separate provenance, repeat submission and rejection without leaked keys or events. Test terminal fallback after a later invalid repair with independent and dependent content. |
| Admission to probe scheduling | Replace across two compatible dynamic concerns. Check old and new consumers, exact historical selection, replacement link, grounds, unchanged definitions and no transfer of future interest. Reject a different informand, incompatible book roles, an unauthorized endpoint and one invalid target among many. |
| Mechanical findings | Adapt [module displacement tests](../../test/contribution-modules.test.ts). Keep agent attempts as rejection cases. Include a different method, forged provenance, unrelated authorized peer, mixed withdrawal and both directions of a structurally eligible move in a controlled schema. Test permission separately from incompatibility. |
| Authorized displacement | Use controlled authorized producers for naming findings, aggregate exports and individual claims. Check separate support and qualifications, attributable grounds, later causes affecting the displacement, competing revisions, no reinstatement, equivalent recomputation and repeatable capture identity. No new user-facing revision operation. |
| Application selection | Compare empty attribute, complete zero exports, partial and unavailable findings. Inspect a fresh method-specific result and earlier exact capture after a challenge and after authorized displacement. Preserve historical standing, exact evidence and alternatives. |
| Predefined names | Verify general lookup of method-supplied module, symbol and group names under `name` with their exact origin. Anonymity and generated handles alone yield no name match. Test separate navigation by handle. |
| Other name cases | Exercise the [four names](../decisions/attribute-acquisition.md#name-lookup), `Name`, unstructured data labelled `name`, unfamiliar valid labels, unnamed state-model bearers, cross-Entity ambiguity and reuse of a withdrawn name. Moving a name to a different label removes the standing match. An alternative in the same concern affects its readers. An independent operations name does not. |

### Visibility and discovery

1. Acquire an empty attribute catalogue. Establish a visible empty attribute,
   then add its first entry, change its value and withdraw the last entry.
   Only establishment changes the attribute catalogue. Compare a frozen
   continuation and new lookup. Check hidden establishments, empty values,
   current-address and all-history scopes, bounded listings and absent access.
2. Reject a Book entry under an Architecture concern key, at establishment
   and later, and the converse. Permit a separate Book key. Permit an
   Architecture alternative contributed by a Book organizer under Architectural
   Survey. Its addition affects an earlier Architecture reader. Omit an
   eligible standing alternative for space and change its support. It still
   counts. Repeat with a restricted Book cause reaching that Architecture
   entry through the organizer's inputs. Verify bounded warning, no hidden
   details or false exact knowledge and no cross-Domain reuse of listings.
3. Separate registration from answering, relationship discovery from
   assertion changes, and exact handles from acquisition. Exercise first
   matches, withdrawal of assignments and assertions, stable endpoint and
   pair discovery after withdrawal, map access and discovery of questions
   answered by another producer. Preserve the current-answer acquisition
   needed for destination choices.

#### Direct and supplied Architectural Survey answers

In separate histories publish an Architectural Survey answer about the
same module. Start with identical visible definitions under Architecture
and Book access. After publication have another producer establish two
empty attributes on the module at separate acceptance positions. Trace
only routes from these establishments through the module's attribute
catalogue.

| Execution and support | Architecture establishment | Book establishment |
| --- | --- | --- |
| Direct Architectural Survey acquires the subject module's catalogue at startup | Cause | No route |
| Book Survey acquires the catalogue with Book visibility and supplies the answer | Cause | Cause through the survey's support. Architecture readers see only a restricted warning. |
| Book Survey knows the module's identity and supplies the answer without acquiring the catalogue | No route | No route |

In both supplied cases keep the module out of the Book Survey's subjects
and additional Entity context. Inspect the actual producer's receipts,
including visibility and captured position. Supplying an answer neither
runs Architectural Survey nor creates a receipt for its startup inputs.

<a id="exports-challenge"></a>
#### Four readers of an exports challenge

Add a dynamic account of runtime registrations alongside mechanical exports.
Revise the dynamic account and compare four readers.

| Reader | Expected observation |
| --- | --- |
| Acquired the module's attribute catalogue before establishment | Establishment raises a cause. Revision alone leaves the attribute catalogue unchanged. |
| Starts with the module as subject after establishment | Can find the definition and acquire the value separately. |
| Acquired only the reserved exports value | May miss the challenge. Neither establishment nor revision raises a cause through that value. |
| Acquired the dynamic concern | Can receive a cause from its revision. |

Repeat with an inconsistency report. Inspect its exact endpoints, discovery,
disclosure, unchanged standing and earlier captures.

### Paths and timing

| History | Check |
| --- | --- |
| Queue opinions | Acquire one of two alternatives. Add a third, change the unseen alternative's support, then displace the selection. Trace consequences for the reader without flagging independent siblings. Repeat for individual collection members, the whole collection, empty values, excerpts, grounds and actual shared support. |
| [Continuing production](../decisions/publication-dependencies.md#continuing-production) | Run A, F and N with and without C, for mechanical and agentic producers. Check A's surviving cause, no invented acquisition of E₂, earlier success followed by failure, inputs arriving after publication, unrelated producers in the pool and a fresh execution. |
| [Empty attribute catalogue](../decisions/publication-dependencies.md#establishment-in-an-empty-attribute-catalogue) | Exercise self-establishment, later establishment by the same producer, exact notice from a third producer, c acquired before and after K, mere refreshed listing and late notice. Keep only surviving routes. |
| [Joint revision](../decisions/publication-dependencies.md#joint-revision) | Adapt [the designation test](../../test/contribution-exposure.test.ts). Ordinary acquisitions preserve the path through D1. Historical review alone omits it. Review followed by separate support restores the path. Verify the selected M1 remains exact on D1. |
| References | Test same-submission and nested current references, cycles in dependency traversal, diamonds and duplicate immediate routes. Reject circular answer membership. Preserve cause identity and inspectable explanations without requiring all paths. |
| Literal and fixed inputs | Read text H directly, through U and both ways. V independently uses H. Change H's producer input and U's support separately. Include component-specific current and historical references. Repeat for fixed examination of a displaced selection and a separate supporting lookup. |
| Status bearers | Have one investigram publish two answers selecting another owner's literal text. Let only one also select an entry as a current member. Change the declaring producer's support, then displace that member. Check the shared producing-context cause and the separate membership cause. Verify that neither becomes status on the text or its independent uses. |
| Review scope | Vary startup size, recover a fifth prior answer and omitted member, try to opt out by labelling a request or following citations. Compare review, support and current selection without acquisition. Inspect withheld context and exact notices. |

### Fixed selections and independent support

Exercise all four selected-content operations. Include a state-model
component delivered with its enclosing item, an exact answer and a whole
investigram. For Page Situation supply A and B, then repeat with a component
selected through nested entries of A. Inspect the exact route and the
qualification and provenance supplied to interpret each selection.

Vary packaging and recover omitted context on demand. Separately displace
a selected entry and change its producer's support. Neither change alone
should reach the result through examination, including through the enclosing
item or intermediate entries. Repeat with the same entry also supplied as
additional support, and with a separate current-answer lookup. Expect the
applicable causes through those routes. Confirm that replacing A in the
request with A₂ identifies a different question and leaves the earlier
recommendation and its input selection intact.

### Supplied and direct characterization

Use the [focused assessment contracts](../decisions/focused-book-organization.md#answers-supplied-during-organizing-work).
Keep first-answer requirements, whole assessed arrangement, same-submission
coverage, [direct authority](../decisions/focused-answer-revision-authority.md)
and [survey authority](../decisions/book-organizing-authority.md).

Have a later Book Survey add assignment C and supply a covering answer
selecting A, B and C alongside an earlier answer selecting A and B.
Vary the earlier production as follows.

| Earlier execution | Expected route from C |
| --- | --- |
| Survey acquires A and B individually and supplies characterizations for two nodes in one submission | No collection route to either answer. Give the second node no independent path. |
| Same survey also acquires the first node's assignment collection as support | Collection route to both answers through shared input. Assess whether the other node warranted another look. |
| Direct Node Characterization receives prior answers for review and the current standing-address inventory as support | Inventory route to its answer even when it selects only A and B and requests no further bodies. |

For the direct case seed a prior answer and enough standing node entries
to exceed [startup body coverage](../../test/book-execution.test.ts).
Verify inventory scope, included addresses, actual bodies, omitted bodies,
roles and positions. Keep C absent until the later survey. Separate the
inventory route from exact membership, review and the effect of the new
answer on readers of that inquiry's answers. The earlier selection stays
A and B. Reject addition without coverage. Separately compare deliberate
omission and withdrawal, same-submission definition and assignment, an
added definition alternative, a changed relationship perspective's
definition, disappearance of the last definition and exact historical
map access. Check unchanged assignment identity and no automatic retagging.

## Live verification

Use the actual application and hosted integration only under separately
authorized execution, following [live verification](../../dev/workflow.md#live-inference-verification).
Compare with the [Cockatiel trials](../../records/validation/focused-book-organization/m5-organizers.md)
where population and operation are comparable. Record differences in basis,
model, instructions, delivery limits and starting information. Use fresh
Sessions for independent scenarios and keep a Session for successive
steps. Exercise every changed agent instruction family through its real
path. Scripted cases establish causality, live cases assess judgment.

Before running authorized trials, the implementation agent estimates
requests for the concrete scenarios and sets a finite cap under the
verification workflow, respecting any human-set limit. For sizing, the
first Cockatiel sequence used 24 provider requests, the hierarchy sequence
used 35, and the three executions in one direct sequence used 7, 5 and 5.
A stopped trial supplies cost evidence only for the work done. If live
verification is incomplete, obtain explicit human acceptance of the gap
before treating verification as sufficient.

- Exercise discovery, interpretation and follow-up with sparse and crowded
  Entity attribute catalogues. Ask about runtime availability without naming
  the dynamic attribute. Include overlapping “Exports” labels, competing
  interpretations and plausible distractors. Inspect which definitions and
  values the agent actually acquired, whether it extended the right concern
  or created a duplicate, and whether it distinguished method guarantees.
- Start with an empty-map Book Survey and a real local investigation.
  Have Page Situation recommend a tag for the requesting page, then run a
  fresh Book Survey to apply assignments to two pages with covering answers.
  Inspect unchanged descriptions, retained relationships, tags, actual
  authorship and exact selections. Verify requester restrictions, the survey
  prerequisite, ordinary reuse without new inference and explicit fresh work.
  Inspect each covering answer at acceptance. Look for revisions that
  displace an assignment and the characterization that selected it.
  Record whether the survey acquired that characterization as support.
  Trace any immediate warning on the new answer and assess whether another
  look would have helped. If the trial lacks such a revision, evaluate the
  [controlled joint revision](../decisions/publication-dependencies.md#joint-revision)
  separately and record the limit on live evidence.
- Run Organizing Focus, Node Characterization and Architectural Survey
  directly with retained context. Revisit a brief after withdrawal, compare
  review and supporting acquisitions, and assess a node with bounded startup.
  Check that Architectural Survey can reuse architectural findings from
  mixed work without editorial evidence. Count restricted warnings reaching
  Architecture readers through organizer-supplied alternatives, distinguishing
  those the reader acquired from those it never received. Record whether
  the trial exercised this path and what the reader could usefully do with
  the warning. Inspect qualifications and failures alongside successes.

Record versions, starting populations, accepted and rejected operations,
delivery sizes, rounds, provider requests, input, cached and output tokens,
repairs, stops, elapsed time, inspected histories and substantive usefulness.
Preserve only authorized evidence under the project's validation conventions.
Compare exploration cost and status derivation work as populations grow.

## Learning and handoff

Sample both flagged and unflagged judgments. Trace the exact paths before
judging usefulness. A later affirmation can follow a worthwhile review.
Compare representative histories against the earlier derivation using
the same changes and corresponding inputs. For each warning that disappears,
identify the lost route, any surviving independent routes and whether a
reviewer still considers the change relevant.

| Observation | Revisit |
| --- | --- |
| Unrelated visible establishments repeatedly flag subject readers, or important name changes escape them | Automatic attribute catalogue scope and which values investigators actually acquired |
| Alternatives repeatedly concern materially different questions, or duplicates hide a relevant change | Definition quality, grouping and discovery before changing concern sensitivity |
| One survey input repeatedly flags independent assessments | Shared supporting exposure at publication and usefulness of the route to each output |
| Ordinary revisions repeatedly flag new covering answers immediately through earlier work the producer displaced | Whether that earlier work was supporting input and whether the indirect route identifies anything still worth checking |
| A warning that disappeared would have alerted a reader to a relevant change | Which rule removed the path, including the publication cutoff, historical review or literal data, and whether the resulting loss warrants changing that rule |
| Restricted Book causes repeatedly flag Architecture readers through organizer-supplied alternatives | Which survey inputs mattered to the architectural account, how concern membership spread the warnings and whether the permitted disclosure helped readers decide what to review |

For a missed change identify the absent route and whether discovery,
selection or the dependency rule explains it. Distinguish implementation
defects from behavior conforming to an unhelpful rule. Report counterexamples
and costs to the human for design review. There is no target warning count.

Hand off already-flagged inputs separately. Absence of a new warning does
not certify current support. Preserve actual receipts and publication
boundaries for future evidence checks. Different answers can have different
eligible support despite shared delivery. If a future contract requires the
support of a direct execution, check catalogue visibility for each output.
Identical listings can respond differently to the next Book establishment.
Unseen alternatives and current references to review material prove no
evidential ancestry. Test whether a retained attribute catalogue inquiry
adds value before replacing direct events. Any later authority model must
check both ends of a move and retain method-specific proof. These
observations cannot estimate recursive work.

## Open questions

Should startup continue to acquire the visible attribute catalogue as
support for each subject Entity? Implement that baseline with the
[specified roles](../decisions/attribute-acquisition.md#delivery-roles)
for all supported operations. At plan closure the human reviews subject
recognition, missed accounts, unnecessary warnings and acquisition cost
and decides whether to retain the baseline or initiate a further decision.

Use the same handoff to revisit single-inquiry maintenance authority,
initial supply of assessments by other inquiries, Mechanism classification,
Book function, evidence eligibility and advisory handling. The human
chooses the next planning boundary and sequence in light of the results.
Their order relative to recursive reassessment remains open. Implementing
those capabilities is outside this plan.
