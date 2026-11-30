# M1–M2 book foundation: disposition

Record type: disposition
Date: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Handoff: [M1–M2 foundation](2026-11-29-m1-m2-foundation-handoff.md)
Findings: [Round 1](2026-11-29-m1-m2-foundation-round-1-findings.md), [Round 2](2026-11-29-m1-m2-foundation-round-2-claude-findings.md), [Round 3](2026-11-29-m1-m2-foundation-round-3-claude-findings.md)

## Findings and dispositions

| Finding | Disposition |
| --- | --- |
| F1 — displacement domain | Accepted. Every displaced use must share the accepting declaration's domain; organizer architectural revisions require the architectural contract. |
| F2 — output authority | Accepted. Explicit output contracts must be agent-facing architectural/book accounts with fixed domains and must match the designated inquiry. The captured contract requires `book-account` authority. |
| F3 — submission-borne identities | Accepted. Round 1 required a book-domain producer; R2-F1 further restricts creation to organizers. Explicit host registration and relationship establishment remain available. |
| F4 — restricted notices | Accepted. Bounded disclosure identifies acquired affected references without exposing hidden changes or suppressing their causes. R2-F2 removes repeated unchanged notices. |
| F5 — referent coverage | Accepted. Discovery and dialog report withheld references and incomplete coverage. |
| F6 — performed reporting | Accepted with the human-approved diagnosis distinction: repeated registrations already reused an invocation, but registration-only inquiries appeared as performed. Reporting now requires a concluded production, including failed attempts. The human's direction is preserved in the round-1 correction evidence. |
| F7 — evidence test | Accepted. Tests distinguish maps outside the actual paired store from resolvable inspection records refused by evidence kind, with a positive program-evidence control. |
| F8 — impossible contracts | Accepted. Fixed architecture-domain contracts cannot accept book-object subjects. |
| F9 — catalog capture order | Accepted. Session initialization captures declarations before other consumers; later incompatible catalogs are refused. |
| R2-F1 — account creation authority | Accepted by restriction, following existing editorial authority. All submission-borne book objects require `book-organizer` authority. Tests refuse book-account attempts to create PageNodes, relationships, tags and AccountNodes atomically. Existing positive organizer and explicit host tests still pass. Future page composition is not introduced by this correction. |
| R2-F2 — repeated notices | Accepted. Compare each bounded notice with the last recorded restricted notice and send only a changed payload. The delivery history also supplies rollback semantics. Tests cover actual dialog dispatch, unchanged suppression, changed counts, bounded affected references, discarded notices and persistence of hidden causes. |

## Corrections and verification

Round-1 correction: `833e85898e8b12ca13effbf70b72ff3709838e4f`.
Its [correction evidence](../../validation/book-organization/m1-m2-round-1-corrections.md)
records the changes and 524-test verification. Round 2 independently confirmed all
nine findings resolved and accepted the human-approved F6 distinction.

Round-2 correction: `4270f825390b1e1ec9989cc0dafaddcb4481e6bf`.
Implementing-agent verification:

- `npm run check`: passed.
- `npm run build && node --test _build/test/book-foundation.test.js`: 21 passed.
- `npm test`: built successfully; 521 passed and three loopback sign-in tests failed
  in the sandbox. `node --test _build/test/chatgpt-auth.test.js` with loopback access
  then passed all 20 authentication tests, including those three. Across the full
  run and targeted rerun, all 524 tests passed; no product failures remain.
- `git diff --check`: passed.

The first focused run exposed an extra scripted turn inserted into the wrong test;
moving it into the intended restricted-notice dialog corrected both fixture failures.
An initial authentication rerun named a nonexistent test file and ran no tests;
the command above is the actual successful rerun.

Responsible versions advance to contributions `@5` and contribution dialog `@17`.
The offline dialog-14 runner accepts the new version and still records the actual
method. There were no live inference requests or production instruction/hosted
schema changes. These are implementing-agent checks of minor corrections, not a
new independent review.

Round 3 independently verified the round-2 correction, reran the earlier probes,
and confirmed R2-F1 and R2-F2 resolved. The reviewer ran `npm run check` and the
complete `npm test` with loopback permitted: 524 passed, zero failed. No additional
implementation correction was needed after that review.

## Review rounds

1. Round 1 reviewed `62ce9202cde6bdd2af25889623d0282225380e3e` and returned F1–F9.
2. Round 2 reviewed `833e85898e8b12ca13effbf70b72ff3709838e4f`, confirmed F1–F9
   resolved, and returned R2-F1 and R2-F2. The reviewer recommended ready subject to
   the human's decision, noting that restriction for R2-F1 probably needs no further
   round. Both minor findings are now corrected.
3. Round 3 reviewed `abfe066526affd20f9527636031eaa3ec736cda8`, including implementation
   correction `4270f825390b1e1ec9989cc0dafaddcb4481e6bf`. It confirmed both round-2
   findings resolved, returned no actionable findings, and recommended ready subject
   to the human's decision, with no further foundation review needed from that
   reviewer's perspective.

The original handoff and reviewer-authored findings are unchanged. No finding is
rejected or deferred. Non-defect observations remain input to M3–M5: qualification
of survey answers and cross-result human-facing answers, guidance to acquire prior
uses and grounds before revision, producer attribution for registration tools,
hosted reference translation and rejection delivery, book-domain Entity topic uses,
and unmeasured eager map/status costs. Live usefulness, multi-hop restricted
concerns and association-based affected references were not newly evaluated here.

## Gate conclusion

The three-round review cycle is clean. On 2026-11-29 the human accepted the gate:

> Yes, I accept the gate, proceed to M3

The direction is preserved in the active task's follow-ups. The M1–M2 gate is
satisfied. The task remains active; M3–M5 and final integrated review remain outstanding.
