# Compare supplied and delegated initial book assessments

Status: completed
Opened: 2026-12-19
Closed: 2026-12-19

## Task

# Compare supplied and delegated initial book assessments

Run a small live experiment for RECONSIDER planning. Can Book Survey
coordinate a coherent, useful book if every Organizing Focus and Node
Characterization must make its own first assessment? What would we lose
or gain by eliminating the ability to supply those assessments?

This is a standalone experimental task under `dev/task-protocol.md`. No
plan is being activated. Keep trial adaptations isolated from production.
Leave application behavior, governing documents and planning material
unchanged. Deliver evidence and a recommendation for planning.

## Why this matters

A survey can currently express one organizing conception in several
focused answers and their map entries together. Each inherits the
survey's supporting acquisitions through publication. Separate execution
could give each judgment a more relevant basis and simplify responsibility
and evidence checks. It could also fragment the guide, repeat exploration
or leave important work undone. We want to know whether coordination
through descriptions, proposals and independently checked findings works
well enough to give up joint authorship.

The previous experiment delegated Architectural Surveys while retaining
survey-supplied Book judgments. Its report and reproduction procedure are
in `records/validation/survey-delegation/` at PostCode commit
`1ca6de3ead76e95a58db9440dd9180768a5db364`. The adapter was disposable.
Use the delegated procedure as the starting point for **both** runs.
See also `docs/decisions/focused-book-organization.md`,
`docs/decisions/inquiry-establishment-and-answer-acceptance.md` and
`docs/decisions/publication-dependencies.md`.

## Matched comparison

Start with one fresh pair of project-wide Book Surveys on public Cockatiel
at `80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e`. Start each Session with
an empty book. Match the PostCode revision, setup, destination repertoire,
organizing goal, model, effort, access and operating limits. Check for
the Book Survey startup correction in `611fd94f`. If absent, simulate it
in both runs so automatic acquisition of the survey's own empty answer
listing does not distort the dependency comparison.

Give both organizers the same practical goal. A reader should be able
to find explanations of individual mechanisms and follow concerns that
cut across them, such as cancellation or recovery. Ask for a connected
guide with useful placements. Leave the destinations, organizing principles,
vocabulary and use of tags and relationships to the investigators. A broad
focus can explain how narrower principles fit together. No single root
focus or prescribed hierarchy is needed.

In both runs Book Survey chooses what to investigate, can request
independent Architectural Surveys and use their qualified answers, and
publishes its own coverage answer. Only Architecture investigations
publish Architecture judgments. Keep the work of choosing, establishing
and coordinating the book's inquiries with Book Survey.

- **A. Supplied assessments.** Have Book Survey supply the initial
  Organizing Focus and Node Characterization answers and associated map
  judgments through the existing organizing workflow. Preserve its
  ability to publish several together.
- **B. Delegated assessments.** Have Book Survey identify concerns and
  destinations, establish or request the corresponding inquiries and
  obtain their assessments during its work. Each focus and characterization
  runs in its own conversation in the same Session and publishes its own
  answer and associated judgments. Let the survey inspect the developing
  map, identify gaps and coordinate further work before concluding.
  Include the work of actually obtaining the placements in the comparison.

## Trial adaptations

The current Organizing Focus contract requires a first answer at
establishment and expects a prior brief on direct execution. For B,
let the survey give a new focus a fixed description of its concern.
Let the focus develop its own title, brief, rationale and any tag
definitions. A trial-local pending identity with establishment completed
on the focus's first publication is fine. Avoid seeding a fictitious
answer or attributing the survey's conclusions to a different producer.
Use ordinary node identities and direct Node Characterization where possible.

Allow the survey to accompany a delegation with an optional suggestion,
including a proposed arrangement and leads to examine. This simulates an
initial advisory. Record what was suggested, what the recipient checked
and how it responded. Treat the suggestion as guidance. Each recipient
must establish its judgment from evidence it obtains itself. Give it a
practical way to discover relevant principles and acquire accounts and
tag definitions. Keep the survey's own exploration out of the recipient's
supporting basis unless independently acquired. Preserve actual delivery
history and check what the implemented machinery really counted as support.

