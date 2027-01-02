# Slice 5 evaluation: findings

Record type: findings
Received: 2027-01-02
Reviewer: Claude Opus 5.6 (Claude Code), in a session arranged by the human
Handoff: [Slice 5 evaluation](2027-01-02-slice-5-evaluation-handoff.md)
Round: 1
Reviewed target: `7440739c10ed279ee6687f91909cfc2eb61f5e05` (range `ac58de1737ce46b8664910bda6c022eb80417f68..7440739c10ed279ee6687f91909cfc2eb61f5e05`)

## Returned findings

### Recommendation

**Address findings 1 to 4 before the final Copilot review.** Finding 2 is a small host defect.
Findings 3 and 4 are omissions from the record. Finding 1 needs a human decision: run the changed
focus instructions inside a real survey, or accept that this was not tested.

The main conclusions are supported. The published captures are faithful to the raw logs, the costs
reconcile, and the write-up is candid about most of its limits. I found no bypass of maintenance
authority, assessment or evidence checks. Findings 5 to 8 narrow what some of the evidence can be
said to show. They can be corrected in the text without new inference.

### Scope and method

I read the questions, method, controls, conclusions, drivers, production changes and tests. I traced
the captures directly and compared them with the private logs in `_verification/s5`. I treated the
summaries and the sixteen independent readings as claims to check. I made no inference requests and
changed no existing tracked file. All outputs went to a scratch directory.

### Checks performed

| Check | Result |
| --- | --- |
| `npm run check`, `npm test` on Node 26.13.0 | Passed. 815 tests, no failures or skips. Run at the handoff commit, which adds only records to the target. |
| Re-extraction from the raw logs | All 13 extracted files are byte-identical to the published ones. |
| Assessment packets | All eight reconstruct. The sixteen packets actually sent match the recorded hashes, once the empty `responses` field added by the adapter is removed. |
| Offline route, placement and dispute controls | All passed on a copy of the pinned Cockatiel checkout. |
| Cost ledger | 468 consecutive reservations, all answered: 452 investigator calls and 16 readings. Every row of the cost table matches. |
| Dispatch order | The questions were committed at 12:05:43 and the first request followed at 12:06:37. The queued contrast was committed at 12:44:49 and dispatched from 12:51:14. |
| File deliveries and supporting counts | The guide, retry, queued and correction figures I recomputed match the text. |
| Capacity table | Review, submission and disposition sizes match. Incoming sizes are now about 282 characters larger per call, consistent with the later instruction change. |
| Cockatiel behavior, executed | An abort during backoff still leads to another invocation, with the signal already aborted. See also finding 7. |

### Actionable findings

#### 1. The changed focus instructions create standing survey obligations, and were never run inside a survey (medium)

*Limit of the study, with a possible instruction defect.*

`5a5ed8b4` tells a focus to "Direct coverage advice to Global or Local Book Survey". Before the change,
three of four initial focus executions tried to advise Architecture and were refused (21, 202, 233).
None advised a survey. After it, **all seven initial focus executions advised the Global Book Survey**,
and one revisit did so again:

| Run | Survey advice delivered or published at |
| --- | --- |
| `queue1` | 278, 312 |
| `repeat1` | 339, 359 |
| `queue2` | 396, 423 |
| `reciprocal2` | 444, 460 |

Seven registrations are visible in the captures. The eighth was bundled with the accepted submission at
423, and nothing later displayed it. None was disposed of, because no survey ran in those Sessions.
Most give the missing survey answer as a reason. In these Sessions that is an artifact: the script
registers the survey and never executes it.

The evaluation reports these one at a time and calls only the one at 460 avoidable. It does not say
that the instruction change replaced refused attempts with accepted obligations in every case.

The only run that executes surveys is `guide1`, which used the earlier focus instructions and dialog
61. In ordinary use a focus is often nested under the survey it would now advise. That survey would
have to dispose of each notice before publishing. The initial survey already used 83 of 96 shared
calls. Neither the extra work nor its value has been observed.

