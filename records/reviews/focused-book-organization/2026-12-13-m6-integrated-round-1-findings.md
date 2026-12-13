# Focused book organization — final integrated review: findings

Record type: findings
Received: 2026-12-13
Reviewer: Claude Opus 5.5 (Claude Code, fresh session arranged by the human)
Handoff: [2026-12-13-m6-integrated-handoff.md](2026-12-13-m6-integrated-handoff.md)
Round: 1
Reviewed target: `1a0c9a9334f16c51c8b9080e4c315067ab25c9fc` (integrated baseline `d2a092b1abd6353f7a46f199ae3bb0d16f3f65c3`; M6 increment from `697263cc58641e43775db0402ab2b7381b85d2d1`)

## Returned findings

### Scope and method

I reviewed the M6 increment (`697263c..1a0c9a9`) in full. That covers the
page-map Lens change in `src/lib/application/book.ts`, the renderer and runner
changes, the three new regressions, and the documentation, STATUS and archive
updates. I read the M6 integrated report, the M4 and M5 trial reports and the
task follow-ups against the plan's validation matrix and the focused-organization
decision. I examined the M6 live archive directly: the run spec, the investigator
instructions, both submissions, the repair, usage, and the retained standing and
membership of every declaration. M1–M5 had three review rounds each with
dispositions. For those milestones I relied on the existing record plus targeted
checks of the guidance text and the omission regressions, rather than
re-auditing every line of the 2,000-line source diff. The checkout was clean at
`fdb161e`, which differs from the target only by the handoff.

### Verification performed

- `npm run check`: passed.
- `npm test -- --test-concurrency=2` (Node v26.13.0, local callbacks available):
  620 tests, 620 passed, 0 failed, 0 skipped, 0 cancelled.
- M6 archive: 12 of 16 requests used, with 569,533 input tokens (231,808
  cached) and 8,544 output tokens, matching the report. One repair (an unknown
  Entity reference: the node ID was supplied as an Entity referent) preceded
  acceptance.
- M6 retained state: the accepted `answer` supersedes the earlier answers with
  9 members, the account item plus 8 associations (description, label, two
  assertions, two relationship labels and both tag assignments). Both seeded
  characterizations (`node-answer` and `state-placement-answer`) are displaced.
  Both seeded assignments and both definitions remain standing. The integrated
  report describes this accurately.

### Findings

