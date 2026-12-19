# What the investigators actually published

[Assessment](README.md) · [Reproduction](method.md) · [Sanitized trace](trace.json)

## A · supplied together

Both organizers proposed a project-wide Architecture lead that mentioned reader pages. The earlier procedure’s filter withheld both leads. In A, the organizer obtained that account on turn 1. On turns 2 and 3 it also requested a contrast of instance state, lifecycle, concurrency and failure boundaries in breaker and bulkhead, then an explanation of cancellation, order and interruption in retry, timeout and composition. Both leads passed. The contrast investigator checked those policies and the factory module and distinguished health over time from capacity now. The cancellation investigator checked the policies, composition, executor, events and abort helper. It distinguished an outer timeout from per-attempt timeouts and found a gap in cancellation during backoff.

The organizer registered three project views and two focused questions, checked all five page answer scopes, and acquired all five node identities. On turn 5 it jointly published the following arrangement.

| Page | Tags | Broader than |
| --- | --- | --- |
| 1 · Project responsibilities and boundaries | project-wide view | — |
| 2 · Policy composition and cooperation | project-wide view, composition and control | 5 |
| 3 · State ownership and lifetime | project-wide view, shared instance state | 4 |
| 4 · Circuit breaker and bulkhead | shared instance state | — |
| 5 · Retry, timeout, and cancellation boundaries | composition and control | — |

The vocabulary focus selected all three definitions. The layered-guide focus selected both assertions. The endpoint assessments also selected the corresponding assertions. For example, the cancellation lead led to an Architecture answer, the vocabulary focus placed ordering and cancellation under composition and control, and the broader focus expressed the route from 2 to 5. Both assignments and the relationship perspective select the same exact definition. Page 4 lacks that route despite the account's explicit discussion of queued cancellation.

On turn 6 A placed the three architectural accounts in separately described AccountNodes. Each had a characterization and an empty assignment selection, with little explicit justification for omitting tags. No such node appears on the reader page map. Turn 7 published coverage. No withdrawals or supersessions. The five pages remained unanswered.

## B · proposals and independent checks

The organizer obtained one Architecture account on turn 3, then registered responsibilities, interactions and state. On turn 5 it requested the following four assessments together. Each investigator had a separate conversation. Each acquired the project account through its current designation. All three node investigators also acquired the focus answer and **all three** definition entries with content, including the tag they omitted.

| Inquiry | Proposed by Book Survey | Checked and concluded by recipient |
| --- | --- | --- |
| Focus | Connect the policy contract, composition, per-call recovery and cancellation with shared admission and circuit state. Use the three pages as peers. Consider a small vocabulary and avoid treating reading order as containment. | Checked all pages, current uses, vocabulary, neighbors and five policy files. Developed a title and brief, defined three tags, declined a separate cancellation tag and recommended two assignments per page. No broader-than assertions. |
| Responsibilities | Start with contracts, failure classification, mechanism boundaries and composition. | Reread the same five files, checked neighbors and tag membership. Added a lifetime distinction. Selected Execution boundary and Policy-instance coordination. Explicitly rejected Call-scoped control to preserve contrast. |
| Interactions | Emphasize wrapping order, cancellation, handoffs and local events. | Read six files including the executor, event and abort helpers, plus all four responsibilities entries. Specified the handoffs and qualified the effect of abort during delay. Selected Execution boundary and Call-scoped control. |
| State | Contrast per-execution retry and timeout with shared admission, circuit and listener state. | Read six files including the common event implementation. Distinguished ordinary subscriptions from one-shot and timeout cleanup. Selected Call-scoped control and Policy-instance coordination. Neighbor inventory was available but only one of eight requested neighbor entries fit. |

B's focus proposed the six placements and all six took effect. Each node answer selected its description, label and two individual assignment entries. The responsibilities investigator first bundled both tags into one declaration. Validation rejected it and one repair split the uses. No additional map changes or unanswered focused inquiries remained. The survey deliberately left the account off the map. The choice of only project-wide destinations preceded the focus. Even flawless placement could not supply the two missing mechanism questions.

