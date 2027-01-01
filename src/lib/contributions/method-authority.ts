import { canonical } from '../identity.js';
import type { ProgramRecordStore, RecordId } from '../records.js';
import { nativeRecordCandidate } from './native-identity.js';
import { UnauthorizedContribution } from './model.js';
import type { QueryResultId, AssociationDeclaration, ContentItem, Entity, Investigram, Producer, SubmittedInvestigram } from './model.js';
import type { Attribute } from './attributes.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';

/** A shared pass covers only these subjects. An owner key identifies a new
 * local subject through its validated declaration. Empty results use the binding. */
export interface MethodPass {
  readonly subject: { readonly owner: string } | { readonly inquiry: QueryResultId };
  readonly evaluation: RecordId;
  readonly scope: string;
  readonly limitations: readonly string[];
}

/** A controlled policy can act for one existing maintainer on an exact
 * selection. This delegates no authority to publish outside its assessment. */
export type MaintenanceDelegation = (handle: ProductionHandle) =>
  { readonly inquiry: QueryResultId; readonly entries: readonly AssociationDeclaration[] } | undefined;

/** Only host adapters construct batches. Bind the actual submitted objects to their
 * own handles for this synchronous acceptance, without putting a credential on the wire. */
export function providerPublisher() {
  const batches = new WeakMap<ProductionHandle, Set<object>>();
  const passes = new WeakMap<ProductionHandle, readonly MethodPass[]>();
  const replacements = new WeakMap<ProductionHandle, ReadonlySet<AssociationDeclaration>>();
  return {
    publish(ledger: ContributionLedger, submissions: readonly {
      production: ProductionHandle; contribution: { investigrams: readonly SubmittedInvestigram[] };
      assessments?: readonly MethodPass[];
      replaces?: readonly AssociationDeclaration[];
    }[]) {
      for (const { production, contribution, replaces, assessments } of submissions) {
        batches.set(production, new Set(contribution.investigrams));
        if (assessments) passes.set(production, assessments);
        if (replaces) replacements.set(production, new Set(replaces));
      }
      try { return ledger.accept(submissions); }
      finally {
        for (const { production } of submissions) {
          batches.delete(production);
          passes.delete(production);
          replacements.delete(production);
        }
      }
    },
    passes(handle: ProductionHandle) { return passes.get(handle); },
    mayDisplace(handle: ProductionHandle, entry: AssociationDeclaration) {
      return handle.producer.mechanism === 'mechanical' && replacements.get(handle)?.has(entry) === true;
    },
    owns(handle: ProductionHandle, raw: object): boolean {
      return handle.producer.mechanism === 'mechanical' && batches.get(handle)?.has(raw) === true;
    },
  };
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
    const policyMatches = value.kind === 'dependency-coverage' ? owner.providerKey.startsWith('coverage ') && value.method === finder.method
      : owner.providerKey === 'use ' + finding.providerKey;
    if (subject !== source.id || !policyMatches
      || attribute.key !== (family === 'symbol' || family === 'group' ? 'name' : family)
      || !('context' in value) || item.qualification.contexts[0] !== value.context) deny();
  }
}

/** Host policy grants a producer only exact prior entries. Reuse preserves the
 * selected method finding, subject and basis. The default host grants none. */
export type RevisionPolicy = (handle: ProductionHandle) => readonly AssociationDeclaration[];
export function permitsRevision(policy: RevisionPolicy | undefined, handle: ProductionHandle,
  entry: AssociationDeclaration, displacement: boolean): boolean {
  if (!policy || handle.producer.mechanism !== 'mechanical') return false;
  return policy(handle).some(old => displacement ? old === entry :
    canonical(old.target) === canonical(entry.target) && canonical(old.members) === canonical(entry.members));
}
