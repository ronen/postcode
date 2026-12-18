# Derive and disclose: round 2 findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude Code (Claude Opus 5.5), independent session arranged by the human
Handoff: [2026-12-17-derive-and-disclose-handoff.md](2026-12-17-derive-and-disclose-handoff.md)
Round: 2
Reviewed target: `675751da` (corrections reviewed as `d523b89d..675751da`; original scope `b05dba6fc96737ee9c1ebc03d3c5f4ed51213bd9..675751da`)
Prior findings: [2026-12-18-derive-and-disclose-round-1-findings.md](2026-12-18-derive-and-disclose-round-1-findings.md)
Prior reviewed target: `361d1a0ce7ff85f20195ef01b16bbb33f5488fe9`

## Returned findings

### Changes presented

Two commits follow the round 1 record:

- `a481d54b` records the human's task clarification on Q1 (option 1).
  Qualified displacement grounds remain support under the ordinary
  delivery roles. The clarification adds three qualifications and asks
  for controlled comparisons.
- `675751da` does the following:
  - The dialog now filters notices by `handle.noticed()` (F1).
  - A permitted cause carries `withheldRoutes`. Notices and receipts
    add it to `omittedRoutes` and record it separately. A notice's
    withheld count suppresses a second restricted warning for the same
    route (F2).
  - The traversal writes to the memo only after a traversal completes
    (F3).
  - `dependenciesFor` is now the single component rule.
    `CauseRoute` and `EntryRoute` move to `model.ts` (F4).
  - It adds tests, extends the audit and architecture notes, and bumps
    the dialog to `@39` and the wire protocol to `@19`.

### Method and verification

I read the full correction diff, the task clarification and the four
changed test files. I checked each correction against its round 1
finding and the clarification. On Node 26.13.0, at `675751da` with a
clean tree:

- `npm run check`, `npm run build` and `git diff --check d523b89d..HEAD`
  passed.
- `node --test --test-concurrency=2 _build/test/*.test.js` passed 674 of
  674, with no skips.
- **Independent regression check.** I extracted the original target
  `361d1a0c` into a scratch directory and replaced its four test files
  with the corrected versions. I compiled it with the project's
  TypeScript (`--noCheck`) and ran those four suites. 61 of 65 passed.
  The four failures were exactly the new regressions:
  - dialog disclosure through an earlier judgment (F1);
  - restricted route count on delivery and on a dialog notice (F2,
    two tests);
  - cache recovery after a failed expansion (F3).

  Both displacement-grounds comparisons passed on the original code as
  well. That is expected, because the clarification preserves the
  existing behavior. Each new regression therefore distinguishes the
  defect it targets.

### Assessment of corrections

- **F1, resolved.** Only exact notices already delivered now suppress a
  notice. Status still excludes direct effects of changes known from
  disclosure. A surviving route is therefore sent once and not again.
  The new dialog comparison reproduces my round 1 probe:
  - E and C are read, then E is withdrawn, then X is read.
  - X discloses the withdrawal. The next exchange carries one notice
    routed through C, and the following exchange carries none.
  - The publication retains the route through C.

  The surviving routes always pass through inputs acquired before the
  change. A notice therefore cannot repeat because a route list grows
  later.
- **F2, resolved.** `#visible` reports `withheldRoutes` on any permitted
  cause whose routes it filters. That covers entry delivery and owner
  causes as well as notices. The Book and Architecture comparison shows
  the same cause with one public route and `withheldRoutes: 1`, without
  the private investigram. The suppression in `notifyRestricted` applies
  only when a prior exact notice of the same change already counted at
  least as many withheld routes as the cause now has. A truly restricted
  Book change cannot be noticed by an Architecture production, so
  restricted warnings for Book changes are unaffected. The early return
  for Book productions is equivalent to the previous behavior.
- **F3, resolved.** In-progress nodes live in a local map, and the memo
  is written only after propagation completes. Events from earlier
  completed nodes are replayed when they first gain a parent. Nodes in
  progress forward events through the normal queue. The
  injected-exception test confirms that a retry matches a fresh
  calculation.
- **F4, resolved.** One component rule now serves delivery and
  derivation. It uses `=== undefined` rather than truthiness, which is
  equivalent because dependency components are validated non-empty text.
  The route types now sit with receipt types, so `model.ts` no longer
  imports from `status.ts`.
- **Q1, settled by human direction.** The implementation keeps the
  behavior. The comparisons cover every point in the clarification:
  - supersession and withdrawal on a collection member;
  - receipts for historical review and fixed examination, alone and
    followed by a support read;
  - notice without delivered grounds;
  - no acquisition of the replacement's content or membership;
  - an independent body read following only the current reference;
  - the cause disclosed on a first read after the change;
  - propagation to a downstream reader.

  The audit records the trial measurements the clarification asks for.

### Actionable findings

None.

### Observations

- Suppressing the restricted warning compares route counts, not route
  identities. A private route could replace another private route
  without changing the count and go unwarned. Neither I nor the audit
  could construct such a case, because the route set for a given change
  is fixed once the change is accepted. I mention it only as a
  limitation to keep in mind if routes ever become time-dependent.
- The cost observation from round 1 still applies to `notifyRestricted`,
  and the audit now plans to measure it in long dialogs.
- In the scratch build, the original target compiled only with
  `--noCheck`, because the corrected tests use new types. That does not
  affect the run-time result.

### Unverified areas and limits

As in round 1, no live provider or wire exchange was run. I did not
review presentation and inspection consumers beyond compiling them and
running the suite.

### Recommendation

The round 1 findings are resolved, and Q1 is settled by the recorded
clarification. I have no remaining findings on timing, propagation,
termination or information access. I recommend proceeding to Exercise
the complete system. No further review round is needed under this
assignment.
