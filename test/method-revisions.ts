import type { AssociationAddress, AssociationDeclaration } from '../src/lib/contributions/model.js';
import type { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { ProductionHandle } from '../src/lib/contributions/production.js';
import type { ProgramRecordStore, RecordId, SessionId } from '../src/lib/records.js';
import { sessionLedger } from '../src/lib/contributions/modules.js';

const grants = new WeakMap<ProductionHandle, AssociationDeclaration[]>();
export const revisionPolicy = (handle: ProductionHandle) => grants.get(handle) ?? [];
export const controlledHost = (store: ProgramRecordStore, session: SessionId) =>
  sessionLedger(store, session, undefined, undefined, revisionPolicy);
export const maintainedHost = (store: ProgramRecordStore, session: SessionId) =>
  sessionLedger(store, session, { trial: {
    id: 'trial', method: 'test/trial@1', audience: 'human-facing', domain: 'architecture', subject: 'project',
    objective: 'Controlled architecture trial', maintenance: { answers: 'required', dynamic: true },
  } }, undefined, revisionPolicy);
export const policy = { mechanism: 'mechanical' as const, method: 'test/delegated-organizer@1', agent: null };
export const organizing = { status: 'organizing-policy' as const, limitations: ['Controlled revision on the original finding basis.'] };

export function revision(ledger: ContributionLedger, uses: readonly AssociationAddress[], id?: RecordId) {
  const handle = ledger.begin({ producer: policy, ...(id ? { id } : {}) });
  grants.set(handle, uses.map(address => ledger.association(address).declaration));
  return handle;
}