Keep existing map representation and focused result contracts wherever
possible. Verify the handoff, actual producers, answer selections and
standing map entries before interpreting the trial. Document any further
simulation, especially automatic startup exposure or opportunities to
coordinate that differ between runs. Keep this to initial organization.
General advisories, automatic reassessment, Local Book Survey and page
execution are outside scope.

## Evaluation

- **Coherence and usefulness.** Have two independent evaluators examine
  the resulting guides against the same reader questions and source
  material. Conceal workflows where practical and reverse presentation
  order. Check whether principles complement each other, terminology
  agrees, and placements and links help readers find and connect the
  relevant explanations. Ask for concrete examples, preserve disagreement
  and check consequential claims against the fixture. Distinguish planned
  destinations from content actually produced.
- **Coverage and coordination.** Compare the realized maps with the
  organizers' intentions. Trace a concern from its introduction through
  the focus's judgment to placement across nodes. Identify corrections,
  missed connections and unfinished work. Distinguish a considered empty
  selection from an inquiry that never ran. Check whether the survey
  effectively did the detailed work twice by dictating the judgments in
  its suggestions.
- **Dependencies.** For comparable focus and node judgments, trace the
  actual supporting acquisitions through publication, including common
  startup inventories and indirect paths through shared accounts. Did
  separate execution narrow the basis in practice? Where useful, probe
  a controlled change after capturing both results. Separate observed
  warnings from predictions about future reassessment.
- **Cost.** Compare end-to-end elapsed time, executions by investigation,
  inference requests, token usage, repeated exploration, repairs and
  failures. Include all delegated work, avoid double counting waiting
  time and report evaluator costs separately. Account for differences in
  how much useful work each run completed.

Follow `dev/workflow.md` for live inference. Estimate and set a finite
shared request cap before starting, including nested work, evaluators,
repairs and retries. Use the configured integration, protect credentials
and keep raw exchanges private. If the pair fails to exercise both kinds
of focused assessment, consider one targeted follow-up within the cap.
Report inconclusive results and bring any substantial expansion back for
discussion.

## Handoff

Commit a concise report and sanitized supporting evidence under
`records/validation/`. Include the setup and reproduction procedure,
instruction differences, actual workflow traces, evaluator findings,
costs and limitations. Explain which disadvantages appear inherent in
delegation, which might be addressed by better coordination and which
may stem from the adapter. Recommend whether to eliminate initial supply
for both kinds of inquiry, identifying any concrete reason to retain it
for either. Leave the design decision to planning.

## Follow-ups

## Outcome

The [matched Cockatiel experiment](../validation/initial-assessments/README.md)
recommends retaining initial supply for both Organizing Focus and Node
Characterization. Delegation realized all six proposed tag assignments,
but repeated exploration and shared dependencies remained. Oversized
returns left the organizer unable to verify the full arrangement it
reported. Both evaluators preferred the supplied guide's more specific
destinations. The organizers chose different Architecture work, and a
620-second gap limits elapsed-time comparisons. This single pair leaves
the design decision to planning. No plan was activated and no application
or governing material changed.

## Verification

Both fresh Sessions exercised both kinds of assessment and passed input
checks. Verified producers, selected answers, all 55 standing declarations,
publication inputs and warnings before and after a controlled change.
Two independent evaluations reversed guide order. Checked consequential
claims against the pinned source. All 81 inference requests returned usage
under the shared cap of 160. One delegated characterization required repair.

The two targeted regression files passed all 76 tests on serial repeat
after one earlier Session invalidation. Checked the sanitized trace,
usage totals, links and final diff. The human confirmed review was
complete and authorized task closure. See [PR #21](https://github.com/ronen/postcode/pull/21).
