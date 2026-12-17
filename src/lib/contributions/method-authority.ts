import { canonical, methods } from '../identity.js';
import type { ProgramRecordStore } from '../records.js';
import { nativeRecordCandidate } from './native-identity.js';
import { UnauthorizedContribution } from './model.js';
import type { AssociationDeclaration, ContentItem, Entity, Investigram, Producer, SubmittedInvestigram } from './model.js';
import type { Attribute } from './attributes.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';

/** Only host adapters construct batches. Bind the actual submitted objects to their
 * own handles for this synchronous acceptance, without putting a credential on the wire. */
const batches = new WeakMap<ProductionHandle, Set<object>>();
export function publishFindings(ledger: ContributionLedger, submissions: readonly {
  production: ProductionHandle; contribution: { investigrams: readonly SubmittedInvestigram[] };
}[]) {
  for (const { production, contribution } of submissions) batches.set(production, new Set(contribution.investigrams));
  try { return ledger.accept(submissions); }
  finally { for (const { production } of submissions) batches.delete(production); }
}

export function providerOwner(handle: ProductionHandle, raw: object): boolean {
  return handle.producer.mechanism === 'mechanical' && batches.get(handle)?.has(raw) === true;
}

export interface MethodUse {
  readonly attribute: Attribute;
  readonly entity: Entity;
  readonly entry: AssociationDeclaration;
  readonly owner: Investigram;
  readonly finding: Investigram;
  readonly item: ContentItem;
  readonly finder: Producer;
}

/** A provider policy is delegated only for the exact finding family and native subject.
 * The module adapter builds the aggregate from the selected expansion on its evaluation
 * basis. Its provider key includes the ordered claim IDs and full evaluation state. */
export function validateFinding(store: ProgramRecordStore, use: MethodUse): void {
  const { attribute, entity, item, finder, finding, owner } = use;
  const source = entity.native && nativeRecordCandidate(store, entity.session, entity.native.key);
  const deny = (): never => { throw new UnauthorizedContribution('Method finding does not match its designated producer, subject or scope'); };
  if (!source || !finding.providerKey || !owner.providerKey || finder.mechanism !== 'mechanical'
    || !item.referents.includes(entity.id) || item.qualification?.method !== finder.method) return deny();
  if (item.type === 'module-identification') {
    const { claim } = item.body as { claim: string };
    if (source.kind !== 'module' || claim !== source.claim || finder.method !== source.method || attribute.key !== 'name') deny();
  } else if (item.type === 'module-exports') {
    if (source.kind !== 'module' || attribute.key !== 'exports' || owner.providerKey !== 'module-exports-policy ' + finding.providerKey) deny();
    const { exports } = item.body as { exports: typeof source.id[] };
    if (canonical(exports) !== canonical(item.evidence)) deny();
    for (const id of exports) {
      const claim = store.get(id);
      if (claim.kind !== 'claim' || claim.subject !== source.id || claim.information.type !== 'export' || claim.method !== finder.method) deny();
    }
  } else {
    const value = store.get((item.body as { record: typeof source.id }).record);
    const subject = value.kind === 'claim' ? value.subject
      : value.kind === 'dependency-occurrence' || value.kind === 'dependency-coverage' ? value.owner : null;
    const family = value.kind === 'claim' ? value.information.type : value.kind;
    if (subject !== source.id || owner.providerKey !== 'use ' + finding.providerKey
      || attribute.key !== (family === 'symbol' || family === 'group' ? 'name' : family)
      || !('context' in value) || item.qualification.contexts[0] !== value.context) deny();
  }
}

/** Host-only delegation for a policy revisiting specific, previously proven uses.
 * It may reselect the exact finding on the same basis or displace that use.
 * No supported producer requests this capability. */
const revisions = new WeakMap<ProductionHandle, Set<AssociationDeclaration>>();
export function delegateRevision(handle: ProductionHandle, entries: readonly AssociationDeclaration[]) {
  if (handle.producer.mechanism !== 'mechanical' || handle.producer.method !== methods.nativeFindingPolicy) {
    throw new UnauthorizedContribution('Expected the delegated native organizing policy');
  }
  revisions.set(handle, new Set(entries));
}
export function permitsRevision(handle: ProductionHandle, entry: AssociationDeclaration, displacement: boolean): boolean {
  const authorized = revisions.get(handle);
  if (!authorized) return false;
  return displacement ? authorized.has(entry) : [...authorized].some(old =>
    canonical(old.target) === canonical(entry.target) && canonical(old.members) === canonical(entry.members));
}
