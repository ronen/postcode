# Upcoming work

Last considered: 2026-12-21

A living document for keeping track of upcoming work and deciding what order to
do it in. Major checkpoints are useful occasions to reconsider it in strategy
discussion. It is a planning aid, not a governing document.
The [backlog](../docs/backlog.md), [candidate capabilities](candidate-capabilities.md),
and [candidate UX](candidate-ux.md) hold the broader inventories.

Maintain this document through human-led strategy discussion. Edit it only when
the human explicitly requests changes to this document; general authorization to
prepare or promote a planning package does not include it. Report implications
for upcoming work separately rather than including proposed revisions in the package.

The current focus is a reference-book experience for investigating a software project
through established architectural concepts, with connected, qualified accounts that
humans and agents can use in their design work. Comparison with capable general-purpose agents can
inform evaluation; specialization does not depend on first demonstrating superiority.

<a id="kinds-of-work"></a>
<a id="legend"></a>
## Legend

<style>
.upcoming-work-legend {
  border-collapse: collapse;
  width: 100%;
  margin-bottom: 0.6em;
  font-size: 0.85em;
  line-height: 1.15;
}
.upcoming-work-legend th, .upcoming-work-legend td {
  border: 1px solid #cbd5e1;
  padding: 2px 6px;
  text-align: left;
  vertical-align: top;
}
.upcoming-work-legend th:first-child, .upcoming-work-legend td:first-child { width: 2em; }
.upcoming-work-legend th:nth-child(2), .upcoming-work-legend td:nth-child(2) { width: 17em; }
</style>

<table class="upcoming-work-legend">
  <thead>
    <tr><th scope="col">Icon</th><th scope="col">Kind</th><th scope="col">Meaning</th></tr>
  </thead>
  <tbody>
    <tr><td>🐛</td><td>Defect</td><td>Supported behavior is wrong or violates its contract.</td></tr>
    <tr><td>🚧</td><td>Limitation</td><td>A boundary on what the system supports or guarantees that we may want to remove.</td></tr>
    <tr><td>✦</td><td>Missing capability</td><td>Something useful the system cannot yet do.</td></tr>
    <tr><td>⚠️</td><td>Open product / architectural question</td><td>An unresolved choice that could change scope, direction, or dependencies.</td></tr>
    <tr><td>🧹</td><td>Maintenance / housekeeping</td><td>Upkeep that keeps the repository and development environment accurate and usable.</td></tr>
  </tbody>
</table>

<a id="size-markers"></a>

<table class="upcoming-work-legend">
  <thead>
    <tr><th scope="col">Icon</th><th scope="col">Size</th><th scope="col">Meaning</th></tr>
  </thead>
  <tbody>
    <tr><td>🐝</td><td>Quick</td><td>Well understood and likely cheaper to finish than carry through more planning.</td></tr>
    <tr><td>🧱</td><td>Large</td><td>Substantial effort; worth breaking into useful stages.</td></tr>
    <tr><td></td><td>Ordinary or uncertain</td><td>(No size marker)</td></tr>
  </tbody>
</table>

<a id="dependencies-and-decision-points"></a>
## Dependencies and decision points

Solid arrows show prerequisites; dashed arrows show conditional contributions or useful design input.
Codes identify items independently of ordering.

```mermaid
flowchart TD
    NEST["✦ NEST — Independent architectural authorship and nested investigations"] -->|Implementation| RECONSIDER["✦ RECONSIDER — Reassess a flagged judgment"]
    RECONSIDER -->|Implementation| PAGE["✦ PAGE — Page composition"]
    PAGE --> BOOK["✦ BOOK — Initial book capability"]
    BOOK --> MINIGUI["✦ MINIGUI — Minimal graphical investigation"]
    BOOK -. If a new or adapted investigation is needed .-> INVEST["✦ INVEST — Human-facing investigation repertoire"]
    MINIGUI -. Interaction needs revealed through use .-> GUI["✦ GUI — Broader graphical investigation 🧱"]
    CHANGE["✦ ⚠️ CHANGE — Investigation across target changes"]
    PERSIST["✦ ⚠️ PERSIST — Retain investigations across sessions"]
    NOTES["🧹 NOTES — Notes cleanup pass"]

    classDef default fill:#dbeafe,stroke:#64748b,color:#172554
```

PERSIST and CHANGE are independently triggered by the experience needed and can come
in either order.

<a id="tentative-ordering"></a>
## Tentative ordering

