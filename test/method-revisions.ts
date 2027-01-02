import { assess } from './assessment-helpers.js';
import type { AssociationAddress } from '../src/lib/contributions/model.js';
import type { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { MaintenanceDelegation } from '../src/lib/contributions/method-authority.js';
import type { ProductionHandle } from '../src/lib/contributions/production.js';
import type { ProgramRecordStore, RecordId, SessionId } from '../src/lib/records.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';

import { contributionOperations } from '../src/lib/contributions/operations.js';
export const fixtureOperations = { ...contributionOperations,
  observe: { ...contributionOperations.examination!, id: 'observe', subject: 'project' as const },
  summarize: { ...contributionOperations.functionality!, id: 'summarize' },
};
export const revisionPolicy: MaintenanceDelegation = handle => delegations.get(handle);
export const controlledHost = (store: ProgramRecordStore, session: SessionId) =>
  sessionLedger(store, session, fixtureOperations, undefined, revisionPolicy);
const delegations = new WeakMap<ProductionHandle, NonNullable<ReturnType<MaintenanceDelegation>>>();
export function delegatedRevision(ledger: ContributionLedger, entry: AssociationAddress) {
  return revision(ledger, [entry]);
}

export const maintainedHost = (store: ProgramRecordStore, session: SessionId) =>
  sessionLedger(store, session, { trial: {
    id: 'trial', method: 'test/trial@1', audience: 'human-facing', domain: 'architecture', subject: 'project',
    objective: 'Controlled architecture trial', maintenance: { answers: 'required', dynamic: true },
  } }, undefined, revisionPolicy);
export const policy = { mechanism: 'mechanical' as const, method: 'test/delegated-organizer@1', agent: null };
export const organizing = { status: 'organizing-policy' as const, limitations: ['Controlled revision on the original finding basis.'] };

export function revision(ledger: ContributionLedger, uses: readonly AssociationAddress[], id?: RecordId) {
  const definition = ledger.entryAttribute(uses[0]!);
  if (definition.origin.kind !== 'predefined' || !definition.origin.policy) throw new Error('Expected method binding');
  const handle = ledger.begin({ producer: { ...policy, method: definition.origin.policy }, ...(id ? { id } : {}) });
  delegations.set(handle, { inquiry: definition.maintainer, entries: uses.map(address => ledger.association(address).declaration) });
  return handle;
}

export function withdrawFinding(ledger: ContributionLedger, entry: AssociationAddress) {
  const production = delegatedRevision(ledger, entry);
  const investigrams = [{ key: 'withdraw', qualification: organizing, declarations: [{ key: 'change', operation: 'withdraw' as const,
    displaces: [entry], grounds: { text: 'The earlier finding needs correction.' } }] }];
  const assessment = assess(production, investigrams, 'Withdraw this finding and confirm unaffected judgments.');
  const result = ledger.accept([{ production, contribution: { investigrams, assessment } }]);
  return { investigram: result.productions[0]!.investigrams.withdraw!, declaration: 'change' };
}
