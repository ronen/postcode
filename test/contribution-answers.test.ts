import { publishAssessments } from './assessment-helpers.js';
import { controlledHost, fixtureOperations, organizing, revision, revisionPolicy } from './method-revisions.js';
import { arrangeContributionAnswer } from '../scripts/structured-accounts/support/answers.js';
import { selectContributionInspection } from '../src/lib/contributions/inspection.js';
import { assessFulfillment } from '../src/lib/contributions/outcomes.js';
import { stateBehaviorContract, stateDiagramContract } from '../src/lib/contributions/state-model.js';
import type { ResultContract } from '../src/lib/contributions/outcomes.js';
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import type { StateDiagram } from '../scripts/structured-accounts/support/state-diagram.js';
import type { ArrangedQualification } from '../scripts/structured-accounts/support/answers.js';
import { resolveContributionAnswer, selectContributionAnswer } from '../src/lib/contributions/answers.js';
import { moduleEntity, sessionLedger } from '../src/lib/contributions/modules.js';
import { discover } from './helpers.js';
import { agentic, submit } from './contribution-helpers.js';

const statements = (group: ArrangedQualification) => [...group.statements, ...(group.owner?.statements ?? [])];
const q = (text: string) => ({ limitations: [text] });

function assertNoSessionInDiagramLabels(diagrams: readonly StateDiagram[], session: string) {
  for (const diagram of diagrams) {
    // Precise identities belong in Trial record; they must not become fallback
    // bearer labels in the picture, text, legends or notes.
    const text = diagram.text.replace(/\nTrial record\n.*?(?=\nQualifications of this alternative\n|$)/s, '');
    const svg = diagram.svg.replace(/<text x="20"[^>]*>Trial record<\/text>.*?(?=<text x="20"[^>]*>Diagram notes<\/text>)/s, '');
    assert.notEqual(text, diagram.text, 'The text has a distinct trial-record section');
    assert.notEqual(svg, diagram.svg, 'The SVG has a distinct trial-record section');
    assert.ok(!JSON.stringify({ ...diagram, text, svg }).includes(session), 'Only the trial-record section may contain the Session ID');
  }
}
async function setup(contract: ResultContract | null = null) {
  const { store, evaluation, claims } = await discover(path.resolve('fixtures', 'exports', 'tsconfig.json'), [], (store, session) =>
    sessionLedger(store, session, { ...fixtureOperations,
      probe: { ...fixtureOperations.summarize, id: 'probe', maintenance: { answers: 'may-be-empty', dynamic: true } },
      'test-answer': { ...fixtureOperations.summarize, id: 'test-answer', maintenance: { answers: 'may-be-empty', dynamic: true }, resultContracts: contract ? [null, contract.id] : [null] } }, id => contract?.id === id ? contract : undefined, revisionPolicy));
  const ledger = sessionLedger(store, evaluation.session), subject = claims.find(claim => claim.information.handle === 'barrel')!.subject;
  const entity = moduleEntity(store, subject)!;
  const { result, invocation } = ledger.invoke({ operation: 'test-answer', subjects: [{ role: null, subject: { kind: 'entity', entity } }], parameters: {}, context: [], resultContract: contract?.id ?? null });
  const select = () => selectContributionAnswer(store, ledger, { lens: 'test-answer', subject, parameters: {}, result: result.id, contract });
  return { store, ledger, subject, entity, result, invocation, select, claims };
}

