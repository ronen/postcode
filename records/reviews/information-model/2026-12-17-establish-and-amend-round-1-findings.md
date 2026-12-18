# Establish and amend: round 1 findings

Record type: findings
Received: 2026-12-17
Reviewer: Claude Code (Claude Opus 5.5), independent session arranged by the human
Handoff: [2026-12-17-establish-and-amend-handoff.md](2026-12-17-establish-and-amend-handoff.md)
Round: 1
Reviewed target: `473689eea757daf2f5b6a504f676f2e5443b1f6a` (diff range `f43678fe458c323d5c67728998e8a56096c1228d..473689eea757daf2f5b6a504f676f2e5443b1f6a`, branch `codex/information-model`)

## Returned findings

### Scope and method

I reviewed the whole diff range at the target (11 commits, 27 files). The
review covered the new `attributes.ts` and `method-authority.ts`, the ledger
changes, the module and native adapters, the selection consumers
(`native-selection.ts`, `exports/content.ts`, `dialog.ts`,
`production.ts`, `answer-support.ts`, `subject-resolution.ts`), every
changed test and the [provider audit](../../validation/information-model/establish-and-amend.md).
I judged them against the [plan section](../../../docs/plans/information-model.md#establish-and-amend),
the [attributes and entries decision](../../../docs/decisions/attributes-and-entries.md),
[name lookup](../../../docs/decisions/attribute-acquisition.md#name-lookup),
the task clarifications and the [engineering guidelines](../../../dev/engineering-guidelines.md).
I didn't treat the handoff, the audit or the implementer's test results as
proof. I checked their claims against the code and with probes of my own.

### Verification performed

All checks were offline, on Node v26.13.0, at the detached target.

- `npm run check` exited 0. `npm run build` succeeded.
- `git diff --check f43678f 473689e` reported nothing.
- The handoff's focused reproduction (seven suites) gave 79 passed, 0 failed,
  0 skipped and 0 cancelled.
- The full offline suite, `node --test --test-concurrency=2 _build/test/*.test.js`,
  gave 628 passed, 0 failed, 0 skipped and 0 cancelled. The authentication tests also passed in this environment.
- I wrote throwaway probe scripts outside the repository against `_build`.
  They used real `sessionLedger` hosts on `fixtures/exports` and
  `fixtures/dependency-contract`. Results:
  - **Rejected with `UnauthorizedContribution`:**
    - an agent's legacy identification superseding the predefined module `name`
    - an agent superseding the predefined `exports` entry into its own dynamic concern
    - a mechanical producer that names `moduleExportsPolicy` as its method and
      tries to add the real surface item to `exports`
  - **Rejected with `InvalidContribution`:**
    - an attribute target carrying a stray `role`
    - two investigrams in one pool using the same local attribute key. Entity
      local keys behave the same way, so this is consistent.
  - **Accepted, and the method `exports` entry stayed unchanged:**
    - an inconsistency report between an agent item and the method `exports` entry
    - an agent's dynamic collection (`itemType: module-exports`) that reuses
      the exact surface item
  - **Name lookup:**
    - A dynamic concern labelled `Name` (capital N) is not indexed.
    - A dynamic collection labelled `name` with identification data is
      indexed. That matches "every visible attribute with this label".
  - **Recognition coverage:** dependency evaluations repeated on three different
    module-evaluation bases selected identical coverage records. Each module
    kept at most one coverage entry, so the grouping creates no spurious
    alternatives across bases.
  - **Legacy selection:** findings 1 and 3 below give the results.

### Assessment of the handoff's focus areas

1. **Pool acceptance.**
   - Forward and cross-producer references resolve through `AttributePool`,
     which is pool-global like Entity local keys.
   - Duplicate and unknown keys are rejected.
   - Rejection leaves `establishments()` unchanged. Replay returns the same
     acceptance.
   - Definitions are installed only at commit (`ledger.ts`, after Entities
     and before items).
   - Terminal partial retention keeps items only. Items that refer to a
     created Entity are excluded, and no definitions or declarations are
     installed. `answer-acceptance.test.ts` covers this after an invalid repair.
   - Owner access is unchanged: a displaced entry stays addressable and
     `entries(..., 'all')` returns it.
   - I found no leak of Domain information. Default `attributes()` and
     `lookupName()` filter Book-domain definitions and entries out of
     Architecture readers, and `book-foundation.test.ts` exercises equal
     labels across Domains.
2. **Unnamed identity and amendment.**
   - Removing the identification requirement matches the decision. An
     interpreted Entity now needs qualification on the investigram that
     introduces it.
   - Same-label definitions get distinct keys.
   - The compatibility check is per pair, in both directions:
     `compatibleAttributes` plus the optional host `compatible`.
   - Answer membership is preserved across supersession. The authority
     test and my probes exercise multiple displacement targets.
   - Organizer-supplied Architecture work and separate Book accounts behave
     as described.
3. **Identity, publication and revision authority are separate.**
   - Provider keys require `owns()`. It is bound to the exact submitted raw
     objects for one synchronous `publish`, so a credential, method string,
     mechanical mechanism or peer in the pool confers nothing.
   - Predefined schemas apply only to matching implemented native Entities.
   - `validateFinding` checks subject, family key, policy key, method and
     context.
   - Equivalent recomputation after withdrawal does not renew the use, for
     both module and coverage findings.
   - Native selection and exports construction now select by exact
     predefined key. An independent interpretation that reuses the same item
     leaves the method answer unchanged (`contribution-modules.test.ts`).
   - The legacy dialog selector is an exception (finding 1).
4. **Engineering guidelines.** See the section below.

### Actionable findings

**1. The compatibility projection groups new-model dynamic attributes with
method findings by label, and the dialog presents them as the export finding.
Severity: moderate, not blocking for the checkpoint.**

`attributeTarget` (`src/lib/contributions/attributes.ts`) projects a
predefined attribute to `topic: <key>` and every dynamic attribute to
`topic: <label>`. This applies to definitions submitted through the new
`attributes` field, not only to legacy role and topic publications. So a
dynamic concern labelled `exports` falls into the same legacy scope as the
predefined `exports` concern. The same holds for any label equal to a
predefined key: `export`, `dependency`, `module-composition` and so on.

The probe confirmed this on a real module. The
`{ role: 'topic', topic: 'exports' }` current selector went from 1 entry, to
2 after a legacy topic publication, to 3 after a new-model dynamic attribute
labelled `exports`.

`dialog.ts:291` uses that selector to enrich exports evidence. It delivers
every one of those entries, and its omission notice calls them "the retained
export finding for this module". Agents can also acquire by topic through
`production.ts` `#scope`.

The handoff and audit disclose that old selectors still group by label,
including dialog evidence, so authority is not compromised. Each delivered
entry keeps its own producer and qualification. The practical consequence:
during the transition, a dialog asking for a module's exports can be shown
agent interpretations as part of the mechanical export finding. The
decision's "never merge by label" and "method-specific selection" are not
yet met on that path. The extension to new-model dynamic definitions also
goes slightly beyond what the handoff describes ("Legacy role and topic
publications…").

Recommendation:

- Change `dialog.ts:291` to the exact key, `ledger.entries(subject, 'exports', 'current')`,
  as `exports/content.ts` already does. This is a one-line change that
  removes the misattribution now.
- Alternatively, record it explicitly as a Discover and deliver item.
- Separately, consider making the dynamic topic projection impossible to
  confuse with predefined keys, for example by projecting the dynamic key.

**2. `identifications(entity, { method })` still treats any entry that selects
a method's identifying item as that method's identification. Severity: low.**

The probe added an agent's dynamic `name` concern (`itemType:
module-identification`) that reuses the module-identification item.
`identifications(entity, { method: discoveryMethod })` then returned that
entry as a method-specific identification.

No production caller uses the `method` option any more: `exports/content.ts`
switched to `entries(entity, 'name', 'all')`. Only tests call it with that
option, so nothing is affected today. It is still a remaining method-specific
selector that ignores the new boundary.

Recommendation: restrict it to the predefined `name` key, or retire the
option when the legacy selectors are removed.

### Design questions and residual risks

- **Authorized revision can only re-select an existing entry's exact
  content.**
  - `permitsRevision` allows an addition or supersession only when its
    target and members equal a granted prior entry. A permitted entry then
    skips `validateFinding`, while an unpermitted one must be a plain `add`
    by the designated policy.
  - So no path exists for an authorized policy to supersede a method entry
    with a fresh, validated finding.
  - Accordingly, the export-displacement test now re-selects the original
    surface item, where it previously used new replacement content.
  - This is safe and disclosed ("bind each handle to exact prior entries").
    It also matches "built-in policies only add".
  - However, the plan's *Authorized displacement* comparison (naming,
    aggregate exports and individual claims with competing revisions) is
    exercised only as withdrawal and re-selection.
  - The human should confirm that this narrower reading is intended before
    integration relies on it. A later maintenance regime would need
    validated replacement.
- **The controlled host seam.**
  - `sessionLedger(..., revisions)` takes the revision policy as a fifth
    positional argument on the production entry point, and only the first
    caller for a Session takes effect. Production code never passes it.
  - `permitsRevision` relies on object identity (`old === entry`) between
    granted and retained declarations.
  - Both are acceptable for test-only use but fragile if reused. This is a
    nit for the public-boundary guideline.
- **Trust in the adapters.**
  - The ledger does not recheck the completeness of an exports surface or
    coverage group. That includes all claims of the expansion, the full
    coverage population of the module and the mapping from the
    `coverage <digest>` key to its members.
  - It relies on the adapter, which `owns()` binds. This is consistent with
    "host-established producer authority". It means correctness of the
    aggregate and the grouping rests on `modules.ts` and `native.ts` tests
    rather than acceptance checks.
- **Dynamic definitions need no qualification.** A dynamic definition can be
  established in an investigram that has no qualification and no content.
  The probe accepted one. The decision requires only a description and a
  definition, with provenance recorded through producer and production, so I
  don't treat this as a defect. The human may want qualification for
  definitions.
- **Not reviewed in depth.** Status derivation, warning behavior, wire
  protocol, discovery, delivery and hosted evaluation are out of scope per
  the handoff. I did not exercise every family in the method table
  individually. I covered names, exports and coverage directly and the rest
  through the existing native tests and code reading.

### Engineering guidelines

- **Boundaries and explicit concepts.**
  - `Attribute`, schemas and `AttributePool` are explicit and sit in a
    focused module. Method authority is isolated in `method-authority.ts`
    behind the `LedgerOptions.methods` boundary.
  - The ledger's `#accept` remains very large. This is pre-existing and only
    slightly worse.
- **Multiple representations.**
  - `AssociationTarget` now carries the authoritative `attribute` key plus a
    derived `role` or `topic` projection, and the code comment identifies
    the projection as transitional.
  - This is an acceptable, disclosed departure for the transition. Its
    practical consequence is finding 1.
- **Boundary validation.** Submissions are whitelisted with `record()`,
  attribute item types are checked against the catalogue, and Domains are
  checked on definition, entry and displacement.
- **Tests.**
  - Changed expectations are justified by the decision, which retires
    agentic displacement and drops the identification requirement.
  - Agent attempts are kept as rejection cases rather than deleted.
  - The tests exercise real hosts and fixtures.
  - The only weakened case is the export-displacement test noted above, and
    the design explains it.
- **Processing cost.** I saw no new repeated full scans. Lookups use maps.
  `validateFinding` is linear in the selected claims.
- **No material undisclosed departures.**

### Recommendation

Acceptance and production authority are sound for this checkpoint. I found
no way for an agent, a forged provider key, a method string, a peer, or a
credential to publish, supersede or withdraw a predefined method entry.
Rejection is atomic. Terminal retention installs no definitions.

I recommend proceeding to wider integration after the human decides on
finding 1. The preferred route is the one-line exact-key change in
`dialog.ts`, verified by a small test. The alternative is recording it as
explicit Discover and deliver work. The human should also confirm the
narrower authorized-revision reading above. Finding 2 can follow with the
removal of the legacy selectors.