Book Survey did substantial framing but supplied no names, tag definitions, assignment lists or completed assessments. The focus proposed every assignment, so the node investigators repeated the selection work. Their checks yielded concrete qualifications, though no dissent on the six choices. The state grounds even attribute the tag recommendation jointly to Architecture and Focus. Only Focus recommended tags. Shared evidence and agreement do not establish independent corroboration.

### What got back to the organizer

All four answers were standing. Their designation responses with content measured 83,010, 127,692, 131,001 and 67,873 serialized characters in request order. The [dialog bound](../../../src/lib/contributions/dialog.ts) was 60,000 per response. The organizer received four omission messages. Because the batch waited for the last child, even the first answer was read against the completed arrangement and its accumulated warnings.

1. Turn 6 rediscovered questions, tags and the three empty endpoint scopes. Three tag registration notices also reached the organizer. A notice does not supply a definition.
2. Turn 7 repeated the four requests with content and received the same omissions. It obtained tag identities and confirmed three empty page answer listings.
3. Turn 8 omitted content. Only the state designation fit. Its grounds, member references and cause routes gave leads to other entries. The other three responses still exceeded the bound.
4. Turn 9 recovered literal focus, responsibilities and state items. The interactions lookup used the key `assessment` where the item key was `account`. No interactions answer arrived. Turn 10 nevertheless reported the intended six placements as completed, without disclosing this verification gap. The map confirmed them independently.

In total B had 37 unavailable requested results. Twelve were in that recovery sequence including the initial omissions, eight were focus lookups with unknown subjects, two were unavailable attributes for interactions and fifteen were state lookups (seven oversized, eight wrong or unknown references). A had fourteen wrong or unknown references in the first architectural exploration. Separate from those tool failures, all ten live investigation executions fulfilled. No child reused an earlier attempt.

## What counted as support