test('answers retain cross-owner use paths, subsequent displacement, precise conflicts and resolved support without exposure', async t => {
  const { store, ledger, subject, entity, result, select } = await setup();
  const module = store.get(subject);
  assert.equal(module.kind, 'module'); if (module.kind !== 'module') return;
  const source = submit(ledger, agentic(), handle => { handle.supplied([module.claim]); return [{ key: 'source', qualification: q('SOURCE_LIMIT'), items: [
    { key: 'support', type: 'prose', body: { text: 'RETAINED_SUPPORT_BODY' }, qualification: q('SUPPORT_LIMIT') },
    { key: 'p', type: 'prose', body: { text: 'A qualified claim.' }, evidence: [module.claim],
      support: [{ investigram: { local: 'source' }, item: 'support' }] }],
    attributes: [{ key: 'claim', entity, type: 'concern', label: 'claim', meaning: 'Claim' }],
    declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'claim' } }, qualification: q('MEMBER_USE_LIMIT'),
      members: [{ kind: 'item', item: { investigram: { local: 'source' }, item: 'p' } }] }] }]; });
  const selectUse = () => submit(ledger, agentic(), handle => {
    handle.association(source.use('source', 'use'), { content: true });
    return [{ key: 'selection', qualification: q('DESIGNATION_OWNER_LIMIT'), declarations: [{ key: 'answer', operation: 'add',
      target: { kind: 'result', result: result.id }, qualification: q('DESIGNATION_NARROW_LIMIT'), members: [{ kind: 'association', association: source.use('source', 'use') }] }] }];
  }, { invocation: result.origin });
  selectUse();
  const withdrawn = submit(ledger, agentic(), [{ key: 'withdraw', qualification: q('WITHDRAWAL_LIMIT'), declarations: [{ key: 'w', operation: 'withdraw',
    displaces: [source.use('source', 'use')], grounds: { text: 'WITHDRAWAL_REASON' } }] }]);
  assert.throws(selectUse, /eligible current assessment/);
  const deliveries = ledger.productions().map(production => production.deliveries);
  const first = select(), content = resolveContributionAnswer(store, first), view = arrangeContributionAnswer(content, 'Claim');
  for (const entry of first.support.items) assert.equal(entry.item, ledger.item(entry.address));
  for (const evidence of first.support.evidence) assert.equal(evidence, store.get(evidence.id));
  const groups = view.alternatives[0]!.qualifications;
  for (const limit of ['SOURCE_LIMIT', 'MEMBER_USE_LIMIT', 'DESIGNATION_OWNER_LIMIT', 'DESIGNATION_NARROW_LIMIT', 'WITHDRAWAL_LIMIT']) assert.ok(groups.flatMap(statements).includes(limit), limit);
  const withdrawal = groups.find(group => group.kind === 'displacement')!;
  assert.deepEqual(withdrawal.source, { kind: 'declaration', address: withdrawn.use('withdraw', 'w') });
  assert.ok(withdrawal.label.includes('Displacement'));
  assert.ok(withdrawal.statements.some(value => value.includes('WITHDRAWAL_REASON')));
  assert.deepEqual(groups.filter(group => statements(group).includes('WITHDRAWAL_LIMIT')).map(group => group.kind), ['displacement']);
  const supporting = groups.filter(group => statements(group).includes('SUPPORT_LIMIT'));
  assert.deepEqual(supporting.map(group => [group.kind, group.source]), [['supporting-item', { kind: 'item', address: source.item('source', 'support') }]]);
  assert.ok(groups.filter(group => group.kind === 'selected-use').flatMap(statements).includes('MEMBER_USE_LIMIT'));
  assert.equal(first.alternatives[0]!.membership.length, 1);
  assert.ok(first.support.evidence.some(record => record.id === module.claim));
  assert.ok(first.support.evidence.some(record => record.kind === 'claim-context'));
  assert.ok(first.support.evidence.some(record => record.kind === 'analysis-inputs'));
  assert.ok(first.support.items.some(value => (value.item.body as { text?: string }).text === 'RETAINED_SUPPORT_BODY'));
  assert.deepEqual(first.support.uses.find(value => value.address.investigram === source.investigram('source'))!.status.standing.displacedBy, [withdrawn.use('withdraw', 'w')]);
  assert.deepEqual(ledger.productions().map(production => production.deliveries), deliveries);
  const separate = { invocation: ledger.invoke({ ...ledger.invocation(result.origin).request, operation: 'probe' }).invocation.id };
  const other = submit(ledger, agentic(), [{ key: 'other', qualification: q('OTHER_LIMIT'), items: [{ key: 'p', type: 'prose', body: { text: 'A conflicting claim.' } }] }], separate);
  submit(ledger, agentic(), [{ key: 'comparison', qualification: q('COMPARISON_LIMIT'),
    referents: [source.item('source', 'p'), other.item('other', 'p')].map(item => ({ kind: 'content', item, component: null })),
    items: [{ key: 'comparison', type: 'prose', body: { text: 'Claims disagree.' } }] }], separate);
  assert.equal(first.id, select().id);
  assert.deepEqual(arrangeContributionAnswer(resolveContributionAnswer(store, first), 'Claim'), view);
  // Unrelated acceptance changes no selected support or status and therefore no answer identity.
  submit(ledger, agentic(), [{ key: 'unrelated', qualification: q('UNRELATED'), items: [{ key: 'p', type: 'prose', body: { text: 'Other work.' } }] }], separate);
  assert.equal(select().id, first.id);
  store.releaseOwnership();
  for (const method of ['get', 'lookup', 'capture'] as const) t.mock.method(store, method, () => { throw Error('Presentation consulted the store'); });
  t.mock.method(ledger, 'standing', () => { throw Error('Presentation consulted current standing'); });
  t.mock.method(ledger.status, 'association', () => { throw Error('Presentation reconsidered an earlier answer'); });
  assert.deepEqual(arrangeContributionAnswer(content, 'Claim'), view);
  assert.deepEqual(arrangeContributionAnswer(structuredClone(content), 'Claim'), view);
});

