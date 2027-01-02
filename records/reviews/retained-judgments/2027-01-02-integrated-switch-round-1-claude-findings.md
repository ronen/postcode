# Integrated switch of slice 4: findings

Record type: findings
Received: 2027-01-02
Reviewer: Claude Opus 5.6 (Claude Code), in a session arranged by the human
Handoff: [Integrated review of the slice 4 switch](2027-01-02-integrated-switch-handoff.md)
Round: 1
Reviewed target: `622dfb9e099bc4f024e779fde0d73fa04e31a76f` (range `483041aa5cceacbb074606a1908887818a23337a..622dfb9e099bc4f024e779fde0d73fa04e31a76f`)

## Returned findings

### Recommendation

**Not yet ready for slice 5.** Two things should be settled first:

- Finding 1 is a regression from the switch. Production instructions no longer tell an investigator
  how to record a name, so things it introduces usually cannot be found by name. The correction is
  small, but it changes instructions that slice 5 will evaluate.
- Finding 2 needs a human decision. The plan says the superseded rules are removed in slice 4. They
  still ship, although the application cannot reach them.

Findings 3 to 5 are minor and need not hold the gate.

The maintenance rules themselves held up. I found no way to publish another inquiry's judgment, use
guidance as support, lose independent work when its caller fails, or pass Book details to an
Architecture investigation.

### Actionable findings

#### 1. Investigators are no longer told how to record a name (medium)

An Architecture investigation can introduce an Entity and give it attributes. For a name to be
searchable, it must be an `identification` item under the exact label `name`, with the body
`{ name, nameOrigin, designation }`. The
[specification](../../../docs/app-specification.md) (line 209) and the
[maintenance decision](../../../docs/decisions/retained-attribute-maintenance.md) both rely on this.

Before the switch, the production instructions gave the label, the item type and the body format. The
maintained instructions in [`dialog.ts`](../../../src/lib/contributions/dialog.ts) (from line 195)
give none of them. I generated the instructions and hosted schema for all 11 production operations.
None contains `identification` or `nameOrigin`. The schema lists `itemType` as an optional string
without explanation.

I ran the production application with a scripted investigator that introduces an Entity and names it
"Counter state", then looked that name up:

| Item submitted under the label `name` | Submission | Lookup by name |
| --- | --- | --- |
| `prose`, `{ text }` (the only format the instructions describe) | Accepted | Not found |
| `identification`, `{ name }` | Refused: "A name requires its origin." | Not found |
| `identification`, `{ text }` | Refused: "Unexpected identification field: text." | Not found |
| `identification`, `{ name, nameOrigin, designation }` | Accepted | Found |

The likely outcome is the first row. The name is retained but cannot be looked up, and nothing
reports a problem. An investigator that does guess the type must also guess the fields, with one
repair by default.

Restore the label, item type and body format in the instructions for operations that can introduce
attributes. Add a test that checks the instructions generated from the production catalog. This
changes shared instructions, so the human should decide whether it needs a live check. The record
shows 311 of 320 requests used.

#### 2. The superseded rules still ship (low impact now, needs human direction)

