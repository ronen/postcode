# M1 inquiry establishment: round 2 findings

Record type: findings
Received: 2026-12-09
Reviewer: Claude Opus 5.5, independent agent session arranged by the human
Handoff: [M1 inquiry establishment](2026-12-09-m1-inquiry-establishment-handoff.md)
Round: 2
Reviewed target: `3615612` ("Scope explicit inquiry creation and resolve local book subjects atomically"), diff range `cd712dc..3615612`, read together with the round 1 range `d2a092b..655b2e9`
Prior findings: [Round 1](2026-12-09-m1-inquiry-establishment-round-1-findings.md)
Prior reviewed target: `655b2e916bcc9c8f80d663be8c36621392744295`

## Returned findings

### Scope actually reviewed

The correction commit in full: `ledger.ts`, the new `submission-identities.ts`,
`investigations.ts` (`InquiryBasis`, the `resolveBook` hook in `parseInquiry`),
`model.ts`, the narrowed `Pick<>` signatures in `outcomes.ts` and
`book-organizing.ts`, the `contributions@12` method bump, the
`docs/architecture/contributions.md` update, and the two new tests in
`test/inquiry-establishment.test.ts`. I reread the unchanged round 1
implementation only where the correction interacts with it: staging order,
`#publish`, local result references, first-answer enforcement and receipts. No
rereview message or disposition was supplied in the repository. I took the target
from the commit after the round 1 findings, and judged the corrections against
round 1's F1 and F2.

### Method and verification performed

- Extracted `3615612` with `git archive` into a scratch directory and built it
  with `tsc` (clean).
- Ran the handoff's command: **353 passed, 0 failed** (two more than round 1,
  matching the two new tests).
- Ran the remaining 31 test files in two batches: 232 tests, 229 passed,
  1 skipped, and the same 2 `chatgpt-auth` kernel-lock failures as round 1
  (`lock child exited before ready`). I attribute these, as before, to the
  macOS-built native `fs-ext` module in this Linux VM. They are outside the diff.
- Reran the round 1 probes P1–P14 against the new build and added P14b and P15.
  These use real `ContributionLedger` acceptance in a scratch directory.

### Disposition of round 1 findings

**F1: resolved.** Explicit establishment no longer gets a creation key:
`#proposedInquiry` returns `key: null` for explicit identity. Each accepted
creation therefore stages a new Query result, and only ordinary inquiries are
indexed in `#requests` (input reuse within the pool goes through `stagedInputs`).
That also removes the mixing of two key kinds in `#requests` that round 1 noted.
`#publish` now decides whether to register by `invocation.id === result.origin`
rather than by the presence of a key, which correctly distinguishes a new inquiry
from a fresh invocation on an existing one.

Rerunning P1, with two submissions from one production that both use local key
`focus`, now gives two distinct inquiries with one designation each. The new test
"a continuing organizer can use the same local key…" covers this. It also covers
a rejected middle submission leaving the position unchanged, and exact receipt
replay by `submissionKey` for both accepted submissions. Retry protection now rests
solely on `submissionKey`, as round 1 suggested. See the first observation below.

**F2: resolved.** `SubmissionIdentities` collects inquiry and book-object
definitions with their typed local dependencies: inquiry → book-object subjects;
node → inquiry; relationship → endpoints. It resolves them in dependency order,
rejects unknown and circular references, and changes no retained state; all
effects still happen at the existing pool commit. `parseInquiry` resolves
book-object subjects through `bookRef`, and subject and domain validation run
against an `InquiryBasis` that includes staged book objects. P14 and P14b: a
destination inquiry, a PageNode over it, and a Node Characterization whose subject
is `{ local: 'page' }` are accepted in one submission. The characterization's
fixed request names the new node ID, and the node's inquiry is the new destination.

The new test covers a PageNode and an AccountNode, each characterized in the same
pool, with the focus's first answer. It also checks that the unknown-local,
circular and missing-first-answer cases leave no questions, book objects or
position change, and that later ordinary `invoke` over the new node reuses the
characterization. That gives M5 the same-submission coverage foundation it needs.

The resolver is a small, single-purpose component, and its dependency families
are typed (an inquiry key and a book key of the same name do not collide).
Evaluation remains linear in the number of definitions.

### New findings

None.

### Observations

- **Retry now depends entirely on submission keys.** P15: a registration-only
  explicit creation, replayed twice without `submissionKey`, establishes two
  inquiries; with a key, the replay returns the original receipt. This is the
  intended split between deliberate creation and transport retry. However, as round
  1 noted, no dialog, hosted or application path supplies `submissionKey` yet. When
  agent-facing submission of `inquiries` is wired (M4/M5), the transport must supply
  a stable per-message key. Otherwise an unacknowledged retry of an answer-free
  explicit registration will duplicate it. Retries that carry investigrams are
  already caught by investigram-key reuse rejection (P5). I suggest recording this
  as a known obligation for agent integration.
- **Pool-wide cross-producer references** (round 1, P2) are now documented as
  intended in `docs/architecture/contributions.md`: another producer in the pool can
  supply a first designation, and attribution stays with each producer. I accept
  this as the implementer's clarification. Whether the human wants that behavior
  confirmed against the decision's "supplying a first answer together with a new
  inquiry" wording is the human's call.
- **Documentation wording (nit).** "Local keys are scoped to one acceptance pool"
  is accurate for inquiry and book-object keys and for `{ local }` references. An
  accepted investigram key, however, still cannot be reused within its production.
  Naming the families would avoid suggesting otherwise.
- Round 1 observations P3 (rule for which architecture producers may establish
  inquiries) and P8 (an operation that lists a `null` result contract) were not
  addressed. Neither was a defect. P8 remains relevant when M4 declares Organizing
  Focus's result contracts.
- **Reviewer environment note.** During this round, a scratch `git init`/`add`/`commit`
  briefly ran with `GIT_DIR` still pointing at this worktree's git directory. It
  committed nothing and left the worktree and log unchanged. Its only trace,
  `COMMIT_EDITMSG`, was overwritten when this record was committed.

### Engineering-guideline assessment

The correction conforms to the guidelines. It adds a boundary
(`SubmissionIdentities`) with one identified responsibility, ordering local
identity definitions. It narrows helper parameter types to the capabilities they
use rather than the whole ledger. It removes the overloaded index. Its tests
distinguish the round 1 defects from correct behavior.

### Unverified areas and residual limits

The same as round 1: the full suite could not run as one command, the `chatgpt-auth`
failures were not checked on macOS, and no live investigator execution was run.

### Recommendation

Both round 1 findings are resolved, and I have no remaining actionable findings
for the M1 identity and establishment contract. **I consider the review evidence
sufficient for the M1 gate.** The human determines whether the gate is satisfied.
I recommend carrying the submission-key obligation above into the agent-integration
milestones.
