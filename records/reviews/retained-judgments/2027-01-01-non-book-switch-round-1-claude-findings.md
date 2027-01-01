# Non-Book migration during slice 4: findings

Record type: findings
Received: 2027-01-01
Reviewer: Claude Opus 5.6 (Claude Code), in a session arranged by the human
Handoff: [Review of the non-Book migration](2027-01-01-non-book-switch-handoff.md)
Round: 1
Reviewed target: `20ea95d12095c7c7735fa639766e623f7692ccd4` (range `483041aa5cceacbb074606a1908887818a23337a..20ea95d12095c7c7735fa639766e623f7692ccd4`)

## Returned findings

### Recommendation

**Not yet ready for integrated review.** Correct findings 1 and 2 first. Both are small and local.
In each, an investigator makes an ordinary mistake in a submission and the host handles it badly.
Findings 3 and 4 are minor and can go in the same correction.

The maintenance rules held up. I found no way to publish another inquiry's judgment, replace or
restore a mechanical result outside its maintainer's policy, or use guidance as support.

Findings 1 and 2 can be checked offline. Neither needs a change to the instructions or eligibility
rules. If the correction adds a field to the refusal, as finding 2 suggests, the human should decide
whether that wire change warrants a live repeat. The live record shows 311 of 320 requests used.

### Actionable findings

#### 1. A mistyped target in bundled advice aborts the whole request (medium)

A final submission can carry `advice` for other inquiries. If its target names an attribute or
declaration that does not exist, the host throws an exception instead of returning the submission
for repair. The caller's request is rejected, the attempt is recorded as a `defect`, and the
finished investigation is lost.

I reproduced this through the production application and the hosted protocol, using a scripted
reply. An `examine` investigation read a functionality answer and submitted its own answer with one
piece of advice:

| Advice target | In the submission | Through the `advise` tool |
| --- | --- | --- |
| Correct | Accepted | Not run |
| `attribute: "answer"` (should be `answers`) | Exception, request rejected | Refused, investigation continues |
| `declaration: "answers"` (should be `answer`) | Exception, request rejected | Refused, investigation continues |
| The answer proposed in the same submission | Exception, request rejected | Not run |

The attribute and declaration names are free text in the hosted schema, so handle translation does
not catch the mistake. The Session stays usable afterwards. By design an exception in a nested
investigation also ends its caller, so an organizer would lose its run too.

[`ledger.ts`](../../../src/lib/contributions/ledger.ts) (line 1041) prepares the advice, and the
lookup raises `UnknownReference`. [`dialog.ts`](../../../src/lib/contributions/dialog.ts) (line 933)
repairs only `InvalidContribution`. The tool route handles both. This range added `advice` to the
hosted submission schema, which all maintained dialogs share, including Book.

No live run in the logs bundled advice, so how often this would happen is unknown.

To see whether other fields behave this way, I replaced each field of a valid submission in turn
with wrong values, about 1,600 cases. Only `advice.target` escaped. Converting the error where the
advice is prepared turned all three failures above into ordinary repairs, and no case escaped. Add a
regression test for an unknown attribute and an unknown declaration.

#### 2. Refused program evidence is not identified (low to medium)

