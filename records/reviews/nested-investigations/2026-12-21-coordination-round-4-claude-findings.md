# Coordinate one bounded request: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Coordinate one bounded request](2026-12-21-coordination-handoff.md)
Round: 4
Reviewed target: `0edcb583512c9754da42734c3fec3b714df0bd81`
Prior findings: [Round 3](2026-12-21-coordination-round-3-copilot-findings.md)
Prior reviewed target: `84c6fa0d08bd48847dad625b060e81ac4c7fe62c`

## Returned findings

### Scope and method

This round reviews the correction commit `0edcb583`. It answers Copilot's round-3 inline
comment 5002936117: a shared stop during repair discarded an eligible earlier submission
instead of applying the content-only fallback. The intervening commit `eb362856` adds only
the retrieved round-3 record. My round-2 review left no open findings, so the code under
review is the four-file correction: `dialog.ts`, `contributions.md`,
`answer-acceptance.test.ts` and `nested-investigations.test.ts`.

I read the diff and the surrounding `abandon`, `conclude` and `SubmissionRepairs.finish`
code. I checked the change against the repair-fallback rule in
[inquiry establishment and answer acceptance](../../../docs/decisions/inquiry-establishment-and-answer-acceptance.md)
("Repair ending without an eligible final submission"). I also checked it against the
shared-budget stopping rules. I ran one scratch probe outside the repository and made no
repository change other than this record.

### Verification performed

- `npm run build`, `npm run check`: passed.
- `node --test` on `nested-investigations` and `answer-acceptance`: 48 passed, 0 failed.
- `npm test -- --test-concurrency=2`: 736 passed, 0 failed, on Node v26.13.0, quiet
  checkout.
- `git diff --check 84c6fa0d 0edcb583`: clean.
- **Probe P5.** This was a Session-level check that the Page Situation coverage gate still
  holds after a shared stop ends Book Survey's work: Book Survey makes a coverage
  submission and the shared budget then ends repair. Result: the survey outcome is
  `shared-stop` with no answers, and Page Situation is refused with
  `prerequisite-not-met`. My controlled coverage body was not eligible for retention,
  so this probe confirms the gate but does not exercise organizer retention itself.
  Retention under a shared stop is covered by the new nested test.

### Assessment of the correction

`abandon` no longer short-circuits a `shared-stop` outcome to `ledger.abandon`. When the
repair history holds an eligible submission, it first checks cancellation and Session
validity, then calls `history.finish`. It retains the content of the most recent
qualifying submission, with that submission's knowledge boundary, and keeps the failure
`shared-stop`. If validation itself throws `SharedStop`, for example because the deadline
passed during the check, the same retention applies. With no eligible submission,
`history.finish` falls back to `ledger.abandon`, as before.

The correction behaves as follows:

- It matches the decision. The fallback retains only the latest eligible submission,
  never a union across submissions. Declarations remain unapplied, and no retention occurs
  after invalidation or cancellation. The interrupt and invalidate variants show that no
  investigram is retained.
- The retained production concludes `incomplete` with a `shared-stop` failure.
  `isReusableOutcome` still excludes `shared-stop`, so the stop remains nonreusable. The
  nested test shows an ordinary retry starting a new execution that receives the retained
  addresses through `prior-partial-content`, as the architecture account now states.
- Retention applies no designation, so it cannot satisfy the Page Situation gate (P5).
- The tests distinguish the plausible defects:
  - deadline expiry detected during fallback validation;
  - invalidation and interruption detected during fallback validation;
  - the nested route with an ordinary retry.

  The tests use a mocked clock.

### Actionable findings

None.

### Non-defect observations

- **Retention after shared exhaustion.** The shared-budget decision says that once the
  budget runs out the organizer "cannot submit unpublished work". Retaining a submission
  made *before* exhaustion is host terminal handling of an already-made submission, not
  new agent work. It is also limited to content without designations. I read this as
  consistent with both decisions. I note it because a later reader comparing the two
  decisions might see a tension. The architecture account states the behavior
  explicitly.

### Unverified areas and residual limits

- Organizer retention under a shared stop at the Session boundary (see P5). The
  mechanism is shared with the nested route that is tested.
- The residual limits from round 2 are unchanged: hosted inference and hosted schemas,
  stub targets, deep paths, an Architecture caller with Book ancestors, Book-to-Book and
  Page Situation nested targets, cooperative stopping during synchronous work, and live
  cost and usefulness.

### Recommendation

The correction resolves Copilot's round-3 finding as the governing decision specifies,
and introduces no new defects that I could find. Together with round 2, I have no open
findings for this assignment. From this review's perspective, coordination is ready for
the organizer and authorship transition, subject to the human's direction.

- The pause before enabling agent calls remains in force.
- This review does not close the task or authorize merging. The final integrated review
  remains required.