**F1: The M6 report understates how strongly the scenario favored inclusion
(evidence qualification, moderate).** The report says the claims, reader
purposes and tag meanings were explicit fixture inputs. It does not say that
these inputs made inclusion the expected judgment. The supplied focus brief
reads "Help readers find the cancellation and signal ownership question
*from two perspectives*". Both seeded placements were framed as serving
distinct, legitimate readers. The `stateDefinition` was rewritten to
per-execution resource lifetime, which the source plainly supports. Under a
contract that "assesses its whole tag selection", an investigator that endorses
both routes should include both. That is what happened ("Keep both existing
tags… Neither tag alone captures the whole question"). Its grounds never
consider leaving either placement standing outside its answer. The run
therefore had little power to elicit the case it was meant to examine. Its
outcome does not test whether the case arises. The report should state this
plainly. Without that statement a reader might take the run as a failed or
inconclusive test of the agent's judgment, when it was a scenario that did not
call for that judgment. Correction: add a sentence or two to the "Open for
final review" paragraph. No new run is implied.

**F2: The presentation regression does not distinguish the defect it names
(test nit).** In `test/book-presentation.test.ts`, the assertion
`!missing.html.includes('Tag &lt;script&gt;')` ("historical support is not a
current definition") passes with or without the new `hasCurrentDefinition`
branch. `label()` reads names only from members of *current* associations, and
the fixture supplies `associations: []`. The renderer could not take a name
from support even before the change. The `names.get('tag')` assertion does
exercise the new disclosure, so behavior is covered. The second assertion's
message overstates what it verifies. Either drop it, or make it meaningful by
keeping a current label association on the tag while asserting the disclosure.

No correctness defects were found in the M6 increment. `hasCurrentDefinition`
is derived at capture time from current description associations, so no
maintained copy exists. The `@2` method version change is deliberate. Exact
earlier maps stay frozen. The foundation regression checks the
discriminating case: withdrawing the second definition adds no cause to uses
that selected only the first. It also follows the tag out of the projection
once its last reference goes. I found no material departures from the
engineering guidelines in the reviewed increment.

### Assessment of the missing live outcome

**What is and is not established.** The safety property is mechanical: omission
from an answer never withdraws a use, and a revised answer can leave an
excluded assignment standing while its predecessor is displaced. The controlled
regression `a revised characterization may omit a still-standing tag assignment`
verifies this. It sits on the general rule that exact membership is separate
from standing, which M2 and M3 already cover. Across M4–M6 the live runs show
three things repeatedly. Agents select the whole retained arrangement,
including unchanged uses selected by other producers (M4 repeat
characterization, M5 fresh characterization, M4 vocabulary focus). They
withdraw with stated reasons (M4 hierarchy, M5 node-first State). They
consolidate alternatives by superseding with stated reasons (M5 direct, M6).
What no live run shows is an agent deliberately excluding a use from its answer
while judging that the use should stay operative. That includes a standing use
no answer selects any longer, and a new answer added alongside another
producer's standing answer. Every direct execution so far has superseded the
earlier answers.

**Does this materially weaken completion?** In my judgment, not against the
plan's observable-completion criteria. Those criteria are mechanical (1–4, 6),
about broad usefulness (5), or about reporting (7). The decision expressly
makes completeness of membership "an agent responsibility" and says only that
rejected uses "need not become members". The behavior is permitted. Neither the
decision nor the plan's completion criteria require it. The matrix row
("standing alternatives the agent excludes from its conclusion") is satisfied
in its general sense by the withdrawal and supersession evidence. The narrower
case, excluded but deliberately left standing, is what the human carried
forward at M5. For that narrower claim the evidence is genuinely absent, and
the report says so. I call it untested rather than failed. In the two scenarios
that came near it (M5 node-first, M6), each observed choice was the most
defensible one on its inputs.

The gap does matter downstream, not for this task. Standing uses that no answer
selects are exactly the state that reassessment, maintenance binding and
settlement must handle (plan, [Reassessment integration](../../../docs/plans/focused-book-organization.md#reassessment-integration)).
Whether such uses come from deliberate judgment or only from inadvertent
omission bears on how that later design should treat them. That question
belongs to the reassessment work's evidence, not this task's acceptance.

One further observation about the guidance itself. The assessment guidance
(`src/lib/contributions/book-accounts.ts`, `assessmentGuidance`) says "Exclude
… rejected alternatives … from membership", "Omission never withdraws a use"
and "Explicitly withdraw uses you judge should cease". It also says "deliberately
add a standing alternative", which refers to answers. It never says that a use
the investigator does not endorse, but judges should remain, can simply be left
standing and explained in grounds. The wording reads naturally as a binary:
include the use or withdraw it. That may partly explain why the option has not
appeared. I am not recommending a change in this task. Changing the wording
would need its own live evaluation, and the decision leaves instruction
wording to implementation.

**What would resolve it.** In order of preference:

1. **Accept without further runs (recommended).** Record that the narrower case
   is mechanically verified and unobserved live. Apply F1 so the report states
   the scenario's bias. Carry the case into the reassessment evaluation
   follow-ups named in the plan's "Risks and evaluation follow-ups". One more
   single run cannot establish a tendency: a positive result is one
   observation, and the plan disclaims empirical certainty from single runs. A
   result with inclusion or withdrawal would again be uninformative unless the
   scenario rules those choices out on the merits.
2. **If the human wants live evidence, run one pre-specified discriminating
   scenario** (about 12 requests, no reruns, actual judgment reported whatever
   it is). It must make both inclusion and withdrawal substantively worse
   choices. For example: the executing Node Characterization's retained brief
   and focus address only the integrator route. The State placement belongs to
   a separate standing characterization answer from another producer. Its
   grounds concern a reader purpose and source region the investigator is
   neither asked nor given evidence to assess, such as test-suite cleanup
   behavior outside the supplied sample. Including State would endorse an
   unassessed judgment, and withdrawing it would discard a qualified
   alternative without grounds. An Organizing Focus variant would also work: a
   standing alternative definition from another producer, still selected by
   assignments, that the focus does not adopt. State the evidence criteria
   before running: the new answer's exact membership, the excluded use's
   standing, whether the other answer was superseded or left standing, and
   whether the grounds explicitly explain the retained exclusion.
3. Do not revise the guidance and rerun merely to obtain the expected choice.
   Under the M5 direction that would weaken rather than strengthen the
   evidence.

### Non-defect observations

- The M6 investigator added two broader-than relationships from the
  cancellation page to the bare overview questions, qualified as navigation
  only because neither broader node has an account. This contrasts sensibly
  with the M4 and M5 withdrawals of the unsupported hierarchy *between* the
  overviews. The integrated report's description is accurate.
- The M6 archive has an empty `maps` collection. The missing-definition Lens
  behavior is evidenced only by controlled tests, which is what the plan row
  requires.
- The handoff's verification statements (620 tests, request counts, token
  usage, fixture hash and clean checkout claims as reported) were consistent
  with what I reproduced or inspected. I did not rerun the fixture hash check.

### Unverified areas and residual limits

- I did not re-audit the full M1–M5 source diff line by line. Conclusions about
  those milestones rest on their recorded review rounds and dispositions, the
  passing suite, and targeted checks.
- No provider requests were made. Live judgment conclusions rest on the
  archived runs.
- Browser layout was not examined, consistent with the plan.

### Recommendation on the final gate

No implementation defects were found. The mechanical completion evidence is
sound. I recommend correcting F1, a short qualification in the integrated
report, before closure. F2 is optional. The open live requirement does not, in
my assessment, materially weaken the evidence for this task's completion
criteria. I recommend that the human resolve it by explicit acceptance as
"mechanically verified, not observed live", with the case carried into
reassessment evaluation, rather than by another hosted run. Whether the gate
is satisfied remains the human's decision.
