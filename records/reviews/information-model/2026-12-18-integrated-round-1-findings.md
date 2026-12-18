# Information model across the unchanged-input Session: findings

Record type: findings
Received: 2026-12-18
Reviewer: Claude Opus 5.5 (Claude Code session, arranged by the human; not the implementing session)
Handoff: [Integrated handoff](2026-12-18-integrated-handoff.md)
Round: 1
Reviewed target: `4b321f399dab4b01e767f95ee49f8f56552456b1` (scope `f43678fe458c323d5c67728998e8a56096c1228d..4b321f399dab4b01e767f95ee49f8f56552456b1`, read from worktree HEAD `485212e9`, which differs from the target only by the handoff record)

## Returned findings

### Method

I read the handoff, the [review workflow](../../../dev/review.md), the approved plan, the
[attribute acquisition](../../../docs/decisions/attribute-acquisition.md) decision, the
continuing-production and timing rules of [publication dependencies](../../../docs/decisions/publication-dependencies.md),
the task record and its clarifications, the derive-and-disclose disposition, the
[engineering guidelines](../../../dev/engineering-guidelines.md) and the
[complete-system report](../../validation/information-model/complete-system.md).

I reviewed code rather than relying on prior dispositions. The review concentrated on
the final, not-yet-reviewed milestone (`eb414553`, explicit Entity attributes) and on
the integrated paths named in the handoff focus:

- acceptance and method authority in `ledger.ts` (`checkEntityEntry`, supersession
  compatibility, name-match capture) and `method-authority.ts`;
- target and scope parsing after selector retirement (`ledger.ts` `target`,
  `production.ts` `#scope`, `model.ts` `inScope`, the dialog inventory check and the
  hosted codec in `contribution-protocol.ts`);
- delivery purposes at startup and on demand in `dialog.ts` (subjects, additional
  context, Page Situation selections, focused review, node inventory, organizer
  startup) against the decision's delivery-role table;
- dependency traversal and memoization in `association-causes.ts` and `status.ts`
  (timing filters, self-production exemption, concern siblings, current and historical
  inventories, catalogue and discovery routes, cache lifetime per ledger position);
- restricted disclosure and route withholding in `production.ts` (`#visible`,
  `#visibleRoute`, `notifyRestricted`);
- every changed and removed test in the range, by name, and the test diff of `eb414553`
  line by line for weakened assertions;
- a search of `src`, `scripts` and descriptive documentation for retired selectors,
  `legacyTopic`, `requiresIdentification`, `concerns` and `restricted-concerns`;
- the [hosted receipts](../../validation/information-model/hosted-receipts.json),
  decoded per attempt by delivery kind, purpose, catalogue coverage, definitions,
  inventories and representative status, and compared with the report's claims.

### Verification

- `npm run check`: passed.
- `npm test` (build plus full suite): **675 tests, 675 pass**, 0 fail, 0 skipped,
  0 cancelled. Authentication fixtures ran on local loopback. The focused files named
  in the handoff are included in this run; I did not run them separately.
- No live inference, hosted request or network access beyond loopback was used.

### Actionable findings

**F1 (minor, evidence qualification).** Several statements in the complete-system
report go beyond what the preserved receipt sample supports. None affects a
conformance conclusion, but the human is asked to rely on them at closure.

- The fresh survey of the first sequence: the report says rationale and coverage
  "Both inherited the two supersessions, each along 21 immediate routes." The sample
  preserves status only for `coverageAnswer` (two supersessions, 21 routes each).
  The rationale claim cannot be checked.
