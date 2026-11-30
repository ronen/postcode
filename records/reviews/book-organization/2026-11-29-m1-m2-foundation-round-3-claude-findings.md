# M1–M2 book foundation: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M1–M2 book foundation review](2026-11-29-m1-m2-foundation-handoff.md)
Round: 3
Reviewed target: `abfe066526affd20f9527636031eaa3ec736cda8` (implementation correction `4270f825390b1e1ec9989cc0dafaddcb4481e6bf`)
Prior findings: [Round 2](2026-11-29-m1-m2-foundation-round-2-claude-findings.md)
Prior reviewed target: `833e85898e8b12ca13effbf70b72ff3709838e4f`

## Returned findings

### Scope and method

This round reviews `833e858..abfe066`. That range contains three commits:

- `b142c26` adds my round-2 findings record and nothing else.
- `4270f82` is the implementation correction. It changes `ledger.ts`, `production.ts`,
  `identity.ts`, `test/book-foundation.test.ts`, the architecture document and the
  dialog-14 runner.
- `abfe066` adds the implementing agent's disposition and a link to it in the
  architecture document.

I read the whole diff. I treated the disposition's account of the corrections and its
verification as claims to check. I reran all my earlier probes against the rebuilt
target: the round-1 cases P1–P3 and the round-2 cases N1–N5. The probes were scratch
scripts outside the repository, and I made no repository change other than this record.

### Verification performed

- `npm run check` passed.
- `npm test` (loopback permitted): the build succeeded and 524 tests passed, 0 failed.
  The disposition says three authentication tests needed a separate rerun with loopback
  access in its sandbox. With loopback permitted, the full run passes here without one.
- The probe reruns gave the following results:
  - P1–P3 are still refused with the same messages as in round 2. N1 is still refused,
    and N2 is still accepted.
  - N3 (a `rationale` production creating a PageNode and a relationship) is now refused
    with "Only a book organizing investigation may create submitted book objects".
  - N5: the first `notifyRestricted()` call returns the notice (count 1, one affected
    reference). A second, unchanged call returns `null`, and only one delivery is
    recorded. The hidden cause remains in the unfiltered status.
  - N4 behaves as described in the round-2 observation and is unchanged by this
    correction.

### Disposition of round-2 findings

- **R2-F1 is resolved by restriction.** The authority check now applies to every
  submission-borne book object (`ledger.ts:438`), not only to tags and AccountNodes. The
  reworked test refuses a book-domain `book-account` production that tries to create a
  tag, an AccountNode, a PageNode or a relationship, and checks that the ledger is left
  unchanged each time. Organizer creation and the mechanical host routes remain covered
  by existing tests.
- **R2-F2 is resolved.**
  - `notifyRestricted()` compares each new notice with the last recorded restricted
    notice in the delivery history. It suppresses only an identical payload
    (`production.ts:421`).
  - The comparison reads delivery history, so discarding an undispatched notice at a
    checkpoint also undoes the suppression.
  - A changed count produces a new notice.
  - The tests cover suppression in a real dialog (turn 4 receives no notice), the
    changed-count case, discarded notices and the persistence of hidden causes.

The version advances (contributions `@5`, dialog `@17`), the runner update and the
documentation are consistent with these changes. The disposition accurately records the
findings and rounds up to round 2. It also states correctly that the human has not yet
decided the gate.

### Actionable findings

None.

### Non-defect observations

- Both checks in the book-object loop now produce the same outcome. Organizer authority
  requires a book-domain inquiry, so the book-domain check on `ledger.ts:436` refuses
  nothing that line 438 would accept. It now only chooses which message mechanical and
  architecture producers receive. This is harmless.
- Suppression compares a notice only with the most recent restricted notice. The pending
  count does not decrease while a production is running, so a repeated payload means
  nothing new has happened. A notice with the same count but a different affected list
  is still delivered.
- The round-2 observations remain inputs for M3–M4, and the disposition carries them
  forward:
  - which producers can satisfy the survey-answer gate, and who can answer human-facing
    inquiries from other investigations;
  - the expectation that agents acquire prior uses and grounds before revising them;
  - producer attribution for registration;
  - cost of map construction and status scans;
  - raw rejections from `session.book`;
  - book-domain Entity topic uses.

### Unverified areas

These are unchanged from round 2:

- no live inference, and no judgment of whether the notice wording helps a real agent;
- restricted concerns that pass through more than one intermediate investigram;
- affected references that come from association deliveries;
- older dialog and evidence routes with mixed-domain content;
- changes to the project input and re-initialization;
- scale.

### Gate recommendation

**Ready, from this reviewer's perspective, subject to the human's decision.** No
actionable findings remain across the three rounds. All access, authority and
disclosure defects raised in rounds 1 and 2 are corrected and tested. I see no need for
a further round on the M1–M2 foundation. This report does not authorize closure or a
start on M3. The human decides whether the gate is met, and M3–M5 and the final
integrated review are still required.
