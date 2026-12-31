import { providerSchema } from './attributes.js';
import { nativePasses, ownsNativeFinding } from './native.js';
import type { MaintenanceDelegation, MethodPass, RevisionPolicy } from './method-authority.js';
import { providerPublisher, validateFinding } from './method-authority.js';
import type { AssociationEntry, LedgerOptions } from './ledger.js';
import { operationContracts, resultContract } from './operations.js';
import type { ContributionOperationCatalog } from './operations.js';
import { bookContentContracts, maintainedBookContent } from './book-content.js';
import { organizingContent } from './book-organizing.js';
import { bookAccountContent } from './book-accounts.js';
import { authorizesNativeIdentity, nativeIdentity, nativeRecordCandidate, nativeRecordEntity, programProviderIdentityAuthority } from './native-identity.js';
import { entityRecord } from './subjects.js';
import { canonical, identityReference, methods, recordId } from '../identity.js';
import type { ClaimContextRecord, EvaluationRecord, ExportClaim, ModuleClaim, ModuleRecord, ProgramRecordStore, RecordId, SessionId } from '../records.js';
import { ContentCatalog, identificationContract, proseContract, record, text } from './catalog.js';
import type { ContentTypeContract, IdentifyingName } from './catalog.js';
import { ContributionLedger } from './ledger.js';
import { InvalidContribution } from './model.js';
import { nativeFindingContract } from './native-contract.js';
import { stateModelContract, statelessnessContract } from './state-model.js';
import type { AssociationDeclaration, EntityId, NativeIdentity, SubmittedInvestigram } from './model.js';

const identificationType = 'module-identification', exportsType = 'module-exports';

// Typed references must resolve even when an interpretation uses a dynamic
// attribute and no provider organizing policy is involved.
function claimReference(store: ProgramRecordStore, session: SessionId, type: 'module' | 'export', value: unknown): RecordId {
  const id = text(value, type + ' claim reference') as RecordId, claim = store.lookup(id);
  if (claim?.session !== session || claim.kind !== 'claim' || claim.information.type !== type) {
    throw new InvalidContribution('Expected a retained ' + type + ' claim in this Session.');
  }
  return id;
}

/**
 * The module discovery method's identifying finding for one module: its name where the
 * language establishes one, and its generated navigation handle. The retained module claim
 * record remains the finding's full statement; this item identifies and references it.
 */
const moduleIdentificationContract = (store: ProgramRecordStore, session: SessionId): ContentTypeContract => ({
  type: identificationType, method: 'postcode/content-module-identification@2',
  meaning: 'A module as identified by module discovery: its established name, or honest anonymity, and its generated handle.',
  accept(body) {
    const value = record(body, ['claim', 'name', 'handle', 'handleProvenance'], 'module identification');
    if (value.name !== null && typeof value.name !== 'string') throw new InvalidContribution('Expected a module name or explicit anonymity.');
    return { body: { claim: claimReference(store, session, 'module', value.claim), name: value.name, handle: text(value.handle, 'module handle'),
      handleProvenance: text(value.handleProvenance, 'handle provenance') }, entities: [], content: [], components: [] };
  },
  identifying(body) {
    const value = body as { name: string | null; handle: string };
    const names: IdentifyingName[] = value.name === null ? [] : [{ text: value.name, origin: 'system-under-study' }];
    return value.handle === value.name ? names : [...names, { text: value.handle, origin: 'generated-handle' }];
  },
});

const publisher = providerPublisher();
type ResolveContract = NonNullable<LedgerOptions['resultContract']>;
const ledgers = new WeakMap<ProgramRecordStore, Map<SessionId, { ledger: ContributionLedger; resolveContract: ResolveContract }>>();
/**
 * The contribution ledger of a Session, paired with its program record store. Both are
 * released together when the Session's retained state is released; neither outlives the other.
 */