The [plan](../../../docs/plans/retained-judgments.md#delivery) says slice 4 should "switch all
supported paths together and remove superseded permissions" and that "No interim compatibility mode
ships." The library still contains both rule sets. A ledger whose operations have no maintenance
contracts runs under the old rules
([`ledger.ts`](../../../src/lib/contributions/ledger.ts), line 354). About 150 references to
`maintained` in 19 source files choose between the two, including complete old instructions and an
old hosted submission schema.

This is not an authority gap. The application refuses operations without maintenance contracts
([`catalog.ts`](../../../src/lib/application/catalog.ts), line 36), and I found no application route
to the old mode. Only tests and direct low-level construction reach it.

It has a practical cost:

- **Tests can pass without covering production.** I recorded which mode each test file uses. Most or
  all ledgers in the contribution dialog, exposure, results, state, answers, attribute acquisition,
  answer acceptance, Book foundation and dependency tests use the old mode. For example,
  [`contribution-dialog.test.ts`](../../../test/contribution-dialog.test.ts) (lines 391, 404 and 467)
  loops over every production operation to check its instructions, but generates the old ones.
  Finding 1 went unnoticed in this setting. In a scratch copy I also deleted the paragraph that
  explains the required assessment from the maintained instructions, and all 804 tests still passed.
  The same happened for the paragraphs on designating an answer, competing readings and the two
  forms of assessment value.
- **Later changes must preserve two sets of rules.**

The validation record mentions only that low-level tests can build a ledger without an application
catalog. I found no recorded decision to keep the old mode.

I suggest removing it and moving the tests that still matter to maintained contracts. If that is too
large for this slice, record a human decision to defer it, and first point the instruction and schema
tests at the production catalog.

#### 3. Two kinds of citation error take two repairs (low)

One submission can cite both a program record the investigator never received and a retained item it
may not use as support. The refusal lists only the program record. After that is corrected, the
second refusal lists the retained item. With the default of one repair, the attempt ends as
`contract-shortfall`, although the investigator corrected everything it was told about.

I reproduced this through the production application. Either error alone, or both corrected together,
is accepted. [`ledger.ts`](../../../src/lib/contributions/ledger.ts) (line 1361) throws before the
retained items are checked. The non-Book review noted this from reading the code. Collecting both
lists before refusing would resolve it.

#### 4. Three statements are out of date (low)

- [`contributions.md`](../../../docs/architecture/contributions.md) line 909 gives the wire protocol
  as version 21. It is 35. It was already out of date at the start of the range.
- Line 296 says acceptance uses `postcode/contributions@28`. The value is now 31, and maintained
  Sessions use `postcode/maintained-contributions@9`.
- The comment in [`investigations.ts`](../../../src/lib/contributions/investigations.ts) line 16 says
  maintenance is present "only on the isolated maintenance contracts until the coordinated switch".
  Every production operation now has it.

#### 5. Small gaps in test coverage (low)

- `acceptedChanges` in the organizing report
  ([`book-result.ts`](../../../src/lib/application/book-result.ts)) lost its only test in `92ea13bb`.
  The Book trial script still uses it.
- The project page map keeps links out of each page's own entries and lists them separately.
  Removing that exclusion ([`book.ts`](../../../src/lib/application/book.ts), line 96) failed no
  test. It would let a page show links to account nodes, which the map is meant to omit. The separate
  list is covered.
- Four other checks can be removed without a test failing. In each case another rule currently gives
  the protection, so I found no live defect: the Domain filters on question discovery, registration
  changes ([`status.ts`](../../../src/lib/contributions/status.ts), line 175) and active-chain paths,
  and the refusal of a required input that depends on the inquiry itself
  ([`required-inputs.ts`](../../../src/lib/contributions/required-inputs.ts), line 24). The three
  filters would matter if an Architecture operation could start nested work, or if an operation could
  run in either Domain. Test them before adding one.

### Observations

- **Two Book operations have no live run on the final instructions.** Organizing Focus and Global
  Book Survey last ran on common dialog version 57. Versions 58 and 59 then changed shared
  instructions, and the plan asks for affected trials to be repeated. The human authorized the later
  runs specifically for Book and shared citation checks. Version 60 was checked offline only. The
  validation record states its limits openly. Slice 5 should cover these two operations early.
- **Some Book behavior has little live evidence.** The later runs produced no live tag assignment or
  link, and no survey needed a selective citation repair. The disposition already says so.
- **`rejectedCitations` is only half explained.** The instructions describe `citedItem` but not
  `record`. This is already recorded and could be fixed together with finding 1.

### Review focuses

| Focus | Result |
| --- | --- |
| 1. Registration to publication | Sound. In Global Book Survey, a failed repair, a missing assessment and an accepted run all kept the brief and report. Reuse and fresh work behaved correctly. |
| 2. Callers waiting for independent work | Sound. A survey waiting on an Architectural Survey handled a confirmed, revised and failed result correctly. After a revision, the old citation was refused and the new one accepted. No Book text or identifiers reached the Architecture investigator. |
| 3. Selection and evidence | Sound except for finding 3. |
| 4. Shared interpretation rules | Sound. The shared traversal matched a separately written model on 20,000 generated answers, 9,511 of them with several readings. |
| 5. Shared method work | Sound. Tests cover partial and full exports in both orders, withdrawal and explicit re-adoption. |
| 6. Book history and coverage | Sound. Links belong to the maintaining node, and earlier maps stay fixed. No production operation enables placement notices. Most removed tests covered retired behavior. Finding 5 lists the exception. |

The Book guide matches the production catalog. The contributions guide does too, apart from finding 4.

### Engineering guidelines

- **Tests and fixtures: material departure.** Tests should focus on public behavior. Many check a
  mode the application cannot use, which helped hide finding 1. I found no rationale or human
  direction for this. See finding 2.
- **Dependencies and boundaries: related concern.** One ledger and one dialog carry two sets of
  rules, chosen by a flag. Removing the old mode would resolve it.
- I found no other material departure. Classification, support eligibility and answer traversal are
  each defined once and shared.

### Verification performed

- `npm run check` and `npm test` passed on Node 26.13.0: 804 tests, no failures, none skipped.
- `git diff --check` is clean over the range. `HEAD` (`6e5278b9`) differs from the target only in the
  handoff and the task record.
- Scripted runs through the production application covered findings 1 and 3 and focuses 1 and 2. A
  separate check passed a review split into pages, and a submission built from it, through the hosted
  protocol.
- To check that the tests detect mistakes, I broke 15 host rules one at a time in scratch copies. Nine
  were detected. Finding 5 covers five of the others. The last, the limit on which Book objects a
  focused investigation may change, is now redundant because only the maintaining inquiry can change
  them. Fourteen of these used the relevant test files and one the full suite. I separately removed
  six parts of the dialog code or instructions, running the full suite each time. Two were detected.
  Finding 2 lists the other four.
- I made no provider requests. All temporary files stayed outside the repository.

### Not examined

- I did not read the hosted `adapter.ts` or retry the live runs. I assessed live evidence from the
  validation record, not from the original logs.
- I relied on existing tests for links seen from both endpoints, Book archive rendering, and export
  re-adoption. I did not probe them separately.
- Scripted investigators show what the host accepts. They do not show how often a model would make
  the mistakes in findings 1 and 3.
- Guide quality, performance and large repositories are outside this review.
