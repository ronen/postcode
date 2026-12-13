# M5 survey and page-situation integration: round 2 findings

Record type: findings
Received: 2026-12-13
Reviewer: Claude Opus 5.5 (Claude Code, independent review session)
Handoff: [M5 survey and page-situation integration](2026-12-10-m5-survey-situation-handoff.md)
Round: 2
Reviewed target: `1a81b60` (corrections `f913f99` and `1a81b60`, with human direction recorded in `72a1edb` and `9ae3f44`)
Prior findings: [Round 1](2026-12-13-m5-survey-situation-round-1-findings.md)
Prior reviewed target: `20b2e9902efae54afc8cb71a0afd0bab6af64e0c`

## Returned findings

### Scope and method

I reviewed the changes from `77f30b9` (round 1 findings) to `1a81b60`:

- the survey guidance revision in `src/lib/contributions/book-organizing.ts`;
- the added coverage cases in `test/book-organizing.test.ts`;
- the task-record follow-ups;
- the revised validation report;
- the two new archives under `m5/review-1/`.

Verification performed:

- `npm run check`, `npm run build` and
  `node --test --test-concurrency=2 _build/test/*.test.js` passed: 618 tests, 618 passes, 0 failures.
- Code at `f913f99` and `1a81b60` is identical. The empty-map survey started
  16 seconds before `f913f99` was committed. Its archived instructions still
  contain the exact guidance of every organizer and account operation at the
  target, loaded from the build. The node-first archive contains the exact
  guidance for the focused and account operations.
- I recomputed coverage from `review-1/empty-survey/retained.json`. All nine new
  map uses are exact members of eligible focused answers:
  - three tag definitions, selected by the vocabulary focus;
  - three page descriptions and three assignments, each selected by its page's
    characterization.

  The page map has 3 PageNodes, 3 tags and 0 relationships. No AccountNode was
  created. The broad focus's decisions and the coverage limitations both
  describe the reading order as advice that the map cannot follow.
- I recomputed the node-first rerun from `review-1/node-first/retained.json`. The
  investigator withdrew the State assignment and kept the Calls assignment. It
  added a description, a label and two relationships to the broader overview
  pages. It superseded both original characterizations, and its answer selects
  exactly: the account, the description, the label, the unchanged Calls
  assignment and the two relationships.
- Request counts match the report. The node-first run used 7 of its 12-request
  cap, the empty-map survey 10 of 16, 17 in total. The single empty-survey
  `repairs` entry is an "unavailable" tool response at request 1, not a submission
  repair. The report's "no submission repairs" is accurate.

### Disposition of round 1 findings

- **F1 (live evidence of a retained, excluded alternative): resolved by human direction.** The rerun
  demonstrates deliberate exclusion by withdrawal, reported faithfully.
  As directed, the task record and the report carry the distinct case into M6
  as an explicit outstanding live-verification requirement. In that case an
  association is excluded from the new answer but deliberately left standing.
  The requirement is recorded with its constraints: a bounded scenario, the
  actual judgment reported, and no repeated reruns. This defers the evidence
  without waiving it, as the plan's human-resolution rule permits.
- **F2 (empty-map guidance and confounded comparison): resolved.**
  - The report now names the guidance each sequence used and withdraws the
    confounded comparison.
  - The new empty-map survey under the target guidance produced a broad focus
    and a separate vocabulary focus. It characterized all three pages, which
    addresses the spontaneous cross-page focus gap.
  - The grouping is modest: three peer perspectives, one tag each and no edges.
    The report qualifies it appropriately as a useful index to prospective
    questions, not general organizing quality.
- **F3 (uncharacterized placements and an invisible route): resolved with a stated limit.**
  - The report now states that the round 1 survey characterized none of its three
    AccountNodes, and that its route was invisible on the reader map.
  - The guidance now says what the reader map shows. It tells the survey to use
    page-to-page relationships only for genuine broader/narrower judgments, and
    otherwise to state the order as advice and disclose that limit.
  - The empty-map survey followed this guidance closely.
  - The revised AccountNode-characterization instruction was not exercised,
    because no account was placed. The report says so and relies on the earlier
    hierarchy trial and the controlled fixture for that capability. I consider
    this an acceptable residual limit, not a defect: placement is optional, and
    the guidance makes characterization explicit when it happens.
- **F4 (ineligible covering inquiry not tested): resolved.** The survey test now rejects a tag definition selected only by
  the survey coverage answer. It also rejects a tag definition selected by a
  node characterization, and an assignment selected by an organizing focus. It
  checks that the ledger position is unchanged.
- **F5 (handoff date): no action needed.** It was a nit, and the handoff correctly stays unchanged.

### New findings

None.

### Observations

- The guidance sentence "If the intended order is only reading advice, explain it
  as advice in the focus and disclose that limit in survey coverage" worked as
  intended in the one run that exercised it. One run cannot show how reliably
  surveys choose between edges and advice on other populations. This is an
  evaluation question for M6, not an M5 defect.
- Total M5 usage is now 117 provider requests: the original 100 plus the two
  separately authorized caps. The report presents this accurately.
- No disposition record exists yet. It may be needed to close the assignment
  under `dev/review.md`.

### Unverified areas

These are unchanged from round 1:

- no new provider requests were made;
- the external Cockatiel manifest was not re-verified;
- token totals in the new table were not re-derived beyond request counts.

### Recommendation on the gate

There are no remaining actionable findings. The round 1 findings are resolved by
corrections or by recorded human direction. From this review's perspective, M5 is
ready for the human's gate decision before M6. The deferred live case of keeping
an excluded alternative standing remains a binding M6 requirement.