test('displayed withdrawal grounds retain their own captured warning without qualifying literal items', async () => {
  const { store, ledger, subject, entity, result, select } = await setup();
  const premise = submit(ledger, agentic(), [{ key: 'premise', qualification: q('Independent'),
    attributes: [{ key: 'basis', entity, type: 'collection', label: 'Basis', meaning: 'Supporting observations' }],
    items: [{ key: 'p', type: 'prose', body: { text: 'Premise' } }],
    declarations: [{ key: 'P', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'basis' } },
      members: [{ kind: 'item', item: { investigram: { local: 'premise' }, item: 'p' } }] }] }]).use('premise', 'P');
  const source = submit(ledger, agentic(), [{ key: 'source', qualification: q('Fixture'),
    attributes: [{ key: 'list', entity, type: 'collection', label: 'List', meaning: 'Independent entries' }],
    items: [{ key: 'E', type: 'prose', body: { text: 'E' } }],
    declarations: [{ key: 'E', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'list' } },
      members: [{ kind: 'item', item: { investigram: { local: 'source' }, item: 'E' } }] }] }],
    { invocation: ledger.invoke({ ...ledger.invocation(result.origin).request, operation: 'probe' }).invocation.id });
  submit(ledger, agentic(), handle => {
    handle.association(source.use('source', 'E'), { content: true });
    return [{ key: 'selection', qualification: q('Selection'), declarations: [{ key: 'answer', operation: 'add',
      target: { kind: 'result', result: result.id }, members: [{ kind: 'association', association: source.use('source', 'E') }] }] }];
  }, { invocation: result.origin });
  const judgment = submit(ledger, agentic(), reader => {
    reader.association(premise);
    return [{ key: 'X', qualification: q('Dependent judgment'),
      items: [{ key: 'literal', type: 'prose', body: { text: 'Literal' } }],
      declarations: [
        { key: 'literal', operation: 'add', target: { kind: 'result', result: ledger.invocation(reader.invocation!).result },
          members: [{ kind: 'item', item: { investigram: { local: 'X' }, item: 'literal' } }] },
        { key: 'withdraw', operation: 'withdraw', displaces: [source.use('source', 'E')], grounds: { text: 'X grounds' } },
      ] }];
  }, { invocation: source.handle.invocation! });
  const warnings = (projection: ReturnType<typeof select>) => arrangeContributionAnswer(resolveContributionAnswer(store, projection), 'Claim')
    .alternatives[0]!.qualifications.filter(group => statements(group).some(text => text.includes('Needs reconsideration')));
  const earlier = select();
  assert.ok(warnings(earlier).every(group => group.kind === 'selected-use'));
  submit(ledger, agentic(), [{ key: 'later', qualification: q('Independent'), declarations: [{ key: 'withdraw', operation: 'withdraw',
    displaces: [premise], grounds: { text: 'Premise withdrawn' } }] }]);
  const current = select();
  assert.notEqual(current.id, earlier.id);
  assert.equal(current.alternatives[0]!.membership.length, 1);
  assert.equal(current.support.owners.find(owner => owner.investigram === judgment.investigram('X'))!.producing.length, 1);
  assert.deepEqual(warnings(current).filter(group => group.kind !== 'selected-use').map(group => [group.kind, group.statements.find(value => value.includes('X '))]),
    [['displacement', 'withdraw: X grounds']]);
  // A new designation cannot include the displaced use. Inspect the literal
  // item through its own maintainer's answer from the same production.
  const literal = selectContributionAnswer(store, ledger, { lens: 'probe', subject, parameters: {},
    result: ledger.invocation(judgment.handle.invocation!).result, contract: null });
  const groups = arrangeContributionAnswer(resolveContributionAnswer(store, literal), 'Literal').alternatives[0]!.qualifications;
  const selected = groups.find(group => group.kind === 'selected-content')!;
  assert.deepEqual(selected.source, { kind: 'item', address: judgment.item('X', 'literal') });
  assert.ok(statements(selected).includes('Dependent judgment'));
  assert.ok(!statements(selected).some(text => text.includes('Needs reconsideration')));
  assert.ok(warnings(literal).some(group => group.kind === 'selected-use'));
  assert.ok(warnings(earlier).every(group => group.kind === 'selected-use'));
});

test('withdrawal of the last answer shows captured qualifications and warnings for each historical change', async () => {
  const { store, ledger, entity, result, select } = await setup();
  const target = { kind: 'result' as const, result: result.id };
  const premise = submit(ledger, agentic(), [{ key: 'premise', qualification: q('Independent'),
    attributes: [{ key: 'basis', entity, type: 'collection', label: 'Basis', meaning: 'Supporting observations' }],
    items: [{ key: 'p', type: 'prose', body: { text: 'Premise' } }],
    declarations: [{ key: 'P', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'basis' } },
      members: [{ kind: 'item', item: { investigram: { local: 'premise' }, item: 'p' } }] }] }]).use('premise', 'P');
  const source = submit(ledger, agentic(), [{ key: 'source', qualification: q('Original'),
    items: [{ key: 'answer', type: 'prose', body: { text: 'Answer' } }],
    declarations: [{ key: 'original', operation: 'add', target,
      members: [{ kind: 'item', item: { investigram: { local: 'source' }, item: 'answer' } }] }] }]);
  const original = source.use('source', 'original');
  const replacement = submit(ledger, agentic(), [{ key: 'revision', qualification: q('REVISION_LIMIT'), declarations: [
    { key: 'E', operation: 'supersede', target, displaces: [original], grounds: { text: 'Revised selection' },
      qualification: q('REVISION_GROUND_LIMIT'), members: [{ kind: 'item', item: source.item('source', 'answer') }] },
  ] }]).use('revision', 'E');
  const withdrawal = submit(ledger, agentic(), reader => {
    reader.association(premise);
    return [{ key: 'X', qualification: q('X_LIMIT'), declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [replacement],
      qualification: q('GROUND_LIMIT'), grounds: { text: 'X grounds' } }] }];
  }, { invocation: result.origin }).use('X', 'withdraw');
  const arrange = (projection: ReturnType<typeof select>) => arrangeContributionAnswer(resolveContributionAnswer(store, projection), 'Claim');
  const earlier = select(), first = arrange(earlier);
  submit(ledger, agentic(), [{ key: 'later', qualification: q('Independent'), declarations: [
    { key: 'withdraw', operation: 'withdraw', displaces: [premise], grounds: { text: 'Premise withdrawn' } },
  ] }]);
  const current = select(), second = arrange(current);
  assert.notEqual(current.id, earlier.id);
  for (const view of [first, second]) {
    assert.deepEqual(view.alternatives, []);
    const history = view.noCurrentAnswer!.withdrawn;
    assert.deepEqual(history.map(entry => entry.designation), [original, replacement]);
    const changes = history.flatMap(entry => entry.displacedBy);
    assert.deepEqual(changes.map(({ change, operation, grounds }) => [change, operation, grounds]),
      [[replacement, 'supersede', 'Revised selection'], [withdrawal, 'withdraw', 'X grounds']]);
    const groups = changes.map(change => change.qualification);
    assert.deepEqual(groups.map(group => group.source), [replacement, withdrawal].map(address => ({ kind: 'declaration', address })));
    assert.deepEqual(groups.map(group => group.statements.filter(text => text.endsWith('_LIMIT'))), [['REVISION_GROUND_LIMIT'], ['GROUND_LIMIT']]);
    assert.deepEqual(groups.map(group => group.owner!.statements.filter(text => text.endsWith('_LIMIT'))), [['REVISION_LIMIT'], ['X_LIMIT']]);
    assert.deepEqual(groups.filter(group => group.owner!.statements.some(text => text.includes('Needs reconsideration')))
      .map(group => group.owner!.investigram), view === first ? [] : [withdrawal.investigram]);
  }
  assert.deepEqual(arrange(earlier), first);
});

