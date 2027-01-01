# Book migration during slice 4: findings

Record type: findings
Received: 2027-01-01
Reviewer: Claude Opus 5.6 (Claude Code), in a session arranged by the human
Handoff: [Review of the Book migration](2027-01-01-book-switch-handoff.md)
Round: 1
Reviewed target: `07d1f0ea619a4dda2ca1919ed81010272d8e326f` (range `483041aa5cceacbb074606a1908887818a23337a..07d1f0ea619a4dda2ca1919ed81010272d8e326f`)

## Returned findings

### Recommendation

**Not yet ready for integrated review.** Correct findings 1 and 2 first. Both concern what the
production instructions and reports tell a Book investigator to do. Finding 3 is the same kind of
problem and belongs in the same correction. Findings 4 and 5 are small.

The maintenance rules themselves held up. I found no way for an investigator to publish someone
else's judgment, omit a binding, or rely on a stale or undelivered definition.

Correcting findings 1 to 3 changes production instructions. The plan asks for
[affected trials to be repeated](../../../docs/plans/retained-judgments.md#delivery) after such
changes. The [live record](../../validation/retained-judgments/supported-contracts.md) shows 157 of
160 authorized requests used, so a repeat needs a human decision.

### Actionable findings

#### 1. Book investigators are no longer told how to list nodes or find links (medium)

[`bookDialogGuidance`](../../../src/lib/contributions/book-tools.ts) (line 13) names two discovery
scopes, `tag-families` and `family-tags`. The shared instructions add `questions`. Nothing in the
instructions or the hosted tool schema gives the other three:

- `{kind:"book-objects",objectKind:"nodes"|"tags"}`
- `{kind:"relationships",endpoint}`
- `{kind:"nodes-by-tag",tag}`

I checked the generated production instructions and schema for all four Book operations. The
instructions before this change listed every scope, so the rewrite lost them.

The refusal says only "Invalid discovery scope", so an agent cannot recover except by guessing. The
retained logs of the live trials show this happening:

| Evidence | Count |
| --- | --- |
| Refused or malformed discovery requests, of the 46 unavailable responses the live record counts | 23 |
| Characterization requests for `{kind:"nodes"}`, all refused | 5 |
| Characterization requests that listed nodes successfully | 0 |

A few of the 23 misused a scope that is documented, such as passing a tag name as `focus`. Most
guessed at a scope name or shape.

**Consequence.** A characterization judges its node's relationships without a stated way to find
another node to link to. An empty relationship collection may then reflect a failed lookup, and its
grounds may not say so. A focus is told to consider which nodes might benefit from a tag, and has
the same gap. The trials cannot show whether agents would choose useful links.

State all six shapes, and name the accepted scopes in the refusal. A test that each supported scope
appears in the generated instructions would prevent a recurrence.

#### 2. Nested evaluation reports send the caller to a route that is always refused (medium)

Every completed nested evaluation returns the text "Use inventory on the result for current answers,
then entry and member" ([`nested.ts`](../../../src/lib/contributions/nested.ts), line 75). The hosted
tool description repeats it. `inventory` and `designations` always request support, and
[`inventoryBasis`](../../../src/lib/contributions/ledger.ts) (line 213) refuses them when the source
can only be guidance.

| Caller | Child result | `inventory` or `designations` | `assessment` on `answers` |
| --- | --- | --- | --- |
| Either survey | Focus or characterization | Refused | Delivered as guidance |
| Characterization | Local Book Survey | Refused | Delivered as guidance |
| Either survey | Settled Architectural Survey | Delivered | Delivered |

I reproduced the first row with a Global Book Survey and a focus, and the second through a real
nested evaluation. In the second I followed the report's own text (`inventory` only). The same
eligibility rule covers the rest of the first two rows. The existing nested test covers the third
row, which is why the suite passes.

**Consequence.** These are the main collaborations the Book switch introduces. A survey that
commissions a characterization and follows the instruction gets "Inventory is guidance only This does
not establish an empty result." It may finish without reading the work it paid for. In the live
trials characterizations hit this refusal three times, and a related refusal for unsettled values
three times. The specification requires the report to say
[how to obtain retained work](../../../docs/app-specification.md).

Point the report and tool description to `{kind:"assessment",target:{informand:result,attribute:"answers"}}`,
which works in every row. Alternatively, let these two tools fall back to guidance, as `entry` and
`member` now do.

#### 3. Two submission shapes are easy to misread (low to medium)

- **Registering a page.** The survey guidance prints the destinations as
  `[{"operation":"functionality","subject":"module"}]`. It never says that `subject` describes the
  kind of subject to supply. In `global2` the survey sent `parameters:{"subject":"module"}` on all
  four registrations, and all four were refused before it corrected them. The right `subjects` were
  already present. The `global1` and `local1` surveys did not make this error. Rename the printed
  field or show one complete request.
- **Framing a focus.** In both initial focus trials the agent targeted
  `{kind:"entity",entity,attribute:"brief-…"}` and used a repair. The live record notes this as a
  reliability concern. The guidance does not say that the definition's `key` goes in `role`. State
  the target in full: `{kind:"book-object",object:definition.informand,role:definition.key}`. A
  focus gets one repair by default, so this error leaves none for anything else.

#### 4. The archive drops parts of a link (low)

A whole relationship entry can now carry a `label` and `description`.
[`render.mjs`](../../../scripts/book-organization/render.mjs) (line 33) shows direction,
perspectives and grounds, and omits both new fields without saying so. I confirmed this with a
captured link. Two parallel links that differ only in wording look identical in the archive.

Assignments and perspectives also show only the tag's current name, not the exact definition
selected. After a definition changes, the archive can show an old selection under the new name.
Render both fields and identify the selected definition.

#### 5. Two retired tests left supported behavior uncovered (low)

Both behaviors still work. I disabled each in a temporary copy and the full suite gave the same
result as the unmodified copy.

- **Reusing an existing page outside the supplied destinations.** The
  [Book decision](../../../docs/decisions/book-organization-maintenance.md) keeps this. The remaining
  test checks only that a new outside page is refused.
- **The 90,000-character limit on startup previews.** The retired test covered bounded vocabulary
  with a continuation. Nothing now checks the limit, the omission notice or the discarded receipts.

### What I checked and found sound

- **Ownership.** Another focus cannot label a tag or withdraw its definition. A characterization
  cannot write to a tag. A survey cannot supply any child's judgment.
- **Complete assessment.** Publication is refused when a binding is missing, when a brief changes
  without its answer, when a tag is assigned without acquiring its definition, and when an assignment
  is confirmed after its definition changed.
- **Delivery roles.** Startup previews reach surveys as guidance. The eligibility rules match the
  decision's table. An oversized startup stayed within its limit and disclosed the omissions.
- **Local work.** A Local Book Survey needs no global coverage or page answer. It can be registered
  on an AccountNode.
- **Links and notifications.** Lookup by one endpoint finds links owned by either end and lists
  unassessed nodes. Placement notices reach each eligible composer once per change, stay within the
  controlled contract, and are absent from the production catalog.
- **Supplemental corrections.** Book identities use the same handle as the brief's informand. The
  trial helper keeps the original conversation object, so review paging still works.
- **Map cost.** Time grew roughly in line with size: 245 ms for 80 pages and 800 links.

### Engineering guidelines

Finding 2 departs from [preserving information callers need](../../../dev/engineering-guidelines.md#dependencies-and-boundaries):
the report gives one instruction for two different kinds of access. I found no rationale recorded
for it. Finding 5 falls short of the [test guidance](../../../dev/engineering-guidelines.md#tests-and-fixtures)
for retained behavior. I found no other material departure.

### Verification

On Node 26.13.0 in the worktree, `npm run check` passed and `npm test` passed all 792 tests. `HEAD`
was `9a6fbf1c`, which changes only two review records after the target. `git diff --check` passed for
the range, and the trial runners passed syntax checks.

I ran probes and the two deliberate breakages in a temporary copy of the target with scripted agents.
Five tests failed there, with and without the breakages, until the copy was made a git repository.
The unmodified copy then passed all 792.

Live evidence comes from the implementing agent's retained logs under `_verification/`, which are
local and not committed. I sent no provider requests.

### Limits

- I read the Book decision in full. I read the plan, the evidence decision and the specification in
  the parts relevant to this scope. I did not read the other governing documents in full.
- For interruption after independent effects, and for a correction while the caller waits, I relied on
  the existing tests and added no probes.
- I did not judge the usefulness of the resulting guide, which belongs to slice 5.
- Structured answers, follow-ups and mechanical policies belong to the companion assignment. I
  followed shared code only where it affects Book work.
