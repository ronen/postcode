# M4 focused book contracts and independent execution: findings

Record type: findings
Received: 2026-12-10
Reviewer: Claude Opus 5.5 (Claude Code), independent review session with repository write access
Handoff: [M4 focused book contracts and independent execution](2026-12-10-m4-focused-accounts-handoff.md)
Round: 1
Reviewed target: `2d61943943d38443628aed2e69533d74f4591ade` (baseline `ce7f221c8834cf8b4863b7c203e8dfe8588ad2dd`); `924a89c`, the handoff commit, adds only the handoff

## Returned findings

### Scope and method

I reviewed the complete diff `ce7f221..2d61943`. It contains 46 files: about 200 changed lines
in `src/`, 266 added test lines, and the archived trial evidence. I read every changed region of
`ledger.ts`, `book-assessment.ts`, `book-accounts.ts`, `book-content.ts`, `book-tools.ts`,
`dialog.ts`, `investigations.ts`, `operations.ts`, `outcomes.ts`, `book-organizing.ts` and the
hosted protocol. I also read the surrounding acceptance code: the supersession same-target rule,
`#authorizeOrganizer`, the `acceptance()` output-contract binding and the result-designation
checks. I checked the work against these sources:

- the M4 milestone and its rows in the
  [plan's validation matrix](../../../docs/plans/focused-book-organization.md#validation-requirements);
- the [focused book organization decision](../../../docs/decisions/focused-book-organization.md),
  especially its contribution permission tables and its rules on answers and operative map
  content;
- the [engineering guidelines](../../../dev/engineering-guidelines.md).

I read the new and changed tests against the matrix. I wrote scratch probes against the built
code; they are not committed. I inspected the archived request ledgers and the retained answer
memberships of all five trial Sessions.

### Verification performed

- `npm run check` and `npm run build` passed.
- The five suites named in the handoff passed (91/91).
- The full compiled suite (`node --test _build/test/*.test.js`) passed 611/611 in this
  environment, including the local-callback authentication tests.
- Archived request ledgers: the ordinals run continuously from 1 to 95 across the runs
  `m4-direct` (22), `m4-final` (10, ending in a `headers`-only entry), `m4-bounded` (33),
  `m4-placement` (16) and `m4-vocabulary` (14). This confirms the claimed shared ceiling and the
  95/96 count.
- **Probe 1 (cross-inquiry answers).** I used a supplied focus F1, a second focus F2, and node
  characterizations for pages A and B, with B answered by an organizer. All of the following
  were **accepted**:
  - a direct F1 execution adds an answer to F2;
  - a direct node-A execution adds a node-characterization answer to node B;
  - a direct F1 execution adds a node-characterization answer to node B;
  - a direct node-A execution withdraws every standing answer of node B;
  - a direct node-A execution withdraws every standing answer of F2.

  None of these included a map change. Afterwards F2 and node B had zero current designations.
- **Probe 2 (startup history).** I established a focus, superseded it five times with briefs
  `BRIEF-VERSION-2`…`6`, then withdrew the latest answer. A fresh direct execution's startup
  delivered the original brief and versions 2–4. It did **not** deliver versions 5 or 6, and it
  added the "More prior answers…" limitation.
- Retained memberships: I decoded the answer members of every direct execution in the
  `reassessment`, `placement` and `vocabulary` archives. For each member I noted whether the
  executing production created it or it already existed (see F3).

### What I verified as sound

- **Permission matrix.** Writes by focused productions are checked against
  `assessedObject` for each new target and, on withdrawal, for each displaced target.
  Supersession of a different target is rejected by the general same-target rule, so checking
  only the new target is enough. Both creation tables match the decision:
  - Organizing Focus may create tags and relationships.
  - Node Characterization may create only relationships that have its subject as an endpoint.
  - Neither may create PageNodes or AccountNodes.
  - Node Characterization is ineligible to underlie an AccountNode.

  The test `focused permissions apply to each new and displaced use…` exercises the label role
  on in-scope and out-of-scope objects for both operations. It covers add, supersede and
  withdraw, and it covers selection through an organizer-supplied answer.
- **Membership eligibility and the label bypass.** Membership eligibility reuses
  `assessedObject`, so the write scope and the selectable scope cannot drift apart. A focused
  answer needs exactly one account item of the target operation's type. Its content requirements
  are evaluated over direct item members only, both at acceptance and in retrospective
  `assessFulfillment`. A label-reachable account therefore cannot fill a missing brief. I
  confirmed this by reading the code and the test, and the trial report's claim holds.
- **Supplying another inquiry's answer does not lend capabilities.** The write check uses the
  actual producing invocation, not the designated inquiry. Focused productions cannot establish
  inquiries (`#authorizeOrganizer`) or submit intermediate contributions.
- **Same-submission publication.** A focused production that creates objects, or adds,
  supersedes or withdraws book-object uses, must designate its own result in the same
  submission. Otherwise the submission gets a coverage problem. Capability violations are
  denials and retain nothing. A missing assessment is a coverage shortfall, which can retain
  only content.
- **Exact tag-definition dependencies.** `tagSelection` requires at least one distinct
  definition on the same tag. Each definition goes through the common dependency resolver,
  whose target-and-role check applies to same-submission definitions too. Assignment and
  assertion methods moved to `@2`, and the contribution, dialog and wire versions were bumped.
- **Trial evidence.** It distinguishes controlled setup from independent work, and it
  preserves the failed sequences: rejected node writes, the ineligible member, the timeout and
  the terminal partial retention. The vocabulary run shows whole-arrangement membership: the
  focus re-selects both unchanged original definitions alongside its new definition and
  assertions. The second reassessment characterization selects five existing members and makes
  no map change.

### Findings

#### F1 — Direct focused executions can add or withdraw other inquiries' answers (requires human direction)

`ledger.ts` binds result designations only when `acceptanceContract` is explicit. It also
protects the book-survey result. A same-domain designation or withdrawal with no
`acceptanceContract` is otherwise unconstrained (Probe 1). The behavior is general and predates
M4. However, M4 places both focused investigations in the book domain and narrows their
capabilities. As a result, any direct focused execution can now supply, supersede or withdraw
the answers of any other focus or node characterization. Examples:

- one focus can retire every standing answer of an unrelated focus;
- a node-A execution can author node B's characterization.

The membership check runs against B's subject, so no map capability is gained. The answer
itself, though, is published outside the scope that the decision describes for direct
executions: "direct executions publish their answer and associated organizing changes". This
also cuts across the decision's "do not establish other inquiries" boundary. The trials show
the hosted model repeatedly attempting out-of-scope writes, so the risk is practical.

The decision's permission tables cover book-object associations, not result designations, so
the intended rule is not settled by governing material. I recommend restricting a focused
production's result designations and withdrawals to its own Query result. If the human prefers
to keep general qualified cross-inquiry revision, the gap should be recorded explicitly. Either
way, add a regression for both directions and for withdrawal.

#### F2 — When every answer is withdrawn, startup delivers the oldest four answers, not the most recent

When no designation is current, `dialog.ts` falls back to `designations(result, 'all')` and
takes `.slice(0, 4)`. Entries are kept in insertion order, so after more than four revisions the
fresh execution receives the original and earliest briefs. The most recent refinements are
omitted, including the brief that was just withdrawn (Probe 2). The limitation notice and the
history inventory make the omission discoverable, so nothing is hidden. However, the decision
asks startup to supply previous answers as historical context and to resist newest-wins. The
bounded default should therefore not systematically favor the stalest briefs either.

Selecting the most recent N answers, or the earliest and the latest, would be a small change
and would fit the bound. The existing withdrawn-brief test has only two answers, so it cannot
detect the ordering.

#### F3 — Node Characterization `recommendations` mixes applied changes with unapplied proposals; the trial report does not assess this

The decision requires that "the answer must distinguish the assessed retained arrangement from
changes recommended but not applied". The guidance says to "put unapplied proposals in
recommendations". In all three successful sequences, the node investigator's `recommendations`
field restates actions that the same production applied or retained:

- `vocabulary`: "Use the node description and label 'Cancellation flow across policy
  boundaries'". That description and label are new members created by that production.
  "Keep both Cancellation boundaries and Calls assigned" and "Keep the existing broader-than
  relationships" describe the selected membership.
- `placement`: "Keep the single Per-call control flow tag and update its dependency…" and "Use
  the concise label … supplied here". Both describe changes the production applied.
- `reassessment` (second characterization): "Keep the current node description, node label,
  and sole State assignment unchanged".

Several entries are also page-production advice, for example "organize it around owners,
lifetimes…", which the node guidance places outside the assessment. The focus executions'
recommendations, by contrast, are genuinely unapplied: page tagging and further surveys.

This matters for M5. Page-situation must explain unapplied tag changes for its requesting page
through exactly this distinction. The trial report's "Investigative quality" discussion does
not mention the conflation. I recommend sharpening the node guidance: recommendations hold only
changes not made, and changes applied or kept belong in the assessment's grounds. Then check
this in the M5 trials, and note the observed behavior in the trial report.

#### F4 — Broad-organizer guidance was reduced in M4 while the architecture document still describes the removed guidance

M4 replaced the rationale paragraph of the shared organizer guidance in `book-organizing.ts`.
The following were removed with no replacement:

- check before finishing whether significant decisions have adequate retained rationale;
- avoid redundant rationale production;
- new assertions do not by themselves imply a new decision;
- a routine description or application of an established tag reuses existing rationale;
- identify the substantive unexplained decision before adding an account;
- disclose rationale gaps when bounds prevent addressing them.

`docs/architecture/book-organization.md` (lines 320–325) still says that organizers "assess
whether significant decisions have adequate retained rationale". It also still says that "a
routine description or application of an established tag can reuse adequate existing
rationale…". No source string carries this guidance any longer.

The survey and situation organizers were not rerun at M4, so this behavior change has no
evidence. It is legitimately M5 territory, but the change is undisclosed in the handoff and
contradicts the descriptive documentation. I recommend one of two courses:

- restore the still-applicable sentences, rephrased for focuses;
- correct the document and list the reduction as deliberate M5 work.

The broad organizers also now receive the full direct-execution guidance of both focused
operations through `accountAuthoringGuidance`. That guidance includes "Submit one final atomic
contribution…" and "You may create tags…". M5 should check whether this confuses
continuing-organizer behavior.

#### F5 (minor) — Bounded startup truncates focus members and node attributes without notice

A focus startup acquires at most three distinct member associations across the delivered
answers. A node startup acquires at most three current subject attributes. Neither emits a
limitation when it truncates. The agent can see the remaining addresses in the delivered
designation and in the attribute inventory, so the information is reachable. However, the
earlier organizer startup code explicitly disclosed comparable truncation ("Only the first two
qualified descriptions … were supplied"). The unnoticed truncation also makes a fuller
assessment look complete at first glance. I recommend adding the same notice.

### Engineering-guideline observations (non-blocking)

- **Classifications.** The focused classification is expressed in several places, which
  conflicts with the guideline to share classification logic:
  - the operation-name predicate `isFocusedInvestigation`;
  - the result-contract flag `focusedAssessment`;
  - `contract.id === 'organizing-focus'` in `book-tools.ts`;
  - name lists in the trial runner.

  A contract flagged `focusedAssessment` but missing from `isFocusedInvestigation` would get
  membership checks without write checks, startup or the publication rule. One source of truth
  would remove that possibility.
- **Boundary.** The general ledger and `outcomes.ts` now branch on book operation names and
  call book-specific scope logic, extending a pattern that predates M4 (page-situation and
  book-survey). The guideline on recurring boundary exceptions suggests that M5 or M6 should
  consider contract-declared membership or write scopes, rather than adding a third and fourth
  name branch. I do not consider this material at this checkpoint.
- **Archives.** The direct-account archives have empty `maps`, `inspections`, `accepted` and
  `supports` sections. Their `artifactFormat` notice nevertheless says that map reconstruction
  is checked. The real evidence is in `internalRetained`, which `archiveCoverage` explains. The
  generic notice is misleading for direct-only runs.
- **Tests.** They are behavior-focused and use real ledger, dialog and evaluator objects with
  scripted participants, which matches the guidelines. Gaps:
  - focused-specific dialog repair after a rejected submission is evidenced only live;
  - interruption before or after acceptance of a focused final submission is covered only by
    the general organizer tests;
  - F1 and F2 have no tests.

### Investigative quality and readiness

The two families reached distinct, defensible judgments on the same map. In particular:

- A focus questioned the hierarchy without retagging pages.
- A characterization then distinguished a peer relationship from containment.
- One placement relationship was explicitly scoped to its two questions.

Two qualifications apply:

- **Grouping.** Spontaneous grouping evidence is weak. The third tag appeared only when the
  brief directed it. The report says this candidly.
- **Scope adherence.** The focus attempted out-of-scope page writes in four of the six focus
  executions that reached a submission (`initial` twice, `reassessment`, `placement`), despite
  successive instruction revisions. Only one run under the final instructions (`vocabulary`)
  avoided this, so host enforcement is carrying the boundary. M5 should count on
  that enforcement rather than on guidance.

Cost is significant for a two-to-three-page map. Completed focus executions reported 226k–581k
input tokens and characterizations 59k–223k, mostly from re-reading sources and prior judgments. That bears on how many focused answers a
survey can afford to revisit later.

### Unverified areas and residual limits

- I did not rerun any live trial, and I spent no provider requests.
- I did not independently re-derive the token totals beyond the per-run usage summaries.
- I did not inspect the rendered HTML outputs.
- I did not audit the AccountNode-incident filtering in `book.ts` beyond the perspective-shape
  change.

### Recommendation on the gate

The mechanical core is sound and matches the decision for map writes, membership, creation,
same-submission publication and exact definition dependencies. The live evidence demonstrates
real independent execution. None of the findings invalidates the basis for M5. Before M5
begins:

- **F1** needs a human decision on whether direct focused executions may designate or withdraw
  other inquiries' answers, followed by the corresponding restriction and test.
- **F2 and F5** are small, clearly scoped corrections.
- **F4** should be resolved, at least on the documentation side, so that M5 starts from an
  accurate description of the organizer guidance.

**F3** can be addressed in the M5 guidance work, but it should be named there explicitly,
because page-situation's requester restriction depends on it. I recommend proceeding to M5 once
F1 is decided and F2, F4 and F5 are addressed. A full rereview is unnecessary unless the F1
resolution changes acceptance more broadly.