test('multiple state models preserve their distinct role and Entity bearers without accompanying prose', async () => {
  const { store, ledger, entity, result, select } = await setup();
  const model = (bearer: unknown) => ({ bearer, states: [{ key: 'idle', label: 'Idle' }], initial: { kind: 'unknown' }, transitions: [], coverage: { states: 'some', transitions: 'unknown' } });
  submit(ledger, agentic(), [{ key: 'models', qualification: q('MODEL_LIMIT'), items: [
    { key: 'cache', type: 'state-model', body: model({ role: 'each cache instance\u001b' }) },
    { key: 'connection', type: 'state-model', body: model({ role: 'one connection' }) },
    { key: 'entity', type: 'state-model', body: model({ entity }) },
    { key: 'label', type: 'identification', body: { name: 'barrel', nameOrigin: 'assigned', designation: 'The barrel module' } }],
    attributes: [{ key: 'name', entity, type: 'concern', label: 'name', meaning: 'Identifying description', itemType: 'identification' }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result.id },
      members: ['cache', 'connection', 'entity'].map(item => ({ kind: 'item', item: { investigram: { local: 'models' }, item } })) },
      { key: 'identify', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'name' } }, members: [{ kind: 'item', item: { investigram: { local: 'models' }, item: 'label' } }] }],
    illustrations: [{ key: 'cache-picture', diagramType: 'state-transition', inputs: [{ investigram: { local: 'models' }, item: 'cache' }], qualification: q('ILLUSTRATION_LIMIT') }] }]);
  const projection = select();
  const illustration = projection.support.metadata.find(value => value.address.metadata === 'illustration');
  assert.ok(illustration && 'inputs' in illustration.value);
  assert.equal(illustration.value.inputs[0]!.item, 'cache');
  assert.deepEqual(illustration.value.qualification?.limitations, ['ILLUSTRATION_LIMIT']);
  const view = arrangeContributionAnswer(resolveContributionAnswer(store, projection), 'Models');
  const diagrams = view.alternatives[0]!.diagrams;
  assert.equal(diagrams.length, 3);
  assert.match(diagrams[0]!.text, /States of each cache instance\\u001b/);
  assert.match(diagrams[1]!.text, /States of one connection/);
  assert.match(diagrams[2]!.text, /States of barrel/);
  assertNoSessionInDiagramLabels(diagrams, ledger.session);
  assert.ok(diagrams.every(diagram => diagram.text.includes('Alternative 1 of 1.') && !diagram.text.includes('equally standing')));
  assert.deepEqual((projection.alternatives[0]!.items[2]!.body as { bearer: unknown }).bearer, { kind: 'entity', entity });
  assert.ok(!diagrams.some(diagram => diagram.text.includes('wrong common module label')));
  assert.deepEqual(view.alternatives[0]!.prose, []);
});

test('discovered module bearers retain distinct qualified labels without supplemental identifications', async () => {
  const { store, ledger, entity, result, select, claims } = await setup();
  const origin = moduleEntity(store, claims.find(claim => claim.information.handle === 'origin')!.subject)!;
  const entities = [entity, origin], handles = ['barrel', 'origin'];
  const uses = entities.map(entity => ledger.identifications(entity).map(entry => entry.address));
  assert.ok(uses.every(addresses => addresses.length === 1));
  submit(ledger, agentic(), [{ key: 'models', qualification: q('MODEL_LIMIT'), items: entities.map((entity, index) => ({
    key: handles[index]!, type: 'state-model', body: { bearer: { entity }, states: [{ key: 'idle', label: 'Idle' }], initial: { kind: 'unknown' },
      transitions: [], coverage: { states: 'some', transitions: 'unknown' } } })),
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result.id },
      members: handles.map(item => ({ kind: 'item', item: { investigram: { local: 'models' }, item } })) }] }]);
  const deliveries = ledger.productions().map(production => production.deliveries);
  const projection = select(), content = resolveContributionAnswer(store, projection);
  const view = arrangeContributionAnswer(content, 'Modules'), alternative = view.alternatives[0]!;
  for (const [index, handle] of handles.entries()) {
    const diagram = alternative.diagrams[index]!;
    assert.ok(diagram.text.startsWith(`States of ${handle}\n`));
    assert.ok(diagram.notes.includes(`State bearer: ${handle}.`));
    assert.ok(diagram.svg.includes(`States of ${handle}`));
    assert.deepEqual((projection.alternatives[0]!.items[index]!.body as { bearer: unknown }).bearer, { kind: 'entity', entity: entities[index] });
    const identification = projection.support.items.find(value => value.item.type === 'module-identification' && (value.item.body as { handle: string }).handle === handle)!;
    assert.ok(identification);
    assert.deepEqual(identification.identifyingNames, [{ text: handle, origin: 'generated-handle' }]);
    assert.equal((identification.item.body as { name: null; handleProvenance: string }).name, null);
    assert.equal((identification.item.body as { handleProvenance: string }).handleProvenance, 'source-basename');
    const group = alternative.qualifications.find(group => group.kind === 'bearer-identification' && group.source.kind === 'item'
      && group.source.address.investigram === identification.address.investigram)!;
    assert.ok(group.statements.includes(`Generated handle: ${handle}.`));
    assert.ok(group.statements.some(statement => statement.startsWith('Mechanically derived')));
  }
  assertNoSessionInDiagramLabels(alternative.diagrams, ledger.session);
  assert.deepEqual(ledger.productions().map(production => production.deliveries), deliveries);
  // Presentation of the old answer cannot refresh its identification after a withdrawal.
  publishAssessments(ledger, [{ production: revision(ledger, uses[0]!), contribution: { investigrams: [{ key: 'withdraw',
    qualification: organizing, declarations: [{ key: 'w', operation: 'withdraw',
      displaces: uses[0]!, grounds: { text: 'Withdraw the first module identifying use.' } }] }] } }]);
  assert.deepEqual(arrangeContributionAnswer(resolveContributionAnswer(store, projection), 'Modules'), view);
  const current = arrangeContributionAnswer(resolveContributionAnswer(store, select()), 'Modules');
  assert.ok(current.alternatives[0]!.diagrams[0]!.text.startsWith('States of Unlabelled Entity\n'));
  assert.ok(current.alternatives[0]!.diagrams[1]!.text.startsWith('States of origin\n'));
});

