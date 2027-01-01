import { completedAvailable } from '../evaluation-state.js';
import type { OrganizationEvaluationRecord } from '../organization/records.js';
import type { EvaluationRecord, ProgramRecordStore, RecordId } from '../records.js';

interface CoveredTask {
  readonly subject: RecordId;
  readonly attribute: string;
  readonly evaluation: RecordId;
  readonly scope: string;
  readonly limitations: readonly string[];
  readonly claims: readonly RecordId[];
}

/** Coverage comes from the retained pass. Traversing support can encounter
 * records whose own subjects or tasks were never examined. */
export function* nativeCoverage(store: ProgramRecordStore, pass: EvaluationRecord | OrganizationEvaluationRecord): Generator<CoveredTask> {
  if (store.lookup(pass.id) !== pass) throw new Error('Expected the retained native evaluation');
  if (pass.applicability !== 'applicable' || pass.availability !== 'available'
    || pass.execution !== 'completed' || pass.materialization === 'none') return;
  const claims = new Map<RecordId, Map<string, RecordId[]>>();
  const bySubject = (subject: RecordId, attribute: string) => claims.get(subject)?.get(attribute) ?? [];
  for (const id of pass.claims ?? []) {
    const claim = store.get(id);
    if (claim.kind !== 'claim') continue;
    const attributes = claims.get(claim.subject) ?? new Map<string, RecordId[]>();
    const rows = attributes.get(claim.information.type) ?? [];
    rows.push(id);
    attributes.set(claim.information.type, rows);
    claims.set(claim.subject, attributes);
  }
  const limits = (ids: readonly RecordId[]) => [...new Set(ids.flatMap(id => {
    const context = store.get(id);
    return context.kind === 'claim-context' ? context.limitations : [];
  }).concat(pass.reason ? [pass.reason] : []))];
  const evaluation = pass.id;
  if (pass.kind === 'organization-evaluation') {
    if (!completedAvailable(pass)) return;
    const layout = limits(pass.contexts.filter(id => {
      const context = store.get(id);
      return context.kind === 'claim-context' && context.scope === pass.repository;
    }));
    for (const subject of pass.groups) {
      yield { subject, evaluation, attribute: 'group-containment', scope: 'Direct relationships on the captured repository layout',
        limitations: layout, claims: ['group-containment', 'artifact-placement', 'group-documentation'].flatMap(key => bySubject(subject, key)) };
      for (const id of bySubject(subject, 'group-properties')) {
        const claim = store.get(id);
        if (claim.kind !== 'claim') throw new Error('Expected group properties');
        yield { subject, evaluation, attribute: 'group-properties', scope: 'Group properties on the captured placement population',
          limitations: limits([claim.context]), claims: [id] };
      }
    }
    const population = store.get(pass.moduleEvaluation);
    if (population.kind !== 'evaluation') throw new Error('Expected placement population');
    for (const subject of population.modules) for (const id of bySubject(subject, 'module-placement')) {
      const claim = store.get(id);
      if (claim.kind !== 'claim' || claim.information.type !== 'module-placement') throw new Error('Expected module placement');
      const info = claim.information;
      if (info.outcome === 'outside-organization' || info.outcome === 'unavailable' || info.materialization === 'none') continue;
      yield { subject, evaluation, attribute: 'module-placement', scope: 'Placement of this project module on captured source paths',
        limitations: limits([claim.context]), claims: [id] };
    }
    return;
  }

  if (!pass.basis) return;
  const limitations = limits(pass.contexts);
  for (const subject of pass.modules) {
    if (pass.requirement === 'composition') {
      // Partial syntax inspection cannot establish even an empty assessment.
      if (completedAvailable(pass)) yield { subject, evaluation, attribute: 'module-composition',
        scope: 'Positive re-exports-only findings from complete syntax inspection', limitations, claims: bySubject(subject, 'module-composition') };
      continue;
    }
    if (pass.requirement !== 'exports' && pass.requirement !== 'documentation') continue;
    const exports = bySubject(subject, 'export');
    yield { subject, evaluation, attribute: 'export', scope: 'Individual effective export claims recognized on this expansion',
      limitations, claims: exports };
    if (pass.requirement !== 'documentation') continue;
    // The documentation provider examines the module and each resolved
    // exported symbol. Alias documentation belongs to the export claim.
    const examined = new Set([subject]);
    for (const id of exports) {
      const claim = store.get(id);
      if (claim.kind === 'claim' && claim.information.type === 'export' && claim.information.symbol) examined.add(claim.information.symbol);
    }
    for (const owner of examined) yield { subject: owner, evaluation, attribute: 'documentation-association',
      scope: 'Documentation associations examined on this compiler expansion', limitations, claims: bySubject(owner, 'documentation-association') };
  }
}
