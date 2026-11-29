Record type: findings
Received: 2026-11-29
Reviewer: Codex, human-arranged independent review
Handoff: [Integrated book organization review](2026-11-29-m5-integrated-handoff.md)
Round: 3
Reviewed target: `1dd896f120d9d7527c969fa464ee38377bcfc7dc`
Baseline: `c98f2edd9527155c41832a9390fb29b72b97b5bc`
Scope: Full baseline-to-target M1–M5 implementation, tests, documentation and retained evaluation artifacts
Prior findings: [Round 2](2026-11-29-m5-integrated-round-2-findings.md), identified for chronology only
Prior reviewed target: `829f511d3b2ecd68bda78105404e03bdd1c18850`

## Returned findings

### Recommendation

Hold the final integrated gate for one P2 defect: valid exact page-answer selections
through nested association membership are accepted but not supplied to the
page-situation investigator. Correct the acquisition path and add a regression
through the application boundary before accepting this capability as complete.

The representative organizing results are useful within their disclosed limits.
I found no additional blocking semantic defect in the current retained live flow.
This recommendation does not authorize task closure or merging.

### Independence and method

The checkout was clean and HEAD matched the requested target before review. The
human's exact target supersedes the original target named in the handoff. This was
a full review, not verification of earlier reviewers' findings. Earlier findings
and dispositions were not used as evidence; only round 2's metadata was read to
identify the preceding round and target. The two commits after that preceding
target add its review record and clarify the evaluation document; the current
production implementation includes the @24 organizing guidance.

I used the approved plan, accepted book-map, organizing, audience/domain and
authority decisions, relevant foundation and governing architecture/application
contracts, and the active task's recorded human directions. In particular, the
human's rationale objective requires adequate retained reasons for consequential
decisions, not a mandatory comprehensive rationale covering every object.

Inspection covered the application request/catalog/lifecycle boundaries, mechanical
book registration and map capture, acceptance and output classification, exact and
current acquisition, discovery and reconsideration, continuing submissions and
attempt reporting, dialog startup and protocol translation, account and organizing
guidance, and the trial runners/renderers. I ran the full automated checks and an
additional controlled counterexample against the actual application boundary.

For semantic evaluation I read the retained direct accounts and current @24 map,
coverage, architectural accounts, rationale and situation answer, inspecting
declaration/support information and sampling captured Cockatiel source for the
caller-operation, composition, retry and shared-state claims. I compared the
earlier @21/@22 artifacts with current results as implementation evidence, without
adopting the implementing agent's quality judgments as proof. I also inspected the
separate breaker diagram text and the renderer's exposed field categories.

### Actionable finding

**F1 — P2: Deliver transitive exact answer selections with their qualified route.**

Location: [dialog.ts](../../../src/lib/contributions/dialog.ts), lines 356–358.
Related validation: [book-organizing.ts](../../../src/lib/contributions/book-organizing.ts),
lines 26–35; acquisition: [production.ts](../../../src/lib/contributions/production.ts),
lines 254–261.

A supported answer designation can select another association whose members
contain the answer's items. `capturePageAnswers` deliberately validates selected
items against `designatedItems`, which traverses that association membership. A
selection of such an item is consequently a valid exact selection within the
originating page's answer.

However, startup passes the outer designation and selected item to the `member`
tool. `ProductionHandle.member` accepts only an item directly listed in that
designation's members. For the valid transitive case it throws `InvalidAcquisition`;
the dialog converts this into an unavailable response and proceeds without
delivering either the selected body or its qualified selection route. This happens
with a tiny single prose item and is unrelated to delivery bounds.

Independent reproduction, using the compiled target and a controlled agent:

1. Open the assessment fixture through `openApplication` and execute the supported
   `summarize` request for `counter`.
2. Have its producer retain item `text`, designation `inner` selecting that item,
   and designation `outer` selecting association `inner`. Both designations target
   the same originating Query result. This submission is accepted normally, and
   the returned `outer` alternative includes the transitive item.
3. Register that inquiry's PageNode and run a qualifying controlled book survey.
4. Execute `page-situation` with
   `{ designation: outer, selection: { item: text, component: null } }`.
5. Inspect the first page-situation exchange. Its startup responses contain no
   selected text and instead report:

   ```text
   The request could not be satisfied: Item is not a member of the stated association.
   This does not establish an empty result.
   ```

The controlled investigator then submitted an otherwise valid situation answer.
The public result was `kind: answer`, `failed: false`, `fulfillment: fulfilled`.
This demonstrates that the missing mandatory input does not prevent ordinary
completion; it does not claim a live model would always ignore the unavailable
response. A model could recover through additional acquisition, but the host has
rejected a valid supplied selection and unnecessarily delegated recovery to it.

