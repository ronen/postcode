import { assess, publishAssessments } from './assessment-helpers.js';
import { observe, contextRecord } from './contribution-helpers.js';
import { evaluateDependencies } from '../src/lib/dependencies/evaluate.js';
import { nativeItem } from '../src/lib/contributions/native.js';
import assert from 'node:assert/strict';
import path from 'node:path';
import test from 'node:test';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import { UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { EntityId, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { moduleEntity, sessionLedger } from '../src/lib/contributions/modules.js';
import { programProviderIdentityAuthority } from '../src/lib/contributions/native-identity.js';
import { evaluateModules } from '../src/lib/evaluation.js';
import { methods } from '../src/lib/identity.js';
import { agentic, caveat, createLedger, derived, mechanical, session, snapshot, submit, summaryInvocation } from './contribution-helpers.js';
import { controlledHost, organizing, policy, revision, revisionPolicy } from './method-revisions.js';
import { discover } from './helpers.js';

const local = (local: string) => ({ local });
const use = (entity: EntityId | { local: string }, attribute: string | { local: string }) => ({ kind: 'entity' as const, entity, attribute });
const finding = { key: 'p', type: 'prose', body: { text: 'A probe waits for admission.' } };
const members = [{ kind: 'item' as const, item: { investigram: local('work'), item: 'p' } }];
const grounds = { text: 'The conclusion applies to scheduling only.' };

test('an unnamed Entity has qualified origin, an empty catalogue and exact answer membership across owners', () => {
  const ledger = createLedger();
  const intro = submit(ledger, agentic(), [{ key: 'origin', qualification: caveat, entities: [{ key: 'queue', entityKind: 'queue' }] }]);
  const entity = intro.entity('queue');
  assert.deepEqual(ledger.attributes(entity, 'architecture'), []);
  assert.deepEqual(ledger.identifications(entity), []);
  assert.equal(ledger.entity(entity).introducedBy, intro.investigram('origin'));
  const { result, invocation } = summaryInvocation(ledger, entity);
  assert.deepEqual(ledger.attributes(result.id, 'architecture').map(a => a.key), ['answers']);
  assert.deepEqual(ledger.designations(result.id), []);
  const author = ledger.begin({ producer: agentic(), invocation: invocation.id });
  const defs = { key: 'questions', attributes: ['admission', 'scheduling', 'examples'].map(key => ({
    key, entity, label: 'Queue', meaning: key, type: key === 'examples' ? 'collection' : 'concern', itemType: 'prose',
  })) };
  const entry = { key: 'judgment', operation: 'add', target: use(entity, local('admission')), members };
  const answer = { key: 'answer', operation: 'add', target: { kind: 'result', result: result.id },
    members: [{ kind: 'association', association: { investigram: local('work'), declaration: 'judgment' } }] };
  const pool = (declaration: unknown) => [
    { production: author, contribution: { investigrams: [{ key: 'work', qualification: caveat, items: [finding], declarations: [declaration, answer] }, defs] } },
  ];
  const before = ledger.establishments();
  assert.throws(() => ledger.accept(pool({ ...entry, target: use(entity, local('missing')) })), /Unknown attribute/);
  assert.deepEqual(ledger.establishments(), before);
  assert.deepEqual(ledger.attributes(entity, 'architecture'), []);
  const accepted = publishAssessments(ledger, pool(entry));
  const { admission, scheduling, examples } = accepted.productions[0]!.attributes!;
  assert.equal(new Set([admission, scheduling, examples]).size, 3);
  const definitions = ledger.attributes(entity, 'architecture');
  assert.ok(definitions.every(a => a.production === author.id && a.position === accepted.position && Object.isFrozen(a)));
  assert.deepEqual(ledger.entries(entity, examples!), []);
  const earlier = ledger.entries(entity, admission!)[0]!;
  assert.equal(earlier.owner.production, author.id);
  const designation = ledger.designations(result.id)[0]!.address;
  assert.deepEqual(ledger.memberAssociations(designation), [earlier.address]);
  const change = (attribute: string) => ({ key: 'work', qualification: caveat, items: [finding], declarations: [
    { key: 'revision', operation: 'supersede' as const, target: use(entity, attribute), members, grounds, displaces: [earlier.address] },
  ] });
  assert.throws(() => submit(ledger, agentic(), [change(examples!)], { invocation: invocation.id }), /compatible attributes/);
  assert.throws(() => submit(ledger, agentic(), [change(scheduling!)], { invocation: invocation.id }), /Current reference/);
  const replacement = submit(ledger, agentic(), [{ ...change(scheduling!), declarations: [
    ...change(scheduling!).declarations,
    { key: 'retire', operation: 'withdraw', displaces: [designation], grounds },
  ] }], { invocation: invocation.id });
  assert.deepEqual(ledger.entries(entity, admission!), []);
  assert.deepEqual(ledger.entries(entity, admission!, 'all'), [earlier]);
  assert.deepEqual(ledger.entries(entity, scheduling!).map(e => e.address), [replacement.use('work', 'revision')]);
  assert.deepEqual(ledger.memberAssociations(designation), [earlier.address]);
  assert.deepEqual(ledger.standing(earlier.address).displacedBy, [replacement.use('work', 'revision')]);
  assert.deepEqual(ledger.attributes(entity, 'architecture'), definitions);
});

test('forward references, data restrictions and replay preserve exact keys and publish once', () => {
  const ledger = createLedger(), handle = ledger.begin({ producer: agentic(), invocation: observe(ledger) });
  const initial = [ledger.position, ledger.entities(), ledger.establishments()];
  const assessment = assess(handle, [{ key: 'defs', attributes: [{ key: 'a', entity: local('new'), type: 'collection', label: 'Unfamiliar', meaning: 'Independent observations' }] }], 'Review new question');
  const entity = local('new');
  const submitPool = (itemType: string) => ledger.accept([{ production: handle, contribution: { assessment, investigrams: [
    { key: 'work', qualification: caveat, items: [finding], declarations: [{ key: 'entry', operation: 'add', target: use(entity, local('a')), members }] },
    { key: 'defs', attributes: [{ key: 'a', entity, type: 'collection', label: 'Unfamiliar', meaning: 'Independent observations', itemType }] },
    { key: 'objects', qualification: caveat, entities: [{ key: 'new', entityKind: 'queue' }] },
  ] } }], { submissionKey: 'only' });
  assert.throws(() => submitPool('identification'), /attribute data type/);
  assert.deepEqual([ledger.position, ledger.entities(), ledger.establishments()], initial);
  const first = submitPool('prose');
  assert.equal(submitPool('prose'), first);
  assert.throws(() => submitPool('identification'), /different work/);
  assert.equal(ledger.establishments().length, 2);
  assert.equal(ledger.entries(first.productions[0]!.entities.new!, first.productions[0]!.attributes!.a!).length, 1);
});

test('method publication and every displacement require authority independent of identity, method string, peer and support', async () => {
  const { store, evaluation, analysis } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  const ledger = sessionLedger(store, evaluation.session), entity = moduleEntity(store, evaluation.modules[0]!)!;
  assert.deepEqual(ledger.entries(entity, 'exports'), []);
  evaluateModules(store, analysis, ['exports']);
  const surface = ledger.entries(entity, 'exports')[0]!, name = ledger.entries(entity, 'name')[0]!;
  const invocation = observe(ledger);
  const old = snapshot(ledger);
  const peer = revision(ledger, [surface.address]);
  const withdraw = { key: 'withdraw', operation: 'withdraw', displaces: [surface.address], grounds };
  for (const producer of [agentic(), mechanical(methods.moduleExportsPolicy), mechanical('other'), policy]) {
    const handle = ledger.begin({ producer, invocation: producer.mechanism === 'agentic' ? invocation : null, nativeIdentityAuthority: programProviderIdentityAuthority });
    const attempt = (raw: object) => ledger.accept([
      { production: handle, contribution: { investigrams: [{ key: 'attempt', qualification: producer.mechanism === 'agentic' ? caveat : derived, ...raw }] } },
      { production: peer, contribution: { investigrams: [{ key: 'peer', qualification: organizing, declarations: [withdraw] }] } },
    ]);
    assert.throws(() => attempt({ declarations: [withdraw] }), UnauthorizedContribution);
    assert.throws(() => attempt({ declarations: [{ key: 'new', operation: 'supersede', displaces: [surface.address], grounds, target: use(entity, 'exports'), members: surface.declaration.members }] }), UnauthorizedContribution);
    assert.throws(() => attempt({ providerKey: 'module-exports forged', items: [finding] }), UnauthorizedContribution);
    assert.equal(snapshot(ledger), old);
  }
  const attempt = (declaration: object) => publishAssessments(ledger, [{ production: peer, contribution: {
    investigrams: [{ key: 'revision', qualification: organizing, declarations: [declaration] }] } }]);
  assert.throws(() => attempt({ ...withdraw, displaces: [surface.address, name.address] }), UnauthorizedContribution);
  assert.throws(() => attempt({ ...withdraw, operation: 'supersede', target: use(entity, 'name'), members: name.declaration.members }), UnauthorizedContribution);
  assert.equal(snapshot(ledger), old);
  attempt(withdraw);
  assert.equal(ledger.standing(name.address).state, 'standing');
  assert.equal(ledger.standing(surface.address).state, 'displaced');
});

test('a controlled compatible pair still checks add and displace rights separately in both directions', () => {
  const keys = ['artifact-placement', 'group-documentation'];
  const ledger: ContributionLedger = new ContributionLedger({ session, resolvesRecord: id => id === contextRecord, methods: {
    schema: () => keys.map(key => ({ key, type: 'collection', label: key, meaning: key, data: { kind: 'item', type: 'prose' }, policy: policy.method })),
    owns: handle => handle === initial, validate: use => assert.equal(use.finder.method, policy.method),
    passes: () => [{ subject: { owner: keys[0]! }, evaluation: contextRecord, scope: 'Controlled pair', limitations: [] }],
    compatible: () => true, delegate: revisionPolicy,
  } });
  const initial = ledger.begin({ producer: policy });
  const work: SubmittedInvestigram = { key: 'work', entities: [{ key: 'e', entityKind: 'queue' }], qualification: derived, items: [finding] };
  const uses: SubmittedInvestigram[] = keys.map(key => ({ key, providerKey: key, qualification: organizing,
    declarations: [{ operation: 'add', key, target: use(local('e'), key), members }] }));
  const entity = ledger.accept([{ production: initial, contribution: { investigrams: [work, ...uses] } }]).productions[0]!.entities.e!;
  const entries = keys.map(key => ledger.entries(entity, key)[0]!);
  for (const [source, destination] of [[entries[0]!, entries[1]!], [entries[1]!, entries[0]!]] as const) {
    const move = (grants: typeof entries) => publishAssessments(ledger, [{ production: revision(ledger, grants.map(entry => entry.address)),
      contribution: { investigrams: [{ key: 'move', qualification: organizing, declarations: [{
        key: 'change', operation: 'supersede', target: destination.declaration.target, members: destination.declaration.members, displaces: [source.address], grounds,
      }] }] } }]);
    assert.throws(() => move([source]), UnauthorizedContribution);
    assert.throws(() => move([destination]), UnauthorizedContribution);
    assert.equal(ledger.standing(source.address).state, 'standing');
    move(entries);
    assert.equal(ledger.standing(source.address).state, 'displaced');
  }
});

test('recognition coverage is one qualified entry for all requests of each module and method', async () => {
  const { store, evaluation, analysis } = await discover(path.resolve('fixtures/dependency-contract/tsconfig.json'), [], controlledHost);
  const ledger = sessionLedger(store, evaluation.session), dependencies = evaluateDependencies(store, analysis);
  const records = dependencies.coverage.map(id => store.get(id)).filter(r => r.kind === 'dependency-coverage');
  let multiple = false;
  for (const id of evaluation.modules) {
    const entity = moduleEntity(store, id)!;
    const expected = records.filter(record => record.owner === id);
    const entries = ledger.entries(entity, 'dependency-coverage');
    assert.equal(entries.length, expected.length ? 1 : 0);
    if (expected.length < 2) continue;
    multiple = true;
    const entry = entries[0]!;
    assert.deepEqual(entry.declaration.members, expected.map(record => ({ kind: 'item', item: nativeItem(store, record.id) })));
    assert.equal(new Set(expected.map(record => record.method)).size, 1);
    publishAssessments(ledger, [{ production: revision(ledger, [entry.address]), contribution: { investigrams: [{ key: 'remove', qualification: organizing,
      declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [entry.address], grounds }] }] } }]);
    evaluateDependencies(store, analysis);
    assert.deepEqual(ledger.entries(entity, 'dependency-coverage'), []);
    assert.deepEqual(ledger.entries(entity, 'dependency-coverage', 'all'), [entry]);
  }
  assert.ok(multiple);
});