| Position | Item | Why here / what could change it |
| --- | --- | --- |
| Next | [NEST — Independent architectural authorship and nested investigations](#nest) | Let organizers obtain architectural accounts as they work while keeping those accounts independent of editorial decisions. |
| Resume after NEST | [RECONSIDER — Reassess a flagged judgment](#reconsider) | Use the dependencies and costs observed in nested investigations to decide how to stage maintenance, advisories and recursive reassessment. |
| Plan in parallel, implement after RECONSIDER | [PAGE — Page composition](#page) | Use fixtures to exercise composition choices, then check a detail request end to end with the implemented reassessor. |
| Resume after PAGE | [BOOK — Initial book capability](#book) | Follow the composed pages from the Cockatiel breaker case to assess what the reader learns and what needs work. |
| During BOOK if a needed explanation calls for a new or adapted investigation | [INVEST — Human-facing investigation repertoire](#invest) | Select a repertoire that supplies the needed explanations and return real answers for BOOK to assess. |
| After BOOK | [MINIGUI — Minimal graphical investigation](#minigui) | Make the book readable and navigable, so actual use can reveal gaps in its content and interaction. |
| Conditional, when investigation must span input changes | [CHANGE — Investigation across target changes](#change) | The intended experience or actual use supplies the trigger. Can precede or follow PERSIST. |
| Conditional, when cross-session return is needed | [PERSIST — Retain investigations across sessions](#persist) | The intended experience or actual use supplies the trigger. Can precede or follow CHANGE. |
| Following experience with MINIGUI | [GUI — Broader graphical investigation](#gui) | Extend the graphical experience where sustained use identifies valuable capabilities. May become several plans. |
| At BOOK completion | [NOTES — Notes cleanup pass](#notes) | Use the initial book experience to identify superseded notes, examples worth keeping and open questions. |

<a id="item-catalog"></a>
## Item catalog

Alphabetical by code.

<a id="book"></a>
### BOOK — Initial book capability

- **Kind:** ✦
- **Outcome:** investigations develop connected book pages with qualified explanations,
  surrounding context and routes to further treatments, available through the application API.
- **Reading path:** start with the reader who came to Cockatiel through issue #111.
  Which link from the breaker page would help them next? What does its destination
  explain beyond the local state transitions? Use other examples when they clarify a finding.
- **Investigations:** describe the minimum explanations the path needs and try the
  existing investigations. Where their answers suffice, continue along the path.
  Where a gap remains, give INVEST the need and assess the answers it returns.
- **Follow-up:** the pages may be ready to try in MINIGUI, or the exercise may lead
  to a BOOK implementation plan for changes to organizer or composer guidance or behavior.
  Assess remaining Presentation negotiation and Expansion responsibilities where they
  affect the path.
- **Assessment and refresh:** assess whether opening a page supplies useful context
  at reasonable cost. Decide when changes to answers or map relationships warrant
  refreshing the page. Automatic updating is the preferred experience. The current
  reconsideration mechanism identifies changed inputs. MINIGUI supplies the visible
  interaction and notification.
- **Sources:** [refined Cockatiel trial: map, breaker answer and rationale](../records/validation/book-organization/m5-review-1/refined/results.html),
  [trial assessment: usefulness, missed connections and cost](../records/validation/book-organization/m5-round-1-corrections.md),
  [backlog: book reconsideration](../docs/backlog.md#reconsider-book-organization),
  [book-model handoff: model](../notes/book-model/model.md),
  [CLI retirement decision: surviving application responsibilities](../docs/decisions/cli-shell-retirement.md#retire-client),
  [book-model handoff: implementation considerations](../notes/book-model/implementation-notes.md),
  [book-model handoff: Cockatiel example](../notes/book-model/cockatiel-example.md).

<a id="change"></a>
### CHANGE — Investigation across target changes

- **Kind:** ✦ ⚠️
- **Outcome:** continue useful investigation as the investigated repository changes,
  preserving earlier accounts as accounts of their captured state and making their
  applicability to the new state clear.
- **Scope:** a bounded transition between input states, with new investigation and
  access to earlier results. Establish what can be reused and what must be checked
  or investigated again. Changed inputs do not make an earlier account wrong.
- **Decision:** how are captured states, Session lifetimes and subjects related
  across a change? Choose the continuity needed by the selected experience;
  automatic refresh, selective re-evaluation and general cross-version subject
  identity are not assumed. This concerns changes to the investigated software,
  separately from changes to the generating agent or its configuration.
- **Sequencing:** the intended experience or actual use supplies the trigger. Can precede or follow
  PERSIST. If persistence comes first, include persistence of the new changing-target state.
- **Source:** [candidate capabilities: investigation across changing repository states](candidate-capabilities.md#changing-repository-states).

<a id="gui"></a>
### GUI — Broader graphical investigation

- **Kind:** ✦
- **Size:** 🧱 — broader integrated investigation flows and formative evaluation;
  likely several implementation plans.
- **Outcome:** a graphical experience that supports sustained investigation on real
  repositories beyond the first bounded slice.
- **Scope:** needs demonstrated through MINIGUI use. Workspace management, richer
  layouts and customization are possible extensions, selected for
  their value rather than assumed prerequisites for useful graphical investigation.
- **Source:** [backlog: whole-journey UX review](../docs/backlog.md#review-the-investigation-ui-and-ux-as-a-whole).

<a id="invest"></a>
### INVEST — Human-facing investigation repertoire

- **Kind:** ✦
- **Outcome:** readers can follow a book destination and obtain the architectural
  explanation its investigation promises.
- **Scope:** use BOOK's minimum needs to select a focused addition or a broader,
  coherent repertoire. Design the supporting mechanism and define each investigation's
  supported subjects, parameters and expected answer. Reuse, adapt or implement them and
  evaluate the explanations they actually produce. Candidates include
  `entity-overview`, investigations organized around architectural concepts, and
  explanation of retained content. Selection can draw on use or a systematic
  review of architectural concepts. The Cockatiel state, responsibility and
  interaction examples offer possible cases.
  Extend content types and diagram support where the selected investigations need them.
- **Catalogue:** consider an architectural-concept catalogue for investigating
  agents, with concept meanings, relationships, reference material and diagram
  suggestions to help them identify useful investigative perspectives, apply concepts
  appropriately and choose suitable representations.
- **Handoff:** return representative answers as soon as BOOK can use them to
  assess its reading path. A broader repertoire can continue to develop from there.
- **Sources:** [book-model handoff: further architectural investigations](../notes/book-model/future-work.md#further-architectural-investigations),
  [book-model handoff: stable and familiar investigations](../notes/book-model/implementation-notes.md#stable-and-familiar-investigations),
  [book-model handoff: architectural vocabulary](../notes/book-model/future-work.md#architectural-vocabulary),
  [book-model handoff: Cockatiel example](../notes/book-model/cockatiel-example.md),
  [candidate capabilities](candidate-capabilities.md).

<a id="minigui"></a>
### MINIGUI — Minimal graphical investigation

- **Kind:** ✦
- **Outcome:** a usable graphical book for investigating one project, supporting
  evaluation through reading, navigation and further investigation.
- **Scope:** render the composed pages and the book map. Provide page layout,
  additional detail, useful links and perspective filtering, with navigation history
  and access to visited pages. Make available investigations discoverable and distinguish
  reading retained content from obtaining new material. Include diagrams where supported
  by the available content; the interface does not invent architectural meaning.
- **Presentation:** preserve consequential scope, qualifications, alternatives and
  access to underlying material. Support exact earlier results and make revised content
  and changes to organization intelligible. Resolve View composition and reference
  coordination as needed, using qualified API content.
- **Interaction:** show progress, partial or unavailable results, failure and recovery,
  including fresh investigation and earlier attempts. Present updates and notifications
  without losing the reader's place. Full Workspace management and customization can wait.
- **Decision:** choose GUI hosting and execution arrangements around the current
  in-process Node API. Synchronous compiler work cannot be preempted on its calling
  thread; preserve responsiveness, interruption and cleanup without assuming the
  API already supplies a browser runtime or transport.
- **Validation:** use the book for actual investigation, including follow-up and
  revised accounts. Check faithful presentation as well as usefulness. Address
  inadequacy feedback for the displayed pages and choose observation capture for
  the research question when evaluating human use.
- **Sources:** [book-model handoff: model](../notes/book-model/model.md),
  [book-model handoff: presentation and interface considerations](../notes/book-model/implementation-notes.md#presentation-and-interface-considerations),
  [backlog: research observation and feedback](../docs/backlog.md#research-observation-and-feedback-after-cli-retirement),
  [backlog: fresh investigation and attempt history](../docs/backlog.md#expose-fresh-investigation-and-attempt-history-in-interfaces),
  [backlog: Presentation representation](../docs/backlog.md#decide-how-gui-presentations-and-their-parameters-are-represented),
  [backlog: additional-detail placement](../docs/backlog.md#review-more-details-information-placement),
  [backlog: navigation origins](../docs/backlog.md#assess-and-preserve-navigation-origin-lineage),
  [backlog: coordinated-View conformance](../docs/backlog.md#assess-conformance-when-extending-coordinated-views-and-state-scope).

<a id="nest"></a>
### NEST — Independent architectural authorship and nested investigations

- **Kind:** ✦
- **Outcome:** a running Book Survey or Page Situation can choose subjects,
  request an Architectural Survey, examine its qualified answer and continue
  organizing the book. Only Architecture investigators can establish or revise
  architectural judgments.
- **Scope:** support nested requests, reuse and fresh execution within a shared
  request budget. Preserve each investigator’s authority, inputs and outcome.
  Initially expose only the route from the two organizers to Architectural Survey.
  Organizers can still supply Organizing Focus and Node Characterization answers.
- **Validation:** check that changes to Book inputs used only by the organizer
  cannot trigger warnings through the architectural account. Assess account
  quality, navigation and total cost. Track how nested work affects earlier
  organizing judgments. A fresh execution alone does not clear earlier warnings.
- **Sources:** [trial: survey delegation](../records/validation/survey-delegation/README.md),
  [trial: initial Book assessments](../records/validation/initial-assessments/README.md),
  `notes/reconsider-nested-execution-handoff.md` in the `reconsider-planning` worktree.

<a id="notes"></a>
### NOTES — Notes cleanup pass

- **Kind:** 🧹
- **Outcome:** a useful, navigable notes collection without obsolete guidance or
  duplicated inventories obscuring the material worth keeping.
- **Scope:** review the contents of `notes/`, classifying material as done or
  superseded, future candidates, or notes to retain. Transfer useful ideas to an
  appropriate home, consolidate or delete redundant material, and update indexes
  and links. Preserve independently useful examples, research evidence and visual references.
- **Boundary:** keep working material needed by active design work. Revisit the
  book-model future-work inventory at BOOK completion, when its
  remaining items can be assessed for backlog, candidates or continued notes.
- **Sequencing:** independent housekeeping. Complete a bounded pass, remove the item,
  and bring it back at later checkpoints when accumulated changes warrant another review.
- **Source:** [notes inventory](../notes/README.md).

<a id="page"></a>
### PAGE — Page composition

- **Kind:** ✦
- **Outcome:** the page-composition investigation and Lens turn qualified answers
  and the book map into connected pages available through the application API.
- **Scope:** compose the title, orientation, main treatment, additional detail,
  broader-context links and see-also links. Use a single substantive answer directly.
  When several answers stand, bring them into one intelligible treatment while
  preserving their sources, qualifications and disagreements.
- **Page opening:** implement how an API request opens a page, obtains the answers
  for its treatment and consults the map for surrounding context. Request
  `page-situation` help when the available tags or destinations are inadequate.
  The composer chooses the links and can finish even when it finds no useful
  broader destination.
- **On-demand detail:** when investigating an offered detail raises a relevant
  concern about the main treatment, request reassessment of that composition.
  Use the outcome and the detail together to decide what the expanded page can
  say coherently, preserving the original offer and any unresolved disagreement.
- **Validation and handoff:** exercise the real composer with supplied investigations
  and substantive fixture answers, including complementary and conflicting accounts.
  Exercise both a sufficient map and a request for organizing help. Follow a selected
  link and compose its destination through the same API. Reverse a broader-context
  relationship the composer relied on and verify that the existing
  `needs-reconsideration` mechanism identifies the cause for the affected composition.
  Use controlled reassessment outcomes to exercise changes to the treatment,
  detail offers and contextual links. Verify a detail request with the real
  reassessor through the API. Retain the pages, exact inputs, selected links
  and grounds for BOOK to inspect. The Cockatiel captures
  are available as an integration example.
- **Sources:** [book-model handoff: model](../notes/book-model/model.md),
  [Cockatiel organizing trial](../records/validation/book-organization/m5-review-1/refined/results.html).

<a id="persist"></a>
### PERSIST — Retain investigations across sessions

- **Kind:** ✦ ⚠️
- **Outcome:** return after closing PostCode and recover useful retained understanding
  and a place to continue, without reconstructing the investigation from scratch.
- **Scope:** select the needed level of return: readable saved accounts and exact
  answers, resumed investigation against unchanged inputs, or continuation across
  changed inputs. Restoring navigation context or layout is a separate choice.
  These need not be delivered together.
- **Decision:** what is retained, which references remain usable, and what can execute
  after reopening? Preserve captured basis, qualifications and historical meaning;
  saved records do not by themselves restore an executable Session.
- **Sequencing:** trigger when the intended experience or actual use calls for
  cross-session return. Can precede or follow CHANGE. If changing-target support comes first,
  include retention and restoration of its multiple input states and their relationships.
- **Source:** [candidate UX: returning to an investigation](candidate-ux.md#returning-to-an-investigation).

<a id="reconsider"></a>
### RECONSIDER — Reassess a flagged judgment

- **Kind:** ✦
- **Outcome:** an explicit request reassesses a flagged judgment in light of the
  judgments it depends on. Show why the requested judgment was revised, still
  holds or remains in doubt.
- **Scope:** follow the recorded dependencies relevant to the concern, working
  back through them as far as needed. Reassess prerequisites that are themselves
  in doubt, then use those findings to reassess the requested judgment. Record
  the causes addressed, the grounds and any unresolved dependencies. Preserve
  exact earlier judgments and independent concerns.
- **Planning:** two answers from one survey inherited the same four warnings.
  Distinguish what the survey received from what qualifies as evidence for each
  judgment. Account for warnings whose cause the recipient cannot inspect.
  Consider testing evidence eligibility, maintenance authority and advisory
  handling together in manually sequenced trials before recursive reassessment.
- **Book integration:** when two focused answers include the same relationship,
  establish which inquiry maintains it. When a tag definition changes, distinguish
  acknowledging the change from assessing whether the placement still holds.
- **Deferred:** extending the request to other judgments that depend on the
  reassessed work, and automatically scheduling reassessment.
- **Sources:** [implementation handoff: information model](../records/validation/information-model/crowded-startup.md#planning-handoff),
  [implementation handoff: focused book reassessment](../notes/focused-book-reassessment-handoff.md),
  [planning handoff: bounded reassessment](../notes/reconsideration.md),
  [backlog: reassessment and cause clearing](../docs/backlog.md#reconsider-investigrams-after-context-corrections),
  [backlog: reassessment of book organization](../docs/backlog.md#reconsider-book-organization).

<a id="principles-for-choosing-the-order"></a>
## Principles for choosing the order

Build a sound foundation for the next useful capability, with enough concrete
use to test whether the foundation is right.

- **Maintain progress toward a workable system:** balance housekeeping, bug fixes,
  and foundational work with steps that make PostCode useful end to end. Before
  regular use, bounded bugs and limitations can wait when they do not undermine
  current evaluation or create architectural debt in the work that follows.
- **Give extra weight to misleading behavior:** especially errors in answers,
  evidence, scope, or request reporting that people or evaluations rely on.
- **Resolve architectural debt before extending the affected area:** prioritize
  weaknesses that would spread into the next capability or interface.
- **Use concrete needs to settle uncertain architecture:** small representative
  journeys and experiments can establish requirements.
- **Implement the required case with a credible route to generalization:** keep
  current capabilities working and explain how later extension fits.
- **Make subsequent learning trustworthy:** fix a limitation before an assessment
  relies on the missing guarantee. Select research capture for the actual question;
  address recording or export gaps when that assessment depends on them.
- **Prefer bounded outcomes and stopping points:** improved behavior, an enabled
  next step, or a resolved uncertainty.
- **Clear small, well-understood items when convenient:** if finishing something
  costs less than carrying it through further planning, do it and remove it from
  the list. Especially useful for housekeeping, provided it doesn't disrupt
  focused work or conceal unresolved decisions.
- **Reorder as evidence changes:** findings, cost, and formative use can shift priorities.

For comparable items, favor greater user or research value, fewer dependencies,
less speculative design, and lower cost of later change.

<a id="checkpoint-review"></a>
## Checkpoint review

At substantial completions, consequential findings, or changes in priority:

- What is complete, and what remains unresolved?
- Which backlog items now merit inclusion? Have candidate ideas become relevant?
- Which listed items should move down, return to the broader inventory, or drop out?
- Do accumulated notes warrant another cleanup pass?
- Have dependencies or conditional choices changed?

These questions guide human-led reconsideration of the selection, ordering, and
rationale. Item codes stay stable as priorities change; detailed outcomes and
implementation history remain in their existing records.