**Suggested correction.** Report the pattern and name the untested route among the limits. Then
either authorize a nested survey with the current instructions or accept the gap explicitly. The 12
unused requests are not enough: the comparable survey took 83.

#### 2. Advisory history reports "empty" for an identity that is not an inquiry (medium)

*Host defect. It predates this range, and these captures expose it.*

`advisory-history` expects a query result. Given an invocation, or any other string, it returns
`{ entries: [], remaining: 0, next: null }` instead of refusing
(`src/lib/contributions/execution-journal.ts:241`, reached from `src/lib/contributions/dialog.ts:468`).
The neighboring `history` tool refuses the same mistake with "Missing Query result".

Live agents make this mistake. All three history lookups by the focuses in `repeat1` passed an
invocation (337, 358, 359) and received an empty history (338, 359, 360). Those histories really were
empty at the time, so no live result is wrong. I reproduced the false answer offline with one
outstanding advisory: lookup by result returned 1 entry, and lookup by its invocation returned 0.

The agent is told to use this lookup to avoid repeating a concern. A false "none" hides the pending
objection or earlier rejection it needs to see. The evaluation does not mention these lookups. Of the
eight post-change executions that advised a survey, only two (277 and 421) made an effective check.

**Suggested correction.** Resolve the inquiry before reading, refuse unknown identities, and add a
regression test through the dialog.

#### 3. The queued run has a second open survey advisory that the evaluation omits (medium)

*Error in the record.*

The first focus bundled two advisories at 278. The evaluation reports only `133e423ffef5`, to the node.
The other, `ea0db6cc61de`, went to the Global Book Survey and appears in the history delivered at 292.
It was never disposed of.

The text then says the survey's advice `e575a83457db` "remains open", which reads as the only one. The
survey had two open obligations, from two focuses. The second focus registered its own without checking
history.

This matters because the evaluation proposes these notices as a starting point for automatic
settlement. Correct the account and the count.

#### 4. A live oversized read was refused five times and never recovered (medium)

*Host limit, and a gap in the record.*

The circuit AccountNode has five relationships. Reading that collection needs 71,769 characters against
a limit of 60,000. It was refused at 133, 142, 164, 172 and 185, for the local survey and four
characterizations. None of them went on to read those relationships individually. Nodes with a single
relationship needed about 16,000 to 18,600 characters, so a collection of about four is the practical
ceiling.

The plan asks the live work to "exercise large responses and recovery of omitted parts". The evaluation
covers only the oversized body constructed for the dispute. It does not mention this case, which arose
in the useful guide.

The refusal suggests "a single entry" but supplies no addresses. I found no published claim that
depended on the missing material.

**Suggested correction.** Record the observation and its effect. Bring the recovery path to the human as
follow-up. It bears on whether an ordinary node's relationships can serve as settled support.

#### 5. Every live disposition was an acceptance (low to medium)

*Limit of the study.*

All eleven advisories disposed of by live maintainers were accepted. Five answered scripted objections,
and the grounds of those objections largely stated the correction. The only rejection is scripted, in
`reciprocal-reject`.

The evaluation says the controls "separate rejection, confirmation and renewal". It does not say that
no live maintainer rejected anything. The study therefore gives no evidence that a live maintainer
would decline unwarranted advice. Add this to the limits.

#### 6. The queued brief gives away a fact the protocol says to withhold (low to medium)

*Investigator mistake in the trial design.*

The added protocol says to keep the source facts about queued cancellation "out of the brief and initial
investigator prompts". The brief asks for policies that can refuse to start a callback on cancellation,
"including work waiting for capacity" (`scripts/retained-judgments/reciprocal.mjs`).

The case was also chosen after the retry placement came back negative. By then the retry focus had
already named BulkheadPolicy the clearest candidate (203).

The initial positive placements in `queue1` and `queue2` are therefore weak evidence of discovery. The
conclusions about objection, interruption and reassessment do not depend on this and survive. Disclose
both points beside the result.