export function sessionLedger(store: ProgramRecordStore, session: SessionId, operations?: ContributionOperationCatalog, resolveContract?: ResolveContract, revisions?: RevisionPolicy, delegate?: MaintenanceDelegation): ContributionLedger {
  let bySession = ledgers.get(store);
  if (!bySession) { bySession = new Map(); ledgers.set(store, bySession); }
  let entry = bySession.get(session);
  if (!entry) {
    const resolver = resolveContract ?? resultContract;
    const bookContent = operations && Object.values(operations).some(operation => operation.maintenance)
      ? maintainedBookContent : bookContentContracts;
    const ledger = new ContributionLedger({ session, methods: {
      schema: entity => entity.native && entity.modality === 'implemented'
        && nativeRecordCandidate(store, session, entity.native.key)?.kind === entity.entityKind ? providerSchema(entity) : [],
      validate: use => validateFinding(store, use),
      owns: (handle, raw) => publisher.owns(handle, raw) || ownsNativeFinding(handle, raw),
      mayDisplace: publisher.mayDisplace,
      passes: handle => publisher.passes(handle) ?? nativePasses(handle) ?? [],
      ...(delegate ? { delegate } : {}),
      ...(revisions ? { revisions } : {}),
    }, resultContract: resolver, investigations: operations ? operationContracts(operations) : {}, capture: value => store.capture(value), catalog: new ContentCatalog([proseContract, identificationContract, moduleIdentificationContract(store, session), moduleExportsContract(store, session), nativeFindingContract(store, session), stateModelContract, statelessnessContract, ...bookContent, ...bookAccountContent, ...organizingContent]),
      authorizesNativeIdentity: (authority, native) => authorizesNativeIdentity(store, session, authority, native),
      resolvesRecord: id => store.lookup(id)?.session === session,
      qualifiesContext: (id, producer) => { const context = store.lookup(id); return context?.kind === 'claim-context' && context.session === session && context.method === producer.method; } });
    entry = { ledger, resolveContract: resolver };
    bySession.set(session, entry);
  }
  if (resolveContract && resolveContract !== entry.resolveContract) throw new Error('Session result contract resolver was already captured');
  const { ledger } = entry;
  if (operations && canonical(ledger.investigations) !== canonical(operationContracts(operations))) {
    throw new Error('Session contribution catalog was already captured with different investigation declarations');
  }
  return ledger;
}

/** The native identity of a discovered module: the discovery method's own module identity, within the configured project. */
export function moduleNativeIdentity(module: ModuleRecord): NativeIdentity {
  return nativeIdentity(module);
}
/** The one common Entity of a module record, once its identification has been contributed. Host identity bookkeeping; no exposure. */
export function moduleEntity(store: ProgramRecordStore, module: RecordId): EntityId | undefined {
  const value = store.lookup(module);
  return value?.kind === 'module' ? nativeRecordEntity(sessionLedger(store, value.session), value) : undefined;
}
/** The module record a common Entity was mapped from, if it is a discovered module. */
export function entityModule(store: ProgramRecordStore, session: SessionId, entity: EntityId): RecordId | undefined {
  const id = entityRecord(store, sessionLedger(store, session), entity);
  return id && store.get(id).kind === 'module' ? id : undefined;
}

/** The export method's finding for one module under one evaluation state: its export claims, or an explicit non-established surface. */
const moduleExportsContract = (store: ProgramRecordStore, session: SessionId): ContentTypeContract => ({
  type: exportsType, method: 'postcode/content-module-exports@2',
  meaning: 'The effective exports established for a module by the export method, with the evaluation state that says whether the listing is complete. An empty listing establishes no exports only when materialization is full.',
  accept(body) {
    const value = record(body, ['exports', 'applicability', 'availability', 'execution', 'materialization', 'reason'], 'module exports');
    if (!Array.isArray(value.exports) || (value.reason !== null && typeof value.reason !== 'string')) throw new InvalidContribution('Expected export claim references and an evaluation reason.');
    return { body: { exports: value.exports.map(item => claimReference(store, session, 'export', item)), applicability: text(value.applicability, 'applicability'),
      availability: text(value.availability, 'availability'), execution: text(value.execution, 'execution'), materialization: text(value.materialization, 'materialization'),
      reason: value.reason }, entities: [], content: [], components: [] };
  },
});

interface Finding {
  readonly module: ModuleRecord;
  readonly method: string;
  readonly providerKey: string;
  readonly policyKey: string;
  readonly policyMethod: string;
  readonly policyStatement: string;
  readonly outcome: EvaluationRecord;
  readonly attribute: 'name' | 'exports';
  readonly item: { readonly key: string; readonly type: string; readonly body: unknown; readonly evidence: readonly RecordId[];
    readonly qualification: { readonly status: 'mechanically-derived'; readonly scope: string | null; readonly guarantee: string | null; readonly limitations: readonly string[]; readonly contexts: readonly RecordId[] } };
}

/**
 * Retain every finding on its own basis. A failed or skipped export pass
 * cannot establish a use. A full surface can complete a partial one from
 * the same method if it accounts for every earlier claim. Other changes
 * require a separate revision decision, even if they arrive later.
 */
