# M1 inquiry establishment: findings

Record type: findings
Received: 2026-12-09
Reviewer: Claude Opus 5.5, independent agent session arranged by the human
Handoff: [M1 inquiry establishment](2026-12-09-m1-inquiry-establishment-handoff.md)
Round: 1
Reviewed target: `655b2e916bcc9c8f80d663be8c36621392744295` (diff range `d2a092b1abd6353f7a46f199ae3bb0d16f3f65c3..655b2e916bcc9c8f80d663be8c36621392744295`)

## Returned findings

### Scope actually reviewed

The full diff range above: `ledger.ts` (establishment staging, selection, local
result references, first-answer enforcement, submission-key receipts,
`executionsOf`), `investigations.ts` (`none` cardinality, `identity`,
`firstAnswer`, `parseInquiry`), `model.ts`, `operations.ts`, `outcomes.ts`
(`unmetRequirements`), `evaluation.ts` and `dialog.ts` (operation/contract
guards), `inspection.ts`, `subjects.ts`, `subject-resolution.ts`, the application
`book.ts`, `catalog.ts`, `executor.ts`, `lenses.ts` and `session.ts` changes, the
`typescript/project.ts` opening-basis change, `identity.ts` method versions, the
new `test/inquiry-establishment.test.ts` and the changed book-application,
book-execution and contribution-dialog tests. The handoff commit `2364d68` was read
as the assignment only; `git diff 655b2e9 2364d68` touches nothing but the handoff.

I judged the work against the M1 milestone and the M1 rows of the validation matrix
in the plan, the decision's "Inquiry identity and establishment" section, the
Query-result paragraphs of `docs/core-concepts.md`, and the engineering guidelines.
M2 acceptance/retention, M3 dependencies and the M4–M5 book contracts were read only
to judge whether M1 leaves them a sound foundation.

### Method and verification performed

- Read the diff in full and the surrounding ledger, discovery and evaluation code
  it depends on.
- Extracted the target with `git archive` into a scratch directory (no changes to
  the worktree), built it with `tsc -p tsconfig.json` (clean, so `npm run check`
  passes), and ran the handoff's command: **351 passed, 0 failed**.
- Ran the remaining 31 test files in two batches (the sandbox caps one command at
  three minutes, so a single `npm test` was not possible): 232 tests, 229 passed,
  1 skipped, 2 failed. Both failures are in `chatgpt-auth.test.js` ("kernel lock …"
  and "separate processes renew …", error `lock child exited before ready`). The
  reviewing environment is a Linux VM using the worktree's macOS-built
  `node_modules`, so I attribute these to the native `fs-ext` locking dependency;
  they are outside this diff. I did not confirm that on macOS.
- Wrote ad hoc probes (P1–P14 below) against the compiled target in a scratch
  directory, using the repository's test helpers and real `ContributionLedger`
  acceptance. No repository files except this record were written.

### Findings

#### F1 (material). A creation key reused in a later submission of the same production silently merges distinct concerns

`#proposedInquiry` keys explicit establishment as `canonical(['establish', handle.id, local])`
and stores that key in `#requests` permanently. A later submission from the same
continuing production that reuses the local key therefore binds to the earlier
inquiry rather than establishing a new one. Because the bound inquiry is not
pending, the first-answer requirement and its fulfillment check are skipped, and
the second submission's "first answer" becomes an additional standing designation
on the first inquiry. The receipt's `inquiries.focus` returns the old ID and gives
no indication that it was a reuse rather than an establishment.

Probe P1: an organizer production makes two intermediate submissions. Each one
establishes `organizing-focus` under local key `focus`, with different investigram
keys and different briefs ("Error handling concern", then "Persistence concern").
Result: both receipts return the same Query result, `questions('organizing-focus')`
has length 1, and that result has two designations.

Practical consequence:

- It contradicts the decision and core concepts: explicit establishment is
  deliberate creation and equal prose does not merge. Here, even *unequal* prose
  merges, and it does so by an incidental key collision. Because every Organizing
  Focus request is identical (no subjects or parameters), the local key is the only
  thing that distinguishes concerns.
