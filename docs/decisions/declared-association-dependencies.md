# Declared association dependencies and answer membership

Status: partially superseded
Decided: 2026-12-09
Arising from: [Focused book organization](../plans/focused-book-organization.md)
Scope: general content-contract dependencies on exact association uses, cause propagation and the book tag-definition application
Superseded in part:

- [Contract-declared dependencies](#contract-declared-dependencies), only the limits of sensitivity and propagation, by [Selection and change](publication-dependencies.md#selection-and-change).
- [Cause categories and timing](#cause-categories-and-timing) by [Timing by route](publication-dependencies.md#timing-by-route) and [Status and disclosure](publication-dependencies.md#status-and-disclosure).
- [Tag definitions and qualified uses](#tag-definitions-and-qualified-uses), only the exclusion of changes to other alternatives, by [Selection and change](publication-dependencies.md#selection-and-change). Exact references, tag identity and missing-definition handling remain binding.

- [Contract-declared dependencies](#contract-declared-dependencies), sufficiency of reference resolution for current use at acceptance, by [Executing and publishing assessments](assessment-execution.md#execution).
- [Tag definitions and qualified uses](#tag-definitions-and-qualified-uses), concurrent definitions and unrestricted joint publication of definitions and placements, by [Maintenance of Book organization](book-organization-maintenance.md#relationships).

Supersedes:

- [Exposure and reconsideration](association-organization-and-exposure.md#exposure-and-reconsideration), only the exhaustive cause-route list and displacement-only membership propagation; actual exposure and known-change rules remain binding, by [Cause categories and timing](#cause-categories-and-timing).
- [Reconsideration across relationships and tags](book-map-and-qualified-access.md#reconsideration-across-relationships-and-tags), only the absence of acquisition-independent tag-definition dependencies, by [Tag definitions and qualified uses](#tag-definitions-and-qualified-uses).
- [Content and catalogue responsibilities](structured-architectural-explanation.md#content-and-catalogue-responsibilities), only the content-reference limitation of declared dependencies, by [Contract-declared dependencies](#contract-declared-dependencies).

## Context

A node assignment or relationship perspective refers to a tag whose meaning is a qualified association. Tag identity alone does not preserve which definition informed that use. Acquiring tag meaning records actual production exposure, but cannot cover a definition and dependent use produced together without fabricating acquisition. An explicit retained dependency supplies the missing relationship.

This is a general content-contract capability with a concrete book use. It does not make ordinary citations into dependencies or introduce automatic reassessment.

## Decisions

### Contract-declared dependencies

Content-type contracts may declare dependencies on exact qualified association uses and specify their reconsideration meaning. Validate permitted reference roles, target kinds and qualification. Qualified uses of such content carry the applicable declared dependency; the generic status mechanism does not branch on book concepts.

Keep these distinct from existing content-item dependencies, ordinary references and support citations. Do not infer association dependencies from a bare reference. Support exact declared dependencies, not arbitrary dependency predicates. Same-submission references are valid when they resolve within an accepted contribution. They do not imply delivery to the producing agent or independent evidence.

A later supersession or withdrawal of a depended-on association raises a concern on the dependent use. Propagate displacement and declared-dependency concerns carried through nested declared dependencies and designated membership. Every exact answer designation selecting that use can receive those concerns, even without displacement of the selected use itself. This applies to non-book investigations as well as book investigations.

Preserve exact cause identity and inspectable dependency/membership paths. Traversal must terminate and avoid multiplying the same cause while retaining meaningful proximal routes. Dependencies do not alter standing, modify exact membership or replace earlier captured answers.

### Cause categories and timing

The new dependency and membership routes propagate displacement and declared-dependency concerns only. They do not copy broader producing-context concerns merely because an association is selected or depended on. This exclusion includes concerns from the producers of referenced content. Those concerns remain inspectable on their actual status bearers, and actual acquisition still records and propagates exposure normally. Fixed answer membership is not exposure; excluding a concern from this new route does not narrow the original producer's real exposure.

For example, changing a tag definition can flag a dependent assignment and the characterization answer selecting it. Membership alone does not copy every unrelated concern from the survey that originally produced that assignment. Shared production and actual acquisition may still make assessment broad.

Published uses follow the same dependency and membership rules whether a later change comes from the same producing investigation or another one. There is no same-producer exemption for these routes. Preserve the separate actual-exposure timing rules; do not use their self-production exemption to suppress a later declared-dependency change.

Apply the existing known-change boundary. A dependency may select an already displaced association if its contract permits the reference. Disclose its displaced standing, exact change and qualifications; do not substitute a replacement. A displacement already accepted when the new dependent use is accepted is known context, not a new later-change cause. The same temporal boundary applies through transitive dependency and membership paths so an already known cause cannot re-enter by another route. Existing concerns on earlier uses remain; independent later changes can still propagate.

An absence of a new warning does not prove that an investigation adequately responded to disclosed changes. The future operational reassessment mechanism must distinguish knowledge of a cause from substantive settlement. Cause derivation here does not implement completion, a future advisory mechanism for proposing changes to another inquiry's outputs, output responsibility, automatic refresh or clearing of older concerns.

### Tag definitions and qualified uses

Tag definitions are the existing qualified name/description associations, not a new object kind. Each node tag assignment declares the exact definition associations it uses; each relationship perspective does likewise. Validate that each selected definition belongs to the referenced tag. Preserve separate definitions and standing alternatives instead of silently choosing the latest one.

Definitions and uses can be accepted together. A later definition supersession or withdrawal affects dependent node assignments and relationship assertions, and propagates through answer membership to their assessments. A pure rename is not exempt: the dependency is on a qualified definition, and the host does not infer semantic insignificance. Separating name and meaning dependencies requires later evidence and design, not an implicit optimization.

Adding an alternative definition does not displace an unchanged definition and creates no exact declared-dependency concern for uses of that unchanged definition. Acquired inventory-scope changes remain separately applicable. Displacing one alternative affects its dependents without displacing other alternatives.

Tag withdrawal is explicit qualified withdrawal of definition associations, without a retired-state boolean. Tag identity, historical definitions and grounds remain available. Uses are not automatically removed or retagged. When a tag has no standing definition but is referenced by included assignments or relationship perspectives, the book-map Lens retains its identity and remaining qualified associations, exposes the missing definition and applicable concerns, and does not silently present a withdrawn name as current. Presentation can use a fallback label; its exact wording belongs to presentation work.

### Rationale and alternatives

Requiring acquisition alone would miss same-production dependencies or require fictitious evidence deliveries. Tag-specific status code would hide a reusable content-contract distinction. Copying every producer concern through membership would introduce broad synthetic propagation independent of actual exposure; the narrow route identifies the explicit dependency without hiding other status.

Ordinary references remain useful without change tracking. A new definition alternative is not treated as supersession. Historical selections remain explicit and inspectable rather than automatically renewed or immediately assigned a new warning for an already-known change. Versioning or retirement fields would duplicate existing association history without resolving dependency semantics.

### Adoption and conformance

The current content dependency model uses item addresses and the status implementation follows acquisition and displaced member associations. It does not implement this general exact-association dependency contract or propagation of dependency concerns through membership. [Milestone 3](../plans/focused-book-organization.md#milestones) implements and verifies the general mechanism before book contracts depend on it; later milestones apply it to tags. Existing status behavior remains disclosed during transition; do not claim that tag-definition changes reach unacquired uses before conformance is demonstrated.

Version affected content and status methods and adapt controlled fixtures and live runners. Validate non-book dependencies, nested paths, exact alternatives, same-producer later changes, same-submission creation, historical references and unchanged actual-exposure behavior. Current Session-local retention does not add persisted-book migration.

Reassessment integration must consume declared dependencies even when their sources were never delivered, preserve retained ancestry for circular-support checks, and not mechanically confirm work solely because acquired inputs are unchanged. Those obligations and current-support/historical-use reconciliation are handed off in the [plan](../plans/focused-book-organization.md#reassessment-integration), not implemented by this decision.
