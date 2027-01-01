# Exact selections and hosted delivery during slice 4: findings

Record type: findings
Received: 2026-12-31
Reviewer: Claude Opus 5.6 (Claude Code), in a session arranged by the human
Handoff: [Exact selections and hosted delivery during slice 4](2026-12-31-exact-selections-handoff.md)
Round: 1
Reviewed target: `1c7763b762e6d20fdb92cb6a35370d50533acdf2` (range `10a0740abb09708f3dfe45c348e5a9cebcf30454..1c7763b762e6d20fdb92cb6a35370d50533acdf2`)

## Returned findings

### Recommendation

**Continue slice 4.** Correct findings 1 to 3 before the Book and other contracts switch to the
new behavior. Finding 1 matters most. An investigator can read one interpretation of an answer,
receive no sign that another exists, and then adopt the whole answer as support.

Paging and handle translation held up under varied splits, interruption and restart. I found no
case where a partial review authorized publication. The diagram checks, the receipt required for a
Book description and the retirement of statements and inconsistency reports also held, except for
the discovery gap in finding 4.

### Actionable findings

#### 1. Reading one interpretation hides the others and permits adopting the whole answer (medium)

I gave a maintained dialog an answer with interpretations `a` and `b`. The investigator requested
`{kind:"entry", entry, interpretation:"a", content:true}`.

- **What it received:** only `a`, with purpose `support`. `withheld` and `undeliveredMembers` were
  both empty. Nothing said that `b` exists.
- **What it could then do:** publish its own answer with the entire designation as a member. The
  host accepted this. The investigator had never received `b`'s grounds or limitations. In a second
  run `b` also had its own item, which was never delivered, and the answer was still accepted.

There are two causes:

- [`association`](../../../src/lib/contributions/production.ts) (line 459) replaces the
  declaration's interpretations and members with the selected ones and does not report the rest.
- [`validateAssessmentEvidence`](../../../src/lib/contributions/assessment-evidence.ts) (line 49)
  counts any delivery of an entry as receipt of the entry. It ignores `delivery.interpretation`.

[`checkDescribedReading`](../../../src/lib/contributions/book-content.ts) (line 24) already makes
this distinction for Book descriptions. Name the omitted interpretations in the delivery. Require
the whole entry, or every interpretation, before accepting a reference to the whole entry. Add
tests with shared and with separate items.

#### 2. An advisory receipt does not say which interpretation its sender read (low to medium)

After reading only `a`, I registered advice on the designation. When the interpretations share
their items, the receipt had empty `omittedMembers` and `excerpts`. It looks like a complete read.
When `b` has its own item, the receipt lists that item but not the missing interpretation, grounds
or limitations.

The delivery record does hold the key. [`#coverage`](../../../src/lib/contributions/execution-journal.ts)
(line 533) does not use it. A maintainer weighing the objection cannot tell that its author missed
a competing interpretation. Record the interpretations received or omitted.

#### 3. Reverse discovery sends an unusable Entity identity to the hosted model (low to medium)

For an Entity referent, the `references` response puts the raw `session:…` identity in
`value.target` and in each `matches[].target`. The model is told to use exact supplied handles, and
this value is not one. Other referent kinds are objects and translate correctly.

`target` holds a bare string only for an Entity, and
[`referenceKeys`](../../../src/lib/investigation/openai/contribution-protocol.ts) (line 20) does
not include it. The existing hosted discovery tests use object referents, so they miss this case.
Translate a string `target` and add an Entity test.

#### 4. The current catalogue is offered tools that it refuses (low to medium)

The hosted tool description always advertises `references`, `history`, `assessment`, `advise` and
`continue-review`. The first three are accepted only when the ledger is maintained
([`dialog.ts`](../../../src/lib/contributions/dialog.ts), lines 583 to 607). On the currently
supported catalogue I requested each of them. All three returned "Malformed or unsupported tool
request" and used up a tool request. The baseline description did not mention these tools.

This also leaves a temporary gap. The inconsistency lookup is gone from the current catalogue, and
its [documented replacement](../../../docs/architecture/book-organization.md) is one of the refused
tools. An investigator there cannot discover an explicit comparison until the switch.

