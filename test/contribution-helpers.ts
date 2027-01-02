import { produce, type Produce, type ProductionRequest } from '../src/lib/contributions/outcomes.js';
import { assess } from './assessment-helpers.js';
import { revisionPolicy } from './method-revisions.js';
import { providerPublisher } from '../src/lib/contributions/method-authority.js';
import { contributionOperations, operationContracts } from '../src/lib/contributions/operations.js';
import type { InvestigationContract } from '../src/lib/contributions/investigations.js';
import assert from 'node:assert/strict';
import { ContentCatalog, identificationContract, proseContract, record, text } from '../src/lib/contributions/catalog.js';
import type { ContentTypeContract } from '../src/lib/contributions/catalog.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { ResultContract } from '../src/lib/contributions/outcomes.js';
import type { Acceptance } from '../src/lib/contributions/ledger.js';
import { InvalidContribution } from '../src/lib/contributions/model.js';
import type { AssociationAddress, EntityId, InvestigramId, InvocationId, ItemAddress, Producer, QueryResultId, SubmittedContribution,
  SubmittedInvestigram } from '../src/lib/contributions/model.js';
import type { ProductionHandle } from '../src/lib/contributions/production.js';
import type { RecordId, SessionId } from '../src/lib/records.js';

/** Controlled producers exercise the mechanism; they establish nothing about the truth of an interpretation. */
export const session = 'session:11111111-1111-4111-8111-111111111111' as SessionId;
export const evidenceRecord = `${session}:source-evidence:${'e'.repeat(64)}` as RecordId;
/** Stands for a provider Claim-context record of the controlled mechanical method. */
export const contextRecord = `${session}:claim-context:${'c'.repeat(64)}` as RecordId;

/** A controlled structured type standing in for a specialized form: a list of named entries, possibly established empty. */
export const tableContract: ContentTypeContract = {
  type: 'test-table', method: 'test/content-table@1', meaning: 'Controlled structured content with locally addressable rows.',
  accept(body, resolve) {
    const value = record(body, ['rows', 'about'], 'table');
    if (!Array.isArray(value.rows)) throw new InvalidContribution('Expected rows.');
    const rows = value.rows.map(row => text(row, 'row'));
    const about = value.about === undefined ? [] : [resolve.entity(value.about)];
    return { body: { rows, about: about[0] ?? null }, entities: about, content: [], components: rows };
  },
};

export const fixtureIdentityAuthority = Symbol('Controlled fixture provider');
export const publisher = providerPublisher();
export const maintenance = { answers: 'may-be-empty', dynamic: true } as const;
export const observation = { id: 'observe', audience: 'human-facing', domain: 'architecture', subjects: ['scope'],
  cardinality: 'one', parameters: {}, resultContracts: [null], maintenance } as const;
