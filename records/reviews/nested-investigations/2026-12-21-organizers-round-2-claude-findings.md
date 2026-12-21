# Independent Architectural Survey for both organizers: findings

Record type: findings
Received: 2026-12-21
Reviewer: Claude Opus 5.5 (Claude Code session, human-arranged independent review)
Handoff: [Independent Architectural Survey for both organizers](2026-12-21-organizers-handoff.md)
Round: 2
Reviewed target: `b7c3e2ae8d0e7b327b606f41568a48abbc453e8e`
Prior findings: [Round 1](2026-12-21-organizers-round-1-claude-findings.md)
Prior reviewed target: `2f1effb66bdefc8b0952f5fdea50ef6cb6ef5a12`

## Returned findings

### Scope and method

This round reviews the response to round-1 finding F1 in three commits since
`5705081f`:

- `5a3f390c` records the human follow-up, which reserves Entity introduction for
  Architecture producers.
- `830216bc` adds the accepted decision
  [Authority to introduce Entities](../../../docs/decisions/entity-introduction-authority.md)
  and the matching architectural constraint.
- `b7c3e2ae` is the correction under review.

I treated the follow-up and the decision as governing material. I checked the correction
against them and against the original handoff. I read:

- the full correction diff: the acceptance check in `ledger.ts`; Domain-specific
  instructions in `dialog.ts`; the per-input hosted function schemas in
  `contribution-protocol.ts` and `adapter.ts`; the nested mandatory-input estimate; the
  method and wire version bumps; documentation; trial-script updates; and the new tests;
- `ProductionHandle.domain` resolution;
- the partial-retention path in `partial-retention.ts`, to check that an unauthorized
  introduction cannot fall through to content-only retention.

I re-ran my round-1 probes and added new ones. All probes ran in the scratch area against
`_build`. I changed nothing in the repository except to add this record.

### Verification performed

- `npm run build`, `npm run check`: passed.
- `npm test -- --test-concurrency=2`: 749 passed, 0 failed, on Node v26.13.0.
- `git diff --check 2f1effb6 b7c3e2ae`: clean.
- **Round-1 Probe C, repeated end to end** (real Session, default `applicationCatalog`).
  Book Survey's intermediate submission with `entities: [{ key: 'lead', entityKind: <prose lead> }]`
  is now returned as `invalid-submission` ("Only Architecture-domain producers may
  introduce Entities"). No receipt is issued, so no Entity can reach a nested Architectural
  Survey. The probe was written to demonstrate the bypass, so it now fails at its receipt
  assertion, which confirms the fix.
- **New ledger-level probe.** In each rejected case below, the rejection was
  `UnauthorizedContribution`, and the ledger position, investigrams and registrations
  were unchanged:
  - A Book organizer introduces an Entity: rejected.
  - A Book organizer bundles an Architectural Survey registration with an Entity
    introduction: rejected as a whole, and the inquiry is not registered.
  - The same bundled registration without the introduction: accepted.
  - A pool combining a valid Architecture production that introduces an Entity with a
    Book production that introduces one: the whole pool is rejected.
  - A Book production in the same pool that refers to the Architecture production's new
    Entity by local key, and adds a Book attribute and entry on it: accepted, which is
    permitted Book work on an Entity established in that atomic pool.
  - Subject-dependent `explain`: when it resolves to Book, introduction is rejected; when
    it resolves to Architecture, introduction is accepted.
  - A mechanical producer without an invocation (with a mechanical qualification) is
    accepted, and so is module discovery. Authorized mechanical identification is
    preserved.
  - A Book organizer adding a Book attribute, entry and referent on an established Entity:
    accepted.

### Assessment of the correction

F1 is resolved. In detail:

- **Enforcement.** The check runs per staged production, on the handle's resolved Domain
  (`invocation.domain`, or `architecture` for a production without an invocation, which
  matches `classify`). It runs before any Entity identity is allocated, inside the atomic
  acceptance. It throws `UnauthorizedContribution`, which `SubmissionRepairs.reject`
  classifies as an `authority` failure. Only a `SubmissionShortfall`, which is raised
  after the whole pool is authorized, is eligible for content-only retention. So repeated
  attempts leave no partial content and no bundled inquiry. The new Session test checks
  `category: 'authority'`, `partial === undefined` and that nothing was registered.
- **Every route to a subject is covered.** Because introduction is refused at acceptance,
  a Book-chosen kind cannot become a subject through nested evaluation, direct
  registration or bundled registration. A local key from a rejected submission resolves to
  nothing: the new test shows `register-inquiry` returning `unavailable`, and `evaluate`
  declined as `invalid-request`.
- **Guidance and schemas follow the resolved Domain.**
  - Book dialogs receive the "use only established Entity handles" instruction, with no
    `entities` field and no local Entity references.
  - The hosted `submit_contribution` schema for Book omits `entities` and `entityKind`,
    and Entity positions take exact handles only.
  - Schemas are selected per input with `contributionFunctions[input.domain]`. The Domain
    is fixed for each conversation, so the tool list is stable within a conversation.
  - `DialogInput.domain` is used only to select instructions and schemas. It is not
    encoded into the wire message.
  - The hosted schema is not strict, so the ledger check remains the enforcement point,
    and it holds.
- **Versions and docs.** `contributions@28`, `contribution-dialog@44` and wire `@21` are
  advanced. The two dialog-14 trial scripts are updated for the new
  `dialogInstructions(operation, domain, …)` and per-Domain function signatures. The
  architecture, capability-reference and contributions descriptions now state the rule
  and the division of responsibility. The specification statement that organizers choose
  subjects "without supplying prose leads or Book context" now matches the behavior.
- **Tests.** The new tests derive their expectations from the decision rather than the
  implementation. They cover all three modalities and the default, both pool orders with
  a legitimate Architecture producer, both organizers end to end, repair, both hosted
  transports, and subject-dependent Domain resolution. The round-1 observation about
  coupling in the historical fixture is addressed by an explanatory comment.

### Findings

None.

### Observations (not defects)

- As the decision permits, a Book production in the same atomic pool can refer to an
  Entity that an Architecture production introduces in that pool (probe above). Hosted
  dialogs submit one production at a time, so this arises only for in-process callers that
  submit pools directly.
- The nested `mandatory-input` estimate now uses the target's resolved Domain. It remains
  a documented lower bound because it omits the target's Book or account guidance. This
  is unchanged in kind from round 1.

### Engineering guidelines

I found no departures. The rule is enforced at the single acceptance boundary rather than
filtered at read time. That is the simpler boundary the decision chose over a second
population of Entities. Domain-specific schemas are derived from one builder instead of
being duplicated.

### Unverified areas and residual limits

- As in round 1, I did not run the trial or archive scripts and used no hosted inference.
- I did not re-review the unchanged parts of the round-1 target beyond what the
  correction touches. My round-1 observations about them stand.

### Recommendation

Proceed. With F1 resolved and no new findings, I consider the organizer and publication
changes ready for the live comparison. Final integrated review and human confirmation
remain required before closure or merge, as the handoff states.
