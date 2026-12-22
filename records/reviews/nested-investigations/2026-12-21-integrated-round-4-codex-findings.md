Record type: findings
Received: 2026-12-21
Reviewer: Codex, independent local review
Handoff: [Integrated review](2026-12-21-integrated-handoff.md)
Round: 4
Reviewed target: `0f2ef158aaa5c2b9c521bf9c3146ce1ee8bb096c`
Prior findings: [Round 3](2026-12-21-integrated-round-3-copilot-findings.md)
Prior reviewed target: Unverified. The parent of the round 3 record is `cc7dfc2b7ea8d02362223b127defa7b27e92e02f`. I used file names and Git ancestry only, as requested.

## Returned findings

**I recommend corrections and another integrated check before closure.** The current code separates architectural authorship from Book work, but the organizer can lose the scope of a finding or have no way to open it. I also reproduced an ordinary retry that exhausts its new allowance before opening a conversation.

### 1. High — A partial finding arrives without its stated limitation

In [production.ts, lines 280–288 and 318–321](../../../src/lib/contributions/production.ts), the delivered owner includes its qualification but drops the producer's applicable inability. The [nested report](../../../src/lib/contributions/nested.ts) correctly conveys only a flag. No subsequent acquisition delivered the missing limitation.

I had Architectural Survey submit a summary saying every inspected path checked the signal. Only `report.inability` explained that the inspection covered synchronous paths and omitted asynchronous scheduling. After the same incomplete submission exhausted repair, Book Survey requested the same inquiry again, listed the retained addresses and opened the item. The execution record contained the limitation. The caller received the summary and a generic owner caveat without that scope restriction. I observed the same omission on a designated account read with content.

The [selected-content rule](../../../docs/decisions/investigation-attempts-and-answer-outcomes.md#separate-attempt-reporting-and-answer-meaning) requires that limitation when interpreting the finding. Preserve it with the authorized acquisition, attributed to the relevant submission, while keeping free text out of the operational report. Test complete and excerpted reads after execution and reuse. The [existing test](../../../test/nested-investigations.test.ts) puts the same claim in the summary and diagnostic, so seeing the claim on opening the item cannot establish that a distinct limitation survived.

### 2. High — Accepted findings without an answer can be unreachable

[nested.ts, lines 60–67](../../../src/lib/contributions/nested.ts) directs the caller to `partial-items`. [dialog.ts, lines 374–377 and 736](../../../src/lib/contributions/dialog.ts) authorizes that lookup only for content retained through the failed-submission fallback.

I requested a project survey twice in one batch. The child returned one qualified prose item, an inability and no declaration or Entity referent. The ledger accepted it. The execution and reuse both reported `no-answer-supplied` and `partialRetention: false`. The production and item owner appeared in application work records. The caller received only the production handle. Current inventory was empty, question discovery supplied no owner, and the advertised lookup returned “Expected a delivered partial production”. The caller cannot construct the item address.

Provide a bounded, Domain-filtered route from a delivered report to that execution's retained findings, including accepted undesignated work. Keep [current-answer acquisition](../../../docs/decisions/nested-evaluation-and-acquisition.md#report-and-acquisition) separate. Cover execution, reuse, a genuinely empty report-only result and an unrelated standing answer.

### 3. Medium — An initial fresh invocation changes later ordinary retries

[ledger.ts, lines 456–469](../../../src/lib/contributions/ledger.ts) returns the original invocation on an ordinary request. [dialog.ts, lines 616, 649–652 and 717](../../../src/lib/contributions/dialog.ts) uses its historical `fresh` flag for both startup and the current agent request.

With the shared tool ceiling set to four, an ordinary empty-book survey used orientation and three discovery requests and succeeded. In a second Session I first requested fresh work. It exhausted the four tools at startup. Every subsequent ordinary retry I tried spent a tool on empty historical designations and exhausted the new allowance before opening the agent. In a separate three-call test that stopped inside a fresh child, both the organizer and child received `fresh: true` on ordinary retry even though the nested trigger recorded `false`. A fresh child followed by an ordinary retry after communication failure showed the same mismatch.

Pass the current evaluation mode into startup and dispatch independently of the retained inquiry's original mode. Preserve prior answers for review and [ordinary reuse](../../../docs/decisions/shared-request-budgets-and-stopping.md#stops). Include the first-ever fresh request in the retry tests.

### 4. Low — A malformed subject can end the whole request

The hosted codec passes through a JSON subject with `{"kind":{"toString":null}}`. [investigations.ts, line 132](../../../src/lib/contributions/investigations.ts) coerces the value with `String`, which throws a TypeError. I supplied it to an otherwise authorized nested survey and observed the parent end as a defect. Require a string before checking membership. Verify an invalid-request decline, no registration and successful continuation. Keep genuine internal exceptions propagating.

### Scope, verification and assessment

I reviewed the changes from `43bd90d15589c98b8deef577b2f71d79f33e3658` through the current target under the [plan](../../../docs/plans/nested-investigations.md) and [follow-ups](../../tasks/2026-12-21-nested-investigations.md). The implementation tree matches `c6ebeb5b`. Since the handoff's original target, item dispute disclosure, protocol versions, tests, validation guidance and assessment changed. I did not open prior review records.

- Node 26.13.0 passed `npm run check` and `npm test -- --test-concurrency=2` with loopback available, 751 tests. The implementation diff passed `git diff --check`. I used additional disposable scripted participants with real Sessions, ledger acceptance and work reports for the cases above.
- A proposed Book Entity and a lead attached to a project subject both failed. A valid sibling request succeeded without receiving the lead. I checked mixed pools, displacement, focused coverage, page selections and tag restrictions, ordered batches, active-chain refusal, delivery cutoffs and guard reuse against code and tests. In separate probes, invalidation during child execution after interim coverage closed both conversations without consuming a late report. Two unconfigured requests retained separate attempts with zero calls.
- The current item and entry tests distinguish restricted comparison metadata from a cause and exercise separate acquisition of the report. I found no reason to widen authorship. The separate budget and coordinator are proportionate to the lifecycle rules. The main engineering gaps are the unvalidated input in finding 4 and tests that miss distinctions between submission outcomes, delivery and invocation history.
- I reconciled the [trace](../../validation/nested-investigations/trace.json) with the [samples](../../validation/nested-investigations/samples.json). Calls 18 and 38 precede the map submissions at 20 and 41. The directed excerpt at 83 precedes the dispute at 88. I counted 136 investigation calls, 540 explicit tools and 6,967,263 input tokens, plus the separately reported compatibility check. Counting parent wall intervals once gives 702.8 seconds for the application sequence.
- The investigators covered all five and four files their respective organizers read. Consult qualified accounts first where possible and measure which later reads still help check a claim. The Book-only change left all three Architecture readers unaffected. The two retry readers each gained five pending changes during bulkhead investigation, after registration. Measure the value of checking those particular claims before changing propagation. The sample supports keeping the provisional ceilings while collecting more evidence.

I used the recorded hosted evidence and offline controls. I did not run paid inference, reproduce host sleep or verify the live Node Characterization after that specific Focus revision. The trial used earlier dialog and wire versions. Model and task differences limit cost comparisons, and these observations cannot establish ongoing savings.