export function fixtureInvestigations(resultContract?: ResultContract): Record<string, InvestigationContract> {
  const contracts = operationContracts(contributionOperations);
  const summarize: InvestigationContract = { ...observation, id: 'summarize', subjects: ['entity'], cardinality: 'unordered-nonempty',
    resultContracts: [null, 'state-diagram', ...(resultContract ? [resultContract.id] : [])] };
  return { ...contracts, observe: observation, independent: { ...observation, id: 'independent', parameters: { question: { meaning: 'Independent question' } } }, summarize, examine: { ...contracts.examination!, id: 'examine', resultContracts: [null, 'state-diagram'] } };
}
export function independent(ledger: ContributionLedger, question: string) {
  return ledger.invoke({ operation: 'independent', subjects: [{ role: null, subject: { kind: 'scope', scope: 'configured-project' } }],
    parameters: { question }, context: [], resultContract: null }).invocation.id;
}
export function observe(ledger: ContributionLedger) {
  return ledger.invoke({ operation: 'observe', subjects: [{ role: null, subject: { kind: 'scope', scope: 'configured-project' } }],
    parameters: {}, context: [], resultContract: null }).invocation.id;
}
export const fixtureMethods = {
  methods: { delegate: revisionPolicy, owns: publisher.owns, passes: (handle: ProductionHandle) => publisher.passes(handle) ?? [],
    schema: (entity: import('../src/lib/contributions/model.js').Entity) => entity.native ? [{
      key: 'name', type: 'concern' as const, label: 'name', meaning: 'Identifying description',
      data: { kind: 'item' as const, type: 'identification' }, policy: mechanical().method,
    }] : [],
    validate(use: import('../src/lib/contributions/method-authority.js').MethodUse) { assert.equal(use.item.type, 'identification'); } },
};
export function createLedger(resultContract?: ResultContract, methods: NonNullable<import('../src/lib/contributions/ledger.js').LedgerOptions['methods']> = fixtureMethods.methods): ContributionLedger {
  return new ContributionLedger({ session, methods, investigations: fixtureInvestigations(resultContract), resultContract: id => resultContract?.id === id ? resultContract : undefined, authorizesNativeIdentity: (authority, native) => authority === fixtureIdentityAuthority && native.provider === 'typescript' && native.rule === 'source-file' && ['project-1', 'project-2'].includes(native.scope), catalog: new ContentCatalog([proseContract, identificationContract, tableContract]),
    resolvesRecord: id => id === evidenceRecord || id === contextRecord });
}
export const mechanical = (method = 'test/module-discovery@1'): Producer => ({ mechanism: 'mechanical', method, agent: null });
export const agentic = (model = 'scripted-a', method = 'test/investigation@1'): Producer => ({ mechanism: 'agentic', method, agent: { model } });
export const caveat = { limitations: ['Controlled interpretation; not mechanically established.'] };
export const derived = { status: 'mechanically-derived' as const, guarantee: 'Controlled mechanical finding over the fixture scope.' };

export interface Submitted {
  readonly acceptance: Acceptance;
  readonly handle: ProductionHandle;
  readonly investigram: (key: string) => InvestigramId;
  readonly entity: (key: string) => EntityId;
  readonly item: (investigram: string, item: string) => ItemAddress;
  readonly use: (investigram: string, declaration: string) => AssociationAddress;
}
/** One producing execution: optional acquisitions, then one submitted contribution. */
export function submit(ledger: ContributionLedger, producer: Producer, investigrams: readonly SubmittedInvestigram[] | ((handle: ProductionHandle) => readonly SubmittedInvestigram[]),
  options: { readonly invocation?: InvocationId; readonly report?: SubmittedContribution['report']; readonly nativeIdentityAuthority?: unknown } = {}): Submitted {
  const answer = typeof investigrams === 'function' ? undefined : investigrams.flatMap(o => o.declarations ?? [])
    .find(d => d.operation !== 'withdraw' && d.target.kind === 'result');
  const result = answer && answer.operation !== 'withdraw' && answer.target.kind === 'result' ? answer.target.result : undefined;
  const handle = ledger.begin({ producer, invocation: options.invocation ?? (producer.mechanism === 'agentic'
    ? result && typeof result === 'string' ? ledger.result(result).origin : observe(ledger) : null), nativeIdentityAuthority: options.nativeIdentityAuthority });
  try {
    const owners = typeof investigrams === 'function' ? investigrams(handle) : investigrams;
    const contribution: SubmittedContribution = { investigrams: owners,
      ...(handle.invocation ? { assessment: assess(handle, owners, 'Controlled fixture assessment') } : {}),
      ...(options.report ? { report: options.report } : {}) };
    return submitted(ledger.accept([{ production: handle, contribution }]), handle);
  } finally {
    if (!handle.closed) handle.close();
  }
}
export function produceAssessment(ledger: ContributionLedger, request: ProductionRequest, script: Produce) {
  return produce(ledger, request, async (handle, repair) => {
    const work = await script(handle, repair) as SubmittedContribution | undefined;
    if (!work || !handle.invocation || !Array.isArray(work.investigrams)) return work;
    return { ...work, assessment: assess(handle, work.investigrams, 'Controlled assessment of the submitted material') };
  });
}
export function submitted(acceptance: Acceptance, handle: ProductionHandle): Submitted {
  const production = acceptance.productions.find(item => item.production === handle.id);
  assert.ok(production);
  const investigram = (key: string) => production.investigrams[key] ?? assert.fail(`Unknown investigram key ${key}`);
  return { acceptance, handle, investigram, entity: key => production.entities[key] ?? assert.fail(`Unknown entity key ${key}`),
    item: (owner, item) => ({ investigram: investigram(owner), item }), use: (owner, declaration) => ({ investigram: investigram(owner), declaration }) };
}

