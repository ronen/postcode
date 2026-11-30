# Book foundation M1–M2 verification

Date: 2026-11-29
Task: [Implement book organization](../../tasks/2026-11-29-book-organization.md)
Plan: [Book organization](../../../docs/plans/book-organization.md)
Scope: M1 classification/qualified primitives and M2 discovery/client map access.

This is implementing-agent verification, not independent review or completion of
the plan. M3–M5 and the intermediate/final review gates remain outstanding.

## Exercised behavior

| Boundary | Evidence |
| --- | --- |
| Captured investigation classification and identity | `test/book-foundation.test.ts` validates audience, domain, signatures, parameter guidance, unordered set normalization, repeated/fresh inquiry identity and registration without execution. |
| Mixed producer outputs | Controlled book producer supplies separately qualified architecture items/designations. Architecture acquisitions reject book items, mixed whole owners, metadata, scopes and notices without recording partial exposure. Explicit architecture output retains its actual producer. |
| Atomic acceptance | Tests reject incompatible designation domains, book support of architecture output, unauthorized output contracts, unauthorized AccountNode/tag creation and invalid fixed endpoints without retaining a partial pool. |
| Qualified book lifecycle | Controlled common acceptance creates nodes/tags/relationships, independent assignments and assertions. Revision reverses direction on fixed endpoints; withdrawals preserve exact content and independent uses. Separate targets for the same endpoints remain distinct. |
| Discovery and exposure | Empty question/tag/endpoint scopes gain matching causes; opposite-endpoint additions are observed. Unrelated endpoints, fresh executions of an existing question and tag rename do not invent identity-membership changes. Current/all-history inventories differ on withdrawals. |
| Captured populations | Bounded discovery discloses offset/total/continuation and preserves the population across later additions. Invalid continuation/scope and invalid bounds record no delivery. |
| Derived concerns | Registration causes propagate through actual producer input, arrive as real dialog notices, become known context and appear in fixed answer support. Architecture scopes exclude book additions but retain standing changes to acquired uses, with restricted details withheld. |
| Client map | Qualified snapshots include PageNodes, referenced tags and eligible relationships; omit AccountNode paths without inventing edges; keep empty targets distinct from assertions; preserve exact earlier captures after withdrawal. Current/history object access exposes qualified standing. |
| Application boundary | `test/book-application.test.ts` exercises declared prospective project questions, stable node reuse, endpoint discovery, empty targets, invalid parameters, immutable exact maps and Session closure through `session.book`. No producer is invoked. |
| Lens/evidence boundary | `test/evidence-access.test.ts` constructs a real retained book-map capture and verifies that the ordinary program-evidence route refuses it with no selected records. Client retrieval remains available independently. |

The small map and prospective operation bindings are controlled fixtures. Their
names and prose are not production investigator instructions and establish no
architectural usefulness or semantic adequacy of a survey.

## Checks and corrections

- `npm ci --offline`: passed using the existing lockfile; no dependency changes.
- `npm run check`: passed.
- `npm test`: 517 tests passed, zero failed. This run used loopback access outside
  the sandbox because authentication tests bind local listeners.
- After the last omission-disclosure correction, `npm run check`, `npm run build`
  and `node --test _build/test/book-*.test.js _build/test/contribution-*.test.js
  _build/test/evidence-access.test.js` passed: 144 tests, zero failed.
- `git diff --check`: passed before checkpoint publication.

Earlier full/focused runs exposed and corrected an ordering regression for changes
in one acceptance, version-specific assertions, an unsupported-contract diagnostic
regression and a malformed controlled notice request. Three earlier authentication
failures were sandbox loopback restrictions; the authentication file passed all 20
tests outside the sandbox and the subsequent full suite passed. The repeatable
dialog-14 context trial runner explicitly accepts the new dialog-15 delivery
version and records the actual method; its offline regression passed in the suite.
Historical trial records were not rewritten.

After that full run, one final correction added the count of withheld book-domain
inconsistency metadata to an architecture use's omission disclosure, with a negative
acquisition regression assertion. The final focused run covers book, contribution
and program-evidence suites against that correction.

## Live verification and remaining limits

No inference requests were dispatched. Production instruction text and hosted tool
or response-schema guidance are unchanged at this checkpoint. Internal typed book
subject initialization and registration notices were exercised through real dialog
coordination with controlled participants. Hosted book schemas/reference translation
and agent guidance are M3 work; the new organizing contracts are not enabled in the
ordinary production catalog.

This is not a live-verification exemption for later work: the plan and workflow
require focused live tests when those instructions change, independent execution of
both account investigations, and the Cockatiel survey/page-situation exercise. None
of those results is claimed here. Survey gating, interim accepted submissions and
the executable injected repertoire also remain for M3–M5.

Discovery is bounded by 1–1000 entries per response. Association inventories,
qualified support and map snapshots remain eager and Session-local. No scale or
latency guarantee, cross-Session persistence, automatic reconsideration execution,
page composition or human-facing book presentation is established by these tests.
The legacy generic mechanism's no-catalog fallback remains for controlled tests;
application Sessions capture declarations, and PageNode registration requires one.
