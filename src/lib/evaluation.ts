import { workState, recordExpansionWork } from './work-attribution.js';
import type { WorkScope } from './work-attribution.js';
import { completedMaterialization } from './evaluation-state.js';
import type { ContentResult } from './evidence-access.js';
import type { DependencyResult } from './dependencies/records.js';
import { identityReference, canonical, methods, recordId } from './identity.js';
import { assessNativeEvaluations, contributeNativeFindings } from './contributions/native.js';
import { contributeModuleFindings } from './contributions/modules.js';
import type { EvaluationRecord, EvaluationState, ModuleExpansion, ProgramRecordStore, RecordId, SessionId } from './records.js';

export interface DiscoveryResult extends EvaluationState {
  /** Provider assurance: partial work is stable until additional inputs change this captured basis. */
  readonly retryBasis?: RecordId;
  readonly dependencies?: DependencyResult;
  readonly session: SessionId;
  readonly modules: readonly RecordId[];
  readonly contexts: readonly RecordId[];
  readonly expansions?: readonly (EvaluationState & {
    readonly requirement: ModuleExpansion;
    readonly modules: readonly RecordId[];
    readonly claims: readonly RecordId[];
    readonly contexts: readonly RecordId[];
  })[];
}

/** Language-specific objects stay behind this boundary. Results refer to stored domain records. */
export interface ModuleAnalysis {
  discover(store: ProgramRecordStore, expansions?: readonly ModuleExpansion[], dependencies?: boolean, work?: WorkScope): DiscoveryResult;
  acquireContent?(store: ProgramRecordStore, subject: RecordId, work?: WorkScope): ContentResult;
}

export function evaluateModules(store: ProgramRecordStore, analysis: ModuleAnalysis, expansions: readonly ModuleExpansion[] = [], work?: WorkScope): EvaluationRecord {
  work?.check();
  const result = analysis.discover(store, expansions, undefined, work);
  work?.check();
  return recordModuleEvaluation(store, result, work);
}

const retained = new WeakMap<ProgramRecordStore, Map<string, EvaluationRecord>>();

/** Shared recording path for discovery invoked by an additional lens requirement. */
export function recordModuleEvaluation(store: ProgramRecordStore, discovery: DiscoveryResult, work?: WorkScope): EvaluationRecord {
  work?.check();
  const { expansions: expanded = [], dependencies: _dependencies, retryBasis, ...result } = discovery;
  if (retryBasis !== undefined) {
    const basis = store.get(retryBasis);
    if (basis.kind !== 'analysis-inputs' || basis.session !== result.session) throw new Error('Expected captured retry input basis');
  }
  const complete = [result, ...expanded].every(completedMaterialization);
  const key = canonical([result, expanded, complete ? null : retryBasis ?? null]);
  const reused = retained.get(store)?.get(key);
  if (reused) {
    attribute(reused, 'reused');
    return reused;
  }
  const attempt = store.evaluations(result.session)
    .filter(outcome => outcome.requirement === 'modules' && outcome.basis === undefined).length + 1;
  const method = methods.evaluation;
  const outcome: EvaluationRecord = {
    ...result, kind: 'evaluation', method, requirement: 'modules', attempt,
    id: recordId(result.session, 'evaluation', { method, attempt, requirement: 'modules' }),
  };
  store.put([outcome, ...expanded.map(expansion => ({ ...expansion, kind: 'evaluation' as const, session: result.session,
    basis: outcome.id, method, attempt,
    id: recordId(result.session, 'evaluation', { method, attempt, requirement: expansion.requirement, modules: expansion.modules.map(id => identityReference(result.session, id)) }),
  }))]);
  const owned = store.get(outcome.id);
  if (owned.kind !== 'evaluation') throw new Error('Expected retained evaluation');
  // Module findings enter the common contribution model once, when first established.
  contributeModuleFindings(store, owned);
  contributeNativeFindings(store, owned.session, expanded.flatMap(outcome => outcome.claims));
  if (expanded.length) assessNativeEvaluations(store, owned.session,
    store.evaluations(owned.session).filter(pass => pass.basis === owned.id));
  if (complete || retryBasis !== undefined) {
    let cache = retained.get(store);
    if (!cache) { cache = new Map(); retained.set(store, cache); }
    cache.set(key, owned);
  }
  attribute(owned, 'established');
  return owned;

  function attribute(outcome: EvaluationRecord, disposition: 'established' | 'reused') {
    if (!work) return;
    work.record('module-evaluation', disposition, { records: [outcome.id], state: workState(outcome) });
    recordExpansionWork(work, 'module-expansion-evaluation', store.evaluations(outcome.session)
      .filter(expansion => expansion.basis === outcome.id)
      .map(expansion => ({ requirement: expansion.requirement, disposition, records: [expansion.id], state: expansion })));
  }
}
