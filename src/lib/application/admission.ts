import type { ContributionOperationCatalog } from '../contributions/operations.js';
import type { SemanticRequest } from './requests.js';
import type { CapturedApplicationCatalog } from './catalog.js';

/** Traverse possible work, without resolving a subject or running the prerequisites. */
function needsCeiling(operations: ContributionOperationCatalog, choices: readonly string[]): boolean {
  const pending = new Set(choices);
  for (const id of pending) {
    const operation = operations[id]!;
    if (operation.evaluations?.length) return true;
    for (const prerequisite of operation.possiblePrerequisites ?? []) pending.add(prerequisite);
  }
  return false;
}

export function coveredRequest(request: SemanticRequest, catalog: CapturedApplicationCatalog): boolean {
  const { operations } = catalog;
  if (request.kind === 'book-survey' || request.kind === 'page-situation') return needsCeiling(operations, [request.kind]);
  if (request.kind !== 'lens') return false;
  const requirements = catalog.lenses[request.lens]!.requirements;
  if (requirements.kind === 'contribution') return needsCeiling(operations, [requirements.operation]);
  // The option is unresolved at admission. Only public follow-up bindings can be selected.
  return requirements.kind === 'follow-up' && needsCeiling(operations, Object.values(operations)
    .filter(operation => operation.audience === 'human-facing' && ['module', 'selected-content'].includes(operation.subject))
    .map(operation => operation.id));
}