test('arrangement discloses every unrendered selected item and preserves incompatible model limits beside drawable models', async () => {
  const { store, ledger, result, select } = await setup();
  const model = (role: string, drawable: boolean) => ({ bearer: { role }, states: drawable ? [{ key: 'idle', label: 'Idle' }] : [], initial: { kind: 'unknown' },
    transitions: [], coverage: { states: 'some', transitions: 'unknown' }, applicability: `${role}_APPLICABILITY`, unsupported: [`${role}_CONCURRENCY_NOT_REPRESENTABLE`] });
  const items = [
    { key: 'draw', type: 'state-model', body: model('worker', true) }, { key: 'empty', type: 'state-model', body: model('shared pool', false) },
    { key: 'identification', type: 'identification', body: { name: 'Pool', nameOrigin: 'assigned', designation: 'The shared resource pool' } },
    { key: 'empty2', type: 'state-model', body: model('second pool', false) }, { key: 'draw2', type: 'state-model', body: model('caller', true) }];
  const accepted = submit(ledger, agentic(), [{ key: 'mixed', qualification: q('MIXED_LIMIT'), items,
    declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: result.id }, members: items.map(item => ({ kind: 'item', item: { investigram: { local: 'mixed' }, item: item.key } })) }] }]);
  const projection = select(), view = arrangeContributionAnswer(resolveContributionAnswer(store, projection), 'Mixed'), alternative = view.alternatives[0]!;
  assert.equal(alternative.diagrams.length, 2);
  assert.deepEqual(alternative.unpresented.map(item => [item.address, item.type]), [
    [accepted.item('mixed', 'empty'), 'state-model'], [accepted.item('mixed', 'identification'), 'identification'], [accepted.item('mixed', 'empty2'), 'state-model']]);
  for (const omitted of alternative.unpresented.filter(item => item.type === 'state-model')) {
    assert.equal(omitted.reason, 'The state model establishes no states.');
    assert.equal(omitted.stateModel?.applicability, `${omitted.bearer}_APPLICABILITY`);
    assert.deepEqual(omitted.stateModel?.unsupported, [`${omitted.bearer}_CONCURRENCY_NOT_REPRESENTABLE`]);
  }
  assert.match(alternative.unpresented[1]!.reason, /retained but has no renderer/);
  assert.equal(alternative.diagramUnavailable, null, 'the summary does not suppress the per-item omission list');
});

for (const contract of [null, stateDiagramContract, { id: 'test/designated-answer', requirements: [{ kind: 'designated-answer' as const, description: 'A designated answer.' }] }]) {
  test(`mixed diagram availability reports only retained fulfillment (${contract?.id ?? 'no contract'})`, async () => {
    const { store, ledger, result, select } = await setup(contract);
    const submitAlternatives = () => submit(ledger, agentic(), [{ key: 'alternatives', qualification: q('INTERPRETATION'), items: [
      { key: 'model', type: 'state-model', body: { bearer: { role: 'one connection' }, states: [{ key: 'idle', label: 'Idle' }],
        initial: { kind: 'unknown' }, transitions: [], coverage: { states: 'some', transitions: 'unknown' } } },
      { key: 'prose', type: 'prose', body: { text: 'An alternative explanation without a state model.' } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result.id },
        members: ['model', 'prose'].map(item => ({ kind: 'item' as const, item: { investigram: { local: 'alternatives' }, item } })),
        interpretations: ['model', 'prose'].map(key => ({ key, grounds: 'Possible account', limitations: [],
          members: [{ kind: 'item', item: { investigram: { local: 'alternatives' }, item: key } }] })) }] }]);
    if (contract === stateDiagramContract) {
      assert.throws(submitAlternatives, /no state-model/);
      assert.deepEqual(select().alternatives, []);
      return;
    }
    submitAlternatives();
    const projection = select(), content = resolveContributionAnswer(store, projection), before = JSON.stringify(content);
    const view = arrangeContributionAnswer(content, 'Alternatives');
    assert.equal(projection.fulfillment, contract === null ? null : 'fulfilled');
    assert.deepEqual(view.alternatives.map(alternative => alternative.diagrams.length).sort(), [0, 1]);
    const notice = view.notices.find(text => text.startsWith('A diagram can be drawn'))!;
    assert.ok(notice.startsWith('A diagram can be drawn for 1 of 2 alternatives.'));
    assert.doesNotMatch(notice, /unmet|not fulfilled/);
    assert.equal(JSON.stringify(content), before);
  });
}

