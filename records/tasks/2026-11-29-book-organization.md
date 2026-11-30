# Implement book organization

Status: completed
Opened: 2026-11-29
Closed: 2026-11-30

## Task

Please implement the approved plan at `docs/plans/book-organization.md`. This is explicit authorization to begin the substantive implementation task described by that plan.\

## Follow-ups

2026-11-29 — Human acceptance of the M1–M2 intermediate review gate:

> Yes, I accept the gate, proceed to M3

2026-11-29 — Human acceptance of the M3 intermediate review gate:

> M3 gate is accepted, proceed to M4

2026-11-29 — Human direction on M4 review findings 1 and 2. Asked whether only
book-survey productions may add, supersede or withdraw survey-result designations:

> Reserve survey-result changes to book-survey productions (Recommended)

Asked whether organizers may reuse or relate existing map PageNodes outside their
repertoire while new inquiry registrations and new PageNodes remain restricted:

> Allow existing map pages; restrict new destinations (Recommended)

2026-11-29 — Human acceptance of the M4 intermediate review gate:

> M4 is accepted, proceed to M5

2026-11-29 — Human direction on M5 integrated review finding 2 and visual verification:

> Choose option 2: improve the guidance and run another bounded live evaluation. Also correct the chronology in the existing evaluation record.
> The objective is to retain rationale for consequential organizing decisions, not to require every page or relationship to belong to one comprehensive rationale. Guide the organizer to obtain the relevant book-object identities before registering a rationale inquiry, and to check before finishing whether its significant organizing decisions have adequate retained rationale.
> Preserve exact subject-set identity and useful earlier accounts. If additional subjects warrant another rationale inquiry, register it rather than silently broadening the existing inquiry. Evaluate whether the revised guidance addresses the ordering-induced omission without encouraging unnecessary rationale production.

On the documented browser layout verification limit:

> Accept the documented visual-check limit

2026-11-29 — Human direction on round 6's duplicate startup delivery observation:

> round 6 review (from claude, not re-review from copilot) is in.
>
> Please address round 6’s duplicate-delivery observation with a narrow fix: deduplicate identical startup acquisition requests across all supplied page-situation answers, rather than only within each answer.
>
> Deduplicate by the complete acquisition request, including its route and options—not by content identity. Preserve every outer answer’s identity and membership, and retain distinct qualified uses even when they reach the same content. Keep ordinary qualification, bounds, work accounting and actual-exposure behavior.
>
> Add focused regressions showing that shared identical acquisitions are delivered once, while distinct routes and all required content, qualifications and exposure remain represented. Leave general content compression and broader acquisition redesign out of scope.

2026-11-29 — Human direction on round 8's two re-listed round-5 comments. Asked
whether to record retained self-destinations and whole nested-answer delivery as
already addressed by `99fc2a2`, citing fresh passing regressions and subsequent
independent reviews, while fixing the new fresh-request reuse issue separately:

> Record both as already addressed

2026-11-30 — Human acceptance of the final M5 gate and authorization to close and merge:

> M5 gate is accepted. Close the task and merge PR #16.

## Outcome

Implemented the approved book-organization plan through M1–M5: qualified book
objects, immutable map/inspection access, scoped discovery and reconsideration,
audience/domain and organizing-authority enforcement, independent Architectural
Survey and Organizing Rationale, and direct survey/page-situation operations with
exact answers, injected repertoires, interim submissions and separate attempt
reporting. Capability/architecture documentation, repeatable trial clients and
durable semantic evaluation evidence accompany the implementation.

All intermediate gates and the final M5 gate were accepted by the human. Review
corrections preserve the directed survey authority, reuse of existing map pages,
exact rationale subject sets and useful earlier accounts. Nested answer delivery,
retained recommendation validation, startup request sharing, domain refusals and
trial reuse checks are corrected. The
[final integrated disposition](../reviews/book-organization/2026-11-30-m5-integrated-disposition.md)
records all nine final review rounds and their resolutions. The human authorized
task closure and PR #16 merging on 2026-11-30.

The implementation retains the approved scope boundaries. Substantive destination
implementations/default repertoire, page composition, persistence, automatic
reconsideration execution and AccountNode path bridging remain future work.
The live cases demonstrate bounded usefulness with substantial context cost, not
general reliability or scale. Browser layout inspection remains an explicitly
accepted verification limit. No unresolved actionable finding remains; the
declared limits and original unsuccessful trials remain visible in the evidence.

## Verification

- Final independent round 9 verification at
  `4466b6b745ec1318f1ccd613244956c8c311c067`: `npm run check` and `npm test` passed,
  **579 tests**, zero failures, skips or cancellations, with loopback permitted.
  Subsequent changes are review, acceptance and closure records only.
- Controlled application/ledger tests cover atomic rejection, authority and domain
  boundaries, exact/current/historical access, nested qualification and actual
  exposure, continuation stability, reuse, interruption/invalidation, interim work,
  and the ordinary/fresh trial runner. Focused regression failures before their
  fixes and the passing reruns are preserved in linked correction records.
- The [integrated evaluation](../validation/book-organization/m5-integrated.md)
  preserves actual Cockatiel organizing flows, a real breaker answer, independent
  account investigations, readable maps/diagram, qualifications, provider/model
  provenance, retained outputs and semantic assessments. M5's cumulative ledger
  reconciles 119 requests and 6,115,087 tokens, including failures and refinement,
  within the disclosed final 140-request ceiling. The final live guidance is @24;
  later deterministic host corrections through dialog @27 and runner corrections
  do not claim another live run.
- The final disposition and closure record passed documentation/link and diff
  checks. No new inference or visual inspection was performed for closure.
