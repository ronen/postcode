# M1–M2 round-1 corrections

Date: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Handoff: [M1–M2 foundation](../../reviews/book-organization/2026-11-29-m1-m2-foundation-handoff.md)
Findings: [Round 1](../../reviews/book-organization/2026-11-29-m1-m2-foundation-round-1-findings.md)
Reviewed implementation: `62ce9202cde6bdd2af25889623d0282225380e3e`
Findings received in commit: `f6b1a68e5a1f0ce2b3a17379f69418be5534b00d`

This record describes corrections and implementing-agent verification. It does not
establish independent review acceptance. The original findings and handoff remain
unchanged. The task remains active at the M1–M2 gate; M3–M5 have not begun.

## Findings addressed

| Finding | Correction and evidence |
| --- | --- |
| F1 — displacement domain | Accepted. Every displaced use must have the same domain as the supersession/withdrawal's acceptance contract. Book-domain displacement of architectural answers or Entity uses rejects the complete pool. Controlled tests now verify rejection of both operations and valid organizer revisions under the explicit architectural account contract, with architectural qualification, grounds and support. The earlier tests that allowed private book grounds to displace architectural uses were replaced. |
| F2 — output authority | Accepted. Permitted output contracts must be fixed-domain, agent-facing book-account contracts. An explicit output designation must match the target inquiry's operation; this also covers the results targeted by withdrawal. Negative tests cover unrelated human-facing designations/withdrawals and invalid output catalogs. Entity associations remain common qualified uses of architectural account content, as the classification decision explicitly permits; they neither designate an unrelated inquiry nor broaden the producer's result authority. Existing common cross-owner content reuse remains valid. |
| F3 — submission-borne identities | Accepted. All submission-borne book objects require a book-domain production. Mechanical and architecture-domain submission attempts to create pages or relationships reject atomically. Separate tests preserve organizer-only creation of tags and AccountNodes, including refusal from a book-domain account producer. Explicit host registration/establishment remains available. |
| F4 — restricted notices | Accepted. A real architecture dialog now receives a bounded restricted-concern notice for transitive concerns on acquired architectural content. It contains a count and previously acquired affected references, never the hidden change identity, operation, grounds or content. The affected-reference list is limited to 24 with an explicit omitted count, and respects delivery timing. Recording the indication does not mark hidden changes as known or remove their reconsideration causes. Tests cover real dispatch, nondisclosure, exact known-set exclusion, bounded references and rollback of undispatched indications. |
| F5 — referent coverage | Accepted. Referent discovery returns permitted handles, `withheld` and `complete`; the dialog forwards that coverage. Mixed-domain and architecture-only tests check both outcomes. Listing remains reference discovery without content acquisition. |
| F6 — performed reporting | Accepted with the human-approved factual distinction below. Registration-only inquiries no longer appear in performed-investigation lookup or captured inspection. A concluded production, including a failed attempt, makes the invocation eligible. Registered-question discovery and stable registration reuse remain independent. Tests cover repeated registration, production-less inspection, successful and failed attempts and preservation of an earlier exact inspection. |
| F7 — evidence test | Accepted. The revised test uses the Session's actual paired store/ledger. It explicitly establishes that map captures are structurally outside program-record lookup. It then stores a real book-object contribution-inspection projection, proves that the ID resolves, and verifies rejection by the program-evidence kind boundary, alongside a permitted program-evidence control. The old unknown-ID test no longer stands as evidence of classification enforcement. |
| F8 — impossible contracts | Accepted. Capturing a fixed architecture-domain contract with book-object subjects is rejected. Invalid non-account output contracts are also rejected under F2. |
| F9 — catalog capture order | Accepted. Application initialization captures the declared Session ledger before other consumers. A later call supplying different declarations throws rather than silently discarding them. Tests cover same-catalog reuse, changed catalogs, an early undeclared ledger followed by supplied declarations, and retained supported registration. |

The F6 probe against the reviewed implementation returned the same PageNode for
repeated identical registrations, an unchanged ledger position of 2, one reported
invocation and zero productions. Thus the performed-work reporting defect was
reproduced, but repeated invocation allocation was not. The human approved recording
that distinction and correcting reporting, replying:

> Yes—record the distinction and fix reporting

This direction qualifies the finding's diagnosis without changing the authorized
scope. The original reviewer-authored text remains intact.

## Verification

- `npm run check`: passed against the final correction.
- `npm test`: 524 passed, zero failed. This includes the build, book mechanisms,
  real dialog coordination, evidence access, inspection, application and lifecycle
  regressions, authentication and the offline trial-runner regression. The command
  ran with local loopback access and permission to build in the task worktree.
- Initial focused book/application/evidence run: 33 passed. An intermediate full
  run passed 521 tests before F6 and additional bounded-notice tests were added.
- The first 524-test run exposed a missing Session record in the new inspection
  fixture (523 passed). Supplying that required fixture record corrected the test;
  the subsequent complete run passed. No production assertion was weakened.
- `git diff --check`: passed.

Responsible versions advance to contributions `@4`, contribution dialog `@16` and
contribution inspection `@4`. The existing dialog-14 context trial runner explicitly
accepts dialog-16 and still records the actual method. Historical evidence was not
rewritten. Production instruction text and hosted tool/schema guidance remain
unchanged; there were no live inference requests. Hosted book guidance, tools and
the plan's live semantic evaluation remain M3–M5 requirements.

## Remaining gate and limits

Request another human-arranged review under the existing handoff, focused on
acceptance authority, transitive bounded notices and the corrected evidence/reporting
tests. The human has not accepted the intermediate gate or authorized task closure.
This record supersedes the initial verification record's assertions allowing
book-domain displacement of architectural uses and treating unknown map IDs as a
classification-boundary test.

The review's non-defect implementation leads remain relevant to M3: registration
tools need actual producer attribution, and hosted book reference translation is
not yet implemented. Eager map/support construction and discovery/status scans have
no measured scale guarantee. Raw book API rejections and existing book-domain Entity
topic uses remain unchanged; neither is silently promoted into a new architectural
decision here. No governing documents, task scope, original review evidence or
review assignment were changed.
