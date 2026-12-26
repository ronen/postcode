import type { EvaluationState } from './records.js';

export function completedAvailable(state: Pick<EvaluationState, 'applicability' | 'availability' | 'execution' | 'materialization'>): boolean {
  return state.applicability === 'applicable' && state.availability === 'available' && completedMaterialization(state);
}

/** Execution/materialization only; availability and applicability remain independent. */
export function completedMaterialization(state: Pick<EvaluationState, 'execution' | 'materialization'>): boolean {
  return state.execution === 'completed' && state.materialization === 'full';
}