The [page-situation contract](../../../docs/decisions/book-organizing-investigations.md#page-situation)
requires the exact relevant answer material and its qualifications as startup
input, including exact selections within a designation. The ordinary answer model
already supports transitive declaration membership. This is therefore an in-scope
input-delivery defect, not a request for a new answer form.

Resolve the qualified association path for the selected item and deliver the exact
item together with applicable outer/intermediate use qualifications, standing and
grounds, recording only actual delivery. Preserve the caller's outer designation
as request identity; do not substitute the inner designation or current answers.
Add an application/dialog regression for transitive selected content, including a
displaced outer designation, and assert the actual initial content and exposure.
Existing tests cover direct selected members and multiple independent answers but
do not exercise this membership shape.

### Verification performed

- `npm run check` passed on Node v22.13.1.
- `npm test` built successfully and ran all 567 tests: 562 passed, five failed,
  with no skips or cancellations. All failures were in `chatgpt-auth.test.js`.
- Rerunning that file outside the sandbox on Node v22.13.1 passed 18/20,
  resolving the three loopback-related failures. The remaining failures involved
  the installed `fs-ext` binary, compiled for ABI 147 rather than Node 22's ABI 127.
- `/usr/local/bin/node --test _build/test/chatgpt-auth.test.js`, outside the
  sandbox, passed all 20 tests on Node v26.11.0 / ABI 147. No dependency or product
  source changes were made. Thus all 547 non-authentication tests passed in the
  full run and all 20 authentication tests passed in the compatible environment;
  this is not a claim that the original `npm test` invocation was wholly green.
- Both a ledger-level probe and a public Session/dialog reproduction confirmed F1.
  The public probe observed the actual initial exchange, not just validator output.
- Independently checked all five retained M5 trial archives: 119 contiguous
  request ordinals, every reservation recorded as a response, and corresponding
  turn counts. Their usage sums to 6,115,087 tokens, including the unsuccessful
  and superseded evaluations. The current @24 flow uses 31 requests and 1,882,207
  tokens. No additional live inference was performed.
- Verified 191 deduplicated inspection/support artifact hashes. All archived map
  references resolve, included nodes are PageNodes, and every included
  relationship's endpoints belong to its captured page population. Shared
  qualification links resolve in all five HTML artifacts.

### Semantic assessment and non-defect observations

The current @24 survey supplies five prospective questions: the overall resilience
policy architecture, Policy/ExecuteWrapper cooperation, retry/backoff cooperation,
circuit lifecycle versus breaker algorithms, and a contrast among bulkhead,
timeout and fallback. The real state answer adds a sixth page. The current captures
progress from five pages / three tags / four relationships / zero answers to six
pages / three tags / five relationships / one answered inquiry. The fresh coverage
correctly distinguishes that answer from the five prospective destinations.

The retained architectural accounts explain caller-supplied work, composition
order, per-invocation retry data and shared breaker/bulkhead state. The breaker
context question extends the detailed transition model with interchangeable trip
algorithms, giving it a defensible broader purpose. Its eventual explanation is
still untested. The guard contrast explicitly avoids inventing a common subsystem;
its shared-state tag is qualified as applying to the bulkhead member.

The two current rationale inquiries address the initial organizing choices and
the later breaker-page placement. The initial rationale discusses the focused
pages, tag meanings, relationships and alternatives. The situation rationale
explains the new relationship and its alternatives. The fresh survey retains
these accounts and makes routine description/tag additions without creating
another rationale inquiry. This meets the exercised rationale objective without
requiring all future changes to be collected into one growing subject set.

The direct Architectural Survey substantively answers its narrower breaker inquiry;
the direct Organizing Rationale distinguishes controlled setup, absent recorded
motives and present interpretation. The former's “deliberate-looking” import-cycle
wording remains conjectural, but its stated uncertainty prevents treating it as an
established historical intention. These are bounded quality judgments about the
archived cases, not general runtime guarantees.

Human renderings preserve local item/declaration qualification and link to shared
producing-account qualification with its different scope disclosed. The renderer
keeps source-bearing evidence out of the HTML, distinguishes prospective and stub
bindings, preserves alternatives and captured reconsideration, and discloses its
inability to explain structured state content in that HTML. The separate diagram
provides the state representation. No destination stub was evaluated in these
archived live flows, so they establish organization quality rather than substantive
destination-answer quality.

### Residual limits

Browser layout was not visually verified in this review. The active task records
the human's acceptance of that documented limit; content/structure checks are not
presented as a visual pass. No new hosted trial or Cockatiel runtime/concurrency
testing was performed. Source-backed assessments use the archived captured basis,
not a claim that a newly checked-out upstream project was independently verified.

Context cost remains substantial, and usefulness to actual readers, concrete
destination implementations, page composition, persistence, automatic
reconsideration execution and AccountNode connectivity bridging remain outside
this evidence. These disclosed limits are separate from F1.

Only this findings record is changed by the review. Implementation, governing
material, task status and the task record remain unchanged.