- It differs from the existing key conventions. Investigram keys are also scoped
  to the production, but reusing one is *rejected* ("An accepted investigram key
  cannot be reused within this execution"). Book-object local keys are scoped to the
  submission. A broad organizer that makes several complete submissions (M5) will
  naturally reuse short local keys such as `focus` or `f1`.
- Transport replay is already covered by the separate `submissionKey` receipt. The
  production-scoped creation key is a second, overlapping replay mechanism that
  cannot distinguish a retry from a deliberate second creation, which is the
  distinction the decision requires.
- It also lets a later submission add a designation to an already established
  inquiry through what looks like a creation, with no fulfillment check. That
  check is pre-existing M2 territory for existing inquiries, but this path reaches
  it under an "establish" label.

Expected resolution: either reject reuse of an accepted creation key within the
production (mirroring investigram keys) and leave replay to `submissionKey`, or
scope creation keys to the submission. In either case, add a test with two
submissions from one production. The equal-prose test currently covers only two
creations in one submission. Separately, `#requests` now mixes canonical-request
keys and establishment keys in one map. A distinct establishment index would make
that domain distinction explicit (engineering guideline "Represent domain
concepts…"). It would also stop the establishment key from acting as a reuse key.

#### F2 (material for later milestones; unlisted limit). Bundled inquiry proposals cannot take submission-local subjects

`parseInquiry` requires every subject reference to be a nonempty string, so an
inquiry proposed in a contribution cannot name a book object created in that same
submission. Probe P14: an organizer proposes a destination inquiry `q`, a PageNode
over `{ local: 'q' }`, and a `node-characterization` inquiry whose subject is
`{ kind: 'book-object', object: { local: 'page' } }`. The submission is rejected with
`InvalidContribution: Expected nonempty subject reference.`

Local *result* references work: P13 shows that a PageNode and an AccountNode can be
placed over local inquiries, and that a failed first answer leaves neither
registrations nor book objects. Local references do not work in the other
direction (an inquiry over a local node). M5 requires same-submission coverage
for additions, including new nodes, by a Node Characterization answer. That
answer needs a characterization inquiry over the new node, established in the same
submission. The decision expresses this through submission-local references, and
the M1 milestone calls for "resolvable local references". Without them, a new node
and its covering characterization cannot be accepted atomically. The work would
have to fall back to an extra preceding submission that publishes an uncovered node,
and the coverage gate is meant to prevent exactly that.

The handoff does not list this as a known limit or as remaining work. It should
be implemented in M1 or explicitly deferred with human direction, and the deferral
recorded where M5 will pick it up.

### Non-defect observations and lesser points

- **P2: pooled cross-production establishment.** In a single `accept` with two
  productions, production A can propose an answer-required inquiry and production B
  can supply its first answer through `{ local }`. The accept succeeds; the
  registration is attributed to A and the answer to B. This is consistent with
  pool-wide local book-object keys, and pools are host-assembled, so I do not treat
  it as a defect. The decision says "supplying a first answer together with a new
  inquiry", though, so the implementer may want to state whether this is intended
  or scope local inquiry references to their defining production.
- **P3: who may establish.** A non-book agentic production of operation X may
  establish another explicit inquiry of X. In P3, a fresh execution of an explicit
  `research-topic` inquiry created a sibling inquiry. Book-domain establishment is
  limited to organizers, and that matches M4's requirement that a focused agent
  report a distinct concern rather than create it. The architecture-domain rule
  (same operation only, and mechanical producers without an invocation unrestricted)
  is not stated in the governing material. I flag it for awareness, not as a defect.
- **P8: nullable contracts.** If an operation lists `null` among its
  `resultContracts`, a creator can establish an answer-required inquiry with
  `resultContract: null` and satisfy the requirement with any content. That follows
  the declared contract. The M4 Organizing Focus declaration should not list `null`
  if title and brief are meant to be mechanically required.
- **Submission-key replay** is a ledger-level API. No dialog, hosted or application
  path passes `submissionKey` yet. The handoff's description is accurate at the
  ledger boundary; actual transport replay is still to be wired. P6 confirms that
  replay returns the identical frozen receipt even after the production has
  concluded, that a different body under the same key is rejected, and that a
  rejected first attempt leaves no receipt.
- **Atomicity holds** for the cases probed. Invalid or missing first answers,
  mixed required and answer-free registrations, and bundled PageNode/AccountNode
  creation all leave registrations, book objects and position unchanged on
  rejection (existing test 1, P7, P13). An abandoned producer establishes nothing.
  Ordinary `invoke`, `registerPage`, organizer `registerInquiry`, application
  `book.registerPage` and `evaluate` without selection all refuse establishment of an
  answer-required or explicit-identity inquiry, while selection by result works
  through each of them.
- **Discovery and inspection.** Discovery entries carry the fixed request only;
  the brief is not in the request, and the existing test checks the serialized
  page. Domain filtering, a captured empty discovery producing a scope-addition
  concern, discovery after withdrawal, `executionsOf` excluding registration and
  supplied answers, and typed or reference selection of a Query result on a freshly
  opened Session (via `retainOpeningBasis`) are all covered by tests I re-ran and
  read. The opening-basis change consolidates records that were previously built at
  materialization, which removes a duplicated representation.
- **Guards.** The new operation/contract guards in `conductDialog` and `evaluate`
  are appropriate. The two fixture changes (book-execution, contribution-dialog)
  correct fixtures that supplied inconsistent execution contracts, as the handoff
  says, and do not weaken the tests.
- **Processing cost (nit).** `executionsOf` maps every performed invocation on each
  call, and inspection calls it once per selected result. That is O(results ×
  performed invocations). It is negligible at current scale, but a by-result index
  alongside `#subjects` would be a straightforward fix if inspection of many
  results becomes common.
- **Method versions.** `contributions@11` and `contribution-inspection@5` are bumped
  for the identity and projection changes, as the decision's adoption section
  requires.

### Engineering-guideline assessment

Generally conforming. Wire parsing is shared through `parseInquiry` rather than
duplicated. `unmetRequirements` is extracted and shared with `assessFulfillment`,
so one classification rule serves both. External failures are translated at the
boundary (`UnknownReference` becomes `InvalidContribution`, and subject checks now
throw `InvalidContribution`). Tests use real ledger acceptance with a non-book
contract. The departures I found are the implicit mixing of two key kinds in
`#requests` (F1) and the minor cost pattern above. Neither was presented as a
deliberate departure, and neither needs human direction beyond the F1 correction.

### Unverified areas and residual limits

- The full `npm test` was not run as one command, for the environment reason above.
  The two `chatgpt-auth` failures were not reproduced on macOS.
- No live investigator execution. Agent-facing tool schemas for `inquiries` are not
  part of this milestone and were not assessed.
- Concurrency between overlapping `accept` calls was not exercised. The ledger is
  synchronous, so I did not consider this a practical risk.

### Recommendation

**The M1 gate is not yet sufficient.** Correct F1, add a two-submission test, and
re-review the identity contract, since F1 sits directly on what M1 is meant to
settle. Resolve F2 by implementing submission-local subject references for bundled
inquiry proposals, or by recording a human-directed deferral to M4/M5. Everything
else checked in this round (selection, fresh execution, fixed contracts, ordinary
reuse, first-answer enforcement across creator paths, atomic rejection, discovery
and inspection) behaved as the plan and decision require.
