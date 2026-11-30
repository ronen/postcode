# M5 integrated Copilot review corrections

Date: 2026-11-29
Review: [Round 5 Copilot findings](../../reviews/book-organization/2026-11-29-m5-integrated-round-5-copilot-findings.md)
Assignment: [Integrated handoff](../../reviews/book-organization/2026-11-29-m5-integrated-handoff.md)
Reviewed target: `59c8be676e7fac503152a73185adfd01120520b6`

## Findings and corrections

1. **F1 — Retained or nested self-destinations: accepted and corrected.** The
   original check examined newly submitted situation items relative to their
   producer's inquiry. It did not validate previously retained items selected by
   another situation-result designation. Acceptance now walks that designation's
   selected content across staged and retained membership, and checks every
   situation item's destinations against the *target result inquiry's* origin.
   The check runs before retained state changes and applies independently of the
   producer's own origin. The new-item check remains in force. Regression cases
   cover direct and nested retained reuse, from either page's producer, rejection
   without position/designation changes, and successful reuse for a different
   origin that is not recommended to itself.
2. **F2 — Whole nested designation delivery: accepted and corrected.** The previous
   correction covered exact item selections but whole-designation input still
   acquired only the outer use's direct content. Startup now traverses all member
   associations, supplying each use and its direct items through existing bounded
   acquisition. Shared association nodes are acquired once per input designation;
   an item used by different associations retains each qualified route. Regressions
   cover standing and displaced outer uses, shared inner membership, all selected
   bodies and use/item/owner qualifications, grounds, withdrawal information,
   unchanged outer request identity and recorded exposure. The exact-item cases
   still verify that unrelated branches and sibling bodies are not delivered.
3. **F3 — Numeric provider-call assertion: accepted and corrected.** The live runner
   compared `.length` on the numeric usage count, causing every count to fall back
   to zero. It now compares `session.usage().calls` directly to zero. The actual
   assertion extracted from the script was exercised with counts zero and seven:
   zero passes and seven throws `ERR_ASSERTION`. An application test also verifies
   numeric counts of zero after opening and one after its first controlled provider
   request. This repairs the assertion; it does not retroactively make the original
   assertion meaningful or claim another live trial was run.
4. **F4 — Subject-derived domain refusal: accepted and corrected.** The public guard
   checked only a fixed architecture-domain declaration. An operation deriving its
   domain from an architectural subject could therefore pass book context to
   invocation registration and throw `InvalidContribution`. A shared domain
   resolver now serves both the application guard and ledger registration. Context
   does not promote an architecture-domain inquiry to book-domain. The application
   regression offers a subject-derived follow-up with an architectural subject and
   book context, then asserts `unsupported-subject` and no new investigator call.

The acceptance method is now `postcode/contributions@10`; the corrected startup
method is `postcode/contribution-dialog@26`. Trial version checks allow @26. No
agent instruction text or tool/schema descriptions changed. The existing live
archives retain their original versions and qualifications; these corrections
were exercised with controlled producers and real application/ledger mechanisms.

## Verification

Before the fixes, the new whole-answer cases failed to receive the nested body,
the retained-self-destination regression failed because no rejection occurred,
and the subject-domain case threw from invocation registration. After the fixes,
all **22 book-organizing tests** passed, including those regressions and the prior
exact-item selection cases. Type checking and compilation passed. Both changed
trial scripts passed syntax checks, and the actual numeric assertion passed its
zero/nonzero control.

The full compiled suite, `node --test --test-concurrency=2 _build/test/*.test.js`,
passed all **573 tests**, zero failures, skips or cancellations, in
133,418.598359 ms on Node v26.11.0 / ABI 147. It ran outside the sandbox to permit
the authentication tests' loopback server, with no tracked edits during the run.
`git diff --check` and local links in the changed documentation passed.
No new inference or browser inspection was performed. The human-accepted visual verification limit remains;
existing bounded live evidence is not represented as a live @26 result.

## Review status

All four findings are accepted without qualification or scope expansion. The
original integrated handoff remains the assignment for rereview. The task remains
active; these corrections do not accept the final gate or authorize merging.