test('answer keys preserve Session-shaped literal parameters and retained support text', async () => {
  const { store, ledger, subject, result } = await setup();
  const literal = `Literal ${ledger.session} remains text.`;
  const source = submit(ledger, agentic(), [{ key: 'source', qualification: q(literal), items: [{ key: 'p', type: 'prose', body: { text: literal } }] },
    { key: 'answer', qualification: q('ANSWER'), items: [{ key: 'p', type: 'prose', body: { text: 'Supported answer.' }, support: [{ investigram: { local: 'source' }, item: 'p' }] }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result.id }, members: [{ kind: 'item', item: { investigram: { local: 'answer' }, item: 'p' } }] }] }]);
  const select = (literal: string) => selectContributionAnswer(store, ledger, { lens: 'test-answer', subject, parameters: { literal }, result: result.id, contract: null });
  const original = select(ledger.session), other = select('session');
  assert.notEqual(original.id, other.id);
  assert.equal(select(ledger.session), original);
  assert.deepEqual(original.parameters, { literal: ledger.session });
  const retained = original.support.items.find(value => value.address.investigram === source.investigram('source'))!;
  assert.deepEqual(retained.item.body, { text: literal });
  assert.deepEqual(original.support.owners.find(owner => owner.investigram === source.investigram('source'))!.qualification!.limitations, [literal]);
  assert.equal(other.support.items.find(value => value.address.investigram === source.investigram('source'))!.item, retained.item);
});

test('contribution answer keys exclude operational output-exclusion capture while retaining it in support', async () => {
  const { identityReference, recordId } = await import('../src/lib/identity.js');
  const answers = [];
  for (const exclusions of [[], [path.resolve('_verification/unused-answer-output')]]) {
    const { store, evaluation, claims } = await discover(path.resolve('fixtures/exports/tsconfig.json'), exclusions, controlledHost);
    const ledger = sessionLedger(store, evaluation.session), subject = claims.find(claim => claim.information.handle === 'barrel')!.subject;
    const entity = moduleEntity(store, subject)!;
    const { result, invocation } = ledger.invoke({ operation: 'summarize', subjects: [{ role: null, subject: { kind: 'entity', entity } }], parameters: {}, context: [], resultContract: null });
    const production = ledger.begin({ producer: agentic(), invocation: invocation.id, id: recordId(ledger.session, 'production', ['controlled-answer']) });
    const module = store.get(subject); assert.equal(module.kind, 'module'); if (module.kind !== 'module') throw Error('Expected module');
    production.supplied([module.claim]);
    publishAssessments(ledger, [{ production, contribution: { investigrams: [{ key: 'same', qualification: q('Same qualified account.'),
      items: [{ key: 'p', type: 'prose', body: { text: 'Same meaning.' }, evidence: [module.claim] }],
      declarations: [{ key: 'a', operation: 'add', target: { kind: 'result', result: result.id }, members: [{ kind: 'item', item: { investigram: { local: 'same' }, item: 'p' } }] }] }] } }]);
    const selected = selectContributionAnswer(store, ledger, { lens: 'test-answer', subject, parameters: {}, result: result.id, contract: null });
    answers.push({ key: identityReference(ledger.session, selected.id), item: identityReference(ledger.session, selected.alternatives[0]!.items[0]!.address.investigram),
      inputs: selected.support.evidence.filter(record => record.kind === 'analysis-inputs') });
  }
  assert.equal(answers[0]!.item, answers[1]!.item);
  assert.notDeepEqual(answers[0]!.inputs, answers[1]!.inputs, 'Operational input capture remains part of exact historical support');
  assert.ok(answers[1]!.inputs.length > 0);
  assert.equal(answers[0]!.key, answers[1]!.key);
});

test('standalone diagrams identify separate alternatives and accounts with partial coverage and their own qualifications', async () => {
  const { store, ledger, result, select } = await setup();
  const choices = ['alpha', 'beta'];
  const member = (key: string) => ({ kind: 'item' as const, item: { investigram: { local: key }, item: 'model' } });
  submit(ledger, agentic(), [...choices.map(key => ({ key, qualification: q(`${key.toUpperCase()}_OWNER_ONLY <limit> & condition`),
    items: [{ key: 'model', type: 'state-model', qualification: q(`${key.toUpperCase()}_ITEM_ONLY`),
      body: { bearer: { role: key }, states: [{ key: 'idle', label: 'Idle' }], initial: { kind: 'unknown' }, transitions: [], coverage: { states: 'some', transitions: 'unknown' },
        applicability: `${key} applicability only`, unsupported: [`${key} unsupported only`] } }],
  })), { key: 'selection', qualification: q('Alternative accounts'), declarations: [{ key: 'answer', operation: 'add',
    target: { kind: 'result', result: result.id }, members: choices.map(member),
    interpretations: choices.map(key => ({ key, members: [member(key)], grounds: 'Configuration ' + key, limitations: [] })) }] }]);
  const content = resolveContributionAnswer(store, select()), before = structuredClone(content);
  const view = arrangeContributionAnswer(content, 'Separate accounts');
  assert.equal(view.alternatives.length, 2);
  const decode = (svg: string) => [...svg.matchAll(/<text\b[^>]*>(.*?)<\/text>/gs)].map(match => match[1]!.replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))).join('');
  for (const [index, alternative] of view.alternatives.entries()) {
    const diagram = alternative.diagrams[0]!, own = diagram.text.startsWith('States of alpha') ? 'ALPHA' : 'BETA', other = own === 'ALPHA' ? 'BETA' : 'ALPHA';
    for (const rendered of [diagram.text, decode(diagram.svg)]) {
      assert.match(rendered, /Interpretation/);
      assert.ok(rendered.includes(`Trial answer: ${content.projection.id}`));
      assert.ok(rendered.includes('Interpretation ' + choices[index]));
      assert.ok(rendered.includes(`Alternative designation: ${JSON.stringify(alternative.designation)}`));
      const account = content.projection.alternatives[0]!.items[index]!;
      assert.ok(rendered.includes(`Account item: ${JSON.stringify(account.address)}`));
      assert.ok(view.notices.some(text => text.includes('Each interpretation')));
      for (const note of diagram.notes) assert.ok(rendered.includes(note), note);
      assert.ok(rendered.includes(`${own.toLowerCase()} applicability only`));
      assert.ok(!rendered.includes(`${other.toLowerCase()} applicability only`));
      assert.ok(!rendered.includes(`${other.toLowerCase()} unsupported only`));
      assert.ok(rendered.includes(`${own}_OWNER_ONLY <limit> & condition`));
      assert.ok(rendered.includes(`${own}_ITEM_ONLY`));
      assert.ok(!rendered.includes(`${other}_OWNER_ONLY`));
      assert.ok(!rendered.includes(`${other}_ITEM_ONLY`));
    }
    assert.doesNotMatch(diagram.svg, /<limit>/);
    assert.equal(diagram.method, 'postcode/state-transition-diagram@9');
    assert.match(decode(diagram.svg), /Full state and transition legend: see the companion \.txt artifact with the same basename as this SVG\./);
    const lines = [...diagram.svg.matchAll(/<text x="20"[^>]*>(.*?)<\/text>/g)].map(match => match[1]!);
    assert.ok(lines.some(line => line.includes('Interpretation')), 'The status word stays intact when wrapping');
  }
  assert.deepEqual(content, before);
  assert.deepEqual(arrangeContributionAnswer(structuredClone(content), 'Separate accounts'), view);
});

