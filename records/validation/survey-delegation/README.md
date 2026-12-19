# Who should answer Architectural Surveys?

2026-12-19 · [Task](../../tasks/2026-12-19-survey-delegation.md) · [Method and instruction changes](method.md) · [Evidence and source checks](observations.md) · [Sanitized trace](trace.json)

**Recommendation for reconsideration planning.** Prefer independent Architecture authorship for reusable Architectural Surveys if eliminating hidden editorial dependencies is worth the extra initial work. Let Book Survey request a coherent group early and retain responsibility for choosing useful, specific destinations. Keep its ability to supply Organizing Focus and Node Characterization. This sample supports the ownership boundary more strongly than it supports a cost or navigation advantage. The [current policy](../../../docs/decisions/book-organizing-investigations.md#book-account-investigations) remains in force.

One matched pair on [Cockatiel](https://github.com/connor4312/cockatiel/tree/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e) exercised the distinction. Both fresh Sessions started with an empty book, the same three destination types, project-wide goal and limits, PostCode `6c29cf4e`, and gpt-5.6-sol at medium effort. Each produced **one** project account. The ordinary organizer read nine files. The other asked on turn two, read no source itself and used the qualified answer in every initial map judgment. The independent investigator read 16 files. Work shifted and expanded. Delegation removed the Book inputs from this account while retaining broad architectural exploration.

A new Organizing Focus reached the ordinary account through an empty discovery scope. An Architecture reader received a restricted warning it could not investigate from that domain. The independent account had no such cause and its reader received no warning. Book judgments in both arms remained sensitive. In fact the delegated organizer's final coverage already affected its earlier arrangement before the probe. These are observed dependencies. No reassessment ran and there is no measured saving in maintenance.

## What readers could find

Two independent evaluators received the same implementation source and saw the guides in opposite orders. We removed workflow labels from both guides. Both preferred the independent account for breaker recovery, state lifetimes and distinctions among cancellation mechanisms. Both preferred ordinary navigation for finding a named mechanism. Neither book contained page answers or tags.

| Reader question | Ordinary guide | Delegated guide |
| --- | --- | --- |
| Which classified outcomes are retried, and how does composition matter? | Overview links to separate policy filters and retry/backoff pages. Strong lookup, three places to connect. | Interactions brings the path together. No dedicated classification destination. |
| What state persists and how does a circuit recover? | The circuit and breaker page is easy to find. Its promised detail exceeds the retained overview. | State and lifetimes distinguishes instance from invocation. Interactions also matters for admission. |
| What can cancellation stop? | A contrast page groups timeout, bulkhead and fallback. Retry sits elsewhere and fallback distracts from this question. | Interactions offers one comparative destination, with state as context. Its generic name leaves substantial work to the description. |

The ordinary map had four overview-to-detail edges. The delegated Focus advised responsibilities → interactions → state, sensibly declining to claim containment. That advice is invisible on the reader map. A broad survey need not dictate equally broad pages. Retain focused classification and circuit destinations alongside a way to find cross-policy cancellation.

**Disagreement matters.** Evaluator 1 (ordinary first) treated ordinary retry wording largely as omission and accepted the independent account's delayed cancellation check. Evaluator 2 (delegated first) flagged both and identified a concrete error in the independent one. The [loop](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/RetryPolicy.ts#L108-L131) supports evaluator 2. The check precedes scheduling. After the wait the callback can run again with an aborted signal. Both evaluators also cautioned that a waiting half-open caller does not simply stop on abort. The stronger account earns credit for identifying limits on evidence and a Bulkhead event discrepancy, despite its retry error.

## Work and cost

| Execution | Inference calls | Requested tools | Input | Cached within input | Output | Seconds | Submission repairs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ordinary Book Survey | 8 | 35 | 525,280 | 135,936 | 8,825 | 214.0 | 0 |
| Delegated Book Survey alone | 8 | 16 | 349,204 | 144,000 | 7,327 | 153.1 | 1 |
| Independent Architectural Survey | 11 | 48 | 664,287 | 296,960 | 4,777 | 150.7 | 0 |
| **Delegated total** | **19** | **64** | **1,013,491** | **440,960** | **12,104** | **303.8** | **1** |
| Evaluator 1 | 1 | 0 | 31,894 | 0 | 1,873 | 35.0 | 0 |
| Evaluator 2 | 1 | 0 | 31,894 | 0 | 1,687 | 32.1 | 0 |

The delegated organizer used 34% fewer input tokens but also produced fewer destinations. End to end, delegation took 42% longer and used 93% more input tokens. Organizer-only time subtracts the nested evaluation from parent wall time. Tools count explicit information requests including the bridge once and 16 unsuccessful child lookups, excluding startup and submissions. Both surveys fulfilled their contracts. One invalid coverage citation required repair. No provider failures or retries. The two evaluators ran concurrently and their times cover dispatch to response. All **29 requests** returned usage under the shared cap of 100. Token counts include repeated history and do not establish charges. No further sample was needed to exercise the distinction.

## What would change in evidence checking?

- With exclusive Architecture authorship, a Book producer would no longer need an exception allowing it to publish Architecture items, Entity attributes and entries, designation grounds or revisions under another domain's contract. This removes the need to decide which material from a mixed Book execution can substantiate those outputs. Keep Architecture access controls, independent checking of leads, real producer attribution, citation eligibility, publication cutoffs and current-reference checks. The experiment did not implement a production prohibition.
- Supplied Book judgments still need checks against **the actual organizer's** acquisitions, including exploratory and earlier inputs. A returned account does not grant its source citations to the organizer. Check current scope and designation separately from literal support, validate references and displacements, and require the focused answer to cover the exact map changes and selected definitions. A focused inquiry identity does not narrow shared exposure. Repeating the publication probe for Book outputs remains useful.

One project, one workflow order and two conversations with the same evaluator model cannot establish typical quality, reader success, long-run cost or the right number of investigations. Early-delegation guidance, the lead, lookup mistakes and different destination counts all affect this comparison. Neither organizer split the project, encountered prior accounts or published architectural Entity entries. Live reuse, fragmentation and repeated maintenance remain open. The policy choice belongs to planning.
