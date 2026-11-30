# M4 direct organizing operations: round 2 findings

Record type: findings
Received: 2026-11-29
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [M4 direct organizing operations review](2026-11-29-m4-organizing-handoff.md)
Round: 2
Reviewed target: `b3b43e6b0ef522eb1f673864753498bd7fb614af` (corrections `da95ee7..b3b43e6`)
Prior findings: [Round 1](2026-11-29-m4-organizing-round-1-findings.md)
Prior reviewed target: `6fca2301ddcbd0cbcbdabdfda010201b159c1384`

## Returned findings

### Scope and method

I reviewed every commit in `da95ee7..b3b43e6`:

- `3f0bbdb`: the typed organizing report and the self-destination refusal;
- `2454fa3`: the task follow-up recording the human's direction on round-1 findings 1
  and 2;
- `b372177`: survey-result authority, existing-page reuse, the new accepted decision
  `book-organizing-authority.md`, guidance @21, contributions @9 and the runner
  options;
- `94f34b0` and `b3b43e6`: the correction validation record and the focused live
  evidence.

I read the complete source, test and documentation diffs. I checked the corrections
against the new decision and the human's recorded answers. I also reread the
surrounding acceptance code in `ledger.ts`, including the request map used by the
registration-reuse lookup. The rest of the round-1 scope is unchanged by these
commits, and I did not review it again.

I reran my round-1 probes (P1–P5) against the new build. I spent no inference. The
only repository change I made is this record.

### Verification performed

- `npm run check`, `npm run build` and `git diff --check da95ee7 b3b43e6` passed.
- `npm test` (loopback permitted): 562 passed, 0 failed, skipped or cancelled, in about 77 s.
- Rerun of P1 (ledger authority and validation):
  - A page-situation recommending its own requesting page is now refused.
  - A recommendation of an existing outside-repertoire page, and a survey
    relationship to one, are now accepted.
  - Origin-tag protection and every exact-input refusal are unchanged.
- Rerun of P4 (survey authority): coverage designations on the book-survey result
  from `organizing-rationale` and `page-situation` productions are now refused with
  "Only book-survey productions may change survey-result designations", and the gate
  stays closed. The new regressions cover supersession and withdrawal of a standing
  survey answer, both refused atomically, as well as legitimate survey self-revision.
- Rerun of P5 against `m4-review-1/execution.json`:
  - The book-survey and page-situation objectives and @21 guidance built at the
    target appear verbatim.
  - The `request_information` tool declaration, including orientation, is now
    recorded, which closes a residual from round 1.
  - The request ledger shows 21 of 40 reserved and 21 HTTP 200 responses, matching
    the record.

### Disposition of round-1 findings

1. **Survey-gate authority: resolved.** The human directed the narrower authority.
   The check sits in atomic acceptance and is applied per declaration. It resolves
   withdrawal targets from the displaced uses, and the existing same-target rule
   covers supersession. Producers with no invocation are also refused, because their
   operation is not `book-survey`. Interim and failure qualification is unchanged.
2. **Existing outside-repertoire pages: resolved.**
   - The human chose to allow existing map pages and restrict new destinations.
   - `newDestination` now refuses only PageNodes not already in the map.
     Relationship-endpoint, assertion and recommendation checks have been removed.
   - `registerInquiry` permits an outside-repertoire inquiry only if an equivalent
     normalized request already has a PageNode. It normalizes first, so parameter
     validation still applies.
   - An unplaced inquiry is refused both for registration and for `bookObjects`
     page-node creation, without mutation.
3. **Organizing report: resolved.** Each accepted change now carries its operation and
   exact targets, with withdrawal targets resolved. Registrations carry their
   subjects. Answer designations are distinguishable by their result target without a
   further lookup.
4. **Self-destination: resolved.** The refusal is independent of repertoire
   membership, is tested both ways and is atomic.

### Actionable findings

None.

### Non-defect observations

- The new `book-organizing-authority.md` decision follows the human's two recorded
  answers. It changes no qualification, fulfillment or Session-validity rule, and it
  is indexed in the decisions README.
- The focused live run reused a pre-registered outside-repertoire `project-guide`
  state page:
  - page-situation recommended that page and disclosed that it has no answer;
  - no new outside page was created;
  - the requesting page stayed untagged; and
  - survey coverage was untouched.
- The readable maps now show subjects, so the three `explain-account` pages are
  distinguishable.
- The repair of the local answer, a refused uncited-evidence submission, is now
  disclosed and preserved in the evidence.

### Unverified areas and residual limits

The following round-1 residuals remain open, as the correction record itself states:

- No organizing-specific test covers Session invalidation.
- Startup can use a large share of the acquisition budget when the vocabulary is
  large.
- Orientation paging over a large flat group has not been exercised.
- Semantic quality and cost on a representative program remain for M5.

I did not reproduce the live trial.

### Recommendation

All four round-1 findings are resolved consistently with the human's direction and
the new accepted decision, and I found no new defects. Under the handoff, the
accumulated review supports human acceptance of the M4 gate before M5. That decision
remains the human's.
