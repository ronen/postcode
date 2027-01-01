import type { AssociationAddress, AssociationDeclaration } from '../src/lib/contributions/model.js';
import type { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { MaintenanceDelegation } from '../src/lib/contributions/method-authority.js';
import type { ProductionHandle } from '../src/lib/contributions/production.js';
import type { ProgramRecordStore, RecordId, SessionId } from '../src/lib/records.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';

const grants = new WeakMap<ProductionHandle, AssociationDeclaration[]>();
export const revisionPolicy = (handle: ProductionHandle) => grants.get(handle) ?? [];
export const controlledHost = (store: ProgramRecordStore, session: SessionId) =>
  sessionLedger(store, session, undefined, undefined, revisionPolicy);
const delegations = new WeakMap<ProductionHandle, NonNullable<ReturnType<MaintenanceDelegation>>>();
export function delegatedRevision(ledger: ContributionLedger, entry: AssociationAddress) {
  const definition = ledger.entryAttribute(entry);
  if (!definition.maintainer || definition.origin.kind !== 'predefined' || !definition.origin.policy) throw new Error('Expected method binding');
  const handle = ledger.begin({ producer: { mechanism: 'mechanical', method: definition.origin.policy, agent: null } });
  delegations.set(handle, { inquiry: definition.maintainer, entries: [ledger.association(entry).declaration] });
  return handle;
}

export const maintainedHost = (store: ProgramRecordStore, session: SessionId) =>
  sessionLedger(store, session, { trial: {
    id: 'trial', method: 'test/trial@1', audience: 'human-facing', domain: 'architecture', subject: 'project',
    objective: 'Controlled architecture trial', maintenance: { answers: 'required', dynamic: true },
  } }, undefined, revisionPolicy, handle => delegations.get(handle));
export const policy = { mechanism: 'mechanical' as const, method: 'test/delegated-organizer@1', agent: null };
export const organizing = { status: 'organizing-policy' as const, limitations: ['Controlled revision on the original finding basis.'] };

export function revision(ledger: ContributionLedger, uses: readonly AssociationAddress[], id?: RecordId) {
  const handle = ledger.begin({ producer: policy, ...(id ? { id } : {}) });
  grants.set(handle, uses.map(address => ledger.association(address).declaration));
  return handle;
}