function organizingUse(ledger: ContributionLedger, finding: Finding): 'add' | AssociationEntry | null {
  if (!ledger.maintained) return 'add';
  const { outcome, module, attribute } = finding;
  if (outcome.execution !== 'completed' || outcome.availability !== 'available'
    || outcome.applicability !== 'applicable' || outcome.materialization === 'none') return null;
  const entity = nativeRecordEntity(ledger, module);
  const current = entity && ledger.entries(entity, attribute)[0];
  if (!current) {
    // An assessed empty concern is a judgment in its own right. A different
    // evaluation alone cannot establish that withdrawal grounds were met.
    const inquiry = entity && ledger.attribute(entity, attribute).maintainer;
    return inquiry && ledger.assessment(inquiry) ? null : 'add';
  }
  if (attribute !== 'exports' || outcome.materialization !== 'full') return null;
  const member = current.declaration.members[0];
  if (member?.kind !== 'item') return null;
  const prior = ledger.item(member.item);
  if (prior.type !== exportsType || prior.qualification?.method !== finding.method
    || (prior.body as { materialization: string }).materialization !== 'partial') return null;
  const claims = new Set(finding.item.evidence);
  return prior.evidence.every(id => claims.has(id)) ? current : null;
}

/**
 * Accept provider findings not yet established, with any eligible organizing uses.
 * A finding and the policy that uses it are separately attributed productions in one atomic pool.
 * Both contributions are identified by their provider key, never by which evaluation arrived first.
 */
function contribute(store: ProgramRecordStore, session: SessionId, purpose: string, findings: readonly Finding[], basis: RecordId): void {
  const ledger = sessionLedger(store, session);
  const pending = findings.filter(item => !ledger.established(item.providerKey));
  if (!pending.length) return;
  const reference = (id: RecordId) => identityReference(session, id)!;
  // A provider reports one method per requirement and Session; group defensively so each finding keeps its own method.
  for (const method of [...new Set(pending.map(item => item.method))]) {
    const items = pending.filter(item => item.method === method), policyMethod = items[0]!.policyMethod;
    const production = (producer: string) => recordId(session, 'production', [producer, purpose, method, reference(basis)]);
    const finder = ledger.begin({ nativeIdentityAuthority: programProviderIdentityAuthority, producer: { mechanism: 'mechanical', method, agent: null }, id: production(method) });
    finder.supplied(items.flatMap(item => [...item.item.evidence, ...item.item.qualification.contexts]));
    const entity = (module: ModuleRecord) => `module ${reference(module.id)}`;
    const assessments: MethodPass[] = [], replaces: AssociationDeclaration[] = [], uses: SubmittedInvestigram[] = [];
    for (const item of items) {
      const use = organizingUse(ledger, item);
      if (!use) continue;
      if (ledger.maintained) assessments.push({ subject: { owner: item.policyKey }, evaluation: item.outcome.id,
        scope: item.attribute === 'exports' ? 'Effective exports of this module on the selected expansion' : 'Identification of this module on the discovery pass',
        limitations: item.item.qualification.limitations });
      if (use !== 'add') replaces.push(use.declaration);
      const change = use === 'add' ? { operation: 'add' as const } : { operation: 'supersede' as const,
        displaces: [use.address], grounds: { text: 'The completed export surface includes every claim of the partial finding.' } };
      uses.push({ key: item.policyKey, providerKey: item.policyKey,
        qualification: { status: 'organizing-policy', limitations: [item.policyStatement] },
        declarations: [{ key: 'use', ...change, target: { kind: 'entity', entity: { local: entity(item.module) }, attribute: item.attribute },
          members: [{ kind: 'item', item: { investigram: { local: item.providerKey }, item: item.item.key } }] }] });
    }
    const policy = uses.length ? ledger.begin({ producer: { mechanism: 'mechanical', method: policyMethod, agent: null }, id: production(policyMethod) }) : null;
    publisher.publish(ledger, [
      { production: finder, contribution: { investigrams: items.map((item): SubmittedInvestigram => ({ key: item.providerKey, providerKey: item.providerKey,
        entities: [{ key: entity(item.module), entityKind: 'module', native: moduleNativeIdentity(item.module) }],
        items: [{ ...item.item, referents: [{ local: entity(item.module) }] }] })) } },
      ...(policy ? [{ production: policy, replaces, assessments, contribution: { investigrams: uses } }] : []),
    ]);
  }
}

/** Identity includes the method and applicable qualification even for an empty
 * surface. A repeated evaluation attempt alone does not change the finding. */
