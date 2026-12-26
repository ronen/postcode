import type { DependencyEvaluationRecord } from '../dependencies/records.js';
import type { ProgramRecordStore, RecordId } from '../records.js';
import { sessionLedger } from './modules.js';
import { nativeEntity, nativeItem } from './native.js';
import type { EntityId, ItemAddress, QueryResultId } from './model.js';

interface Finding {
  readonly record: RecordId;
  readonly item: ItemAddress;
}
interface SubjectBasis {
  readonly subject: EntityId;
  readonly maintainer: QueryResultId;
  readonly evaluation: RecordId;
  readonly values: readonly { readonly attribute: string; readonly findings: readonly Finding[] }[];
  readonly limitation: string;
}

/** Select what the actual pass established for each task. This selection does
 * not create or revive a use, run the method, or charge for the pass again. */
export function dependencyBases(store: ProgramRecordStore, evaluation: DependencyEvaluationRecord): readonly SubjectBasis[] {
  if (store.lookup(evaluation.id) !== evaluation || evaluation.kind !== 'dependency-evaluation') throw new Error('Expected retained dependency pass');
  const ledger = sessionLedger(store, evaluation.session);
  if (!ledger.maintained) throw new Error('Dependency maintenance requires an isolated maintenance Session');
  if (evaluation.execution !== 'completed' || evaluation.materialization !== 'full'
    || evaluation.applicability !== 'applicable' || evaluation.availability !== 'available') return [];

  const relationships = new Map<RecordId, Finding[]>(), occurrences = new Map<RecordId, Finding[]>(), coverage = new Map<RecordId, Finding[]>();
  const index = (map: Map<RecordId, Finding[]>, owner: RecordId, record: RecordId) => {
    const item = nativeItem(store, record);
    if (!item) throw new Error('Missing finding for dependency pass');
    const bucket = map.get(owner) ?? [];
    bucket.push({ record, item });
    map.set(owner, bucket);
  };
  for (const id of evaluation.relationships) {
    const claim = store.get(id);
    if (claim.kind !== 'claim' || claim.information.type !== 'dependency') throw new Error('Expected dependency relationship');
    index(relationships, claim.subject, id);
  }
  for (const id of evaluation.occurrences) {
    const occurrence = store.get(id);
    if (occurrence.kind !== 'dependency-occurrence') throw new Error('Expected dependency occurrence');
    index(occurrences, occurrence.owner, id);
  }
  for (const id of evaluation.coverage) {
    const record = store.get(id);
    if (record.kind !== 'dependency-coverage') throw new Error('Expected dependency coverage');
    if (record.owner) index(coverage, record.owner, id);
  }

  const project = new Set(evaluation.projectModules);
  const selected: SubjectBasis[] = [];
  for (const module of new Set([...project, ...coverage.keys()])) {
    const subject = nativeEntity(store, module);
    if (!subject) throw new Error('Missing dependency subject');
    const add = (values: SubjectBasis['values'], limitation: string) => {
      const maintainer = ledger.attribute(subject, values[0]!.attribute).maintainer;
      if (!maintainer || values.some(value => ledger.attribute(subject, value.attribute).maintainer !== maintainer)) {
        throw new Error('Inconsistent dependency binding');
      }
      selected.push({ subject, maintainer, evaluation: evaluation.id, values, limitation });
    };
    if (project.has(module)) add([
      { attribute: 'dependency', findings: relationships.get(module) ?? [] },
      { attribute: 'dependency-occurrence', findings: occurrences.get(module) ?? [] },
    ], 'Only recognized requests and established relationships of this examined project owner on the captured pass.');
    add([{ attribute: 'dependency-coverage', findings: coverage.get(module) ?? [] }],
      'Only ordered recognition records attributed to this owner. No guarantee of recognition or inspection of an excluded interior.');
  }
  return ledger.capture(selected);
}
