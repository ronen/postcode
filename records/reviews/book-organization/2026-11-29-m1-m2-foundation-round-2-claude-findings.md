# M1–M2 book foundation: findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M1–M2 book foundation review](2026-11-29-m1-m2-foundation-handoff.md)
Round: 2
Reviewed target: `833e85898e8b12ca13effbf70b72ff3709838e4f`
Prior findings: [Round 1](2026-11-29-m1-m2-foundation-round-1-findings.md)
Prior reviewed target: `62ce9202cde6bdd2af25889623d0282225380e3e`

## Returned findings

### Scope and method

This round reviews the correction commit `833e858` against the round-1 target `62ce920`
(19 files). The intervening commit `f6b1a68` adds only the round-1 findings record. I read
the corrections record (`records/validation/book-organization/m1-m2-round-1-corrections.md`)
as a set of claims to check. I read the full source diff (`ledger.ts`, `production.ts`,
`dialog.ts`, `investigations.ts`, `modules.ts`, `model.ts`, `status.ts`, `inspection.ts`,
`session.ts`, `identity.ts`), the new and reworked tests, and the documentation changes. I
re-read the governing passages on designation compatibility, editorial authority and
revision.

I reran the round-1 probes (P1–P3) against the rebuilt implementation. I also probed new
edge cases (N1–N5) around the corrected rules. The probes were scratch scripts outside the
repository, and I made no repository change other than this record.

### Verification performed

- `npm run check` and `npm run build` passed.
- `npm test` (loopback permitted): 524 passed, 0 failed.
- Reruns of the round-1 probes:
  - P1 is now refused with "Output contract does not match the designated inquiry".
  - P2 (book-domain withdrawal of an architecture answer) and P2b (book-domain
    supersession of an architecture Entity use) are now refused with "Displacement must be
    accepted under the domain of every displaced use".
  - P3 (relationship created by an architecture producer) and P3b (PageNode created by a
    mechanical producer) are now refused with "Submission-borne book objects require a
    book-domain production".
- New probes:
  - N1: a supersession that displaces both a book use and an architecture use is refused
    under either contract.
  - N2: an organizer can still withdraw a matching `architecture-account` answer under
    that contract.
  - N3, N4 and N5 are described below.

### Disposition of round-1 findings

- **F1 is resolved.** Every displaced use must now share the acceptance domain of the
  displacing declaration (`ledger.ts:726`). The reworked test refuses both book-domain
  operations atomically. It also exercises a permitted organizer revision under
  `architecture-account`, with architectural grounds and support. The designation listing
  that is empty after the permitted withdrawal is now truthful, because the architecture
  participant can see the withdrawal.
- **F2 is resolved as stated.**
  - When a declaration names an output contract, the operation of the target inquiry must
    equal that contract. This also applies to the targets of withdrawals (`ledger.ts:729–733`).
  - Capture now requires outputs to be fixed-domain, agent-facing `book-account`
    contracts (`investigations.ts:37–41`).
  - Negative tests cover both. A residual path through the producer's own contract is
    noted under the observations below.
- **F3 is resolved as I suggested it.** Every submission-borne book object now requires a
  book-domain production (`ledger.ts:436`). N3 below shows that the resolution I suggested
  is broader than the decision's authority text.
- **F4 is resolved.**
  - `notifyRestricted()` (`production.ts:397`) delivers a bounded notice: a count, up to 24
    affected references that were already acquired, and an omitted count. It reveals no
    change identity, operation, grounds or content.
  - The notice is recorded as a delivery kind that status ignores. Hidden changes therefore
    stay reconsideration causes, which the real-dialog test confirms.
  - Affected references exclude deliveries made after the cause. Discarding at a checkpoint
    rolls back a notice that was never dispatched.
  - N5 notes a repetition nit.
- **F5 is resolved.** `discover()` returns `complete` and `withheld`, and the dialog
  forwards them. Both mixed and architecture-only outcomes are tested.
- **F6 is resolved, and my diagnosis was partly wrong.** The reviewed `registerPage` goes
  through `invoke`, which reuses a non-fresh Invocation. Repeated registration therefore
  did not allocate repeated Invocation records, as the corrections record says. The real
  defect was the reporting one: registration-only inquiries appeared as performed
  investigations. That is now fixed through `#performed` (`ledger.ts:263–265`, `:350`).
  Concluded failed attempts are included, and earlier inspections stay exact.
- **F7 is resolved.** The test now uses the Session's paired store and ledger, and shows
  that map captures are absent from the program store. It also stores a real
  contribution-inspection projection that the store resolves, and the projection is refused
  by record kind. A program-evidence control is included.
- **F8 is resolved.** Architecture-domain contracts with `book-object` subjects are refused
  at capture.
- **F9 is resolved.**
  - Initialization captures the declared ledger first (`session.ts:92`).
  - A later call with different declarations now throws (`modules.ts:53`). That includes a
    declared call that follows an early call without declarations.
  - The test covers reuse with the same catalog and an equal clone.