- The sparse, crowded and examine attempts have no `entries` in the sample. Claims
  about what those investigators published ("added to each matching concern",
  "Neither created a duplicate", "superseded both runtime interpretations on the
  existing key", the debatable supersession of a correct partial observation) are
  therefore not checkable from repository evidence. The acquisitions are checkable
  and match: the crowded attempts each received one catalogue page of 32 of 47
  definitions with a continuation cursor and never used it; examine received 6
  definitions, 6 inventories and 10 entries.
- The examine run "continued" the catalogue. Its receipts show a second catalogue
  delivery at offset 0 covering all 47 definitions, not a continuation from
  offset 32. The practical effect is similar, but it is a fresh listing.
- The scan of 91 outbound request captures for `association` and old selectors is
  stated but not preserved, so it is not independently verifiable. Offline, I found
  no retired selector or warning field in `src`, and the hosted codec rejects them on
  input (tested in `contribution-hosted.test.ts`).

Suggested resolution: qualify these points in the report or the disposition (for
example "not preserved in the sample"), or add the missing end-of-operation entries
and rationale status to the sample if they were captured. No further inference is
needed.

**F2 (nit).** `src/lib/contributions/catalog.ts:39` still describes `identifying` as
being "for the identification role", which no longer exists. Name matching now uses
the `name` label plus identifying data. This is comment-only.

### Focus-area assessment

1. **Mechanical findings, reselection and forbidden displacement.** `checkEntityEntry`
   rejects any displacement of a predefined-policy entry and any non-add or
   non-designated addition unless the host revision policy names the exact prior
   entry (displacement) or an exact target-and-members match (reselection).
   `validateFinding` binds family, subject, basis and policy key. This matches the
   task clarification limiting MODEL to withdrawal and exact reselection of
   validated findings. After `eb414553`, Entity targets accept only
   `{kind, entity, attribute}`. Role/topic forms fail with explicit errors at the
   ledger, production scope, dialog and hosted codec, and tests cover each. Method
   selection of names requires the predefined `name` key and the finding producer's
   method. General lookup requires the `name` label and catalogue-supplied
   identifying data, and skips generated handles. I found no protocol alias or stale
   selector in source, scripts or descriptive docs. Test conversions in `eb414553`
   keep their assertions. Re-expressing the shared `admission` fixture as a collection
   is disclosed in the report. It changes sibling sensitivity deliberately rather than
   hiding a failure. All 12 removed test names have successors or were changed
   deliberately by an accepted decision (the three "known by every route" tests
   follow rule 5 of publication dependencies). Those changes were reviewed at
   earlier gates.
2. **Delivery and causality.** Startup purposes match the role table. Subjects of
   content, designation or investigram are fixed examination. Entity subjects and
   additional context get entity context with a catalogue acquired as support.
   Page Situation `answers` and their route entries are fixed examination,
   de-duplicated only for identical requests. Focused prior answers and members are
   historical review, while the node inventory and the first three current entries are
   support. Review continuations are limited to cursors issued for review. In
   `#inputs` only support deliveries count. The self-exemption is limited to the same
   production up to publication. Notices suppress only the direct event. Timing
   applies per edge (`after`/`through`), and a cause crosses each edge once, so
   cycles terminate. The memo holds only keyed publication and membership nodes, is
   published after a successful traversal, and is discarded when the ledger position
   changes. I found no stale-cache path across acceptance.
3. **Guided characterizations, direct assessment and restricted comparison.** In the
   receipts every producing cause on the guided characterizations, the direct node
   answer and the fresh-survey coverage answer is a change in the producer's own
   publication. It returns through earlier work the producer acquired as support.
   This conforms to rule 5 ("Preserve a route through another judgment … even when
   the recipient made the change"). It is a conforming warning of questionable
   usefulness, not an invented dependency. The report's authorship statements ("All
   were authored by this survey") are consistent with the addresses. Restricted
   disclosure filters by cause Domain and then by route visibility. It reports
   withheld route counts without identities and attributes warnings only to actual
   support receipts, re-deriving each one. An unseen alternative is never named as
   affected input.
4. **Automatic catalogue acquisition.** The receipts confirm both crowded attempts
   missed the challenge because they never followed the disclosed continuation.
   Directed wording recovered it. One factor the report does not draw out:
   `ledger.attributes` lists definitions in establishment order, and the fixture
   established 36 empty definitions before the two dynamic ones. A newly established
   competing account, which is exactly the case the plan motivates, therefore lands
   at the end of a bounded first page by construction. The trial does not separate
   page order from guidance. The human should weigh this when deciding the baseline
   at closure: the result is evidence about bounded ordering as much as about
   automatic acquisition. This is not a defect: the decision leaves ordering to
   implementation discretion and requires only disclosed bounds and continuation,
   which were delivered.
5. **Engineering guidelines.** I found no material unapproved departure. Notes:
   - *Processing cost.* `notifyRestricted` re-derives status once per support
     delivery, and the `nodes-by-tag` discovery route scans every node's assignments
     per derivation. The report measures the first (33,536 rows at 128 repeated
     reads, as a stress case). Ordinary dialogs are bounded to 96–128 tool requests,
     so the cost is acceptable now. If populations or dialog bounds grow, attributing
     restricted causes from the root traversal's immediate routes would avoid the
     quadratic re-derivation.
   - *Newly unused code.* `eb414553` removes the legacy topic and identification
     adapters with their consumers: the `requiresIdentification` data flag, the
     `legacyTopic` origin and the identification-content check, now covered by the
     typed `name` attribute. The dynamic key digest no longer includes the legacy
     flag. This changes key derivation and is covered by the `contributions@23`
     bump. The ledger is Session-scoped, so no persisted migration is implied.
   - *Tests.* Changed expectations follow accepted decisions or task clarifications.
     The controlled schema used for mechanical revision is human-directed, and the
     report records its limits.

### Non-defect observations

- Unpaged inventories still return a `withheld` count of hidden Book entries to an
  Architecture reader. This predates the range and was not changed.
- Warning breadth (21, 20, 13 and 11 immediate routes; four causes on each new
  characterization) is a direct consequence of rules 5 and 6 and of concern-wide
  standing sensitivity. The report presents it accurately as a question for the
  human rather than a defect.

### Unverified areas and limits

- Live judgment, hosted request counts, token usage and outbound capture scans were
  not reproduced (offline only). Request totals were accepted as reported.
- I did not trace every controlled comparison in the plan individually. I relied on
  the passing suite for those not named above, after checking that the tests changed
  in the range were not weakened.
- Earlier milestone code already accepted at prior gates was sampled, not re-reviewed
  exhaustively.

### Recommendation

There are no blocking defects. The integrated implementation conforms to the approved
plan and decisions on the paths I inspected, and offline verification reproduces. I
recommend the work proceed to human disposition once F1 is addressed by qualifying the
report's unpreserved claims (or adding the missing sample) and F2 is optionally fixed.
At closure, the human should weigh the catalogue-ordering confound when deciding
whether to keep automatic catalogue acquisition.