The handoff says production instructions are still ahead, so this need not block the slice. Make
the description depend on the catalogue, or treat this as a condition of the switch. Until then,
state the limit in the architecture account.

#### 5. A focus answer gains a member that belongs to no interpretation (low)

The [architecture account](../../../docs/architecture/contributions.md) says interpretations must
cover all members. For an Organizing Focus the host adds the brief to the answer's members after
that check ([`ledger.ts`](../../../src/lib/contributions/ledger.ts), line 1387). I published a focus
answer with one interpretation. The stored answer had two members and the interpretation had one.
Reading that interpretation omitted the brief and reported nothing missing.

Decide whether the brief belongs to every interpretation or is a separate host link. Then make the
stored answer and the documentation agree.

#### 6. An oversized fixed interpretation has no direct recovery (low)

I fixed an investigation on interpretation `a` with an 80,000-character item. Startup exceeded the
response limit and advised requesting a narrower item, an excerpt or a single entry. The natural
retry, `examine-entry` with `interpretation: "a"`, was refused as malformed (`dialog.ts`, line 619).

`examine-entry` without the key works, but it returns the competing interpretation's grounds too.
`examine-member` works and correctly stays within the selected items. Accept the fixed
interpretation on `examine-entry`, or default to it.

### What held

| Area | Checks and result |
| --- | --- |
| Handle translation | I encoded 944 dialog inputs from the test suite. No raw identity leaked and no ordinary text became a handle. None of these inputs contained the case in finding 3. |
| Page splits | 47 reviews split at random intervals of 1 to 400 characters all matched the unpaged encoding. |
| Interrupted paging | Submission before the final page was refused. New advice during paging did not restart it, arrived after the last page and had to be answered. A changed prior judgment restarted paging from the beginning. An invented continuation was not honored. |
| Late qualification | The final page of a 330,000-character review delivered it. Recorded pages matched the canonical ranges sent. |
| Diagram obligations | 11 arrangements of nested, shared and separate interpretations were checked against both contracts. A model for only one interpretation did not satisfy either contract. |
| Displacement | After a supporting read of `a`, a replacement delivered the whole new answer and its displacement context. |
| History, restricted access and retirement | Inspection and the existing tests support the described behavior. I ran no separate probes here. |

### Observations

- The explicit diagram contract accepts one interpretation containing both a state model and a
  statelessness finding. The Lens refuses that mixture. If the difference is intended, document it.
- The architecture account says that neither a selected reading nor a reference to one "confers
  support for a current claim". An ordinary read of one interpretation is delivered with purpose
  `support`. Clarify the text along with finding 1.

### Engineering guidelines

I found two material departures, with no rationale or human direction recorded for either.

- **Preserve distinctions callers need** ([boundaries](../../../dev/engineering-guidelines.md#dependencies-and-boundaries)).
  Findings 1 and 2 lose the difference between part of an answer and all of it. The consequence is
  unearned support and a misleading receipt.
- **Share rules that express the same responsibility.** Whether an interpretation was received is
  decided correctly for Book descriptions and differently for assessments and advice.

Finding 3 is a missed case in boundary translation. Tests are otherwise substantial and exercise
public behavior.

### Verification

On Node 26.13.0 in the worktree, `npm run check` passed. `npm test` passed all 846 tests with no
failures, skips or cancellations. `git diff --check` passed for the reviewed range. `HEAD` was
`b1b6bab1`, which adds only the handoff to the target.

I read the implementation, tests and governing material. I ran the probes in a temporary copy of the
target with scripted agents and a simulated transport. In that copy, 8 tests failed during the
encoding run. Five needed the copy to be a git repository and passed once it was. The other three
failed because my instrumentation broke their child processes. None is evidence against the target.

### Limits

- I sent no live provider requests. Whether a model follows the paging and tool instructions is
  untested.
- I did not judge whether grounds adequately support a statelessness claim or an interpretation.
- I searched the advisory and Book decisions, application specification, core concepts and
  constraints for relevant passages. I did not read them in full.
- Migration of authority and startup rules, complete Book workflows and final production
  instructions are outside this target.