/** Mechanical discovery of one module Entity with its identifying finding. */
export function discoverModule(ledger: ContributionLedger, name = 'breaker.ts', scope = 'project-1'): Submitted {
  const handle = ledger.begin({ producer: mechanical(), nativeIdentityAuthority: fixtureIdentityAuthority });
  const providerKey = `discovery ${scope} ${name}`;
  const owner: SubmittedInvestigram = { key: 'discovery', providerKey, qualification: derived,
    entities: [{ key: 'module', entityKind: 'module', native: { provider: 'typescript', rule: 'source-file', scope, key: name } }],
    items: [{ key: 'name', type: 'identification', body: { name, nameOrigin: 'system-under-study', designation: `Source module ${name}` } }],
    declarations: [{ key: 'identify', operation: 'add', target: { kind: 'entity', entity: { local: 'module' }, attribute: 'name' },
      members: [{ kind: 'item', item: { investigram: { local: 'discovery' }, item: 'name' } }] }] };
  return submitted(publisher.publish(ledger, [{ production: handle, contribution: { investigrams: [owner] },
    assessments: [{ subject: { owner: providerKey }, evaluation: contextRecord, scope, limitations: [] }] }]), handle);
}

export function summaryInvocation(ledger: ContributionLedger, subject: EntityId, resultContract: string | null = null, fresh = false) {
  return ledger.invoke({ operation: 'summarize', subjects: [{ role: null, subject: { kind: 'entity', entity: subject } }], parameters: {}, context: [], resultContract }, { fresh });
}

/** An agentic account of admission behavior, associated with the module and designated for a summary result. */
export function explainAdmission(ledger: ContributionLedger, module: EntityId, result: QueryResultId, invocation: InvocationId,
  options: { readonly key?: string; readonly prepare?: (handle: ProductionHandle) => void; readonly model?: string } = {}): Submitted {
  const key = options.key ?? 'summary';
  return submit(ledger, agentic(options.model), handle => {
    // Deliberately acquire naming information in this controlled producer.
    // Real dialog startup and catalogue sensitivity are exercised separately.
    for (const name of ledger.identifications(module)) handle.association(name.address, { content: true });
    options.prepare?.(handle);
    return [{ key, qualification: caveat, referents: [module],
      items: [{ key: 'admission', type: 'prose', body: { text: 'An admitted request starts work immediately.' } }],
      attributes: [{ key: 'admission', entity: module, type: 'collection', label: 'Admission', meaning: 'Independent observations about admission' }],
      declarations: [
        { key: 'admission', operation: 'add', target: { kind: 'entity', entity: module, attribute: { local: 'admission' } },
          members: [{ kind: 'item', item: { investigram: { local: key }, item: 'admission' } }] },
        { key: 'answer', operation: 'add', target: { kind: 'result', result },
          members: [{ kind: 'association', association: { investigram: { local: key }, declaration: 'admission' } }] },
      ] }];
  }, { invocation });
}

export function snapshot(ledger: ContributionLedger): string {
  return JSON.stringify([ledger.position, ledger.entities(), ledger.investigrams(), ledger.productions()]);
}
/** A structurally invalid pool is rejected with nothing retained and the production still open for repair. */
export function rejects(ledger: ContributionLedger, producer: Producer, investigrams: readonly unknown[], message: RegExp,
  prepare?: (handle: ProductionHandle) => void): void {
  const invocation = producer.mechanism === 'agentic' ? observe(ledger) : null;
  const before = snapshot(ledger), handle = ledger.begin({ producer, invocation });
  prepare?.(handle);
  assert.throws(() => ledger.accept([{ production: handle, contribution: { investigrams } }]),
    (error: unknown) => error instanceof InvalidContribution && message.test(error.message));
  assert.equal(snapshot(ledger), before);
  assert.equal(handle.closed, false);
}