The [publication rules](../../../docs/decisions/publication-dependencies.md#publication-inputs) distinguish deliveries from citations, notices, exact membership and historical review. These measurements use the recorded prefix through acceptance. Counts below exclude the one historical inventory in each direct focused execution. Program evidence is separate.

| Judgment | Supporting deliveries | Program records | Producing-context causes at end | After probe |
| --- | ---: | ---: | ---: | ---: |
| A · either focus or any page characterization | 18 | 133 | 3 | 4 |
| A · each account characterization or coverage | 18 | 133 | 0 | 1 |
| B · focus | 16 | 143 | 12 | 13 |
| B · responsibilities | 28 | 170 | 12 | 13 |
| B · interactions | 34 | 205 | 8 | 9 |
| B · state | 28 | 187 | 4 | 5 |
| B · coverage | 26 including four registration notices | 181 | 0 | 1 |

Both surveys started with orientation, empty tag and focus discovery, and survey-question discovery. Neither automatically acquired its own empty answer scope. Direct Focus began with empty answer history for review. Direct characterizations also received node identity and current node inventory. Identity alone adds no delivery record here. Broad lookups by the focused investigators were requested, encouraged by the adapter, and recorded as support.

**A.** Even the cancellation characterization, which cited only the third account, inherited all three current Architecture answer scopes, entries and items, all five empty page answer scopes and four discovery populations. The three accounts in turn had 355, 199 and 212 program records. The latter two acquired two and three Entity catalogues respectively. Neither organizer read source directly. The addition of three AccountNodes at position 25 reached the earlier group through the initially empty node discovery at position 6. The organizer's own subsequent outputs did not have those direct causes. Later acceptance did not clear the earlier ones.

**B.** The focus received none of the organizer’s private exploration. There was only one Architecture account to acquire. Yet all four investigators independently acquired the same project answer with its 379-record basis. They made 22 source-file reads. Only one file lay outside the Architecture investigator’s 20-file sample. Per-investigation bases overlap and must not be summed as independent evidence. B's focus made three empty whole-node inventory acquisitions before any placements. Its definitions consequently shared the effects of every later description, label and assignment.

For example, adding the state description at position 20 affected the focus via the empty state inventory. It reached the state characterization itself through the earlier acquired focus answer and definitions. Its direct self-change exemption did not suppress those indirect routes. The state answer had four producing causes and **zero** membership causes before the probe. Earlier responsibilities had twelve producing and eight membership causes. Its assignments selected definitions affected by the eight later entries on the other pages. Count distinct changes within each channel, never the sum of channels. Even the fully applied arrangement warranted reconsideration under the implemented rules.

**Controlled change.** After freezing each result, a separate registration of a new focus reached every original Book publication through focus discovery, with additional routes through acquired judgments and selected entries. All four Architecture publications across the pair stayed unaffected. Controlled Architecture readers of those designations received no restricted warnings. This is a measured warning result. It establishes neither error nor future execution cost.

## Evaluators and fixture checks

Evaluator 1 saw A first. It valued A's routes and treated the unlinked responsibilities entry as useful in its own right. It credited B's wider survey of strategy families, but questioned omitting Execution boundary from state. Evaluator 2 saw B first. It found A's project-wide tag weak for topical discovery, flagged missing links from responsibilities and challenged the claim that placing accounts helps page-map readers. It questioned omitting Call-scoped control from B's responsibilities page. Both found that page's emphasis on reusable coordination somewhat uneven. The two omissions reflect deliberate selectivity. Adding every plausible tag would erase much of the contrast.

Both preferred A's concrete behavioral accounts. Evaluator 1 stressed missing waiting and timeout details in B. Evaluator 2 credited the high-level recovery description while warning that A's “durable” state wording could imply automatic persistence. Neither guide promises executed pages. Judge comments about a focused page explaining behavior can only refer to the separate retained account or to prospective scope.

Source checks below use the pinned implementation, without executing Cockatiel.

- [Classification](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/common/Executor.ts#L45-L75) distinguishes handled values and errors from unhandled throws. [Wrapping](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/Policy.ts#L383-L398) nests in order and passes merged context. A fresh inner timeout per attempt differs from one outer timeout over retry.
- Both broad accounts overstate stopping on cancellation. The [retry loop](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/RetryPolicy.ts#L105-L131) checks after a handled failure, before scheduling. Its [timer](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/RetryPolicy.ts#L8-L14) does not observe abort. The next invocation can start with an already-aborted signal. A's focused account says so. B's interactions characterization qualifies the delay without fixing the Architecture answer.
- [Timeout](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/TimeoutPolicy.ts#L86-L121) races caller-visible completion in aggressive mode. Underlying work can continue. [Parent abort](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/common/abort.ts#L16-L33) reaches the same controller as the timer, so a timeout notification need not establish deadline expiry. [Bulkhead](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/BulkheadPolicy.ts#L65-L110) checks cancellation at entry and dequeue, with no immediate removal shown. Admitted work invokes the callback directly despite the exposed wrapper events. Strict fairness and intent remain unresolved.
- [Circuit recovery](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L255-L340) needs a call after backoff. A saturated sample waits for a decision, checks cancellation specially on closure and otherwise re-enters the gate. [Threshold and completion](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L382-L442) distinguish reopening from completing the sample. [Serialization](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/CircuitBreakerPolicy.ts#L344-L369) makes restoration possible without establishing external storage. [Listener lifetime](https://github.com/connor4312/cockatiel/blob/80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e/src/common/Event.ts#L141-L176) supports B's qualification about disposal.

## Reading the trace

Local labels restart in each arm. Each execution lists turns as global request number, tool counts or submission, input, cached input and output tokens. Parent elapsed milliseconds include children. `returned` covers immediate qualified handoff only. Empty with `omittedCharacters` means the response was withheld. Later recovery appears in Book deliveries.

Deliveries list position, kind and scope or address, with listed count and completeness for inventories. Historical review is marked. Registration notices retain the ledger's support role but supply no replacement content. Mechanical references are summarized. The publication cutoff is the first `deliveriesThrough` records. Each entry lists address, target, selected items, selected entries, tag-definition dependencies and membership cause IDs before and after the probe. Publication cause IDs are producing-context causes. Look them up in the arm's event table by position and changed object or entry. All 34 A and 21 B declarations were standing additions. No exchange transcript, credential, Session handle or private filesystem path is included.
