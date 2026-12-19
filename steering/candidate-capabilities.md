# Candidate Capabilities

This note is a place to remember ideas that have arisen and seem potentially promising, for future consideration rather than current planning. Ideas may be loosely formed or incomplete and have not necessarily been evaluated or reviewed; some explore new possibilities, while others may explore ways to fulfil existing requirements or improve existing capabilities. Consistent headings and detailed prose help preserve the thinking; they do not indicate maturity, validation, or readiness for implementation.

These notes are non-governing, are not an approved roadmap, and do not authorize implementation.

This inventory keeps possible future analyses, lenses, presentations, and interactions visible when considering future implementation steps.

The [backlog](../docs/backlog.md) records broader worthwhile work and concerns; this inventory gives exploratory product capabilities room to retain their questions, evidence distinctions, and open alternatives. Inclusion here assigns no priority. Any selected capability still needs the applicable planning, decision, and task authorization before implementation.

[Candidate UX](candidate-ux.md) explores how someone could initiate, navigate, organize, and continue these investigations. This inventory focuses on what PostCode could help someone discover or establish. Ideas may span both; cross-link their complementary questions rather than duplicate their rationale.

## Investigate a hosted repository without preparing a local checkout

PostCode could investigate a repository hosted on GitHub without requiring the
human to create or manage a local checkout. This could reduce the preparation
needed to explore an unfamiliar project. An app-managed checkout, downloaded
snapshot, or remote content access are possible acquisition mechanisms; the
capability does not prescribe one. Other hosts, such as GitLab or Bitbucket,
could also be considered.

The investigation would need to identify the revision and inputs examined,
disclose unavailable material, and make the availability of those inputs for
further investigation clear. Retaining acquired source and persisting an
investigation are separate concerns: temporary acquisition could be useful
without promising continuity across application restarts. Their relationship,
along with access, refresh, retention, and cleanup policies, remains open.

## Development discussions and records as evidence

PostCode could use development discussions and records to help explain a
program: for example, GitHub pull requests and review comments, or corresponding
material from GitLab or Bitbucket. These sources may record motivating problems,
rejected alternatives, compatibility constraints, and intended effects that are
not apparent from the code alone.

This could complement hosted-repository access or enrich investigation of a
local checkout. Configured remotes could help discover associated sources;
discovery would not itself establish the relevant repository or authorize
access. Acquisition would preserve PostCode's evidence boundary rather than
give an Investigator unrestricted external access.