function exportBasis(store: ProgramRecordStore, module: RecordId, outcome: EvaluationRecord) {
  const reference = (id: RecordId) => identityReference(outcome.session, id)!;
  const claims = (outcome.claims ?? []).map(id => store.get(id)).filter((claim): claim is ExportClaim =>
    claim.kind === 'claim' && claim.information.type === 'export' && claim.subject === module);
  const contexts = outcome.contexts.map(id => store.get(id)).filter((context): context is ClaimContextRecord =>
    context.kind === 'claim-context' && (context.scope === module || context.scope === 'configured-project'));
  const method = claims[0]?.method ?? contexts[0]?.method ?? methods.expansions;
  const own = contexts.filter(context => context.method === method);
  const basis = [method, own.map(context => reference(context.id)), claims.map(claim => reference(claim.id)),
    outcome.applicability, outcome.availability, outcome.execution, outcome.materialization, outcome.reason];
  return { method, claims, own, key: `module-exports ${reference(module)} ${canonical(basis)}` };
}

export function moduleExportsKey(store: ProgramRecordStore, module: RecordId, outcome: EvaluationRecord): string {
  return exportBasis(store, module, outcome).key;
}

/**
 * Contribute the findings of a newly recorded module evaluation: each module's identifying
 * finding, and each module's export finding for every export expansion outcome it carries.
 * Each finding is contributed once. An equivalent recomputation recognizes the established
 * contribution and adds nothing, so a withdrawn use is never silently renewed. The provider
 * analysed source independently; mapping its native identities onto common Entities delivers nothing.
 */
export function contributeModuleFindings(store: ProgramRecordStore, submitted: EvaluationRecord): void {
  const evaluation = store.lookup(submitted.id);
  if (evaluation?.kind !== 'evaluation' || evaluation.requirement !== 'modules'
    || (submitted !== evaluation && canonical(submitted) !== canonical(evaluation))) throw new Error('Expected a retained module evaluation');
  const session = evaluation.session;
  const reference = (id: RecordId) => identityReference(session, id)!;
  const moduleRecord = (id: RecordId) => { const module = store.get(id); if (module.kind !== 'module') throw new Error('Expected module record'); return module; };
  contribute(store, session, 'module-identification', evaluation.modules.map((id): Finding => {
    const module = moduleRecord(id), claim = store.get(module.claim) as ModuleClaim, context = store.get(claim.context) as ClaimContextRecord;
    return { module, outcome: evaluation, method: module.method, providerKey: `module-identification ${reference(claim.id)}`, policyKey: `module-identification-policy ${reference(claim.id)}`,
      policyMethod: methods.moduleIdentificationPolicy, attribute: 'name',
      policyStatement: 'Deterministic wrapper policy: a module discovery finding is used as the identification of the module it was discovered as. This is an organizing use, not a further finding about the module.',
      item: { key: 'identification', type: identificationType, evidence: [claim.id],
        body: { claim: claim.id, name: claim.information.name, handle: claim.information.handle, handleProvenance: claim.information.handleProvenance },
        qualification: { status: context.status, scope: context.scope === 'configured-project' ? context.scope : reference(context.scope),
          guarantee: context.guarantee, limitations: context.limitations, contexts: [context.id] } } };
  }), evaluation.id);
  // Export outcomes are scoped per module; their findings are one provider pass and are accepted together.
  contribute(store, session, 'module-exports', store.evaluations(session).filter(outcome => outcome.basis === evaluation.id && outcome.requirement === 'exports')
    .flatMap(outcome => outcome.modules.map((id): Finding => {
      const module = moduleRecord(id), { method, claims, own, key } = exportBasis(store, id, outcome);
      return { module, method, outcome, providerKey: key, policyKey: `module-exports-policy ${key}`, policyMethod: methods.moduleExportsPolicy, attribute: 'exports',
        policyStatement: 'Deterministic wrapper policy: an export finding is used as information about the exports of the module it was established for. This is an organizing use, not a further finding about the module.',
        item: { key: 'exports', type: exportsType, evidence: claims.map(claim => claim.id),
          body: { exports: claims.map(claim => claim.id), applicability: outcome.applicability, availability: outcome.availability, execution: outcome.execution,
            materialization: outcome.materialization, reason: outcome.reason },
          qualification: { status: 'mechanically-derived', scope: reference(id), guarantee: null,
            limitations: [`Export evaluation: ${outcome.applicability}, ${outcome.availability}, ${outcome.execution}, materialization ${outcome.materialization}${outcome.reason ? `; ${outcome.reason}` : ''}. An empty listing establishes no exports only when materialization is full.`],
            contexts: own.map(context => context.id) } } };
    })), evaluation.id);
}
