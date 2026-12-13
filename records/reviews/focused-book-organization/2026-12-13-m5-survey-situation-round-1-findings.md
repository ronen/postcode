# M5 survey and page-situation integration: round 1 findings

Record type: findings
Received: 2026-12-13
Reviewer: Claude Opus 5.5 (Claude Code, independent review session)
Handoff: [M5 survey and page-situation integration](2026-12-10-m5-survey-situation-handoff.md)
Round: 1
Reviewed target: `20b2e9902efae54afc8cb71a0afd0bab6af64e0c` (baseline `a340c9858bc72ba9bc80bade17eeb939af75cb92`). The checkout was at `5d6e314`, which adds only the handoff to the target.

## Returned findings

### Scope and method

I reviewed the full code, test, documentation and runner diff from the baseline to the
target. I also reviewed the M5 validation report and every archived live sequence
under `records/validation/focused-book-organization/m5/`. I read them against the
handoff, the M5 plan and validation matrix, and the
[answers supplied during organizing work](../../../docs/decisions/focused-book-organization.md#answers-supplied-during-organizing-work)
decision. I also used the
[engineering guidelines](../../../dev/engineering-guidelines.md).

Verification performed:

- `npm run check`, `npm run build` and
  `node --test --test-concurrency=2 _build/test/*.test.js` passed, with 618 tests,
  618 passes and 0 failures. The handoff's claimed result reproduced.
- I recomputed coverage independently from each archive's retained
  `supports`/`inspections` data. For every add or supersede declaration on a book
  object, I listed the focused answer designations that select its exact address.
  - `initial`: the survey had 3 declarations, the situation 3 and the fresh survey 2, and all were covered.
  - `integrated`: the survey had 17 and the situation 1, and all were covered.
  - `reading-paths`: the survey had 13 and the situation 1, and all were covered.
  These counts match the report.
- From `direct/retained.json` I recomputed both node characterizations. Each selects the
  same five associations: description, label, the new Cancellation assignment and
  the superseding Calls and State assignments. The first supersedes both supplied
  answers. The second supersedes only its predecessor and makes no map change.
  This matches the report.
- I compared the archived instructions with the target's operation guidance, loaded
  from the build. The `reading-paths`, `direct` and `original-alternatives` runs
  contain the target's exact guidance for every organizer and account operation.
  The `initial` and `integrated` runs used earlier `book-survey` guidance. Their
  instructions lack the revised survey objective and the recommendation guidance.
  The definition digests in each producer method distinguish these versions.
- Two scratch probes ran against the built ledger and were deleted afterwards:
  - A survey map change selected only by the survey's own coverage answer is
    rejected with the coverage problem. This is correct.
  - A survey can later withdraw the characterization that covered a use. The use
    then stands without any current assessment. See the observations.

### Findings

**F1: Material, needs a human decision before M6. No live run showed a deliberately retained, excluded alternative.**
The M5 "Assessed arrangement" row asks for "standing alternatives the agent excludes
from its conclusion". Live minimum 5 asks for "purposeful supersession versus
retained alternatives". The only live evidence is the direct node run, which
*consolidated* both competing placements by superseding them. Its answer selects
both reassigned perspectives, so it excludes nothing. The comparison designed to
test exclusion (`original-alternatives`) used 5 orientation requests and stopped at the
shared 100-request cap before any judgment. Earlier sequences (`initial`, `reading-paths`)
only superseded or added. No controlled fixture substitutes for this case, because the plan
frames it as agent judgment rather than mechanics. The report and handoff disclose
the gap accurately.

The plan states "Missing live verification requires explicit human resolution
before completion". The human therefore needs to decide one of the following:

- authorize a bounded rerun of the `alternativePlacement` node-first trial; or
- accept the gap, or defer it explicitly into M6 integrated verification.

For a rerun, the earlier node runs used 5–7 requests each, so about 12 requests
would give headroom for one repair. No code change is indicated.

**F2: Material, report correction plus a human decision. The final survey guidance was never run on an empty map, and the report's comparison is confounded.**
Both empty-map surveys (`initial` and `integrated`) ran before commits `9c40187` and `568ff00`
changed the survey objective and the recommendation guidance. The instruction text
confirms this: neither archive contains "Even a decision to use only a hierarchy
can warrant a rationale-only focus" or "For each recommendation, name a concrete
organizing change". Only `reading-paths` ran the target survey guidance, and it
started from four directed, pre-registered questions. The report says "the two
empty-map surveys provide the comparison for spontaneous grouping". It also says "the
uneven grouping on the empty maps and the stronger results on directed questions
bound the qualitative finding". Those statements compare different guidance as
well as different starting populations. The revision meant to fix the missing
cross-page focus on spontaneous maps is therefore unverified where the problem
appeared.

The report should state which guidance each sequence used and qualify the
comparison. The human should decide whether an empty-map survey under the final
guidance belongs in M5 or in M6's integrated run. This affects the M5 exit claim
that live trials "demonstrate useful map organization".

**F3: Moderate, report accuracy and editorial usefulness. Under the final guidance the survey left its three placements uncharacterized and put its hierarchy only on AccountNode edges.**
In `reading-paths`, the survey placed three AccountNodes: `archNode`, `focusNode` and `vocabNode`.
None received a characterization, description or label, although the target
guidance says "Place an architectural or focus account in an AccountNode when
readers would benefit … and characterize that placement". The bare-registration
exemption made this mechanically valid, but the guidance was not followed.

The broad focus's first decision is "Use one broad account node as the parent of
all four established reading-question pages". Its whole arrangement is four
broader-than edges from its own `focusNode`. The PageNode map omits AccountNode
paths, so a reader sees four tagged pages with no hierarchy or route. The brief's
ordered reading route has no expression in the map at all.

The report says "The organizer placed both focuses and the architectural account"
and that the four edges were "retained and omitted from the PageNode-only map".
It does not say that the placements went uncharacterized under the final guidance.
It also does not assess how much the reader-facing organization loses. The only
live AccountNode characterization came from the `integrated` run, which used the
earlier guidance.

Recommended response: correct the report and assess the usefulness consequence.
Then either revise the guidance, or bring the issue to the human under the M5
exit rule. A guidance revision could discourage expressing a page hierarchy solely
through an AccountNode while the reader map omits those paths.

**F4: Minor, test coverage. The suite has no test for an ineligible covering inquiry.**
The M5 coverage row asks to reject "an ineligible covering inquiry". The new survey
test covers omission, a wrong relationship endpoint, and an old use selected on
supersession. No case has a change selected only by a non-focused answer, such as
survey coverage, the page-situation result or the Architectural Survey. No case
has a change selected only by the wrong focused family, such as a tag definition
selected by a node characterization or an assignment selected by a focus. My
probe confirms the first case is rejected, and the second is rejected by the
existing eligibility check. Adding both variants to the omission loop would pin
the contract cheaply.

**F5: Nit, records.** The handoff says "Prepared: 2026-12-10" and its filename carries
that date. Its review target was committed on 2026-12-13, and three of the five
archived sequences started on 2026-12-13. This does not affect the review, and the
handoff should not be edited now. Later records should carry their actual dates.

### Non-defect observations

- **Mechanism.** The rule in `organizerCoverage` (`src/lib/contributions/book-assessment.ts:151`)
  needs every add or supersede on a book object to be an exact association member
  of a focused-contract answer in the same submission, owned by the same
  production. Withdrawals and bare registrations are exempt. The ledger's existing
  focused-assessment eligibility (`ledger.ts:1007-1015`) uses `assessedObject`
  through `basis.bookObject`. That one check therefore applies the role, subject-node
  and endpoint rules to new and existing objects alike. This sharing satisfies the
  engineering guideline the handoff highlights. The `focusedResult` predicate
  repeats the contract lookup used for eligibility. The duplication is small and
  semantically equivalent.
- **Atomic rejection.** Coverage problems go through the general shortfall path.
  An intermediate submission is rejected whole, including an otherwise valid
  withdrawal, as tested. A terminal submission keeps only closed content and
  withholds proposed identities. Earlier accepted submissions and their answers
  survive interruption, as tested. Ordinary book-domain producers are unaffected,
  per the new test. Bare relationship registration by page-situation remains
  accepted, per the outside-repertoire test.
- **Authority.** Page-situation still cannot add, supersede or withdraw assignments
  on its requester. It may characterize the requester and select the standing
  assignment, while the recommendation stays unapplied (test lines 185–237). The
  `reading-paths` requester characterization is a good example:
  - its grounds state the empty selection, the fitting tag and the restriction;
  - it has exactly one outstanding recommendation;
  - the situation's `changes` list only accepted work.
  The conversation-local definition handle in that recommendation is disclosed in
  the report. Survey-result authority and AccountNode eligibility are unchanged,
  and `book-execution.test.ts:407` still rejects placement of a characterization.
- **Withdrawing a covering answer.** The coverage rule holds at establishment only.
  A later submission can withdraw the answer that covered a use, and the use stays
  standing without a current assessment. This is consistent with the decision: it
  sets no maintenance ownership, and withdrawals are ordinary. It is relevant to
  the plan's "Coverage versus maintainer" reassessment handoff.
- **Capped attempt.** The runner's request cap surfaces as
  `termination: "communication-failure"` in the `original-alternatives` attempt. The
  report discloses this accurately. A distinct resource-stop label in the trial
  runner would read better, but this is harness behavior outside the product contract.
- **Editorial quality.** The `reading-paths` vocabulary focus is a good split:
  - the three lifetime distinctions are precise;
  - the rejected alternatives are explicit;
  - it can be revisited independently of the broader grouping.
  The four page characterizations are well grounded, with empty recommendations
  where nothing remained. The direct focus and node runs show coherent
  refinement and consolidation. The report keeps contract fulfillment separate
  from quality and reports cost without claiming savings.
- **Guidance factoring.** `accountAuthoringGuidance` now omits the direct-only text
  when supplying organizers use it. This avoids conflicting instructions about
  `acceptanceContract`.

### Unverified areas

- I made no new provider requests. Judgments about agent behavior rest on the
  archived captures. I did not re-verify the external Cockatiel checkout's SHA-256
  manifest.
- I did not independently re-derive the token totals beyond spot-checking request
  counts against the report.
- I did not exercise browser or client Lens presentation. M6 owns the
  missing-definition Lens work.

### Recommendation on the gate

No correction to the mechanism or code is needed before M6. The coverage rule,
its atomicity and its scope conform to the decision, and the suite passes.

Before M6 relies on M5:

- F2 and F3 need corrections to the validation report.
- F1 needs an explicit human decision, and F2 needs one as well: either a bounded
  additional live run or an explicit deferral to M6. The plan requires human
  resolution of missing live verification.
- F3 should get either a guidance repair or the human's acceptance under the M5
  exit rule.
- F4 is a small optional test addition.