Discussion material can change independently of the code. Results would need
to preserve which material was examined and when, its relationship to the
selected program state, and limitations in coverage. Proposed approaches,
participants' assertions, implemented behavior, and the continued applicability
of historical rationale remain distinct. Selection of relevant discussions and
treatment of edited, missing, or conflicting records are open questions. This
evidence could support the [historical summary](#historical-summary) as well as
questions about the current program.

<a id="multiple-agents-and-generation-provenance"></a>
<a id="multiple-agent-selection"></a>
## Multiple-agent selection

PostCode could support several agents or agent configurations simultaneously,
allowing the human to choose one for a particular investigation. Choices might
include different providers, subscriptions/accounts, models, or configurations
of the same model. Whether investigations also execute concurrently, and how
defaults and follow-up choices work, remain design questions.

Capturing and retrieving the producing agent, subscription/account, model and
configuration is independently useful and is tracked in
[backlog: generation provenance](../docs/backlog.md#complete-and-expose-generation-provenance).
It does not require multiple agents or a selection UI. Agent selection would
build on that attribution, preserving the distinction between requested and
actual configuration and the original attribution of reused content. Open
questions here include how selection affects defaults, follow-ups, request
reuse, deliberate reinvestigation and comparison.

<a id="agent-changes-and-investigation-currency"></a>
## Agent changes and investigation currency

PostCode could detect changes to an agent, model, subscription or configuration,
or let the human report a change that cannot be detected automatically. It could
then show which investigations were produced under the relevant configuration,
which predate a change, and where that relationship is unknown. Reports would
retain their origin and uncertainty; a user-reported change need not establish
the exact time or nature of a provider's update.

This builds on [captured generation provenance](../docs/backlog.md#complete-and-expose-generation-provenance);
recording what produced an investigram does not by itself define a freshness policy.

“Current” needs a reference point: the configuration selected for an investigation,
a preferred default, or another explicitly chosen comparison. An earlier result
can remain a valid interpretation even when it was produced by an older or
different agent. A configuration change does not itself establish an error or
supersede an account. The needs-reconsideration mechanism might help communicate
possible reasons to revisit results, with distinct causes and suitable scope;
whether and how concerns propagate through reused content needs design.

With [multiple agents](#multiple-agent-selection), different
configurations may remain intentionally available. Changing one should not
automatically make every other agent's results out of date. Agent selection,
captured production identity, reuse and reinvestigation policy would need to
work together. Questions include silent provider updates, reported versus
confirmed changes, which settings warrant a freshness distinction, and how to
compare new investigations while preserving exact earlier results. This is
separate from [changes to the investigated repository](#changing-repository-states).

<a id="changing-repository-states"></a>
## Investigation across changing repository states

PostCode could continue an investigation as the repository or worktree changes,
showing which earlier findings remain applicable and which need reconsideration.
When an input changes, analyses that depended on it need reconsideration before
their results can be treated as accounts of the new state. That status could
propagate through results derived from those analyses. The existing mechanism
that marks interpretations for reconsideration after a cited account is
corrected offers a related pattern, but its citation links do not establish
which analyses depended on an input. A changed input is not itself a correction
of a prior result, which can remain valid for the state it analyzed.

This would require a qualified relationship between program states, captured
inputs, and subjects across those states, plus a policy for new analysis and
earlier results. Distinguish a result about the old state, a result known to be
affected by a change, and a result whose continued applicability has not been
established. The current session instead assumes unchanged relevant inputs and
invalidates on detected change. Open questions include change detection,
dependency tracking (including negative lookups and configuration), subject
correspondence, selective re-evaluation, and whether continuity belongs within
one session or across sessions.

<a id="investigator-contributions-to-reference-organization"></a>
## Investigator contributions to reference organization

An interpreting agent could receive a current index, table of contents or other
reference framework as context and suggest where its contribution belongs. It
could associate parts of its answer with existing entries, suggest cross-references,
or propose new entries when the material does not fit. This could help develop
an organized architectural reference as investigations accumulate, alongside
investigations dedicated to organizing the retained information.

Categorizing a contribution and proposing a change to the framework are distinct
actions. Neither implies automatic acceptance of the proposed placement or edit.
The framework is an aid to organization, not a constraint on what the agent may
discover: information may fit several entries or none. Editorial placement does
not itself assert a relationship in the software.

Questions include which framework or relevant portion to supply, how proposals
refer to the version actually received, and how competing placements or changes
would be considered. The supplied framework's origin and qualifications matter
if it also influences the substantive interpretation.

Whether existing entity, content and association mechanisms can express these
suggestions is a question to test through concrete use. The representation of
entries and proposed organizational changes remains open.

## Visual and structured qualification

A graphical interface could use a consistent visual vocabulary for
epistemological qualifications, such as badges or symbols for mechanically
derived results, recorded assertions, observations, and interpretations, with
additional signals for scope, partiality, and limitations. The aim is to make
important distinctions legible at a glance without repeating explanatory prose
beside every result. Visual marks would still need accessible names and a way
to inspect their precise meaning, evidence, and exceptions; one icon cannot
stand for all dimensions of a claim's qualification.

Explore whether investigators should report some qualifications using a small,
well-defined set of fields or categories in addition to prose. Such a vocabulary
could support consistent display, filtering, and validation. Possible dimensions
include which evidence sources were examined, how deeply an investigator
followed relevant relationships, whether behavior was observed in executions,
and how much of a defined population was covered. Depth and coverage may admit
grades; evidence kinds need not form a stronger-to-weaker order. A graphical
view might show these dimensions with compact marks or gauges, provided their
meaning includes method and scope rather than implying a single overall strength.

The useful dimensions and grades need investigation. A name alone can support a
claim about the name but little about behavior; examining code and documentation
can support an interpretation without establishing that it is correct; executing
the program establishes observations about those runs, not complete knowledge of
all behavior. Likewise, "one level deep" depends on which relationships were
followed, and "the entire codebase" requires a defined, demonstrably covered
population. A generic 1–10 confidence score used as the sole qualification
would collapse these distinctions.

A graded self-reported confidence score could still be useful as its own
dimension: it would say how confident the investigator is in its interpretation,
not how much evidence was examined or what guarantee that evidence supplies.
Its scale, calibration, and presentation would need testing; a high score would
not strengthen what the evidence and method establish.

For mechanical analyses, some method-specific grades can be defined before
formative use: for example, whether a declared population was completely
processed, whether a relationship was resolved, or whether an evaluation
materialized fully or partially. These report distinct properties, not one
universal strength ranking. A provider contract could report grades intrinsic
to its method; a higher-level summary analysis could derive grades that combine
qualified results or assess coverage for a particular question. A summary's
grade would need its own method and qualification and could not silently turn
provider results into a stronger guarantee. Which grades belong at either
boundary remains open.

Formative use of qualified views and investigator reports can show which
distinctions people find informative, confusing, or missing, and guide any
broader categories, subjective-confidence scale, or visual marks. There is no
need to settle a universal vocabulary or iconography in advance.

### Qualification in prose

Investigative prose could also express the qualifications carried in structured
results, making the basis of an account apparent in the wording itself. For
example, “It appears that…” could signal interpretation, “According to the
documentation…” could attribute a recorded assertion, and “In the observed
runs…” could describe execution evidence. Direct statements such as “This module
exports…” could express mechanically established facts within the analysis's
scope. These are illustrative forms, not a fixed vocabulary or confidence scale.

The aim would be wording that matches the evidence and scope of each claim,
rather than uniform hedging or a single qualification for an entire summary.
Verification of particular cases would not justify an unrestricted behavioral
claim. Prose would complement structured qualification and evidence references,
without replacing them or strengthening their guarantees. Open questions include
how to encourage this in generated accounts, check consistency with structured
qualifications, and balance readable prose with enough local qualification when
an account combines different evidence kinds.

## Explorative landscape orientation

Entity-by-entity investigation and navigation could make individual parts easy
to inspect while leaving the larger conceptual landscape difficult to see. A
landscape-orientation capability could help a human approaching an unfamiliar
subject form and retain a qualified account of the whole before, or while,
investigating its parts.

The subject could be an entire project or system, but the same questions could
also apply recursively to a subsystem, module, or other meaningful scope. This
therefore need not introduce a new product-model primitive. It could use a
composite lens and Projection over an existing subject, or coordinate Views of
several Projections.

### Candidate orientation questions

Distinct orientation needs may include:

- **Purpose:** What problem does the subject solve, for whom, and what is its
  central idea?
- **Conceptual structure:** What are its major responsibilities or components,
  and what relationships hold them together?
- **External context:** What enters and leaves the subject, and which actors,
  services, stores, or environments surround it?
- **Behavioral shape:** What are the important initiating events or use cases,
  and what broad sequence follows each?
- **Information shape:** What important information exists, where does it
  originate, and how is it transformed or retained?
- **Constraints and invariants:** What requirements or maintained properties
  organize the design?
- **Evolution:** Which parts are stable, actively changing, or historically
  consequential?

These could become separate lenses, ingredients selected by
`summarize(subject)`, or both. A landscape presentation could combine a concise
account of purpose, a conceptual component map, external boundaries,
representative behavioral and information journeys, notable constraints, and
important unknowns or qualifications. It should remain a map into further
investigation rather than attempting to include every detail.

### Summary and parameter choices

`summarize(subject)` could serve as an orientation entry point or router rather
than as one comprehensive prose answer. Summary parameters might select or
emphasize orientation information according to the human's current information
need, familiarity with the subject, desired breadth and depth, information
budget, or interest in purpose, structure, behavior, information, constraints,
or history.

Information selection and presentation remain distinct. Choosing to request
behavioral shape rather than history changes the lens information requested;
showing the resulting behavior as prose rather than a flow diagram changes its
presentation. A compact presentation may omit detail but must retain
consequential qualifications and make its selection and coverage intelligible.

### Scope and qualification

A repository root is one possible subject, but should not become synonymous
with an entire system. A monorepo may contain several systems, and one system
may span repositories, services, and environments. Future subjects might
therefore include a project, deployed system, or explicit collection without
changing the orientation questions.

There may be no single correct decomposition into major components. Runtime
processes, deployment units, conceptual responsibilities, user-facing
capabilities, and repository organization offer different valid perspectives.
Any component landscape should identify its organizing perspective rather than
presenting one decomposition as the architecture.

Likewise, a whole system may have no meaningful single control flow or data
flow. Behavioral and information landscapes may be more useful when organized
around representative scenarios, initiating events, or important kinds of
information. The choice of what counts as representative may itself be
interpretive and should remain visible.

Accounts of purpose or a subject's “big idea” may draw on documentation,
requirements, task history, repeated structural evidence, or interpretation.
They must preserve those bases and their limitations rather than manufacture a
confident architectural slogan. A useful overview also depends on aggressive
omission, so its scope, selection method, and omitted classes of information
may be as important as the material it includes.

### Open questions

Formative use could test whether these needs are already satisfied by
`summarize(subject)`, existing dependency and organization views, and suitable
parameters and presentations. It could also compare prose summaries with maps,
flows, composed views, and persistent contextual presentations.

Open questions include which orientation questions establish enough context to
begin useful investigation, which apply at different subject scales, whether a
landscape should be one composed view or a coordinated set of views, and how
larger context should remain visible as the human navigates into individual
subjects. A failure of current capabilities to express these views naturally
would provide evidence for a product-model change; the concern alone does not
yet establish that a new abstraction is needed.

## Explorative dependency landscape

A dependency-landscape lens could show how organizational regions depend on one
another, which module relationships support those connections, and where a human
might zoom in next. It would occupy a scale between repository organization and
individual module dependency relationships.

One candidate derivation uses the direct child groups of a selected organization
group as the current regions, then aggregates qualified module dependency
occurrences across those regions while retaining the supporting module pairs,
mechanisms, placements, evidence, and evaluation outcomes. A related local
dependency structure could expose collaboration among modules within one selected
group boundary. Neither result would establish canonical architectural units,
intended layers, API boundaries, cohesion, importance, or architectural quality.

The usefulness and exact semantics remain unsettled. Open questions include the
right organizational frontier, treatment of modules placed directly in the
selected group, multiply placed or multiply parented regions, useful boundary
summaries, and whether visual collapsing of the existing dependency graph already
answers much of the need. The capability may warrant visible formative status
while its value is being tested, without weakening the epistemological guarantees
of its mechanically derived claims.

The detailed derivations, alternatives, difficult cases, and open questions are
preserved in the [dependency-landscape notes](../notes/dependency-landscape.md).

## Explorative 5WH summary

The approved [module investigation plan](../docs/plans/module-investigation.md)
includes a terse `summarize(module)` focused on apparent functionality,
responsibility, significant mechanisms, cases, and delegation, with selectable
follow-up investigations. That covers much of **What** and some **How** without
requiring a 5WH template. This entry retains the broader candidate questions
and possible forms beyond the plan's scope.

A 5WH-style summary could help a human explore an entity through several complementary questions:

- **What:** What behavior, responsibility, or capability does it provide?
- **Why:** What requirement, rationale, or need explains its existence?
- **How:** What conceptual mechanism or collaboration produces its behavior?
- **Who uses it:** Which entities, actors, or external systems depend on or invoke it?
- **When it is used:** Under what events, states, workflows, or lifecycle phases does it participate?

**Where** is also part of 5WH, but an appropriate meaning in this context has not yet been identified. A useful interpretation remains welcome; none needs to be invented merely to include all five W's.

### Evidence and qualification

Answers could have different epistemological bases, even within one question:

- **What and how** could draw on program structure, documentation, tests, observations, or interpretation. A conceptual explanation may go beyond what structure alone establishes.
- **Why** could draw on recorded rationale, requirements, documentation, or interpretation. A recorded explanation establishes what was asserted, not necessarily the actual or continuing reason for the entity's existence.
- **Who uses it** could be mechanically derived where supported, with static-analysis scope and limitations visible; discovered callers or dependents need not exhaust actual users.
- **When it is used** could require runtime observations or qualified control-flow analysis. Observed participation and possible participation establish different things.

Each answer could disclose its evidence, method, scope, and limitations, preserving the distinctions in the governing [core concepts](../docs/core-concepts.md) and [architectural constraints](../docs/architectural-constraints.md).

### Possible form and open choices

This need not become a rigid schema or a single monolithic analysis. Possibilities include a parameterized summary presentation or a summary assembled from narrower lenses. The questions and information requested would remain lens concerns; layout and disclosure would remain presentation concerns. The composition and parameter choices remain open.

The summary could omit inapplicable questions, report unavailable answers explicitly, and let the human expand each answer into its supporting evidence. Omission would not imply an established negative answer, and a compact presentation would retain consequential qualification.

## Responsibility-focused investigation

A focused question for a module, function, or other component is: **What is it
responsible for?** The implemented `summarize(module)` already addresses apparent
responsibility as part of a broader account and permits mixed or unclear
responsibilities. A focused investigation might be useful when that question
deserves more attention than a terse summary can give it.

The answer might identify one responsibility, several distinct responsibilities,
or an unclear boundary. It should explain the behavior or outcome attributed to
each responsibility and how the subject performs or delegates it, with supporting
evidence and limitations. Neither a singular name nor the presence of several
activities establishes whether the subject follows the single-responsibility
principle; that judgment depends on which activities change for the same reason.

This could be a focus of `summarize(subject)`, a follow-up investigation, or a
narrower lens. Its useful scope and form remain open, especially for functions
and components beyond the currently supported module-summary subject.

## Qualified subject search

PostCode could find subjects with a specified characteristic across a declared
population. A query over already established facets or other qualified results
may need no new analysis. A query that examines subjects not yet assessed would
need Evaluation, potentially on demand, rather than a Presentation filter that
silently treats missing information as a negative result.

Results should distinguish established matches, assessed non-matches, and
unassessed or unavailable subjects, with population coverage and each finding's
qualification visible. Some characteristics may be mechanically established;
others, such as having several distinct responsibilities, require interpretation
and may remain unclear. A failure to identify one responsibility is not itself
evidence that the subject has several or violates the single-responsibility
principle. The useful query vocabulary and treatment of partial evaluation
remain open.

## Incidental discovery and collection of potential issues

While explaining how software works, an investigator might notice a possible
defect, discrepancy, risk or unresolved question worth acting on. PostCode
could collect these findings in a separate index so readers can find them
without first visiting the accounts where they arose. Each finding could link
to the relevant accounts and explain what prompted the concern, why it matters
and what remains uncertain. Each account could in turn link to related issues,
including those raised by other investigations.

For example, suppose a recovery attempt already in progress can undo manual
isolation of a circuit breaker. The behavior might be well established. Whether
it constitutes a defect depends on what isolation is meant to guarantee.
Further investigation might establish that the behavior is intentional,
leaving the architectural account intact while changing the assessment of
the potential issue.

Comments, TODOs and other project documentation may already identify a bug,
acknowledge a limitation or describe unfinished work. An account could
attribute the observation to its source and distinguish it from what the
investigator independently verified. A TODO may have been fulfilled or
abandoned. A documented limitation may help explain an architectural
tradeoff, warrant attention as an issue, or both.

The documentation itself may disagree with the implementation. Suppose the
documentation says a full queue drops the oldest item, but the implementation
rejects the incoming item. PostCode could establish the discrepancy and flag
it for resolution even if the evidence leaves open which behavior was intended.

What makes a finding worth surfacing? How much evidence should an investigator
seek before flagging it, given the cost of distracting from the original
question or overwhelming readers with speculation? Incidental discovery gives
no assurance about what else was checked. A [scoped audit](#scoped-audits-across-subjects)
could examine a concern systematically.

## Scoped audits across subjects

An audit could ask a criterion-driven or exploratory question across a selected
population and report supported findings, exceptions, and coverage. Unlike
search for a known characteristic, an exploratory audit might discover patterns
or formulate candidate concerns while examining subjects. A free-form request
could help choose the question, but it would still need a bounded scope,
explicit method, resource limits, and qualified results. An absence of reported
findings must not be mistaken for an established clean bill of health.

Assessing several subjects in one investigator dialogue might reduce repeated
setup and context cost, but it is an execution choice rather than a different
epistemological guarantee. Each subject-level finding needs attributable
evidence, method, qualification, and outcome; shared context must not obscure
which subjects were examined or how thoroughly. Whether a general audit Lens,
more specific Lenses, or a composition of existing capabilities is useful
remains open.

<a id="answering-new-questions-from-existing-interpretations"></a>
## Answering new questions from existing interpretations

PostCode could explore whether an existing interpretation already contains enough
information to satisfy a different request. For example, a broad module account
might answer a narrower question about one responsibility without requiring a
fresh investigation. This goes beyond reusing the same completed operation.

Reuse would depend on establishing that the earlier result satisfies the new
question's meaning, scope, input basis, and qualifications; textual similarity
or an apparently relevant passage would not establish that. The answer would
retain the earlier interpretation's provenance and limitations. Open questions
include how to establish sufficiency, whether selection or further synthesis is
needed, and whether checking costs less than performing the requested work.

## Human contributions to interpretation and investigation

A human could challenge an explanation, contribute rationale or other program
knowledge, choose a preferred working account, or clarify the focus of an
investigation. These contributions have different meanings and should not all
become undifferentiated feedback or program facts.

For example:

- “That explanation is wrong” could prompt reconsideration without itself
  establishing a correction.
- “This exists because we needed X” could supply a recorded rationale assertion
  with human provenance, not mechanically established truth or continuing purpose.
- “Use this explanation as the current account” could select a working
  interpretation without strengthening its epistemological status.
- “I am interested in cancellation rather than scheduling” could refine the
  investigation without making a claim about the program.

### Provenance and subsequent use

Preserve what the human contributed separately from what PostCode subsequently
did with it. A contribution could identify its author, the relevant subject,
result or explanation part, the program state, and enough conversational context
to remain intelligible. Later interpretations could reference it as evidence;
revisions and choices of a primary explanation would remain separate actions.
Human endorsement does not turn an interpretation into a derived fact.

A contribution could remain retrievable after code changes without automatically
applying to the new state. Earlier assertions and preferences may be relevant
context, but their continued applicability and subject correspondence need
qualification rather than silent inheritance.

### Storage and open questions

Possible homes include durable investigation context for feedback, focus and
preferences; addressable assertions for contributed program explanations; and
the observation stream for evidence of the interaction. These could share
physical storage without sharing meaning, validity or retention policy. The
current observation sink alone does not supply retrieval for later investigation
or establish a durable program-knowledge lifecycle.

Open questions include how the human targets a contribution, how contributions
are retrieved and selected for later synthesis, how disagreement and revision
are presented, what persists across investigations, and how stale applicability
is detected or disclosed. Storage, retention, editing, and deletion policies
remain unsettled. This is future capability exploration, not a requirement to
add human-contribution storage to the first interpretive summary slice.

## Historical summary

An exploration of an entity's history could address both authorship and chronology and the substance of particular changes:

- **Who:** Who introduced or subsequently worked on it?
- **When:** When was it introduced, and when did consequential changes occur?
- **What:** What did they change or achieve?
- **Why:** What need, problem, or rationale motivated the change?
- **How:** What mechanism or approach produced the change or its effects?

Historical authorship and change chronology are distinct from the operational users and circumstances of use explored by the [5WH summary](#explorative-5wh-summary). They could complement that summary without substituting for its operational answers.

Answers could draw on Git, related development records, comparisons of program structure, tests, and runtime observations, qualified by available history, attribution, and correspondence of the entity across revisions. A claimed outcome might be measured or merely recorded; motivation might be documented or interpreted; and a mechanism might be derived from the implementation change. Evidence of the mechanism alone would not establish its effects or motivation. Identifying a change as consequential may itself involve interpretation.

As with the operational summary, these questions need not form a rigid schema or a monolithic analysis. Each answer could be expanded into its supporting evidence, with its method, scope, and limitations visible; inapplicable questions could be omitted and unavailable answers reported explicitly.

### How was this built?

A broader account could explore the origins, development practices, and
stewardship of a project or part of it. Illustrative questions include how humans
and coding agents participated, whether material was imported from another
project and adapted, and how maintenance and decision-making were distributed
among primary maintainers and a wider contributor community. These are possible
directions for investigation, not a proposed classification scheme. The account
could differ across components and change over time.

Such an account could help explain inherited constraints, maintenance
assumptions, and where design knowledge resides. It could draw on available Git
history, documentation, and [development discussions and records](#development-discussions-and-records-as-evidence).
Explicit records of agent involvement are different evidence from stylistic
resemblance; contribution activity alone does not establish decision authority
or possession of essential knowledge. Preserve those limitations and unknowns
without treating a development practice or origin as a judgment of code quality.