The correction after [Book round 2](2027-01-01-book-switch-round-2-claude-findings.md#actionable-findings)
names each refused retained item and where it was cited. Program records still get no such help, and
they are the main evidence for architectural answers.

I had an investigator cite seven records on an item and its grounds, then confirm the answer after
reacquiring only the source. The entire refusal was "Reacquire cited program evidence" repeated
twelve times, with no record or target and no `rejectedCitations`. A new answer citing the same
records got one general sentence, also without naming a record.

This matters most on fresh work, where a confirmation must reacquire every earlier record. The
instructions warn that source text may omit a record obtained from exports or dependencies. By
default there is one repair. Live run `module1` shows that the mistake happens: its confirmation
finally failed on two such missing citations. Its one repair had already gone on a different error,
so a clearer refusal would not have saved that run. The instructions were then clarified and later
confirmations succeeded, but the refusal is unchanged.

The check at [`assessment-evidence.ts`](../../../src/lib/contributions/assessment-evidence.ts)
(line 139) knows both the record and the target. Report them as retained items are reported, using
the hosted record handles. Do the same for the new-citation check in `ledger.ts` (line 1177).
Two rarer messages in `assessment-evidence.ts` (lines 60 and 107) also omit the entry or item.

#### 3. An option that no interpretation lists disappears from the rendered answer (low)

When an answer has several interpretations, the
[arrangement](../../../scripts/structured-accounts/support/answers.ts) (line 83) shows only options
that an interpretation lists. Acceptance does not require every option to be listed. I published an
answer with two interpretations and two options, one of them unlisted. The retained answer held
both. The rendered view showed one and did not mention the other.

Before this range all options were shown. The unlisted option can still be invoked by its exact
reference, and this code serves development trials. Show such options as shared, or refuse them at
acceptance.

#### 4. Three guards have no test (low)

I disabled 14 rules one at a time and ran the whole suite. Ten were caught. Of the other four, I
checked two against unmodified code. Both guards work, but nothing would detect their loss:

| Guard | Without it |
| --- | --- |
| An adopted entry must have been received as support (`assessment-evidence.ts`, `requireEntry`) | An entry on a module that the investigator never read is accepted into its answer |
| Failed passes cover nothing (`native-coverage.ts`, line 19) | A failed exports pass is recorded as an assessed, empty `export` collection, and a later full pass does not fill it |

The third is the matching check that an organization pass completed. I did not test its effect.
Add a case for each. The fourth breakage removed an internal consistency check between a mechanical
policy and its finding. I did not establish that any supported path can reach it.

### What I checked

I probed nested interpretations, mechanical coverage, support labels and citation refusals directly.
The other results rest on reading the code and the existing tests, which pass.

| Focus | Result |
| --- | --- |
| 1. Workflows and nested interpretations | Initial work, fresh work, reuse and exact history work for each workflow. Two outer readings over one nested answer kept their own grounds, diagrams and options. See finding 3. |
| 2. State behavior and diagram promises | Each interpretation is judged separately, including through wrappers. Mixing a model with a statelessness finding in one reading is refused. |
| 3. Mechanical coverage | A completed empty pass creates an assessment. Failed, stopped and unavailable passes do not. See finding 4. |
| 4. Bypassing maintenance | Withdrawal, re-adoption, partial-to-full replacement and replay follow the human's decisions. Independent delegated revision is refused. |
| 5. Support and guidance | For 19 reads, response labels matched receipts. An answer under an unresolved objection could not be adopted or cited through any of seven routes. |
| 6. Citation repair | Retained items are identified with reusable handles. The refusals I triggered contained no Session identifiers in their text. See finding 2. |
| 7. Attribution | Finding producers and organizing policies stay distinct. Existing tests cover advice and status across confirmation. |

The retired tests mostly covered behavior the decisions remove: inconsistency reports, parallel
answers, interim publication and supplied first answers. I found replacement cases for reuse, exact
history, withdrawal and comparison.

### Other observations

- **A later full pass does not complete the individual `export` collection.** After a controlled
  partial pass, a full pass updated `exports` to all six claims but left `export` with one. It keeps
  its "partial" limitation, so nothing is misstated. I know of no case where the current TypeScript
  provider produces this sequence. The agreed partial-to-full rule is described only for `exports`.
- **The live evidence supports feasibility, as it says.** Request counts for the round-2 repeats
  match the logs. They show successful confirmation, separate fixed and current inputs, and both
  state outcomes on one small fixture. They do not show a live citation repair or a live revision of
  an architectural answer in response to changed evidence.

### Engineering guidelines

Findings 1 and 2 depart from the guidance to
[translate failures at boundaries and preserve what callers need](../../../dev/engineering-guidelines.md#dependencies-and-boundaries).
In finding 1 an investigator's mistake is treated as an internal defect. In finding 2 the check
discards the record it has just identified. I found no recorded reason for either. Finding 4 falls
short of the [testing guidance](../../../dev/engineering-guidelines.md#tests-and-fixtures) for
important boundaries. I found no other material departure.

### Verification

On Node 26.13.0 in the worktree, `npm run check` passed and `npm test` passed all 798 tests with no
skips. The worktree was three records files ahead of the target, with identical source.
`git diff --check` passed for the range, and the changed trial scripts passed syntax checks.

I ran probes and breakages in temporary copies with scripted agents. Five tests fail in an
unmodified copy, which has no Git repository. I excluded those five from the breakage results. I
read the local, uncommitted logs under `_verification/`. I sent no provider requests.

### Limits

- I did not repeat the Book review. Finding 1 affects shared code, so it applies there too.
- Hosted checks used scripted replies. They show what the host does, not what a model would do.
- I read the tests for late advice, refresh and placement effects but ran no additional probes of
  them.