test('nested readings inherit enclosing selections in acceptance and fulfillment without mixing siblings', async () => {
  const { ledger, result, store, select } = await setup(stateBehaviorContract);
  const unrestricted = ledger.invoke({ ...ledger.invocation(result.origin).request, resultContract: null }).result;
  const child = (key: string, type: 'state-model' | 'statelessness') => {
    const item = { kind: 'item' as const, item: { investigram: { local: key }, item: 'finding' } };
    const body = type === 'state-model' ? { bearer: { role: 'Flag' }, states: [{ key: 'off', label: 'Off' }],
      initial: { kind: 'unknown' }, transitions: [], coverage: { states: 'some', transitions: 'unknown' } }
      : { explanation: 'Pure function.', grounds: 'Returns its input.' };
    const childResult = ledger.invoke({ ...ledger.invocation(result.origin).request, operation: key === 'pure' ? 'probe' : 'functionality', resultContract: null }).result;
    const saved = submit(ledger, agentic(), [{ key, qualification: q('Controlled reading'),
      items: [{ key: 'finding', type, body }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: childResult.id },
        members: [item], interpretations: [{ key, members: [item], grounds: 'Selected configuration.', limitations: [] }] }] }]);
    return { use: { kind: 'association', association: saved.use(key, 'answer') },
      item: { kind: 'item', item: saved.item(key, 'finding') } } as const;
  };
  const pure = child('pure', 'statelessness'), mutable = child('mutable', 'state-model');
  const wrapper = (target: typeof result, members: (typeof pure.use | typeof pure.item)[]) =>
    submit(ledger, agentic(), handle => {
      for (const child of [pure, mutable]) handle.association(child.use.association, { content: true });
      return [{ key: 'outer', qualification: q('Two possible configurations.'),
        declarations: [{ key: 'wrapper', operation: 'add', target: { kind: 'result', result: target.id }, members }] }];
    }, { invocation: target.origin })
      .use('outer', 'wrapper');

  assert.throws(() => wrapper(result, [mutable.item, pure.use]), /Interpretation pure .*Separate a statelessness/);
  assert.throws(() => wrapper(result, [mutable.use, pure.item]), /Interpretation mutable .*Separate a statelessness/);
  assert.deepEqual(ledger.designations(result.id), []);
  const mixed = wrapper(unrestricted, [mutable.item, pure.use]);
  assert.equal(assessFulfillment(ledger, stateBehaviorContract, unrestricted.id, [mixed]).status, 'unfulfilled');
  assert.equal(assessFulfillment(ledger, stateDiagramContract, unrestricted.id, [mixed]).status, 'fulfilled');

  wrapper(result, [mutable.use, pure.use]);
  const projection = select();
  assert.equal(projection.fulfillment, 'fulfilled');
  const view = arrangeContributionAnswer(resolveContributionAnswer(store, projection), 'Separate readings');
  assert.deepEqual(view.alternatives.map(value => [value.interpretation, value.diagrams.length]), [['mutable', 1], ['pure', 0]]);
  assert.equal(assessFulfillment(ledger, stateDiagramContract, result.id).status, 'unfulfilled');
});

