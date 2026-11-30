# M5 integrated review round 3 corrections

Date: 2026-11-29
Review: [Round 3 findings](../../reviews/book-organization/2026-11-29-m5-integrated-round-3-findings.md)
Assignment: [Integrated handoff](../../reviews/book-organization/2026-11-29-m5-integrated-handoff.md)
Reviewed target: `1dd896f120d9d7527c969fa464ee38377bcfc7dc`

## F1 — Transitive exact page-answer selection

Accepted and corrected. Validation already accepted a selected item reached through
nested association membership, but startup passed the outer designation to the
direct-member acquisition operation. That operation correctly rejected the invalid
direct route. The investigator consequently received an unavailable response in
place of the requested material.

Startup now resolves the exact membership graph and selects every use on a path
from the supplied outer designation to the selected item. It delivers outer and
intermediate uses through ordinary qualified association acquisition, and the item
through its actual direct-member use. Each use retains its own qualification,
grounds, owner provenance, standing and known displacement context. Shared
intermediate uses are delivered once per selection; unrelated branches remain
references. Multiple direct uses, if present, remain distinct qualified routes.

The caller's outer designation stays in request identity, even when displaced.
There is no replacement with an inner designation or lookup of current answers.
Graph resolution itself records no exposure. Existing acquisition dispatch,
delivery bounds, rollback and work accounting record only content actually sent
to the investigator. No acceptance or direct-member tool contract was broadened.

The responsible dialog method is now `postcode/contribution-dialog@25`, and the
trial runner accepts that version. Agent instructions and tool/schema descriptions
are unchanged. This correction changes host acquisition of an exact selection;
it does not change organizing guidance or claims about the archived live results.
The prior @24 live evidence remains identified as such; no new inference was used
for this deterministic host-delivery correction.

## Verification

Two application-boundary regressions first failed against the reviewed implementation:
both a standing and a displaced outer designation delivered zero selected bodies.
Both pass with the correction. The controlled producer builds two paths through
a shared inner use, plus an unrelated branch and an unselected sibling item.
Assertions inspect the actual initial exchange and the public attempt's recorded
deliveries, including:

- the exact selected body and its item qualification;
- all four relevant uses, with distinct grounds and use qualifications;
- owner qualification and the displaced outer use's withdrawal grounds;
- unchanged outer designation in both the input and returned question identity;
- one delivery of the shared inner item's body, with its actual direct route;
- no unrelated-use exposure or unselected sibling body delivery.

All 18 focused book-organizing tests pass. `npm run check` and the build pass on
Node v26.11.0 / ABI 147. The first full `npm test` ran 569 tests: 565 passed and
four failed. Three failures were loopback authentication under the sandbox; all
20 authentication tests passed outside the sandbox with the same Node executable.
The fourth was the fresh-process dependency/composition comparison: its captured
input hashes differed. All 12 dependency-projection tests passed on a separate
rerun. Documentation edits overlapped the initial full run; that is a possible
source of changed captured inputs, not a demonstrated diagnosis. No dependency or
authentication implementation or test was changed to obtain the passing reruns.

A final full compiled-suite run held the worktree unchanged and permitted the
authentication loopback server:
`node --test --test-concurrency=2 _build/test/*.test.js` passed all **569 tests**,
with zero failures, skips or cancellations, in 128,382.997679 ms. This confirms the
complete suite on the final code; it does not erase the first run's failures or
establish the cause of its transient input-hash difference.
`git diff --check`, trial-runner syntax and local links in the changed documentation
also pass. No new live inference or browser inspection was performed.

## Review status and remaining limits

The original handoff remains the assignment. F1 is presented for further review;
this record does not accept the final gate or close the active task. The existing
human-accepted visual-check limit and disclosed limits of the live evaluations
remain unchanged.