#### 7. The breaker answer omits a real transition, and the readings disagreed about it (low to medium)

*Investigator omission, not reported in the evaluation.*

"Stale completions" was one of the frozen source checks. Both guide readers noted that a call started
while Closed can still affect the breaker after its state changes. Both extension readers credited the
identity checks that protect half-open completions. The evaluation reports neither this contrast nor the
unguarded path.

I ran it. With a probe in flight, a late failure from a call started while Closed moved the breaker from
HalfOpen to Open, and the successful probe was then ignored. The published model gives only "a
classified failed probe" as the trigger for that transition. It does list stale completion checks as
outside the diagram. The prose describes only the half-open guard.

This is the only human-facing answer in the guide. "Useful" still seems fair, but the omission belongs
beside the retry inaccuracy.

#### 8. The readings add little on whether repeated work was worthwhile (low)

*Limit of the study.*

The assessor prompt says not to assume a defect in "cost from overlap alone". Seven answers, in six of
the eight packets, repeat the phrase "overlap alone" to explain why no waste was shown. Their
"supported" decisions on those questions should not count as independent evidence that the work was
productive. The evaluation already notes the shared model and selected excerpts. Add the effect of the
prompt.

### Answers to the review focus

1. **Evidence and independence.** The questions preceded dispatch and the expected answers were not
   supplied to investigators, apart from finding 6. Packets keep assessor source separate from
   deliveries. The reported 26 of 29 agreements and 51, 5 and 2 decisions are correct. Two of the five
   defects are the planted claim, as the text implies.
2. **Guide and usefulness.** The account is fair. Eleven of twelve pages have no answer, and the surveys
   say so. The local survey's advice, disposition and new placement trace correctly from 122 to 144. The
   cancellation criticism is right for the project survey, the joint survey and the cooperation answer.
3. **Reciprocal revision.** The evaluation correctly says that the sender was scripted and each later
   execution explicit. Without that sender, the runs still show live focuses advising nodes and live
   characterizations acting on the advice. They do not show a characterization raising an objection.
   Both timing placements remain outstanding.
4. **Disagreement and limits.** The excerpt supported a challenge to the opening guarantee only. The
   unaided reader received the contrary account at 252 and refuted the claim from source without naming
   the conflict, as reported. Exact misses and Domain restrictions are distinguished correctly. The
   capacity sizes are synthetic and described that way.
5. **Production changes and cost.** The citation change matches the validator, including targets that
   survive through another entry. The four rejected proposals and their repairs are reported accurately.
   Both versions were advanced. The text properly avoids claiming an error rate.

### Other observations

- **Discovery comparison.** The ordinary request without advice never ran live, because a live focus
  always advised the node first. In the placement control the untargeted branch runs no second
  characterization. Its missed placement is a product of the script, not a measured discovery failure.
- **Opposite retry placements.** The same brief led one run to exclude RetryPolicy and the other to
  include it. The evaluation explains this by the different definitions. No independent reader saw the
  second run.
- **Directed reader.** It received the scripted comparison and the earlier reader's complete correct
  answer. It demonstrates access, not independent recognition.
- **Automatic settlement.** The proposed follow-up is sound and keeps the guard against unsettled
  inputs. Include all eight survey notices. The fresh-support rule has a visible cost: at 412–417 the
  node reread four files (25,753 characters) to change one placement and confirm the rest.
- **Engineering guidelines.** Finding 2 departs from the guidance to preserve distinctions callers need
  to interpret results. I found no other material departure in the production changes.

### Not verified

- Live behavior of the current instructions in any survey, or of a new Entity's name. No live
  submission introduced one.
- Whether the wording change caused the clean citation repeats. The evaluation does not claim this.
- The historical nested traces beyond checking that the cited call numbers appear in the earlier
  accounts.
- Every individual receipt index quoted in the evaluation. I checked those bearing on the conclusions
  above.