The documentation and capability reference now describe the corrected boundaries. The
architecture document points to the corrections record for the superseded verification
claims.

### Actionable findings

#### R2-F1 (minor, authority): book-domain account producers can create PageNodes and relationships in submissions

The F3 correction admits any book-domain production. In N3, a `rationale` production (an
agent-facing, book-domain `book-account` contract with no organizer authority) created both
a PageNode and a BookMapRelationship in one submission, and both were accepted. The
decision says "Both the organizing investigations and page composition may establish or
revise grounded relationships". It treats PageNode introduction as a registration
capability, and it gives shared vocabulary only to organizers. Book account investigations
appear in neither role. Tags and AccountNodes are already correctly restricted to
organizers (`ledger.ts:438`).

This came from my own round-1 suggestion, which was too broad. It does not reopen an
access boundary, because the objects are book-domain and attributed. However, M3 will give
account investigations hosted tools.

Suggested resolution: before M3 exposes account tools, choose one of these.

- Restrict submission-borne PageNode and relationship creation to organizer authority, with
  page composition added when it exists.
- Record an explicit decision that book account investigations may introduce them.

Either way, add a test for the chosen behaviour.

#### R2-F2 (nit, disclosure): the restricted-concern notice repeats on every exchange

`conductDialog` calls `notifyRestricted()` on every exchange (`dialog.ts:349`). Because
restricted causes never become known, the same notice is sent and recorded on every later
turn until submission. N5 showed two identical calls producing two recorded deliveries. The
notice gives no sign of whether it is new or repeated, so a participant may read a
repetition as a fresh concern, and the delivery history grows with the number of turns.
This is not a disclosure leak.

Suggested resolution: send the notice only when its count or affected set has changed since
the last restricted notice, or mark it as a repetition. This must not suppress the causes.

### Non-defect observations

- **Cross-result designation under the producer's own contract.** The F2 rule applies only
  when a declaration names an output contract. Without one, a designation of another
  inquiry's result is checked only for domain and content compatibility. That matches the
  governing text ("Answer designation checks compatibility with the inquiry's domain and
  content requirements") and the cross-result designation model that predates this work.
  Consequences confirmed in N4:
  - an organizer, under its own book contract, can designate organizer-written content as
    the answer to a human-facing `explain` inquiry about book content;
  - a `rationale` production can designate answers on the book-survey result;
  - an `architecture-account` production can designate answers to a human-facing
    `overview` result. This route existed before the book work.

  Naming one's own contract explicitly is therefore stricter than omitting it. None of this
  breaches the current decisions. Two consequences should be settled in M3 or M4:
  - The decision says a qualifying survey answer is "any one" standing designation on the
    book-survey result that fulfils the coverage-answer contract. That could currently be
    satisfied by a non-survey book-domain producer.
  - Page composition will consume answers to human-facing destinations, which
    agent-facing producers can designate.
- **Cross-domain merges.** A single declaration cannot displace uses from more than one
  domain (N1). Merging such uses requires a separate withdrawal and addition under each
  contract, which follows directly from the F1 rule.
- **No mechanical gate for revising another producer's use.** An organizer can withdraw an
  `architecture-account` designation or Entity use made by another producer without first
  acquiring it. This follows the governing approach: agents are instructed to acquire first,
  and no separate prior-exposure gate exists. M3 instructions need to carry that
  expectation.
- The round-1 observations about M3 still apply, and the corrections record carries them
  forward:
  - registration events lack producer attribution;
  - map construction and status scans have no measured cost bound;
  - `session.book` returns raw rejections;
  - book-domain Entity topic uses remain unconfirmed.
- The version advances (contributions `@4`, dialog `@16`, inspection `@4`) and the
  dialog-14 runner change are consistent with the behaviour changes. Historical evidence is
  not rewritten.

### Unverified areas

- I ran no live inference. The bounded notice is verified only with scripted participants.
  I did not judge whether its wording is useful to a real agent.
- I did not trace transitive restricted concerns that pass through more than one
  intermediate investigram. I also did not check whether the `affected` list stays accurate
  when the inherited route comes from an association delivery rather than an item delivery.
- The round-1 unverified areas still apply:
  - older dialog and evidence routes with mixed-domain content;
  - project-input change and re-initialization;
  - scale.

### Gate recommendation

**Ready, from this reviewer's perspective, subject to the human's decision.** The F1–F4
access and authority defects are corrected and tested, and F5–F9 are resolved. Neither
round-2 finding reopens an access boundary. R2-F1 should be settled, by restriction or by
an explicit decision, before M3 exposes hosted tools to account investigations. R2-F2 can be
handled with M3's dialog work. If R2-F1 is corrected by restriction, a further round is
probably not needed. A reviewer of M3 should cover the observations above about survey-gate
qualification and human-facing answers. This report does not authorize closure. The human
decides whether the gate is met.