test('one designation covers multiple readings, with independent diagram obligations and exact options', async () => {
  const { ledger, result, store, select } = await setup(stateBehaviorContract);
  const member = (item: string) => ({ kind: 'item' as const, item: { investigram: { local: 'states' }, item } });
  const model = member('model'), plain = member('plain'), prose = member('why');
  const readings: import('../src/lib/contributions/model.js').SubmittedInterpretation[] = [
    { key: 'mutable', members: [model, prose], grounds: 'Reads a retained flag.', limitations: ['With persistence.'], illustrations: ['draw'] },
    { key: 'pure', members: [plain], grounds: 'No write survives.', limitations: ['Without persistence.'], options: ['check'] },
  ];
  const publish = (interpretations: typeof readings, option = 'pure') => submit(ledger, agentic(), [{
    key: 'states', qualification: q('Two configurations'),
    items: [
      { key: 'model', type: 'state-model', body: { bearer: { role: 'Flag' }, states: [{ key: 'off', label: 'Off' }],
        initial: { kind: 'unknown' }, transitions: [], coverage: { states: 'some', transitions: 'unknown' } } },
      { key: 'why', type: 'prose', body: { text: 'One persistent flag.' } },
      { key: 'plain', type: 'statelessness', body: { explanation: 'Pure function.', grounds: 'Returns its input.' } },
    ],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: result.id }, members: [model, plain, prose], interpretations }],
    options: [{ key: 'check', meaning: 'Check the pure case.', request: { operation: 'examination',
      subjects: [{ subject: { kind: 'designation', association: { investigram: { local: 'states' }, declaration: 'answer' }, interpretation: option } }] } },
      { key: 'both', meaning: 'Compare the configurations.', request: { operation: 'examination',
        subjects: [{ subject: { kind: 'designation', association: { investigram: { local: 'states' }, declaration: 'answer' } } }] } }],
    illustrations: [{ key: 'draw', diagramType: 'state-transition', inputs: [model.item] }],
  }]);
  assert.throws(() => publish(readings, 'other'), /Unknown interpretation/);
  assert.throws(() => publish([readings[0]!]), /Every designated member/);
  assert.throws(() => publish([readings[0]!, { ...readings[1]!, illustrations: ['draw'] }]), /Illustration input/);
  assert.throws(() => publish([...readings, { key: 'missing', members: [prose], grounds: 'Possibly more.', limitations: [], options: [] }]), /Interpretation missing/);
  const accepted = publish(readings), entry = accepted.use('states', 'answer');
  const answer = select();
  assert.equal(answer.fulfillment, 'fulfilled');
  assert.equal(answer.alternatives.length, 1);
  const view = arrangeContributionAnswer(resolveContributionAnswer(store, answer), 'State');
  assert.deepEqual(view.alternatives.map(value => [value.interpretation, value.diagrams.length, value.options.map(option => option.address.key)]),
    [['mutable', 1, ['both']], ['pure', 0, ['check', 'both']]]);
  assert.ok(!JSON.stringify(view.alternatives[0]).includes('No write survives.'));
  assert.ok(view.alternatives[1]!.qualifications.flatMap(statements).includes('No write survives.'));
  const explicit = assessFulfillment(ledger, stateDiagramContract, result.id);
  assert.equal(explicit.status, 'unfulfilled');
  assert.deepEqual(explicit.alternatives[0]!.unmet.map(value => value.reason), ['Interpretation pure — The selected answer contains no state-model content.']);
  const reader = ledger.begin({ producer: agentic() });
  const delivered = reader.association(entry, { content: true, interpretation: 'pure' });
  assert.deepEqual(delivered.content.map(item => item.type), ['statelessness']);
  assert.deepEqual(delivered.declaration.interpretations?.map(value => value.key), ['pure']);
  assert.throws(() => reader.association(entry, { interpretation: 'other' }), /Unknown interpretation/);
  const subject = ledger.investigram(entry.investigram).options[0]!.request.subjects[0]!.subject;
  assert.equal(subject.kind, 'designation');
  assert.deepEqual(subject, { kind: 'designation', association: entry, interpretation: 'pure' });
  assert.notEqual(ledger.invoke({ ...ledger.invocation(result.origin).request, operation: 'examination', resultContract: null, subjects: [{ role: null, subject }] }).result.id,
    ledger.invoke({ ...ledger.invocation(result.origin).request, operation: 'examination', resultContract: null, subjects: [{ role: null, subject: { kind: 'designation', association: entry, interpretation: 'mutable' } }] }).result.id);
  const inspected = selectContributionInspection(store, ledger, [subject]);
  assert.deepEqual(inspected.items, [accepted.item('states', 'plain')]);
  assert.deepEqual(inspected.support.metadata.map(value => value.address.key), ['check']);
  const wrapper = ledger.invoke({ ...ledger.invocation(result.origin).request, resultContract: null }).result;
  submit(ledger, agentic(), handle => {
    handle.association(entry, { content: true });
    return [{ key: 'wrapper', qualification: q('Shared explanation'),
    declarations: [{ key: 'nested', operation: 'add', target: { kind: 'result', result: wrapper.id },
      members: [{ kind: 'association', association: entry }, { kind: 'item', item: accepted.item('states', 'why') }] }] }];
  }, { invocation: wrapper.origin });
  assert.equal(assessFulfillment(ledger, stateBehaviorContract, wrapper.id).status, 'fulfilled');
  assert.deepEqual(assessFulfillment(ledger, stateDiagramContract, wrapper.id).alternatives[0]!.unmet,
    explicit.alternatives[0]!.unmet);
  const wrapped = selectContributionAnswer(store, ledger, { lens: 'test-answer', subject: wrapper.id,
    parameters: {}, result: wrapper.id, contract: null });
  const rendered = arrangeContributionAnswer(resolveContributionAnswer(store, wrapped), 'Wrapped');
  assert.deepEqual(rendered.alternatives.map(value => [value.interpretation, value.diagrams.length, value.options.map(option => option.address.key)]),
    [['mutable', 1, ['both']], ['pure', 0, ['check', 'both']]]);
  for (const alternative of rendered.alternatives) {
    assert.deepEqual(alternative.designation, wrapped.alternatives[0]!.designation);
    assert.ok(alternative.prose.includes('One persistent flag.'));
    const selected = alternative.qualifications.find(group => group.label === 'Interpretation ' + alternative.interpretation)!;
    assert.deepEqual(selected.source.address, entry);
    assert.deepEqual(selected.statements, alternative.interpretation === 'pure'
      ? ['No write survives.', 'Without persistence.'] : ['Reads a retained flag.', 'With persistence.']);
  }
  assert.ok(!JSON.stringify(rendered.alternatives[0]).includes('No write survives.'));
  assert.ok(!JSON.stringify(rendered.alternatives[1]).includes('Reads a retained flag.'));
  ledger.abandon(reader, 'Selection inspected');
});
