import assert from 'node:assert/strict';
import { test } from 'node:test';
import { selectContributionAnswer, resolveContributionAnswer } from '../src/lib/contributions/answers.js';
import { bookAccess } from '../src/lib/application/book.js';
import { ContentCatalog, identificationContract, proseContract } from '../src/lib/contributions/catalog.js';
import { resolveContributionInspection, selectContributionInspection } from '../src/lib/contributions/inspection.js';
import { captureInvestigations } from '../src/lib/contributions/investigations.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import { InvalidAcquisition, InvalidContribution, UnauthorizedContribution } from '../src/lib/contributions/model.js';
import type { InvocationRequest, SubmittedDeclaration, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import { contributionEvaluation } from '../src/lib/contributions/evaluation.js';
import { conductDialog, type DialogInput, type DialogReply } from '../src/lib/contributions/dialog.js';
import { InvestigationUsage } from '../src/lib/investigation/usage.js';
import { investigationBounds } from '../src/lib/investigation/bounds.js';
import { SubmissionShortfall } from '../src/lib/contributions/partial-retention.js';
import { initiation, RequestWork } from '../src/lib/work-attribution.js';
import { captureApplicationRequest } from '../src/lib/application/requests.js';
import { attemptAnswers, isReusableOutcome } from '../src/lib/contributions/outcomes.js';
import type { Referent } from '../src/lib/contributions/referents.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { assess } from './assessment-helpers.js';
import { agentic, caveat, createLedger, evidenceRecord, session, submit as unassessed, submitted, tableContract } from './contribution-helpers.js';

function submit(...[ledger, producer, items, options]: Parameters<typeof unassessed>) {
  const handle = ledger.begin({ producer, invocation: options!.invocation! });
  const investigrams = typeof items === 'function' ? items(handle) : items;
  const assessment = assess(handle, investigrams, 'These entries cover the controlled recovery example. No further findings are warranted.');
  return submitted(ledger.accept([{ production: handle, contribution: { investigrams, assessment, report: options?.report ?? null } }]), handle);
}

const survey = { id: 'survey', audience: 'agent-facing', domain: 'architecture', subjects: ['scope'], cardinality: 'one',
  parameters: {}, resultContracts: [null], maintenance: { answers: 'may-be-empty', dynamic: true } } as const;
const investigations = { survey, required: { ...survey, id: 'required', maintenance: { answers: 'required', dynamic: false } },
  peer: { ...survey, id: 'peer', maintenance: { answers: 'may-be-empty', dynamic: false } },
  guide: { ...survey, id: 'guide', domain: 'book' } } as const;
const request = (operation: string): InvocationRequest => ({ operation, subjects: [{ role: null,
  subject: { kind: 'scope', scope: 'configured-project' } }], parameters: {}, context: [], resultContract: null });
const grounds = { text: 'The evidence covers recovery only.' };
const account = { kind: 'item', item: { investigram: { local: 'work' }, item: 'account' } } as const;
function setup() {
  const store = new MemoryProgramRecordStore();
  store.put([{ kind: 'session', id: session, session, method: 'test/session@1', methods: ['test/session@1'] }]);
  const ledger = new ContributionLedger({ session, investigations, resolvesRecord: id => id === evidenceRecord, catalog: new ContentCatalog([proseContract, tableContract, identificationContract]) });
  const { invocation, result } = ledger.invoke(request('survey'));
  const target = { kind: 'result', result: result.id } as const;
  const member = { kind: 'association', association: { investigram: { local: 'work' }, declaration: 'define' } } as const;
  const work: SubmittedInvestigram = { key: 'work', qualification: caveat, entities: [{ key: 'module', entityKind: 'module' }],
    attributes: ['original', 'destination', 'notes'].map(key => ({ key, type: key === 'notes' ? 'collection' : 'concern',
      meaning: key, label: 'Recovery', entity: { local: 'module' } })),
    items: [{ key: 'account', type: 'test-table', body: { rows: ['timeouts', 'recovery'] } }],
    declarations: [
      { key: 'define', operation: 'add', target: { kind: 'entity', entity: { local: 'module' }, attribute: { local: 'original' } }, members: [account], grounds },
      { key: 'answer', operation: 'add', target, members: [member], grounds },
    ] };
  const publish = (declarations: SubmittedDeclaration[], operation = 'survey') =>
    submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, declarations }],
      { invocation: ledger.invoke(request(operation), { fresh: true }).invocation.id });
  return { ledger, store, result: result.id, invocation: invocation.id, work, target, publish };
}
function populated() {
  const state = setup();
  const first = submit(state.ledger, agentic(), [state.work], { invocation: state.invocation });
  const entity = first.entity('module');
  const attribute = (name: string) => ({ kind: 'entity', entity, attribute: first.acceptance.productions[0]!.attributes![name]! } as const);
  const item = first.item('work', 'account'), members = [{ kind: 'item', item }] as const;
  return { ...state, first, attribute, entity, members, item, entry: first.use('work', 'define'), answer: first.use('work', 'answer') };
}

test('maintenance is captured for the entire Session and registration binds answers before execution', () => {
  const { ledger, result } = setup();
  const { maintenance: _, ...legacy } = survey;
  assert.throws(() => captureInvestigations({ ...investigations, other: { ...legacy, id: 'other' } as never }), /Incompatible/);
  assert.throws(() => new ContributionLedger({ session, investigations: { survey: legacy as never } }), /Incompatible/);
  assert.throws(() => new ContributionLedger({ session }).invoke(request('survey')), UnauthorizedContribution);
  assert.throws(() => captureInvestigations({ survey: { ...survey, firstAnswer: 'required' } as never }), /Incompatible/);
  assert.throws(() => captureInvestigations({ survey: { ...survey, outputs: ['survey'] } as never }), /Incompatible/);
  assert.throws(() => ledger.invoke(request('uncaptured')), UnauthorizedContribution);
  assert.throws(() => ledger.registerPage(request('survey')), UnauthorizedContribution);
  assert.equal(ledger.invoke(request('survey')).result.id, result);
  assert.equal(ledger.registrations().length, 1);
  assert.equal(ledger.attribute(result, 'answers').maintainer, result);
  assert.deepEqual(ledger.attribute(result, 'answers').data, { kind: 'answer', contract: null, requirement: 'may-be-empty' });
  assert.deepEqual(ledger.executionsOf(result), []);
  assert.deepEqual(ledger.designations(result), []);
  assert.equal(ledger.discovery.page({ kind: 'questions', investigation: 'survey' }, 'architecture').entries[0]?.identity, result);
  assert.throws(() => unassessed(createLedger(), agentic(), [{ key: 'x', qualification: caveat, referents: [{ kind: 'inquiry', result: ledger.invoke(request('peer')).result.id }],
    items: [{ key: 'x', type: 'prose', body: { text: 'Unreachable' } }] }]), InvalidContribution);
});

test('a peer cannot supply a first answer or use a local binding in either pool order', () => {
  for (const reverse of [true, false]) for (const answer of [true, false]) {
    const { ledger, work, invocation, target } = setup();
    const peer = ledger.invoke(request('peer')).invocation.id;
    const prior = ledger.position;
    const pool = [{ production: ledger.begin({ producer: agentic(), invocation }), contribution: { investigrams: [work] } },
      { production: ledger.begin({ producer: agentic(), invocation: peer }), contribution: { investigrams: [{ key: 'peer', qualification: caveat,
        declarations: [{ operation: 'add', key: 'supply', target: answer ? target :
          { kind: 'entity', entity: { local: 'module' }, attribute: { local: 'notes' } }, members: [account] }] }] } }];
    assert.throws(() => ledger.accept(reverse ? pool.reverse() : pool), UnauthorizedContribution);
    assert.equal(ledger.position, prior);
    assert.deepEqual(ledger.entities(), []);
    assert.equal(ledger.establishments().length, 2);
    assert.deepEqual(ledger.investigrams(), []);
  }
});

test('conflicts are rejected before publication, collections retain independent uses and compatible moves preserve history', () => {
  const { ledger, entity, result, attribute, publish, members, entry, answer, target } = populated();
  assert.ok(ledger.attributes(entity, 'architecture').every(value => value.maintainer === result));
  const add = { key: 'add', operation: 'add', target: attribute('destination'), members, grounds } as const;
  const replace = { ...add, operation: 'supersede', displaces: [entry] } as const;
  for (const proposal of [add, replace, { ...replace, target, displaces: [answer] }]) {
    const other = { ...proposal, key: 'other', grounds: { text: 'A different proposal.' } };
    for (const pair of [[proposal, other], [other, proposal]]) assert.throws(() => publish(pair), /Competing|Conflicting/);
  }
  assert.throws(() => publish([replace, { operation: 'withdraw', displaces: [entry], key: 'also', grounds }]), /Conflicting/);
  assert.throws(() => publish([{ ...add, target: attribute('original') }]), /standing entry/);
  assert.throws(() => publish([replace], 'peer'), UnauthorizedContribution);
  const note = { ...add, target: attribute('notes') };
  const notes = publish([note, { ...note, key: 'second' }]);
  publish([{ key: 'remove', operation: 'withdraw', displaces: [notes.use('revision', 'add')], grounds }]);
  assert.deepEqual(ledger.entries(entity, note.target.attribute).map(value => value.address), [notes.use('revision', 'second')]);
  assert.throws(() => publish([replace]), /Current reference/);
  const moved = publish([replace, { key: 'retire', operation: 'withdraw', displaces: [answer], grounds }]);
  assert.equal(ledger.standing(entry).state, 'displaced');
  assert.deepEqual(ledger.association(answer).declaration.members, [{ kind: 'association', association: entry }]);
  assert.throws(() => publish([replace]), /standing entry/);
  assert.deepEqual(ledger.entries(entity, add.target.attribute).map(value => value.address), [moved.use('revision', 'add')]);
});

test('exact application selection survives replacement, withdrawal, historical return and re-adoption', () => {
  const { ledger, store, result, entry, answer, members, publish, target } = populated();
  const exact = { kind: 'designation', association: answer } as const;
  const select = () => selectContributionAnswer(store, ledger, { lens: 'trial', subject: result, parameters: {}, result, contract: null });
  const original = select();
  const before = selectContributionInspection(store, ledger, [exact]);
  const replacement = publish([{ key: 'new', operation: 'supersede', target, members, grounds, displaces: [answer] }]);
  const next = replacement.use('revision', 'new');
  assert.throws(() => publish([{ key: 'stale', operation: 'supersede', target, members, grounds, displaces: [answer] }]), /standing/);
  const withdraw = { key: 'withdraw', operation: 'withdraw', grounds, displaces: [next] } as const;
  assert.throws(() => publish([withdraw], 'peer'), UnauthorizedContribution);
  publish([withdraw]);
  const report = submit(ledger, agentic(), [], { invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id, report: { answer: [answer] } });
  assert.deepEqual(attemptAnswers(ledger, ledger.production(report.handle.id), result), [answer]);
  assert.deepEqual(ledger.designations(result), []);
  assert.equal(ledger.attribute(result, 'answers').maintainer, result);
  assert.deepEqual(ledger.responsibilities(result).map(value => value.label), ['Answers', 'Recovery', 'Recovery', 'Recovery']);
  const readopt = { key: 'back', operation: 'add', target, members, grounds } as const;
  assert.throws(() => publish([readopt], 'peer'), UnauthorizedContribution);
  publish([readopt]);
  assert.equal(ledger.designations(result, 'all').length, 3);
  const latest = select();
  assert.equal(latest.alternatives.length, 1);
  assert.deepEqual(latest.history.map(value => value.designation), [answer, next]);
  assert.deepEqual(resolveContributionAnswer(store, original).projection.alternatives.map(value => value.designation), [answer]);
  assert.equal(ledger.standing(entry).state, 'standing');
  const after = bookAccess(store, ledger).acquire({ association: answer });
  assert.equal(after.establishments.length, 2);
  assert.ok(after.establishments.every(value => value.maintainer === result));
  assert.equal(after.uses.find(use => use.address.declaration === 'answer')?.status.standing.state, 'displaced');
  assert.equal(resolveContributionInspection(store, before).projection.support.uses[0]!.status.standing.state, 'standing');
  assert.notEqual(before.id, selectContributionInspection(store, ledger, [exact]).id);
});

test('bounded reverse discovery follows exact historical membership only and records guidance without exposure', () => {
  const { ledger, result, item, entry, answer, entity, attribute, target, invocation } = populated();
  const old = { kind: 'designation', association: answer } as const;
  const original = { kind: 'entry', association: entry } as const;
  const selected = { kind: 'content', item, component: null } as const;
  const component = { ...selected, component: 'recovery' };
  const reader = ledger.begin({ invocation, producer: agentic() });
  const peer = ledger.invoke(request('peer')).invocation.id;
  const guide = ledger.invoke(request('guide')).invocation;
  const object = { kind: 'inquiry', result: guide.result } as const;
  const describe = (id: typeof invocation, refs: Referent[], owner: Referent[] = []) =>
    submit(ledger, agentic(), [{ key: 'comparison', qualification: caveat, referents: owner,
      items: [{ key: 'text', type: 'prose', body: { text: 'Comparison' }, referents: refs }] }], { invocation: id });
  const first = describe(peer, [selected], [component]);
  assert.ok(first.handle.deliveries.every(value => value.purposes.includes('historical-review')));
  const second = describe(peer, [selected]);
  describe(guide.id, [selected], [component]);
  assert.throws(() => describe(peer, [object]), UnauthorizedContribution);
  assert.throws(() => describe(peer, [{ ...component, component: 'missing' }]), InvalidContribution);
  assert.throws(() => describe(peer, [{ ...old, kind: 'entry' }]), InvalidContribution);
  assert.throws(() => reader.references(object), InvalidAcquisition);
  assert.throws(() => reader.references(selected, 'inclusive'), InvalidAcquisition);
  assert.deepEqual(reader.references(old).matches, []);
  assert.equal(reader.references(original, 'inclusive').total, 3);
  const initial = reader.references(old, 'inclusive', { limit: 1 });
  assert.equal(initial.withheld, 2);
  assert.equal(initial.total, 3);
  assert.deepEqual(initial.matches, [{ investigram: first.investigram('comparison'), item: 'text', target: selected }]);
  assert.ok(initial.next);
  describe(peer, [selected]);
  const continuation = initial.next;
  assert.throws(() => reader.references(old, 'exact', { continuation }), InvalidAcquisition);
  assert.throws(() => ledger.begin({ invocation: guide.id, producer: agentic() }).references(old, 'inclusive', { continuation }), InvalidAcquisition);
  const rest = reader.references(old, 'inclusive', { continuation });
  assert.deepEqual(rest.matches, [{ investigram: second.investigram('comparison'), item: 'text', target: selected },
    { investigram: first.investigram('comparison'), item: null, target: component }]);
  const replacement = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat,
    items: [{ key: 'replacement', type: 'prose', body: { text: 'Compare both claims.' } }],
    declarations: [{ operation: 'supersede', key: 'new', target, grounds, displaces: [answer],
      members: [{ kind: 'item', item: { investigram: { local: 'revision' }, item: 'replacement' } }] }] }],
    { invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
  const current = { kind: 'designation', association: replacement.use('revision', 'new') } as const;
  assert.equal(reader.references(old, 'inclusive').total, 4);
  assert.equal(reader.references(current, 'inclusive').total, 0);
  const exact: Referent[] = [old, current, original, { kind: 'inquiry', result }, entity,
    { kind: 'attribute', informand: entity, attribute: attribute('original').attribute },
    { kind: 'registration', ...ledger.registrations()[0]!.address }, { kind: 'investigram', investigram: item.investigram }];
  const comparison = describe(peer, exact);
  for (const ref of exact) assert.equal(reader.references(ref).matches[0]?.investigram, comparison.investigram('comparison'));
  assert.ok(reader.deliveries.every(value => value.kind === 'references' && value.purposes[0] === 'guidance'));
  const delivered = reader.item(first.item('comparison', 'text'));
  assert.deepEqual(delivered.referents, [selected]);
  assert.deepEqual(delivered.owner.referents, [component]);
});

test('the operation can require a designation even with no specialized result contract', () => {
  const { ledger, members, publish } = populated();
  const { result } = ledger.invoke(request('required'));
  const target = { kind: 'result', result: result.id } as const;
  const add = { key: 'first', operation: 'add', target, members, grounds } as const;
  const invocation = ledger.invoke(request('required')).invocation.id;
  assert.throws(() => submit(ledger, agentic(), [{ key: 'prose', qualification: caveat,
    items: [{ key: 'x', type: 'prose', body: { text: 'No designation.' } }] }], { invocation }), /requires a standing answer/);
  const first = submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: [{ key: 'account', type: 'prose', body: { text: 'A required result.' } }],
    declarations: [{ ...add, members: [account] }] }], { invocation }).use('work', 'first');
  assert.throws(() => publish([{ key: 'withdraw', operation: 'withdraw', displaces: [first], grounds }], 'required'),
    /requires a standing answer/);
  assert.deepEqual(ledger.designations(result.id).map(entry => entry.address), [first]);
});

test('moving between two maintainers is forbidden even with compatible types, one Entity and one Domain', () => {
  const { ledger, entity, entry, members, publish } = populated();
  const second = ledger.invoke({ ...request('survey'), context: [{ kind: 'entity', entity }] });
  const owner = submit(ledger, agentic(), [{ key: 'other', qualification: caveat,
    attributes: [{ key: 'other', entity, type: 'concern', label: 'Recovery', meaning: 'Recovery in another context' }],
    items: [{ key: 'discussion', type: 'prose', body: { text: 'A second proposal.' } }] }], { invocation: second.invocation.id });
  const target = { kind: 'entity', entity, attribute: owner.acceptance.productions[0]!.attributes!.other! } as const;
  const move = { operation: 'supersede', key: 'move', target, members, displaces: [entry], grounds } as const;
  assert.throws(() => publish([move]), UnauthorizedContribution);
  assert.throws(() => submit(ledger, agentic(), [{ key: 'other', qualification: caveat, declarations: [move] }],
    { invocation: second.invocation.id }), UnauthorizedContribution);
  assert.equal(ledger.standing(entry).state, 'standing');
  assert.deepEqual(ledger.entries(entity, target.attribute), []);
});

test('a comparison examines two exact designations and retains them independently of later standing', () => {
  const { ledger, answer, entry, item, result, target, publish, invocation } = populated();
  const change = submit(ledger, agentic(), [{ key: 'correction', qualification: caveat, items: [
    { key: 'new', type: 'test-table', body: { rows: ['recovery'] } },
  ], declarations: [{ key: 'corrected', operation: 'supersede', target, displaces: [answer], grounds, members: [
    { kind: 'item', item: { investigram: { local: 'correction' }, item: 'new' } },
  ] }] }], { invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
  const replacement = change.use('correction', 'corrected');
  const context = [answer, replacement].map(association => ({ kind: 'designation', association } as const));
  const compare = ledger.invoke({ ...request('peer'), context });
  const comparison = submit(ledger, agentic(), handle => {
    handle.forPurposes(['fixed-examination'], () => {
      assert.equal(handle.association(answer).maintainer, result);
      assert.deepEqual(handle.association(entry, { content: true }).content[0]!.address, item);
      assert.deepEqual(handle.association(replacement, { content: true }).content[0]!.address, change.item('correction', 'new'));
    });
    return [{ key: 'delta', qualification: caveat, items: [{ key: 'scope', type: 'prose',
      body: { text: 'The second account leaves out timeouts.' }, referents: context }] }];
  }, { invocation: compare.invocation.id });
  publish([{ key: 'retire', operation: 'withdraw', displaces: [replacement], grounds }]);
  const selected = comparison.item('delta', 'scope');
  assert.deepEqual(ledger.item(selected).referents, context);
  const reader = ledger.begin({ invocation, producer: agentic() });
  for (const ref of context) assert.equal(reader.references(ref).matches[0]!.investigram, selected.investigram);
  assert.deepEqual(ledger.status.investigram(selected.investigram).producing, []);
  assert.ok(comparison.handle.deliveries.every(delivery => delivery.purposes.includes('fixed-examination') || delivery.purposes.includes('historical-review')));
});

test('replaying a naming judgment preserves one binding and exact, separately discoverable names', () => {
  const { ledger, entity, invocation, publish } = populated();
  const production = ledger.begin({ producer: agentic(), invocation });
  const names = ['Circuit Breaker', 'Recovery Controller'];
  const contribution: { investigrams: SubmittedInvestigram[] } = { investigrams: [{ key: 'names', qualification: caveat,
    attributes: [{ key: 'name', entity, type: 'concern', label: 'name', meaning: 'Architectural naming alternatives' }],
    items: names.map(name => ({ key: name, type: 'identification', body: { name, designation: name, nameOrigin: 'assigned' } })),
    declarations: [{ key: 'both', operation: 'add', target: { kind: 'entity', entity, attribute: { local: 'name' } }, grounds,
      members: names.map(item => ({ kind: 'item', item: { investigram: { local: 'names' }, item } })) }] }] };
  const assessment = assess(production, contribution.investigrams, 'The two alternative names identify this recovery mechanism.');
  const submitNames = () => ledger.accept([{ production, contribution: { ...contribution, assessment } }], { submissionKey: 'naming' });
  const accepted = submitNames();
  const entry = { investigram: accepted.productions[0]!.investigrams.names!, declaration: 'both' };
  for (const name of names) {
    const matches = ledger.lookupName(name).matches;
    assert.equal(matches.length, 1);
    assert.deepEqual(matches[0]!.association, entry);
    assert.equal(matches[0]!.item.item, name);
  }
  publish([{ operation: 'withdraw', key: 'retire', displaces: [entry], grounds }]);
  assert.equal(submitNames(), accepted);
  assert.equal(ledger.attributes(entity, 'architecture').filter(value => value.label === 'name').length, 1);
  for (const name of names) {
    assert.deepEqual(ledger.lookupName(name).matches, []);
    assert.equal(ledger.lookupName(name, { history: true }).matches[0]!.standing.state, 'displaced');
  }
});

function organizerTrial() {
  const ledger = new ContributionLedger({ session, investigations: {
    organize: { ...survey, id: 'organize', authority: 'book-organizer', domain: 'book', registrations: ['account'],
      maintenance: { answers: 'required', dynamic: false } },
    page: { ...survey, id: 'page', audience: 'human-facing' },
    account: { ...survey, id: 'account', authority: 'book-account' },
  } });
  const { invocation, result } = ledger.invoke(request('organize'));
  return { ledger, invocation: invocation.id, result: result.id };
}

test('refused organizer registration publishes neither a page nor its question or continuing production', () => {
  const { ledger, invocation } = organizerTrial();
  const handle = ledger.begin({ producer: agentic(), invocation });
  const snapshot = () => ({
    position: ledger.position, registrations: ledger.registrations(), definitions: ledger.establishments(),
    questions: ledger.questions('page'), objects: ledger.bookObjects(), productions: ledger.productions(),
    resolved: ledger.resolveInquiry(request('page')).existing,
  });
  const before = snapshot();
  assert.throws(() => ledger.registerInquiry(handle, request('page')), UnauthorizedContribution);
  assert.deepEqual(snapshot(), before);
  const accepted = ledger.registerInquiry(handle, request('account'));
  assert.equal(accepted.node, null);
  assert.equal(ledger.attribute(accepted.result.id, 'answers').maintainer, accepted.result.id);
  assert.equal(ledger.registrations().at(-1)?.production, handle.id);
  ledger.abandon(handle, 'Stopped after independent registration');
  assert.equal(ledger.questions('account').length, 1);
});

test('a maintained organizer cannot publish interim changes before abandoning a fresh execution', () => {
  const { ledger, invocation, result } = organizerTrial();
  const first = submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: [{ key: 'account', type: 'prose', body: { text: 'A controlled survey.' } }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [account], grounds }],
  }], { invocation }).use('work', 'answer');
  const production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('organize'), { fresh: true }).invocation.id });
  const contribution = { investigrams: [{ key: 'interim', qualification: caveat,
    declarations: [{ key: 'remove', operation: 'withdraw', displaces: [first], grounds }] }] };
  const position = ledger.position;
  assert.throws(() => ledger.accept([{ production, contribution }], { intermediate: true, submissionKey: 'early' }), UnauthorizedContribution);
  assert.equal(ledger.position, position);
  ledger.abandon(production, 'Stopped without a final answer');
  assert.deepEqual(ledger.designations(result).map(entry => entry.address), [first]);
  assert.deepEqual(ledger.displacements(first), []);
});

test('a historical member cannot fork a standing successor, including after a second replacement', () => {
  const { ledger, entity, attribute, members, publish } = populated();
  const target = attribute('notes');
  const add = { key: 'note', operation: 'add', target, members, grounds } as const;
  const initial = publish([add, { ...add, key: 'other' }]);
  const one = initial.use('revision', 'note'), other = initial.use('revision', 'other');
  const replace = (...displaces: typeof one[]) => publish([{ ...add, operation: 'supersede', displaces }]).use('revision', 'note');
  const two = replace(one);
  assert.throws(() => replace(one), InvalidContribution);
  const three = replace(two);
  assert.throws(() => replace(one), InvalidContribution);
  assert.throws(() => replace(one, other), InvalidContribution);
  const four = replace(one, three);
  assert.deepEqual(ledger.entries(entity, target.attribute).map(entry => entry.address), [other, four]);
  publish([{ key: 'withdraw', operation: 'withdraw', displaces: [four], grounds }]);
  const five = replace(one);
  assert.deepEqual(ledger.entries(entity, target.attribute).map(entry => entry.address), [other, five]);
});

test('a delivered objection survives interruption and only the recipient can dispose of it on a complete fresh assessment', () => {
  const { ledger, result, entry, attribute } = populated();
  const sender = ledger.begin({ producer: agentic('peer'), invocation: ledger.invoke(request('peer')).invocation.id });
  const advice = { target: entry, grounds: 'Timeouts do not establish a recovery policy.', proposal: 'Explain the limitation.' };
  assert.throws(() => ledger.advise(sender, advice), UnauthorizedContribution);
  const original = ledger.assessment(result)!;
  const source = ledger.acquireAssessment(sender, entry, 'support');
  assert.equal(source.assessment, original.id);
  const note = ledger.report(sender, { kind: 'work-note', text: 'Check the treatment of timeouts.' });
  assert.throws(() => ledger.report(sender, { kind: 'source-relevance', acquisition: 999, explanation: 'No such receipt' }), InvalidContribution);
  const relevance = ledger.report(sender, { kind: 'source-relevance', acquisition: sender.deliveries.length - 1,
    explanation: 'The account mentions recovery but leaves the policy open.' });
  assert.throws(() => ledger.advise(sender, { ...advice, target: { informand: attribute('notes').entity, attribute: attribute('notes').attribute } }),
    UnauthorizedContribution);
  const { advisory, disposition } = ledger.advise(sender, advice);
  assert.equal(disposition, null);
  assert.throws(() => ledger.checkSupport(sender), InvalidAcquisition);
  ledger.abandon(sender, 'The supporting assessment needs work.');
  assert.deepEqual(ledger.reports('architecture', { production: sender.id, through: note.position }).entries, [note]);
  assert.deepEqual(ledger.reports('architecture', { after: note.position }).entries, [relevance]);
  assert.equal(ledger.reports('architecture', { limit: 1 }).remaining, 1);
  assert.equal(ledger.assessment(result), original);
  const open = () => ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
  const failed = open();
  assert.deepEqual(ledger.review(failed).advisories, [advisory]);
  const proposal = assess(failed, [], 'The existing account already states its limits.');
  assert.throws(() => ledger.accept([{ production: failed, contribution: { investigrams: [], assessment: proposal } }]), /Missing advisory disposition/);
  ledger.abandon(failed, 'Incomplete review');
  assert.equal(ledger.advisoryHistory(result, 'architecture').entries[0]!.disposition, null);
  const next = open();
  const repair = assess(next, [], 'The fixture distinguishes timeouts from recovery. The prior scope remains apt.');
  const response = { advisory: advisory.id, outcome: 'reject', reason: 'The existing limitation explicitly excludes a policy claim.' };
  const submit = (values: typeof proposal.values) => ledger.accept([{ production: next, contribution:
    { investigrams: [], assessment: { ...repair, values, responses: [response] } } }]);
  assert.throws(() => submit(repair.values.slice(1)), /Missing assessment/);
  assert.throws(() => submit(repair.values.map(value => ({ ...value, confirm: [] }))), /Missing disposition/);
  assert.equal(ledger.assessment(result), original);
  submit(repair.values);
  const current = ledger.assessment(result)!;
  assert.deepEqual(current.responses, [response]);
  assert.equal(current.previous, original.id);
  assert.equal(ledger.standing(entry).state, 'standing');
  assert.equal(ledger.advisoryHistory(result, 'architecture').entries[0]!.disposition!.assessment, current.id);
  const reader = ledger.begin({ producer: agentic(), invocation: sender.invocation });
  assert.equal(ledger.acquireAssessment(reader, entry, 'support').assessment, current.id);
  const fresh = open();
  assert.throws(() => ledger.acquireAssessment(reader, entry, 'support'), InvalidAcquisition);
  ledger.abandon(fresh, 'No change to earlier obligations');
  ledger.checkSupport(reader);
});

test('unassessed bindings receive independent advice, bundled advice commits once and stale review cannot dispose of new advice', () => {
  const { ledger, invocation, result } = setup();
  const target = { informand: result, attribute: 'answers' };
  const sender = ledger.begin({ producer: agentic('peer'), invocation: ledger.invoke(request('peer')).invocation.id });
  const advisory = { target, grounds: 'Please examine timeouts.' };
  const checkpoint = sender.checkpoint();
  assert.equal(ledger.acquireAssessment(sender, target, 'guidance').assessment, null);
  sender.discard(checkpoint);
  assert.throws(() => ledger.advise(sender, advisory), UnauthorizedContribution);
  ledger.acquireAssessment(sender, target, 'guidance');
  const reader = ledger.begin({ producer: agentic(), invocation });
  const proposal = assess(reader, [], 'The available information warrants no additional answer.');
  const assessment = assess(sender, [], 'The recovery question belongs to the survey. No separate account is needed.');
  const send = (acknowledged: boolean) => ledger.accept([{ production: sender,
    contribution: { investigrams: [], assessment: { ...assessment, acknowledged }, advice: [advisory] } }], { submissionKey: 'advice' });
  assert.throws(() => send(false), /Acknowledge/);
  assert.deepEqual(ledger.advisoryHistory(result, 'architecture').entries, []);
  assert.deepEqual(send(true), send(true));
  const history = ledger.advisoryHistory(result, 'architecture');
  assert.equal(history.entries.length, 1);
  const responses = [{ advisory: history.entries[0]!.advisory.id, outcome: 'accept', reason: 'Considered the requested issue.' }];
  const finish = () => ledger.accept([{ production: reader, contribution: { investigrams: [], assessment: { ...proposal, responses } } }]);
  assert.throws(finish, /Review newly received/);
  const count = reader.deliveries.length;
  assert.deepEqual(ledger.reviewUpdate(reader), { newAdvisories: [history.entries[0]!.advisory] });
  assert.deepEqual(ledger.reviewUpdate(reader), {});
  assert.equal(reader.deliveries.length, count);
  finish();
  assert.equal(ledger.assessments(result).length, 1);
  const book = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('guide')).invocation.id });
  ledger.acquireAssessment(book, target, 'support');
  assert.throws(() => ledger.advise(book, advisory), UnauthorizedContribution);
});

test('uncited acquisition of an assessed empty value prevents downstream corroboration on reassessment', () => {
  const { ledger, store, invocation, result } = setup();
  const target = { informand: result, attribute: 'answers' };
  const capture = () => selectContributionAnswer(store, ledger, { lens: 'trial', subject: result, parameters: {}, result, contract: null });
  const registered = capture();
  assert.equal(registered.assessment, null);
  assert.equal(registered.support.establishments[0]!.maintainer, result);
  const publish = (handle: ReturnType<typeof ledger.begin>) => ledger.accept([{ production: handle, contribution: {
    investigrams: [], assessment: assess(handle, [], 'No additional conclusion warranted on this limited inspection.') } }]);
  publish(ledger.begin({ invocation, producer: agentic() }));
  const empty = capture();
  assert.notEqual(empty.id, registered.id);
  assert.deepEqual(empty.assessment!.values[0]!.entries, []);
  const child = ledger.invoke(request('peer')).invocation;
  const peer = ledger.begin({ invocation: child.id, producer: agentic('peer') });
  ledger.acquireAssessment(peer, target, 'support');
  publish(peer);
  assert.equal(ledger.assessment(child.result)!.support[0]!.assessment, empty.assessment!.id);
  const fresh = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
  const downstream = { informand: child.result, attribute: 'answers' };
  assert.throws(() => ledger.acquireAssessment(fresh, downstream, 'support'), InvalidAcquisition);
  assert.equal(ledger.assessmentRole(fresh, downstream), 'guidance');
  assert.deepEqual(ledger.acquireAssessment(fresh, downstream, 'guidance').path, [child.result, result]);
  ledger.abandon(fresh, 'No evidence for a change');
  assert.equal(capture().id, empty.id);
});

test('a guidance citation, an incomplete receipt and circular local citations cannot ground publication', () => {
  const { ledger, item, entry } = populated();
  const peer = ledger.invoke(request('peer')).invocation;
  const handle = ledger.begin({ invocation: peer.id, producer: agentic('peer') });
  const work: SubmittedInvestigram = { key: 'work', qualification: caveat, items: [
    { key: 'claim', type: 'prose', body: { text: 'The example discusses recovery.' }, support: [item] },
  ] };
  const proposal = assess(handle, [work], 'The example mentions recovery.');
  const publish = (owner = work) => ledger.accept([{ production: handle, contribution: { investigrams: [owner], assessment: proposal } }]);
  ledger.acquireAssessment(handle, entry, 'guidance');
  assert.throws(() => publish(), /eligible evidence/);
  handle.item(item);
  assert.deepEqual(handle.deliveries.at(-1)!.purposes, ['guidance']);
  assert.throws(() => publish(), /direct item lookup or guidance/);
  handle.member(entry, item, { excerptCharacters: 1 });
  assert.throws(() => publish(), /eligible evidence/);
  const cyclic = ['one', 'two'].map((key, i) => ({ key, type: 'prose', body: { text: key },
    support: [{ investigram: { local: 'work' }, item: i ? 'one' : 'two' }] }));
  assert.throws(() => publish({ ...work, items: cyclic }), /[Cc]ircular|[Cc]ycl/);
  assert.equal(ledger.assessment(peer.result), undefined);
  ledger.acquireAssessment(handle, entry, 'support');
  publish();
  assert.ok(ledger.assessment(peer.result));
});

test('every supporting entry route checks the assessment delivered even when membership still stands', () => {
  for (const route of ['entry', 'member', 'designations']) {
    const { ledger, result, entry, item } = populated();
    const peer = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
    const original = ledger.assessment(result)!;
    const received = route === 'entry' ? peer.association(entry) : route === 'member' ? peer.member(entry, item).association
      : peer.designations(result)[0]!;
    assert.equal(received.assessment!.id, original.id);
    assert.equal(received.assessment!.grounds, original.values[0]!.grounds);
    assert.deepEqual(received.assessment!.limitations, ['Fixture only']);
    const proposal = assess(peer, [], 'The delivered grounds suffice.');
    const fresh = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
    const change = assess(fresh, [], 'The recovery account excludes concurrent changes.');
    ledger.accept([{ production: fresh, contribution: { investigrams: [], assessment: change } }]);
    assert.equal(ledger.standing(received.address).state, 'standing');
    assert.throws(() => ledger.accept([{ production: peer, contribution: { investigrams: [], assessment: proposal } }]),
      /Previously delivered support needs reassessment/);
    ledger.abandon(peer, 'Support changed');
  }
});

test('pending program reads cannot authorize independent actions or strand a stopped execution', async () => {
  for (const stop of ['limit', 'advice']) {
    const { ledger, store, entry, result } = populated();
    const inputs: DialogInput[] = [];
    const advice = { kind: 'advise', advice: { target: entry, grounds: 'Check the recovery scope.' } };
    const note = { kind: 'execution-report', report: { kind: 'work-note', text: 'Undelivered read' } };
    let runs = 0;
    const evaluator = contributionEvaluation(store, ledger, { lookup: id => store.lookup(id),
      query: () => ({ status: 'available', records: [store.get(session)], selected: [session], limitations: [] }) },
    new InvestigationUsage(), { bounds: { ...investigationBounds, toolCalls: stop === 'limit' ? 3 : 10 },
      agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
        open() {
          runs++;
          return { close() {}, async exchange(input): Promise<DialogReply> {
            inputs.push(input);
            if (runs > 1) return { kind: 'submit', contribution: { investigrams: [], assessment: {
              previous: null, acknowledged: true, values: [{ target: { informand: input.request.result, attribute: 'answers' },
                confirm: [], scope: 'Fixture', limitations: [], grounds: 'No further conclusion.' }] } } };
            if (inputs.length === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: entry }] };
            if (inputs.length === 2) return { kind: 'tools', requests: [{ kind: 'modules' }, stop === 'limit' ? note : advice,
              ...(stop === 'limit' ? [note] : [])] };
            return { kind: 'tools', requests: [advice] };
          } };
        } } }, async () => {}, new AbortController().signal);
    const evaluate = () => evaluator.evaluate(request('peer'), { ...investigations.peer, subject: 'project',
      method: 'test/peer@1', objective: 'Review recovery.' }, null, { subject: session });
    const first = await evaluate();
    const stopped = first.execution!;
    assert.ok(stopped.production.concluded !== null);
    assert.equal(inputs[1]!.review, undefined);
    assert.deepEqual(ledger.reports('architecture').entries, []);
    if (stop === 'limit') {
      assert.equal(stopped.outcome.kind, 'limit-stop');
      assert.deepEqual(stopped.production.evidence, []);
      assert.ok(!stopped.production.deliveries.some(value => value.kind === 'program-evidence'));
      assert.equal(ledger.advisoryHistory(result, 'architecture').entries.length, 0);
      continue;
    }
    assert.equal(inputs[2]!.responses[1]!.tool, 'unavailable');
    const page = inputs[2]!.responses[0]!;
    assert.equal(page.tool, 'evidence');
    const receipt = stopped.production.deliveries[page.acquisitions![0]!.index]!;
    assert.equal(receipt.kind, 'program-evidence');
    assert.equal(receipt.query.kind, 'modules');
    assert.deepEqual(receipt.records, [session]);
    assert.equal(stopped.outcome.kind, 'requires-reassessment-of-support');
    assert.equal(stopped.outcome.reason, 'automatic-settlement-not-implemented');
    assert.equal(stopped.outcome.inquiry, result);
    const fresh = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
    const proposal = assess(fresh, [], 'The qualification suffices.');
    const responses = ledger.review(fresh).advisories.map(value => ({ advisory: value.id, outcome: 'reject', reason: 'Already qualified.' }));
    assert.equal(responses.length, 1);
    ledger.accept([{ production: fresh, contribution: { investigrams: [], assessment: { ...proposal, responses } } }]);
    const retry = await evaluate();
    assert.equal(retry.reused, false);
    assert.equal(retry.execution!.outcome.kind, 'accepted');
    const reader = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('required')).invocation.id });
    ledger.acquireAssessment(reader, { informand: retry.result, attribute: 'answers' }, 'support');
    ledger.abandon(reader, 'Done');
  }
});

test('confirmation reviews and reaffirms local citations on fresh support with precise attribution', () => {
  const { ledger, entry, item } = populated();
  const peer = ledger.invoke(request('peer')).invocation;
  const opened = ledger.begin({ producer: agentic(), invocation: peer.id });
  ledger.acquireAssessment(opened, entry, 'support');
  const local = { investigram: { local: 'work' }, item: 'detail' };
  const work: SubmittedInvestigram = { key: 'work', qualification: caveat,
    items: [{ key: 'account', type: 'prose', body: { text: 'Recovery is discussed.' }, support: [local] },
      { key: 'detail', type: 'prose', body: { text: 'The account mentions timeouts.' }, support: [item] }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: peer.result },
      members: [account], grounds: { ...grounds, support: [local] } }] };
  const proposal = assess(opened, [work], grounds.text);
  const owner = ledger.accept([{ production: opened, contribution: { investigrams: [work], assessment: proposal } }])
    .productions[0]!.investigrams.work!;
  const initial = ledger.assessment(peer.result)!;
  const fresh = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer'), { fresh: true }).invocation.id });
  const review = ledger.review(fresh);
  assert.deepEqual(review.citedItems.map(value => value.address), [{ investigram: owner, item: 'detail' }]);
  assert.equal(review.assessment!.citations.filter(value => value.support[0]?.item === 'detail').length, 2);
  const retry = assess(fresh, [], grounds.text);
  const confirm = (citations: unknown[]) => ledger.accept([{ production: fresh,
    contribution: { investigrams: [], assessment: { ...retry, citations } } }]);
  assert.throws(() => confirm([]), error => {
    assert.ok(error instanceof SubmissionShortfall);
    assert.deepEqual(error.problems.map(problem => problem.rejectedCitation),
      [{ citedItem: item, target: { investigram: owner, item: 'detail' } }]);
    return true;
  });
  const claim = { investigram: owner, item: 'account' };
  assert.throws(() => confirm([{ target: claim, evidence: [], support: [claim] }]), /Circular/);
  assert.throws(() => confirm([{ target: item, evidence: [], support: [] }]), /still used in the resulting assessment/);
  ledger.acquireAssessment(fresh, entry, 'support');
  confirm([]);
  assert.deepEqual(ledger.assessment(peer.result)!.citations, initial.citations);
  const next = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer'), { fresh: true }).invocation.id });
  ledger.acquireAssessment(next, entry, 'support');
  const remove = { target: claim, evidence: [], support: [] };
  ledger.accept([{ production: next, contribution: { investigrams: [], assessment: {
    ...assess(next, [], grounds.text), citations: [remove] } } }]);
  const latest = ledger.assessment(peer.result)!;
  assert.deepEqual(latest.citations.find(value => 'item' in value.target && value.target.item === 'account'), remove);
  assert.equal(latest.support.length, 1);
  assert.equal(initial.citations.filter(value => value.support[0]?.item === 'detail').length, 2);
});

test('with or without an assessment, fallback excludes guidance citations and their dependents', () => {
  for (const include of [true, false]) {
    const { ledger, entry, item } = populated();
    const peer = ledger.invoke(request('peer')).invocation;
    const handle = ledger.begin({ producer: agentic(), invocation: peer.id });
    ledger.acquireAssessment(handle, entry, 'guidance');
    const work: SubmittedInvestigram = { key: 'work', qualification: caveat, items: [
      { key: 'claim', type: 'prose', body: { text: 'Unsupported' }, support: [item] },
      { key: 'dependent', type: 'prose', body: { text: 'Depends on the claim' }, support: [{ investigram: { local: 'work' }, item: 'claim' }] },
      { key: 'independent', type: 'prose', body: { text: 'Independent' } },
    ] };
    const contribution = { investigrams: [work], ...(include ? { assessment: assess(handle, [work], grounds.text) } : {}) };
    assert.throws(() => ledger.accept([{ production: handle, contribution }]), (error: unknown) => {
      assert.ok(error instanceof SubmissionShortfall);
      const retained = error.retain(1, { kind: 'contract-shortfall', problems: error.problems })[0]!;
      assert.deepEqual(retained.partial!.retained.map(value => value.item), ['independent']);
      assert.deepEqual(retained.partial!.excluded.map(value => value.address.item), ['claim', 'dependent']);
      return true;
    });
    assert.equal(ledger.assessment(peer.result), undefined);
  }
});

test('a long dialog receives one full review and only the new advisory on a later exchange', async () => {
  const { ledger, store, invocation, result, target } = setup();
  const items = Array.from({ length: 50 }, (_, i) => ({ key: String(i), type: 'prose', body: { text: 'a'.repeat(300) } }));
  const members = items.map(({ key }) => ({ kind: 'item' as const, item: { investigram: { local: 'work' }, item: key } }));
  submit(ledger, agentic(), [{ key: 'work', qualification: caveat, items,
    declarations: [{ key: 'answer', operation: 'add', target, members, grounds }] }], { invocation });
  const inputs: DialogInput[] = [];
  const execution = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected query'); } },
    operation: { id: 'survey', method: 'test/survey@1', objective: 'Review recovery.' },
    invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id, check: async () => {},
    agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        inputs.push(input);
        if (inputs.length === 10) {
          const sender = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
          const answers = { informand: result, attribute: 'answers' };
          ledger.acquireAssessment(sender, answers, 'guidance');
          ledger.advise(sender, { target: answers, grounds: 'Verify the recovery scope.' });
          ledger.abandon(sender, 'Sent advice');
        }
        return inputs.length < 20 ? { kind: 'tools', requests: [] } : { kind: 'ended' };
      } }) } });
  assert.equal(inputs.length, 20);
  assert.equal(inputs.filter(input => input.review).length, 1);
  assert.equal(inputs[0]!.review!.entries[0]!.content.length, 50);
  assert.equal(inputs[10]!.newAdvisories![0]!.grounds, 'Verify the recovery scope.');
  assert.equal(inputs.filter(input => input.newAdvisories).length, 1);
  const deliveries = execution.production.deliveries;
  assert.equal(deliveries.filter(value => value.kind === 'item').length, 50);
  assert.deepEqual(inputs[0]!.review!.acquisitions, deliveries.map(({ kind }, index) => ({ kind, index })));
});

test('supersession drops unused citation targets while the same item remains eligible through another entry', () => {
  const { ledger, result, target, answer, item } = populated();
  const production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
  const prior = ledger.assessment(result)!;
  const investigrams: SubmittedInvestigram[] = [{ key: 'work', qualification: caveat,
    items: [{ key: 'account', type: 'prose', body: { text: 'Recovery needs a separate timeout decision.' } }],
    declarations: [{ key: 'replace', operation: 'supersede', target, displaces: [answer], members: [account], grounds }] }];
  const proposal = assess(production, investigrams, 'Retain the original table on the module concern alone.');
  const update = (edit: typeof answer | typeof item) => ledger.accept([{ production, contribution: {
    investigrams, assessment: { ...proposal, citations: [{ target: edit, support: [], evidence: [] }] } } }]);
  assert.throws(() => update(answer), /Omit unused targets after withdrawal or supersession/);
  assert.equal(ledger.assessment(result), prior);
  assert.equal(ledger.standing(answer).state, 'standing');
  update(item);
  assert.equal(ledger.standing(answer).state, 'displaced');
  const current = ledger.assessment(result)!;
  assert.ok(current.citations.some(c => 'item' in c.target && c.target.investigram === item.investigram));
  assert.ok(!current.citations.some(c => 'declaration' in c.target && c.target.investigram === answer.investigram
    && c.target.declaration === answer.declaration));
});

test('reselecting undesignated and displaced items checks the original or replacement citations afresh', () => {
  const { ledger, entry, item } = populated();
  const peer = ledger.invoke(request('peer')).invocation;
  const target = { kind: 'result' as const, result: peer.result };
  const earlier = submit(ledger, agentic(), handle => {
    handle.association(entry, { content: true });
    return [{ key: 'draft', qualification: caveat, items: [
      { key: 'detail', type: 'prose', body: { text: 'The account mentions timeouts.' }, support: [item] },
    ] }];
  }, { invocation: peer.id });
  const detail = earlier.item('draft', 'detail');
  const answer: SubmittedInvestigram = { key: 'work', qualification: caveat,
    declarations: [{ key: 'answer', operation: 'add', target, members: [{ kind: 'item', item: detail }], grounds }] };
  const fresh = () => ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer'), { fresh: true }).invocation.id });
  const first = fresh();
  first.item(detail);
  const proposal = assess(first, [answer], grounds.text);
  const select = () => ledger.accept([{ production: first, contribution: { investigrams: [answer], assessment: proposal } }]);
  assert.throws(select, /Acquire cited material/);
  first.member(entry, item);
  const designation = submitted(select(), first).use('work', 'answer');
  assert.deepEqual(ledger.association(designation).declaration.members, [{ kind: 'item', item: detail }]);
  submit(ledger, agentic(), [{ key: 'retire', qualification: caveat, declarations: [
    { key: 'retire', operation: 'withdraw', displaces: [designation], grounds },
  ] }], { invocation: ledger.invoke(request('peer'), { fresh: true }).invocation.id });
  assert.deepEqual(ledger.assessment(peer.result)!.citations, []);

  const later = fresh();
  later.item(detail);
  const retry = assess(later, [answer], grounds.text);
  const reselect = (record: string) => ledger.accept([{ production: later, contribution: { investigrams: [answer],
    assessment: { ...retry, citations: [{ target: detail, support: [], evidence: [record] }] } } }]);
  assert.throws(() => reselect(evidenceRecord), /Reacquire cited program evidence/);
  later.supplied([evidenceRecord]);
  reselect(evidenceRecord);
  assert.deepEqual(ledger.assessment(peer.result)!.citations.find(value => 'item' in value.target)?.evidence, [evidenceRecord]);
  assert.deepEqual(ledger.item(detail).support, [item]);
  assert.equal(ledger.standing(designation).state, 'displaced');
  assert.equal(ledger.investigram(detail.investigram).production, earlier.handle.id);

  const other = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('required')).invocation.id });
  other.item(detail);
  const foreign = { ...answer, declarations: [{ key: 'answer', operation: 'add' as const,
    target: { kind: 'result' as const, result: ledger.invocation(other.invocation!).result },
    members: [{ kind: 'item' as const, item: detail }], grounds }] };
  assert.throws(() => ledger.accept([{ production: other, contribution: {
    investigrams: [foreign], assessment: assess(other, [foreign], grounds.text) } }]), error => {
    assert.ok(error instanceof SubmissionShortfall);
    assert.match(error.message, /selected external item/);
    assert.deepEqual(error.problems.map(problem => problem.missing), [{ kind: 'external-item', item: detail }]);
    return true;
  });
  ledger.abandon(other, 'No independent receipt');
});

test('a nonexistent program record in a replacement prevents any partial retention', () => {
  const { ledger, item } = populated();
  const handle = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
  const independent = { key: 'note', qualification: caveat, items: [{ key: 'note', type: 'prose', body: { text: 'Independent.' } }] };
  const proposal = assess(handle, [independent], grounds.text);
  const publish = (id: string) => ledger.accept([{ production: handle, contribution: { investigrams: [independent],
    assessment: { ...proposal, citations: [{ target: item, support: [], evidence: [id] }] } } }]);
  assert.throws(() => publish('missing'), (error: unknown) =>
    error instanceof InvalidContribution && !(error instanceof SubmissionShortfall) && /Unknown program evidence/.test(error.message));
  assert.throws(() => publish(evidenceRecord), SubmissionShortfall);
  ledger.abandon(handle, 'No publication');
});

test('a fresh dialog can select a partial item by its original address with reacquired support', async () => {
  const { ledger, store, item, entry } = populated();
  const first = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('required')).invocation.id });
  first.member(entry, item);
  const work = { key: 'work', qualification: caveat, items: [
    { key: 'detail', type: 'prose', body: { text: 'Recovery is discussed.' }, support: [item] },
  ] };
  assert.throws(() => ledger.accept([{ production: first, contribution: {
    investigrams: [work], assessment: assess(first, [work], grounds.text) } }]), (error: unknown) => {
    assert.ok(error instanceof SubmissionShortfall);
    error.retain(1, { kind: 'contract-shortfall', problems: error.problems });
    return true;
  });
  const retained = ledger.production(first.id).partial!.retained[0]!;
  const fresh = ledger.invoke(request('required'), { fresh: true }).invocation;
  const execution = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected query'); } },
    operation: { id: 'required', method: 'test/required@1', objective: 'Finish the answer.' }, invocation: fresh.id, check: async () => {},
    agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
      open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
        if (input.review) {
          const partial = input.responses.find(response => response.tool === 'prior-partial-content')!;
          assert.deepEqual(partial.items, [retained]);
          return { kind: 'tools', requests: [{ kind: 'item', item: partial.items[0] }, { kind: 'member', entry, item }] };
        }
        assert.deepEqual(input.responses.map(value => value.tool), ['contribution', 'contribution']);
        return { kind: 'submit', contribution: { investigrams: [{ key: 'answer', qualification: caveat, declarations: [
          { key: 'answer', operation: 'add', target: { kind: 'result', result: fresh.result }, members: [{ kind: 'item', item: retained }], grounds },
        ] }], assessment: { previous: null, acknowledged: true, values: [{ target: { informand: fresh.result, attribute: 'answers' },
          confirm: [], scope: 'Fixture', limitations: [], grounds: grounds.text }] } } };
      } }) } });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.deepEqual(ledger.designations(fresh.result)[0]!.declaration.members, [{ kind: 'item', item: retained }]);
  assert.equal(ledger.investigram(retained.investigram).production, first.id);
});

test('settlement of a cyclic support graph clears once the last origin clears', async () => {
  const { unsettled } = await import('../src/lib/contributions/settlement.js');
  const a = { obligations: 0, sources: ['B'] };
  const graph = new Map([['A', a], ['B', { obligations: 0, sources: ['A'] }], ['N', { obligations: 0, sources: ['B'] }]]);
  assert.deepEqual([...unsettled(graph)], []);
  a.obligations++;
  assert.deepEqual([...unsettled(graph)], ['A', 'B', 'N']);
  a.obligations--;
  assert.deepEqual([...unsettled(graph)], []);
});

test('whole-value and history reads remember intervening membership changes, exact members renew separately', () => {
  for (const mode of ['current-only', 'all-history', 'empty', 'member'] as const) {
    const { ledger, store, attribute, members, publish, result } = populated();
    const target = attribute('notes');
    const add = (key: string) => publish([{ key, target, operation: 'add', members, grounds }]).use('revision', key);
    const member = mode === 'member' ? add('first') : undefined;
    const invocation = ledger.invoke(request('peer')).invocation;
    const peer = ledger.begin({ invocation: invocation.id, producer: agentic() });
    if (mode === 'empty' || mode === 'member') {
      ledger.acquireAssessment(peer, member ?? { informand: target.entity, attribute: target.attribute }, 'support');
    } else peer.inventory(target, mode);
    const proposal = assess(peer, [], 'Review of a selected note inventory.');
    ledger.accept([{ production: peer, contribution: { investigrams: [], assessment: proposal } }]);
    const select = () => selectContributionAnswer(store, ledger, { lens: 'trial', subject: invocation.result,
      parameters: {}, result: invocation.result, contract: null });
    const earlier = select();
    assert.equal(earlier.settlement!.status, 'settled');
    const original = ledger.assessment(result)!;
    submit(ledger, agentic(), [], { invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
    const renewed = select();
    assert.equal(renewed.settlement!.status, 'settled');
    if (mode !== 'all-history') {
      assert.notEqual(renewed.id, earlier.id);
      assert.equal(renewed.settlement!.basis[0]!.inputs[0]!.assessment, original.id);
      assert.equal(renewed.settlement!.basis[0]!.inputs[0]!.applicable, ledger.assessment(result)!.id);
    } else assert.equal(renewed.id, earlier.id);
    const later = add('extra');
    publish([{ key: 'withdraw', operation: 'withdraw', displaces: [later], grounds }]);
    const current = select();
    assert.equal(current.settlement!.status, mode === 'member' ? 'settled' : 'unsettled');
    assert.equal(resolveContributionAnswer(store, earlier).projection.settlement!.status, 'settled');
    assert.equal(ledger.assessments(invocation.result).length, 1);
  }
});

test('metadata guidance stays independent when the same account switches its exploratory support', () => {
  for (const mode of ['option', 'illustration', 'whole', 'neither', 'direct', 'renewed']) {
    const extra = { ...survey, id: 'second' };
    const ledger = new ContributionLedger({ session, investigations: { ...investigations, second: extra },
      catalog: new ContentCatalog([proseContract]) });
    const begin = (operation: string) => ledger.begin({ producer: agentic(),
      invocation: ledger.invoke(request(operation), { fresh: true }).invocation.id });
    const answer = (operation: string) => ({ informand: ledger.invoke(request(operation)).result.id, attribute: 'answers' });
    const publish = (handle: ReturnType<typeof begin>, reason: string, investigrams: SubmittedInvestigram[] = []) =>
      ledger.accept([{ production: handle, contribution: { investigrams, assessment: assess(handle, investigrams, reason) } }]);
    const x = answer('peer'), y = answer('second'), a = answer('survey'), b = answer('guide');
    publish(begin('peer'), 'No data for X.');
    publish(begin('second'), 'No data for Y.');
    const initial = begin('survey');
    ledger.acquireAssessment(initial, x, 'support');
    const result = publish(initial, 'No stronger conclusion.', [
      { key: 'work', qualification: caveat, items: [{ key: 'account', type: 'prose', body: { text: 'Recovery remains unspecified.' } }],
        declarations: [{ key: 'entry', operation: 'add', target: { kind: 'result', result: a.informand }, grounds, members: [account] }] },
      { key: 'context', qualification: caveat,
        options: [{ key: 'option', meaning: 'Inspect recovery.', request: request('survey') }],
        illustrations: [{ key: 'illustration', diagramType: 'test', inputs: [account.item] }] },
    ]);
    const investigram = result.productions[0]!.investigrams.context!;
    const reader = begin('guide');
    if (mode === 'whole') reader.investigram(investigram);
    else if (mode === 'option' || mode === 'illustration') reader.metadata({ investigram, metadata: mode, key: mode });
    assert.ok(reader.deliveries.every(value => value.purposes.includes('guidance')));
    if (mode === 'direct') ledger.acquireAssessment(reader, x, 'support');
    if (mode === 'renewed') ledger.acquireAssessment(reader, a, 'support');
    publish(reader, 'No entry needed.');
    const fresh = begin('survey');
    ledger.acquireAssessment(fresh, y, 'support');
    publish(fresh, 'No stronger conclusion.');
    publish(begin('peer'), 'The evidence for X changed.');
    const status = () => ledger.settlement(b.informand).status;
    assert.equal(status(), mode === 'direct' ? 'unsettled' : 'settled', mode);
    publish(begin('second'), 'The evidence for Y changed.');
    assert.equal(status(), mode === 'direct' || mode === 'renewed' ? 'unsettled' : 'settled', mode);
  }
});

test('catalogue continuations preserve purpose and registration evidence tracks the first match', () => {
  const { ledger, entity } = populated();
  const invocation = ledger.invoke(request('peer')).invocation;
  const peer = ledger.begin({ invocation: invocation.id, producer: agentic() });
  const browse = () => peer.catalogue(entity, { limit: 1 });
  const page = peer.forPurposes(['guidance'], browse);
  assert.ok(page.next);
  assert.throws(() => peer.catalogue(entity, { continuation: page.next! }), InvalidAcquisition);
  peer.forPurposes(['guidance'], () => peer.catalogue(entity, { continuation: page.next! }));
  assert.equal(peer.discoverScope({ kind: 'questions', investigation: 'required' }).entries.length, 0);
  ledger.accept([{ production: peer, contribution: { investigrams: [], assessment: assess(peer, [], 'No registered requirement yet.') } }]);
  assert.equal(ledger.settlement(invocation.result).status, 'settled');
  ledger.invoke(request('required'));
  ledger.invoke(request('required'), { fresh: true });
  const current = ledger.settlement(invocation.result);
  assert.deepEqual(current.local.map(value => value.kind), ['inventory-changed']);
  const review = ledger.begin({ producer: agentic(), invocation: invocation.id });
  assert.deepEqual(ledger.review(review).changes, [{ ...current.local[0], scope: { kind: 'questions', investigation: 'required' } }]);
  ledger.abandon(review, 'Reviewed registration.');
});

test('resumption links changed evidence to the earlier receipt and requires fresh consideration', async () => {
  for (const mode of ['renew', 'supersede', 'withdraw', 'withdraw-member']) {
    const { ledger, store, result, publish, members, target: answers, answer: entry } = populated();
    const peer = ledger.invoke(request('peer')).invocation;
    const exact = mode !== 'withdraw';
    const target = exact ? entry : { informand: result, attribute: 'answers' };
    const initial = ledger.assessment(result)!;
    const inputs: DialogInput[] = [];
    const execution = await conductDialog({ ledger, store, evidence: { lookup: id => store.lookup(id), query() { throw new Error('No program reads'); } },
      operation: { id: 'peer', method: 'test/peer@1', objective: 'Examine recovery.' },
      invocation: peer.id, check: async () => {},
      agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
        open: () => ({ close() {}, async exchange(input): Promise<DialogReply> {
          inputs.push(input);
          if (inputs.length === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target }] };
          if (inputs.length === 2) {
            if (mode === 'renew') submit(ledger, agentic(), [], { invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
            else publish([mode === 'supersede' ? { key: 'next', operation: 'supersede', target: answers, members, displaces: [entry], grounds }
              : { key: 'withdraw', operation: 'withdraw', displaces: [entry], grounds }]);
            return { kind: 'tools', requests: [] };
          }
          const refresh = inputs[2]!.refreshes?.[0];
          return { kind: 'submit', contribution: { investigrams: [], assessment: { previous: null, acknowledged: true,
            ...(inputs.length > 3 ? { reconsidered: refresh!.acquisition } : {}),
            values: [{ target: { informand: peer.result, attribute: 'answers' }, scope: 'Recovery', grounds: grounds.text, limitations: [], confirm: [] }] } } };
        } }) } });
    if (mode === 'withdraw-member') {
      assert.equal(execution.outcome.kind, 'requires-reassessment-of-support');
      assert.equal(execution.outcome.reason, 'selection-unavailable');
      assert.equal(inputs.length, 2);
      continue;
    }
    assert.equal(execution.outcome.kind, 'accepted');
    const basis = ledger.assessment(peer.result)!.support;
    assert.equal(basis.length, 1);
    assert.equal(basis[0]!.assessment, mode === 'renew' ? initial.id : ledger.assessment(result)!.id);
    if (mode === 'renew') {
      assert.equal(inputs[2]!.refreshes, undefined);
      assert.equal(ledger.settlement(peer.result).basis[0]!.inputs[0]!.applicable, ledger.assessment(result)!.id);
    } else {
      assert.equal(execution.outcome.repairs, 1);
      assert.equal(inputs[3]!.responses[0]!.tool, 'invalid-submission');
      const update = inputs[2]!.refreshes![0]!;
      assert.equal(update.context.length, 1);
      assert.equal((update.value as ReturnType<typeof ledger.acquireAssessment>).entries.length, exact ? 1 : 0);
      assert.equal(execution.production.deliveries[update.acquisition]!.kind, 'refresh');
      assert.ok(update.replaces.some(index => execution.production.deliveries[index]!.kind === 'association'));
    }
  }
});

test('a delivery index in place of a program citation gives repair guidance and publishes nothing', () => {
  const { ledger, invocation, result, work } = setup();
  const producer = ledger.begin({ producer: agentic(), invocation });
  const proposal = assess(producer, [work], grounds.text);
  const items = work.items!.map(item => ({ ...item, evidence: [0] }));
  assert.throws(() => ledger.accept([{ production: producer, contribution: {
    investigrams: [{ ...work, items }], assessment: proposal } }]), /A delivery index cannot be cited/);
  assert.equal(ledger.assessment(result), undefined);
  ledger.accept([{ production: producer, contribution: { investigrams: [work], assessment: proposal } }]);
  assert.equal(ledger.settlement(result).status, 'settled');
});

function peerDialog({ ledger, store }: ReturnType<typeof setup>, respond: (input: DialogInput, turn: number) => DialogReply,
  options: Partial<Pick<import('../src/lib/contributions/dialog.js').DialogOptions, 'evaluate' | 'work' | 'bounds' | 'repairs'>> = {}) {
  let turn = 0;
  return conductDialog({ ledger, store, repairs: 0, ...options,
    evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected program read'); } },
    operation: { id: 'peer', method: 'test/peer@1', objective: 'Review recovery.' },
    invocation: ledger.invoke(request('peer'), { fresh: true }).invocation.id, check: async () => {},
    agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
      open: () => ({ close() {}, async exchange(input) { return respond(input, ++turn); } }) } });
}

function emptyAnswer(input: DialogInput, reconsidered?: number): DialogReply {
  return { kind: 'submit', contribution: { investigrams: [], assessment: { previous: input.review?.assessment?.id ?? null,
    acknowledged: true, ...(reconsidered === undefined ? {} : { reconsidered }), values: [{
      target: { informand: input.request.result, attribute: 'answers' }, scope: 'Recovery', grounds: grounds.text, limitations: [], confirm: [],
    }] } } };
}

function assertSetAside(input: DialogInput) {
  const response = input.responses[0]!;
  assert.equal(response.tool, 'unavailable');
  assert.match(response.limitations.join(' '), /Submission set aside.*Nothing was published.*resubmit/);
}

test('review identifies changed uncited empty inputs and updates them again during submission', async () => {
  const state = setup();
  const { ledger, result, invocation } = state;
  const revise = (reason: string) => {
    const production = ledger.begin({ producer: agentic(), invocation });
    ledger.accept([{ production, contribution: { investigrams: [], assessment: assess(production, [], reason) } }]);
  };
  revise('Full coverage.');
  const peer = ledger.invoke(request('peer')).invocation, reader = ledger.invoke(request('guide')).invocation;
  for (const [caller, source] of [[peer, result], [reader, peer.result]] as const) {
    const production = ledger.begin({ producer: agentic(), invocation: caller.id });
    ledger.acquireAssessment(production, { informand: source, attribute: 'answers' }, 'support');
    ledger.accept([{ production, contribution: { investigrams: [], assessment: assess(production, [], grounds.text) } }]);
  }
  const prior = ledger.assessment(peer.result)!;
  revise('Only partial coverage.');
  assert.equal(ledger.settlement(reader.result).status, 'unsettled');
  let seen = 0;
  const execution = await peerDialog(state, input => {
    assert.deepEqual(input.review!.changes, [{ kind: 'support-changed', input: prior.support[0], current: ledger.assessment(result)!.id }]);
    assert.deepEqual(input.review!.entries, []);
    assert.deepEqual(input.review!.advisories, []);
    if (++seen === 1) {
      assert.match(input.instructions, /review\.changes.*previous execution/);
      revise('Recovery excluded.');
    } else {
      assert.equal(input.refreshes, undefined);
      assert.deepEqual(input.notices, []);
      assertSetAside(input);
      assert.equal(ledger.assessment(peer.result), prior);
    }
    return { kind: 'submit', contribution: { investigrams: [], assessment: { previous: prior.id, acknowledged: true,
      values: prior.values.map(value => ({ target: value.target, confirm: [], reaffirm: 'The independent observation still suffices.' })) } } };
  });
  assert.equal(seen, 2);
  assert.equal(execution.outcome.kind, 'accepted');
  assert.deepEqual(ledger.assessment(peer.result)!.support, []);
  assert.equal(ledger.settlement(reader.result).status, 'settled');
});

const evaluateSurvey = { kind: 'evaluate', request: request('survey'), fresh: true };
const declined = { report: { disposition: 'declined', reason: 'prerequisite' }, delivered() {} } as const;

function objectToEntry({ ledger, entry }: ReturnType<typeof populated>) {
  const critic = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('required')).invocation.id });
  ledger.acquireAssessment(critic, entry, 'guidance');
  ledger.advise(critic, { target: entry, grounds: 'Review the coverage.' });
  ledger.abandon(critic, 'Advice registered.');
}

test('lost dispatched support stops before the next evaluation in the same batch', async () => {
  for (const mode of ['advice', 'combined', 'nested']) {
    const state = populated();
    let launches = 0;
    const execution = await peerDialog(state, (_, turn) => {
      if (turn === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: state.entry }] };
      const advice = { target: state.entry, grounds: 'Question the coverage.' };
      return { kind: 'tools', requests: [mode === 'advice' ? { kind: 'advise', advice }
        : mode === 'combined' ? { ...evaluateSurvey, advice } : evaluateSurvey, evaluateSurvey] };
    }, { evaluate: async () => { launches++; objectToEntry(state); return declined; } });
    assert.equal(launches, mode === 'nested' ? 1 : 0);
    assert.equal(state.ledger.advisoryHistory(state.result, 'architecture').entries.length, 1);
    assert.equal(execution.outcome.kind, 'requires-reassessment-of-support');
    assert.equal(execution.production.deliveries[execution.outcome.acquisition]!.kind, 'item');
  }
});

test('a settled revision ends the batch for refresh, including when the first read awaits dispatch', async () => {
  for (const pending of [false, true]) {
    const state = populated();
    const { ledger, answer: entry, members, target, publish } = state;
    let launches = 0;
    const read = { kind: 'assessment', target: entry };
    const execution = await peerDialog(state, (input, turn) => {
      if (turn === 1) return { kind: 'tools', requests: pending ? [read, evaluateSurvey] : [read] };
      if (!pending && turn === 2) return { kind: 'tools', requests: [evaluateSurvey, evaluateSurvey] };
      assert.deepEqual(input.responses.map(value => value.tool), pending ? ['contribution', 'evaluation'] : ['evaluation', 'unavailable']);
      const update = input.refreshes![0]!;
      assert.equal((update.value as ReturnType<typeof ledger.acquireAssessment>).entries[0]!.address.declaration, 'new');
      return emptyAnswer(input, update.acquisition);
    }, { evaluate: async () => {
      launches++;
      publish([{ key: 'new', operation: 'supersede', target, displaces: [entry], members, grounds }]);
      return declined;
    } });
    assert.equal(execution.outcome.kind, 'accepted');
    assert.equal(launches, 1);
    assert.deepEqual(execution.production.deliveries.flatMap(d => d.kind === 'association' ? d.association.declaration : []),
      ['answer', 'answer', 'new']);
  }
});

test('withholding pending support preserves its work, neighboring receipts and nested report', async () => {
  const state = populated();
  const { ledger, store, entry } = state;
  const work = new RequestWork(initiation(captureApplicationRequest({ kind: 'lens', lens: 'modules',
    designation: { kind: 'configured-project' } })), store);
  const required = ledger.invoke(request('required')).invocation;
  const target = { informand: required.result, attribute: 'answers' };
  submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: [{ key: 'account', type: 'prose', body: { text: 'An independent conclusion.' } }],
    declarations: [{ key: 'other', operation: 'add', target: { kind: 'result', result: required.result }, members: [account], grounds }] }],
  { invocation: required.id });
  let delivered = false;
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: entry },
      { kind: 'assessment', target }, evaluateSurvey] };
    assert.deepEqual(input.responses.map(r => r.tool), ['unavailable', 'contribution', 'evaluation']);
    const sibling = input.responses[1]!;
    assert.equal(sibling.tool, 'contribution');
    assert.deepEqual(sibling.acquisitions, [{ kind: 'definition', index: 1 }, { kind: 'association', index: 2 }, { kind: 'item', index: 3 }]);
    return emptyAnswer(input);
  }, { work, evaluate: async () => { objectToEntry(state); return { ...declined, delivered() { delivered = true; } }; } });
  assert.equal(delivered, true);
  assert.equal(execution.outcome.kind, 'accepted');
  assert.deepEqual(execution.production.deliveries.map(d => d.kind), ['definition', 'definition', 'association', 'item']);
  assert.deepEqual(ledger.assessment(ledger.invoke(request('peer')).result.id)!.support, [
    { target, acquisition: 3, inquiry: required.result, assessment: ledger.assessment(required.result)!.id },
  ]);
  const evidence = work.snapshot().evidence;
  assert.deepEqual(evidence.map(value => value.delivery), ['withheld', 'delivered']);
  assert.ok(evidence[0]!.outcome!.contributions!.some(value => value.kind === 'association'));
});

test('a catalogue change during submission refreshes all old pages together with current coverage and continuation', async () => {
  for (const limited of [false, true]) {
    const state = populated();
    const { entity, ledger } = state;
    const add = (start: number, count: number) => submit(ledger, agentic(), [{ key: 'extend', qualification: caveat,
      attributes: Array.from({ length: count }, (_, index) => ({ entity, key: 'field' + (start + index),
        type: 'concern' as const, label: 'Coverage', meaning: 'Recovery boundary ' + (start + index) })) }],
    { invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id });
    add(0, 38);
    const catalogue = { kind: 'support-catalogue', informand: entity };
    let marker = -1;
    const execution = await peerDialog(state, (input, turn) => {
      const page = () => {
        const response = input.responses[0]!;
        assert.equal(response.tool, 'contribution');
        return response.value as { next: string | null; total: number };
      };
      if (turn === 1) return { kind: 'tools', requests: [catalogue] };
      if (turn === 2) return { kind: 'tools', requests: [{ ...catalogue, continuation: page().next }] };
      if (turn === 3) {
        assert.equal(page().next, null);
        add(38, 1);
        return emptyAnswer(input);
      }
      if (turn === 4) {
        assertSetAside(input);
        assert.equal(input.refreshes!.length, 1);
        const update = input.refreshes![0]!;
        assert.equal(update.replaces.length, 2);
        marker = update.acquisition;
        const current = update.value as { total: number; next: string; complete: boolean };
        assert.equal(current.total, 42);
        assert.equal(current.complete, false);
        assert.ok(current.next);
        return { kind: 'tools', requests: [{ ...catalogue, continuation: current.next }] };
      }
      assert.equal(page().total, 42);
      assert.equal(page().next, null);
      return emptyAnswer(input, marker);
    }, { bounds: { ...investigationBounds, calls: limited ? 3 : 6 } });
    if (limited) {
      assert.equal(execution.outcome.kind, 'limit-stop');
      assert.equal(isReusableOutcome(execution.production.outcome), false);
    } else {
      assert.equal(execution.outcome.kind, 'accepted');
      assert.equal(execution.outcome.repairs, 0);
      assert.deepEqual(ledger.status.inventoryChanges(execution.production), []);
    }
  }
});

test('support checks share settlement at one position and invalidate it on active work and advice', t => {
  const state = populated();
  const { ledger, entry, result } = state;
  const caller = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  const checks = t.mock.method(ledger.status, 'inventoryChanges');
  for (let i = 0; i < 10; i++) assert.equal(ledger.assessmentRole(caller, entry), 'support');
  assert.equal(checks.mock.callCount(), 1);
  const position = ledger.position;
  const active = ledger.begin({ producer: agentic(), invocation: ledger.result(result).origin });
  assert.equal(ledger.position, position);
  assert.equal(ledger.assessmentRole(caller, entry), 'guidance');
  ledger.abandon(active, 'No publication.');
  assert.equal(ledger.assessmentRole(caller, entry), 'support');
  ledger.acquireAssessment(caller, entry, 'support');
  ledger.advise(caller, { target: entry, grounds: 'Question the scope.' });
  assert.equal(ledger.assessmentRole(caller, entry), 'guidance');
  ledger.abandon(caller, 'Question submitted.');
});

test('large supporting discovery refreshes with a bounded page and a usable continuation', async () => {
  const state = setup();
  const { ledger } = state;
  const register = (i: number) => ledger.invoke({ ...request('required'), subjects: [
    { role: 'area' + i, subject: { kind: 'scope', scope: 'configured-project' } }] });
  for (let i = 0; i < 101; i++) register(i);
  const discovery = { kind: 'support-discovery', scope: { kind: 'questions', investigation: 'required' } };
  let marker = -1, offset = 0;
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ ...discovery, limit: 1 }] };
    if (turn === 2) {
      assert.equal(input.responses[0]!.tool, 'contribution');
      register(101);
      return emptyAnswer(input);
    }
    const update = input.refreshes?.[0];
    const response = input.responses[0];
    if (update) marker = update.acquisition;
    const page = (update?.value ?? (response?.tool === 'contribution' && response.value)) as import('../src/lib/contributions/discovery.js').DiscoveryPage;
    assert.equal(page.total, 102);
    assert.equal(page.offset, offset);
    offset += page.entries.length;
    if (page.next) return { kind: 'tools', requests: [{ ...discovery, continuation: page.next }] };
    return emptyAnswer(input, marker);
  });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(offset, 102);
  assert.ok(marker >= 0);
});

test('a current inventory checks newly added maintainers before dispatch and resumption', async () => {
  for (const mode of ['pending', 'dispatched', 'settled']) {
    const state = populated();
    const { ledger, entity } = state;
    const source = ledger.invoke({ ...request('survey'), subjects: [
      { role: 'recovery', subject: { kind: 'scope', scope: 'configured-project' } }] }).invocation;
    const read = { kind: 'inventory', scope: { kind: 'entity', entity, role: 'any' }, inventory: 'current-only' };
    let evaluations = 0;
    const execution = await peerDialog(state, (input, turn) => {
      if (turn === 1) return { kind: 'tools', requests: mode === 'pending' ? [read, evaluateSurvey] : [read] };
      if (mode === 'pending') {
        assert.deepEqual(input.responses.map(response => response.tool), ['unavailable', 'evaluation']);
        assert.equal(input.refreshes, undefined);
        return emptyAnswer(input);
      }
      if (turn === 2) {
        assert.equal(input.responses[0]!.tool, 'contribution');
        return { kind: 'tools', requests: [evaluateSurvey, evaluateSurvey] };
      }
      assert.equal(mode, 'settled');
      return emptyAnswer(input, input.refreshes![0]!.acquisition);
    }, { evaluate: async () => {
      evaluations++;
      const publication = submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
        attributes: [{ key: 'policy', entity, type: 'concern', label: 'Policy', meaning: 'How does recovery work?' }] }],
      { invocation: source.id });
      if (mode !== 'settled') {
        const critic = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('required')).invocation.id });
        const target = { informand: entity, attribute: publication.acceptance.productions[0]!.attributes!.policy! };
        ledger.acquireAssessment(critic, target, 'guidance');
        ledger.advise(critic, { target, grounds: 'Check how timeouts are handled.' });
        ledger.abandon(critic, 'Advice registered.');
      }
      return declined;
    } });
    assert.equal(evaluations, 1);
    const { production, outcome } = execution;
    const peer = ledger.invoke(request('peer')).result.id;
    if (mode === 'dispatched') {
      assert.equal(outcome.kind, 'requires-reassessment-of-support');
      assert.equal(outcome.reason, 'automatic-settlement-not-implemented');
      assert.equal(outcome.inquiry, source.result);
      assert.equal(outcome.assessment, ledger.assessment(source.result)!.id);
      assert.equal(production.deliveries[outcome.acquisition]!.kind, 'scope');
      assert.equal(isReusableOutcome(production.outcome), false);
      assert.equal(ledger.assessment(peer), undefined);
    } else {
      assert.equal(outcome.kind, 'accepted');
      if (mode === 'pending') {
        assert.equal(production.deliveries.some(value => value.kind === 'scope'), false);
        assert.deepEqual(ledger.assessment(peer)!.support, []);
      } else assert.ok(ledger.assessment(peer)!.support.some(value => value.inquiry === source.result));
    }
  }
});

test('only a combined request makes advisory registration a prerequisite for evaluation', async () => {
  for (const mode of ['separate', 'combined', 'limit', 'declined', 'oversize']) {
    const state = setup();
    const target = { informand: state.result, attribute: 'answers' };
    const advice = { target, grounds: 'Review exclusions.' + (mode === 'oversize' ? 'x'.repeat(80_000) : '') };
    let launches = 0;
    const execution = await peerDialog(state, (input, turn) => {
      if (turn === 1) return { kind: 'tools', requests: [{ kind: 'definition', ...target }] };
      if (turn === 2) {
        assert.equal(input.responses[0]!.tool, 'contribution');
        if (mode === 'separate' || mode === 'combined') {
          const producer = state.ledger.begin({ producer: agentic(), invocation: state.invocation });
          state.ledger.accept([{ production: producer, contribution: { investigrams: [], assessment: assess(producer, [], grounds.text) } }]);
        }
        return { kind: 'tools', requests: mode === 'separate' ? [{ kind: 'advise', advice }, evaluateSurvey] : [{ ...evaluateSurvey, advice }] };
      }
      const [registration, evaluation] = input.responses;
      assert.equal(registration!.tool, ['separate', 'combined'].includes(mode) ? 'unavailable' : 'contribution');
      if (mode === 'combined') {
        assert.equal(evaluation!.tool, 'unavailable');
        assert.match(JSON.stringify(evaluation), /never started/);
      } else assert.equal(evaluation!.tool, 'evaluation');
      return emptyAnswer(input);
    }, { bounds: { ...investigationBounds, toolCalls: mode === 'limit' ? 2 : 10 },
      evaluate: async (_, tool, __, recipient) => {
        assert.equal(recipient, mode === 'separate' ? undefined : state.result);
        assert.equal(tool.advice, undefined);
        launches++;
        return declined;
      } });
    assert.equal(execution.outcome.kind, mode === 'limit' ? 'limit-stop' : 'accepted', mode);
    assert.equal(launches, ['limit', 'combined'].includes(mode) ? 0 : 1, mode);
    const history = state.ledger.advisoryHistory(state.result, 'architecture').entries;
    assert.equal(history.length, ['separate', 'combined'].includes(mode) ? 0 : 1, mode);
  }
});

test('advisory history distinguishes invalid identities from empty and pending inquiry histories', async () => {
  const state = setup();
  const { ledger, invocation, result } = state;
  const book = ledger.invoke(request('guide')).result.id;
  const target = { informand: result, attribute: 'answers' };
  const history = (inquiry: string) => ({ kind: 'advisory-history', inquiry });
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [history(result), { kind: 'definition', ...target }] };
    if (turn === 2) {
      const initial = input.responses[0]!;
      assert.equal(initial.tool, 'contribution');
      assert.deepEqual(initial.value, { entries: [], remaining: 0, next: null });
      return { kind: 'tools', requests: [{ kind: 'advise', advice: { target, grounds: 'Review exclusions.' } }] };
    }
    if (turn === 3) return { kind: 'tools', requests: [
      history(invocation), history('unknown'), history(book), history(result),
    ] };
    assert.equal(turn, 4);
    assert.deepEqual(input.responses.map(response => response.tool),
      ['unavailable', 'unavailable', 'unavailable', 'contribution']);
    for (const refused of input.responses.slice(0, 2)) {
      assert.equal(refused.tool, 'unavailable');
      assert.match(refused.limitations.join(' '), /Missing Query result/);
    }
    const pending = input.responses[3]!;
    assert.equal(pending.tool, 'contribution');
    assert.deepEqual(pending.purposes, ['guidance']);
    const actual = ledger.advisoryHistory(result, 'architecture');
    assert.equal(actual.entries.length, 1);
    assert.equal(actual.entries[0]!.disposition, null);
    assert.deepEqual(pending.value, actual);
    return emptyAnswer(input);
  });
  assert.equal(execution.outcome.kind, 'accepted');
});

test('history can resume within one publication without acquiring support or fabricating a review', () => {
  const { ledger, result, invocation } = setup();
  const target = { informand: result, attribute: 'answers' };
  const sender = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  ledger.acquireAssessment(sender, target, 'guidance');
  const advice = Array.from({ length: 23 }, (_, index) => ({ target, grounds: 'Review case ' + index }));
  ledger.accept([{ production: sender, contribution: { investigrams: [], advice, assessment: assess(sender, [], grounds.text) } }]);
  const first = ledger.advisoryHistory(result, 'architecture');
  assert.equal(first.remaining, 3);
  assert.throws(() => ledger.advisoryHistory(ledger.invoke(request('peer')).result.id, 'architecture', first.next!), InvalidAcquisition);
  const rest = ledger.advisoryHistory(result, 'architecture', first.next!);
  assert.equal(rest.next, null);
  assert.deepEqual([...first.entries, ...rest.entries].map(entry => entry.advisory.grounds), advice.map(value => value.grounds));
  const reader = ledger.begin({ producer: agentic(), invocation });
  assert.equal(ledger.pendingReview(reader), true);
  const assessment = assess(reader, [], grounds.text);
  const responses = ledger.advisoryHistory(result, 'architecture', 0, 100).entries.map(entry =>
    ({ advisory: entry.advisory.id, outcome: 'reject', reason: 'Outside the assessed scope.' }));
  ledger.accept([{ production: reader, contribution: { investigrams: [], assessment: { ...assessment, responses } } }]);
  assert.ok(first.entries.every(entry => entry.disposition === null));
  const now = ledger.advisoryHistory(result, 'architecture', first.next!);
  assert.ok(now.entries.every(entry => entry.disposition?.outcome === 'reject'));
  assert.deepEqual(ledger.assessment(result)!.support, []);
});

test('advice arriving during submission is delivered before publication without consuming a repair', async () => {
  const state = setup();
  const { ledger } = state;
  let exchanges = 0;
  const execution = await peerDialog(state, (input, turn) => {
    exchanges++;
    const proposal = emptyAnswer(input);
    if (turn === 1) {
      const critic = ledger.begin({ producer: agentic(), invocation: state.invocation });
      const target = { informand: input.request.result, attribute: 'answers' };
      ledger.acquireAssessment(critic, target, 'guidance');
      ledger.advise(critic, { target, grounds: 'Review the limits of this observation.' });
      ledger.abandon(critic, 'Independent advice.');
      return proposal;
    }
    assertSetAside(input);
    assert.equal(ledger.assessment(input.request.result), undefined);
    assert.equal(input.newAdvisories!.length, 1);
    const advisory = input.newAdvisories![0]!;
    return { kind: 'submit', contribution: { investigrams: [], assessment: { previous: null, acknowledged: true,
      values: [{ target: advisory.target, scope: 'Recovery', grounds: grounds.text, limitations: ['Timing excluded.'], confirm: [] }],
      responses: [{ advisory: advisory.id, outcome: 'accept', reason: 'Exclude timing.' }] } } };
  });
  assert.equal(exchanges, 2);
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.outcome.repairs, 0);
});

test('an assessed cancellation excerpt identifies the exact use and discloses unread material after an oversized read fails', async () => {
  const state = setup();
  const { ledger, work, target, result } = state;
  const body = { text: 'Cancellation always prevents publication. ' + 'x'.repeat(71_600) + 'Exception after finalization.' };
  const first = submit(ledger, agentic(), [{ ...work, items: [{ key: 'account', type: 'prose', body },
    { key: 'detail', type: 'prose', body: { text: 'An exception applies.' } }],
    declarations: [{ key: 'answer', operation: 'add', target, grounds, members: [account,
      { kind: 'item', item: { investigram: { local: 'work' }, item: 'detail' } }] }] }], { invocation: state.invocation });
  const entry = first.use('work', 'answer'), item = first.item('work', 'account');
  const advice = { kind: 'advise', advice: { target: entry, grounds: 'The opening guarantee needs a qualification.' } };
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: entry }] };
    if (turn === 2) {
      assert.equal(input.responses[0]!.tool, 'unavailable');
      return { kind: 'tools', requests: [advice, { kind: 'item', item, excerptCharacters: 3500 }] };
    }
    if (turn === 3) {
      assert.deepEqual(input.responses.map(r => r.tool), ['unavailable', 'contribution']);
      return { kind: 'tools', requests: [advice, { kind: 'member', entry, item, excerptCharacters: 3500 }] };
    }
    assert.equal(turn, 4);
    assert.deepEqual(input.responses.map(r => r.tool), ['unavailable', 'contribution']);
    return { kind: 'tools', requests: [advice] };
  });
  assert.equal(execution.outcome.kind, 'requires-reassessment-of-support');
  const reader = ledger.begin({ producer: agentic(), invocation: state.invocation });
  const review = ledger.review(reader);
  assert.equal(review.advisories.length, 1);
  const objection = review.advisories[0]!;
  assert.deepEqual(objection.target, entry);
  assert.equal(objection.assessment, ledger.assessment(result)!.id);
  const { ranges, excerpts, omittedMembers } = objection.receipt!;
  assert.equal(ranges.length, 1);
  const { first: start, last } = ranges[0]!;
  assert.deepEqual(execution.production.deliveries.slice(start, last + 1).map(d => d.kind), ['association', 'item']);
  assert.equal(excerpts.length, 1);
  assert.equal(excerpts[0]!.text, JSON.stringify(body).slice(0, 3500));
  assert.deepEqual(excerpts[0]!.excerpt, { deliveredCharacters: 3500, omittedCharacters: JSON.stringify(body).length - 3500 });
  assert.deepEqual(omittedMembers, [{ entry, member: { kind: 'item', item: first.item('work', 'detail') } }]);
  ledger.abandon(reader, 'Review receipt checked');

  // The first objection prevents supporting use, but another investigator
  // can still question the same passage before the maintainer responds.
  const second = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'member', entry, item, excerptCharacters: 300 }] };
    const response = input.responses[0]!;
    assert.equal(response.tool, 'contribution');
    assert.deepEqual(response.purposes, ['guidance']);
    if (turn === 2) return { kind: 'tools', requests: [advice] };
    assert.equal(response.kind, 'advise');
    return { kind: 'ended' };
  });
  const notices = ledger.advisoryHistory(result, 'architecture').entries;
  assert.equal(notices.length, 2);
  assert.equal(notices[1]!.advisory.production, second.production.id);
  assert.equal(notices[1]!.advisory.receipt!.excerpts[0]!.text.length, 300);
});

test('advice combines separate member reads only for the selected entry and assessment', () => {
  const { ledger, invocation, target, result } = setup();
  const keys = ['claim', 'exception', 'limits'];
  const first = submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: keys.map(key => ({ key, type: 'prose', body: { text: key } })),
    declarations: [{ key: 'answer', operation: 'add', target, grounds,
      members: keys.map(item => ({ kind: 'item', item: { investigram: { local: 'work' }, item } })) }] }], { invocation });
  const entry = first.use('work', 'answer');
  const reader = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  const read = (key: string, excerptCharacters?: number) => reader.forPurposes(['guidance'], () =>
    reader.member(entry, first.item('work', key), excerptCharacters === undefined ? {} : { excerptCharacters }));

  read('limits');
  submit(ledger, agentic(), [], { invocation });
  const claim = read('claim', 12);
  const checkpoint = reader.checkpoint();
  read('limits');
  reader.discard(checkpoint);
  reader.item(first.item('work', 'limits'), { excerptCharacters: 7 });
  read('claim', 5);
  read('exception');
  const { advisory } = ledger.advise(reader, { target: entry, grounds: 'The exception contradicts the opening claim.' });
  assert.equal(advisory.assessment, ledger.assessment(result)!.id);
  assert.deepEqual(advisory.receipt!.ranges, [{ first: 2, last: 3 }, { first: 5, last: 6 }, { first: 7, last: 8 }]);
  assert.deepEqual(advisory.receipt!.excerpts.map(value => value.text), [claim.item.excerpt!.text]);
  assert.deepEqual(advisory.receipt!.omittedMembers, [{ entry, member: { kind: 'item', item: first.item('work', 'limits') } }]);
  ledger.abandon(reader, 'Separate reads checked');
});

test('assessment delivery permits exact entry advice without promoting an excerpt to collection coverage', () => {
  const { ledger, attribute, members, item, publish, answer, entry, result } = populated();
  const notes = attribute('notes');
  const note = publish([{ key: 'note', operation: 'add', target: notes, members, grounds }]).use('revision', 'note');
  const collection = { informand: notes.entity, attribute: notes.attribute };
  const reader = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  const advise = (target: typeof note | typeof collection) => ledger.advise(reader, { target, grounds: grounds.text }).advisory;
  const checkpoint = reader.checkpoint();
  reader.member(note, item, { excerptCharacters: 5 });
  reader.discard(checkpoint);
  reader.item(item);
  assert.throws(() => advise(note), UnauthorizedContribution);
  reader.forPurposes(['fixed-examination'], () => reader.member(note, item, { excerptCharacters: 5 }));
  assert.throws(() => advise(collection), UnauthorizedContribution);
  assert.equal(advise(note).receipt!.excerpts.length, 1);
  ledger.acquireAssessment(reader, { informand: result, attribute: 'answers' }, 'guidance');
  assert.throws(() => advise(entry), UnauthorizedContribution);
  assert.deepEqual(advise(answer).receipt!.omittedMembers, [{ entry: answer, member: { kind: 'association', association: entry } }]);
  ledger.acquireAssessment(reader, collection, 'guidance');
  assert.equal(advise(note).receipt!.excerpts.length, 0);
  assert.equal(advise(collection).assessment, ledger.assessment(result)!.id);
  ledger.checkSupport(reader);
  ledger.abandon(reader, 'Exact and whole targets checked');
});

test('history distinguishes the disposition of each objection from changes in their shared assessment', () => {
  const { ledger, invocation, result, work } = setup();
  const sender = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  const target = { informand: result, attribute: 'answers' };
  ledger.acquireAssessment(sender, target, 'guidance');
  const accept = ledger.advise(sender, { target, grounds: 'Describe timeouts.' }).advisory;
  const reject = ledger.advise(sender, { target, grounds: 'Include an unconditional retry promise.' }).advisory;
  ledger.abandon(sender, 'Advice registered');
  const producer = ledger.begin({ producer: agentic(), invocation });
  const assessment = assess(producer, [work], grounds.text);
  ledger.accept([{ production: producer, contribution: { investigrams: [work], assessment: { ...assessment, responses: [
    { advisory: accept.id, outcome: 'accept', reason: 'Describe the recovery timing.' },
    { advisory: reject.id, outcome: 'reject', reason: 'There is no retry guarantee.' },
  ] } } }]);
  const history = ledger.advisoryHistory(result, 'architecture').entries;
  assert.deepEqual(history.map(entry => entry.disposition!.outcome), ['accept', 'reject']);
  const publication = ledger.assessment(result)!;
  assert.ok(publication.values.some(value => value.changes.length > 0));
  for (const entry of history) {
    assert.equal(entry.disposition!.assessment, publication.id);
    assert.deepEqual(entry.changesInDisposingAssessment, publication.values.flatMap(value => value.changes));
    assert.ok(!('changes' in entry));
  }
});

test('a hosted reassessment reads a late qualification and answers an advisory with the delivered handles', async () => {
  const { openAIDialogAgent } = await import('../src/lib/investigation/openai/contribution-protocol.js');
  const { ledger, store, work, result, invocation } = setup();
  const text = 'x'.repeat(205_000) + 'Only pending requests are cancellable.';
  const first = submit(ledger, agentic(), [{ ...work, items: [{ key: 'account', type: 'prose', body: { text } }] }], { invocation });
  const entry = first.use('work', 'define');
  const peer = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  peer.forPurposes(['guidance'], () => peer.association(entry));
  const { advisory } = ledger.advise(peer, { target: entry, grounds: 'Does this cover completed requests?' });
  ledger.abandon(peer, 'Question raised');
  let pages = 0, body = '';
  const reason = 'The account explicitly excludes completed requests.';
  const agent = openAIDialogAgent('test-only', { fetch: async (_url, options) => {
    const message = JSON.parse(JSON.parse(String(options!.body)).input.at(-1).content);
    const { excerpt, next } = message.reviewPage;
    body += excerpt;
    pages++;
    const review = next === null ? JSON.parse(body) as NonNullable<DialogInput['review']> : undefined;
    if (review) {
      assert.equal(body.includes(session), false);
      assert.ok(body.includes('Only pending requests are cancellable.'));
      assert.equal(review.advisories[0]!.grounds, advisory.grounds);
    }
    const args = review ? { investigrams: [], assessment: { previous: review.assessment!.id, acknowledged: true,
      values: review.assessment!.values.map(value => ({ target: value.target, confirm: value.entries, reaffirm: reason })),
      responses: [{ advisory: review.advisories[0]!.id, outcome: 'reject', reason }] } }
      : { requests: [{ kind: 'continue-review', continuation: next }] };
    return Response.json({ object: 'response', id: 'resp', status: 'completed', model: 'gpt-6-sol', output: [
      { type: 'function_call', id: 'fc_' + pages, call_id: 'call_' + pages, status: 'completed',
        name: review ? 'submit_contribution' : 'request_information', arguments: JSON.stringify(args) }] });
  } });
  const { trialAgent } = await import(new URL('../../scripts/trial-agent.mjs', import.meta.url).href);
  let logged = 0;
  const instrumented = trialAgent(agent, (exchange: ReturnType<typeof agent.open>['exchange']) =>
    (...args: Parameters<typeof exchange>) => { logged++; return exchange(...args); });
  const execution = await conductDialog({ ledger, store, agent: instrumented, invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id,
    operation: { id: 'survey', objective: 'Check cancellation.', method: 'test/survey@1' }, repairs: 0,
    check: async () => {}, evidence: { lookup: id => store.lookup(id), query() { throw new Error('Unexpected program read'); } } });
  assert.equal(execution.outcome.kind, 'accepted', JSON.stringify(execution.outcome).slice(0, 500));
  assert.ok(pages >= 3);
  assert.equal(logged, pages);
  assert.equal(execution.production.deliveries.filter(receipt => receipt.kind === 'review-page').length, pages);
  assert.deepEqual(ledger.assessment(result)!.responses, [{ advisory: advisory.id, outcome: 'reject', reason }]);
});

test('assessment references distinguish confirmation from the entry and its members through dialog discovery', async () => {
  const state = populated();
  const { ledger, result, attribute, members, publish, invocation } = state;
  const collection = attribute('notes');
  const changes = ['x', 'y', 'z'].map(key => ({ key, operation: 'add' as const, target: collection, grounds, members }));
  const entry = publish(changes).use('revision', 'x');
  const prior = { kind: 'assessment', inquiry: result, assessment: ledger.assessment(result)!.id } as const;
  const question = submit(ledger, agentic(), [{ key: 'question', qualification: caveat, referents: [prior],
    items: [{ key: 'note', type: 'prose', body: { text: 'Does this collection cover delayed cancellation?' } }] }],
    { invocation: ledger.invoke(request('peer')).invocation.id });
  submit(ledger, agentic(), [], { invocation });
  const current = { ...prior, assessment: ledger.assessment(result)!.id };
  const reference = { kind: 'entry', association: entry };
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [
      { kind: 'history', scope: { kind: 'assessments', entry } },
      ...[prior, current, reference].map(referent => ({ kind: 'references', referent })),
      { kind: 'references', referent: reference, match: 'inclusive' },
    ] };
    const pages = input.responses.map(response => {
      assert.equal(response.tool, 'contribution');
      assert.deepEqual(response.purposes, ['guidance']);
      return response.value as { total: number; entries: { assessment: string }[]; matches: { investigram: string }[] };
    });
    assert.deepEqual(pages.map(page => page.total), [2, 1, 0, 0, 0]);
    assert.deepEqual(pages[0]!.entries.map(entry => entry.assessment), [prior.assessment, current.assessment]);
    assert.equal(pages[1]!.matches[0]!.investigram, question.investigram('question'));
    return { kind: 'ended' };
  });
  assert.equal(execution.production.deliveries.filter(value => value.kind === 'references').length, 4);
  const other = ledger.invoke(request('peer')).result.id;
  assert.throws(() => ledger.references({ ...prior, inquiry: other }, 'architecture', 'exact', {}), InvalidAcquisition);
});

test('history includes failures without reports and preserves earlier pages across later attempts at the same position', () => {
  const { ledger, result, invocation } = setup();
  const reader = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('peer')).invocation.id });
  const failed = () => ledger.abandon(ledger.begin({ producer: agentic(), invocation }), 'Private failure detail');
  const first = failed(), second = failed();
  const scope = { kind: 'executions', inquiry: result } as const;
  const page = reader.history(scope, { limit: 1 });
  assert.equal(page.entries[0]!.production, first.id);
  assert.ok(page.next);
  const third = failed();
  assert.equal(ledger.position, page.capturedAt);
  const next = reader.history(scope, { continuation: page.next });
  assert.deepEqual(next.entries.map(entry => entry.production), [second.id]);
  assert.ok(!JSON.stringify(next).includes('Private failure detail'));
  assert.equal(reader.history(scope).entries.at(-1)!.production, third.id);
  const writer = ledger.begin({ invocation, producer: agentic() });
  const note = ledger.report(writer, { kind: 'work-note', text: 'No explanation yet.' });
  const outcome = { kind: 'outcome', production: writer.id } as const;
  assert.throws(() => reader.references(outcome), InvalidAcquisition);
  ledger.abandon(writer, 'No explanation');
  const report = { kind: 'execution-report', report: note.id } as const;
  const refs = [outcome, report];
  const author = ledger.invoke(request('peer')).invocation.id;
  const record = submit(ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: [{ key: 'attempt', type: 'prose', referents: refs, body: { text: 'The attempt ended without an answer.' } }] }], { invocation: author });
  for (const ref of refs) assert.equal(reader.references(ref).matches[0]!.investigram, record.investigram('work'));
  const book = ledger.invoke(request('guide')).invocation;
  const restricted = ledger.begin({ invocation: book.id, producer: agentic() });
  const privateNote = ledger.report(restricted, { kind: 'work-note', text: 'Private note' });
  ledger.abandon(restricted, 'Private result');
  assert.throws(() => reader.history({ ...scope, inquiry: book.result }), InvalidAcquisition);
  assert.throws(() => reader.references({ kind: 'outcome', production: restricted.id }), InvalidAcquisition);
  assert.throws(() => reader.references({ kind: 'execution-report', report: privateNote.id }), InvalidAcquisition);
  assert.ok(reader.deliveries.every(delivery => delivery.purposes[0] === 'guidance'));
  ledger.abandon(reader, 'History checked');
});

function interpretedAnswer(shared: boolean, detailText = 'Requests may time out.', accountText = 'Requests wait.') {
  const state = setup();
  const detail = { kind: 'item', item: { investigram: { local: 'work' }, item: 'detail' } } as const;
  const first = submit(state.ledger, agentic(), [{ key: 'work', qualification: caveat,
    items: [{ key: 'account', type: 'prose', body: { text: accountText } },
      { key: 'detail', type: 'prose', body: { text: detailText } }],
    declarations: [{ key: 'answer', operation: 'add', target: state.target, grounds,
      members: shared ? [account] : [account, detail], interpretations: [
        { key: 'a', members: [account], grounds: 'Normal operation.', limitations: ['Default settings.'] },
        { key: 'b', members: [shared ? account : detail], grounds: 'Alternative explanation.', limitations: ['Deadline configured.'] },
      ] }] }], { invocation: state.invocation });
  return { ...state, entry: first.use('work', 'answer'), detail: first.item('work', 'detail') };
}

function endorse(input: DialogInput, entry: ReturnType<typeof interpretedAnswer>['entry']): DialogReply {
  const result = input.request.result;
  return { kind: 'submit', contribution: { investigrams: [{ key: 'endorse', qualification: caveat,
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result }, grounds,
      members: [{ kind: 'association', association: entry }] }] }],
    assessment: { previous: null, acknowledged: true, values: [{ target: { informand: result, attribute: 'answers' },
      scope: 'Requests', confirm: [], grounds: grounds.text, limitations: [] }] } } };
}

test('unknown bundled advice targets allow repair without publishing the answer or earlier advice', async () => {
  for (const mistake of ['attribute', 'declaration', 'proposed']) {
    const state = populated();
    const { ledger, result, answer } = state;
    const advice = { target: answer, grounds: 'Clarify the scope of recovery.' };
    const execution = await peerDialog(state, (input, turn) => {
      if (turn === 1) return { kind: 'tools', requests: [{ kind: 'assessment', target: answer }] };
      if (turn === 3) {
        const refusal = input.responses[0]!;
        assert.equal(refusal.tool, 'invalid-submission');
        assert.match(refusal.problem, mistake === 'attribute' ? /Missing attribute/ : /Missing declaration/);
        assert.ok(!refusal.problem.includes(session));
        assert.deepEqual(ledger.advisoryHistory(result, 'architecture').entries, []);
        assert.equal(ledger.assessment(input.request.result), undefined);
      }
      const target = mistake === 'attribute' ? { informand: result, attribute: 'answer' }
        : mistake === 'declaration' ? { ...answer, declaration: 'answers' }
        : { investigram: { local: 'work' }, declaration: 'answer' };
      return { kind: 'submit', contribution: {
        investigrams: [{ key: 'work', qualification: caveat,
          items: [{ key: 'account', type: 'prose', body: { text: 'Recovery remains uncertain.' } }],
          declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result },
            members: [account], grounds }] }],
        assessment: { previous: null, acknowledged: true, values: [{ target: { informand: input.request.result, attribute: 'answers' },
          scope: 'Recovery', confirm: [], grounds: grounds.text, limitations: [] }] },
        advice: turn === 2 ? [advice, { ...advice, target }] : [advice],
      } };
    }, { repairs: 1 });
    assert.equal(execution.outcome.kind, 'accepted');
    assert.equal(execution.outcome.repairs, 1);
    assert.equal(ledger.designations(ledger.questions('peer')[0]!.result).length, 1);
    assert.equal(ledger.advisoryHistory(result, 'architecture').entries.length, 1);
  }
});

test('missing declaration diagnostics keep canonical addresses out of investigator prose', async () => {
  const state = populated();
  const entry = { ...state.entry, declaration: 'use' };
  assert.throws(() => state.ledger.association(entry), error =>
    error instanceof Error && error.message.includes(entry.investigram));
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'entry', entry }] };
    const refusal = input.responses[0]!;
    assert.equal(refusal.tool, 'unavailable');
    assert.match(refusal.limitations.join(' '), /Missing declaration/);
    assert.ok(!JSON.stringify(refusal).includes(session));
    return emptyAnswer(input);
  });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.ok(!execution.production.deliveries.some(d => d.kind === 'association'));
});

for (const mixed of [false, true]) test(`one repair identifies ineligible support${mixed ? ' and unsupplied records' : ''} on items and declaration grounds`, async () => {
  const state = interpretedAnswer(false);
  const { entry, detail, ledger } = state;
  const allowed = { investigram: entry.investigram, item: 'account' };
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [
      { kind: 'contribution', investigram: entry.investigram },
      { kind: 'member', entry, item: allowed, interpretation: 'a' },
    ] };
    if (turn === 2) {
      const [whole, member] = input.responses;
      assert.equal(whole!.tool, 'contribution');
      assert.deepEqual(whole!.purposes, ['support']);
      type Item = import('../src/lib/contributions/production.js').DeliveredItem;
      assert.deepEqual((whole!.value as { items: Item[] }).items.map(item => [item.address, item.purposes]),
        [[allowed, ['guidance']], [detail, ['guidance']]]);
      assert.equal(member!.tool, 'contribution');
      assert.deepEqual((member!.value as { item: Item }).item.purposes, ['support']);
    } else {
      assert.equal(turn, 3);
      const refusal = input.responses[0]!;
      assert.equal(refusal.tool, 'invalid-submission');
      const investigram = { local: 'work' };
      assert.equal(refusal.rejectedCitations?.length, mixed ? 4 : 2);
      assert.deepEqual(new Set(refusal.rejectedCitations), new Set([
        ...(mixed ? [
          { record: evidenceRecord, target: { investigram, item: 'account' } },
          { record: evidenceRecord, target: { investigram, declaration: 'answer' } },
        ] : []),
        { citedItem: detail, target: { investigram, item: 'account' } },
        { citedItem: detail, target: { investigram, declaration: 'answer' } },
      ]));
    }
    const support = turn === 2 ? [allowed, detail] : [allowed];
    const evidence = mixed && turn === 2 ? [evidenceRecord] : [];
    const result = input.request.result;
    return { kind: 'submit', contribution: {
      investigrams: [{ key: 'work', qualification: caveat,
        items: [{ key: 'account', type: 'prose', body: { text: 'Requests wait.' }, support, evidence }],
        declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result },
          members: [account], grounds: { ...grounds, support, evidence } }] }],
      assessment: { previous: null, acknowledged: true, values: [{ target: { informand: result, attribute: 'answers' },
        scope: 'Requests', confirm: [], grounds: grounds.text, limitations: [] }] },
    } };
  }, { repairs: 1 });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.outcome.repairs, 1);
  assert.deepEqual(execution.production.deliveries.flatMap(d => d.kind === 'item' ? [d.purposes] : []),
    [['guidance'], ['guidance'], ['support']]);
  const peer = ledger.questions('peer')[0]!;
  assert.deepEqual(ledger.assessment(peer.result)!.citations.map(c => c.support), [[allowed], [allowed]]);
});

test('mixed invalid citations prevent partial retention of the submission', async () => {
  const state = interpretedAnswer(false);
  const execution = await peerDialog(state, input => {
    const result = input.request.result;
    return { kind: 'submit', contribution: {
      investigrams: [{ key: 'work', qualification: caveat, items: [
        { key: 'account', type: 'prose', body: { text: 'Requests wait.' }, evidence: [evidenceRecord], support: [state.detail] },
        { key: 'other', type: 'prose', body: { text: 'Independent observation.' } },
      ], declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result }, members: [account], grounds }] }],
      assessment: { previous: null, acknowledged: true, values: [{ target: { informand: result, attribute: 'answers' },
        scope: 'Requests', confirm: [], grounds: grounds.text, limitations: [] }] },
    } };
  });
  assert.equal(execution.outcome.kind, 'invalid-submission');
  assert.deepEqual(execution.production.investigrams, []);
  assert.equal(state.ledger.assessment(state.ledger.questions('peer')[0]!.result), undefined);
});

test('repair identifies the displaced entry that cannot support a new answer', async () => {
  const state = populated();
  state.publish([{ key: 'withdraw', operation: 'withdraw', grounds, displaces: [state.answer] }]);
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return endorse(input, state.answer);
    const refusal = input.responses[0]!;
    assert.equal(refusal.tool, 'invalid-submission');
    assert.match(refusal.problem, /eligible standing entry/);
    assert.deepEqual(refusal.missing, [{ kind: 'entry', entry: state.answer }]);
    return emptyAnswer(input);
  }, { repairs: 1 });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.outcome.repairs, 1);
});

test('adopting a module entry requires a supporting receipt even when its address is known', async () => {
  const state = populated();
  const { entry } = state;
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 2) {
      const refusal = input.responses[0]!;
      assert.equal(refusal.tool, 'invalid-submission');
      assert.deepEqual(refusal.missing, [{ kind: 'entry', entry }]);
      return { kind: 'tools', requests: [{ kind: 'entry', entry, content: true }] };
    }
    return endorse(input, entry);
  }, { repairs: 1 });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.outcome.repairs, 1);
});

test('repair identifies the missing nested answer and acquiring it completes support', async () => {
  const state = interpretedAnswer(false);
  const { ledger, entry } = state;
  const wrapper = ledger.invoke(request('required')).invocation;
  const outer = submit(ledger, agentic(), handle => {
    handle.association(entry, { content: true });
    return [{ key: 'wrapper', qualification: caveat, declarations: [{ key: 'outer', operation: 'add',
      target: { kind: 'result', result: wrapper.result }, grounds, members: [{ kind: 'association', association: entry }] }] }];
  }, { invocation: wrapper.id }).use('wrapper', 'outer');
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'entry', entry: outer, content: true }] };
    if (turn === 3) {
      const response = input.responses[0]!;
      assert.equal(response.tool, 'invalid-submission');
      assert.match(response.problem, /nested entry "answer"/);
      assert.deepEqual(response.missing, [{ kind: 'entry', entry }]);
      return { kind: 'tools', requests: [{ ...response.missing![0], content: true }] };
    }
    return endorse(input, outer);
  }, { repairs: 1 });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.outcome.repairs, 1);
});

test('an oversized answer can still be adopted when individual readings fit', async () => {
  const state = interpretedAnswer(false, 'x'.repeat(32_000), 'y'.repeat(32_000));
  const { entry } = state;
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'entry', entry, content: true }] };
    if (turn === 2) {
      const response = input.responses[0]!;
      assert.equal(response.tool, 'unavailable');
      assert.doesNotMatch(response.limitations.join(' '), /cannot be adopted/);
      return { kind: 'tools', requests: ['a', 'b'].map(interpretation => ({ kind: 'entry', entry, interpretation, content: true })) };
    }
    return endorse(input, entry);
  });
  assert.equal(execution.outcome.kind, 'accepted');
});

test('an oversized member prevents whole adoption even after an excerpt', async () => {
  const state = interpretedAnswer(false, 'x'.repeat(80_000));
  const { entry, detail } = state;
  const execution = await peerDialog(state, (input, turn) => {
    if (turn === 1) return { kind: 'tools', requests: [{ kind: 'entry', entry, content: true }] };
    const response = input.responses[0]!;
    if (turn === 2) {
      assert.equal(response.tool, 'unavailable');
      assert.match(response.limitations.join(' '), /cannot be adopted whole/);
      return { kind: 'tools', requests: [{ kind: 'entry', entry, interpretation: 'a', content: true },
        { kind: 'member', entry, item: detail, interpretation: 'b', excerptCharacters: 12 }] };
    }
    if (turn === 3) return endorse(input, entry);
    assert.equal(response.tool, 'invalid-submission');
    assert.match(response.problem, /item "detail".*entry "answer".*cannot be adopted whole.*exceeds the 60000-character/);
    assert.deepEqual(response.missing, [{ kind: 'member', entry, item: detail }]);
    return emptyAnswer(input);
  }, { repairs: 1 });
  assert.equal(execution.outcome.kind, 'accepted');
  assert.equal(execution.outcome.repairs, 1);
  assert.equal(state.ledger.designations(state.ledger.invoke(request('peer')).result.id).length, 0);
});

test('guidance and excerpts cannot complete supporting coverage of an answer', () => {
  const { ledger, entry, detail } = interpretedAnswer(false);
  const peer = ledger.invoke(request('peer')).invocation;
  const handle = ledger.begin({ invocation: peer.id, producer: agentic('peer') });
  const work: SubmittedInvestigram = { key: 'work', qualification: caveat, declarations: [
    { key: 'answer', operation: 'add', target: { kind: 'result', result: peer.result }, grounds,
      members: [{ kind: 'association', association: entry }] },
  ] };
  const assessment = assess(handle, [work], grounds.text);
  const publish = () => ledger.accept([{ production: handle, contribution: { investigrams: [work], assessment } }]);
  const first = handle.association(entry, { interpretation: 'a', content: true });
  assert.ok(!first.assessment!.citations.some(value => 'item' in value.target && value.target.item === 'detail'));
  handle.forPurposes(['guidance'], () => handle.association(entry, { interpretation: 'b', content: true }));
  assert.throws(publish, /whole answer/);
  handle.member(entry, detail, { interpretation: 'b', excerptCharacters: 1 });
  assert.throws(publish, /whole answer/);
  handle.member(entry, detail, { interpretation: 'b' });
  publish();
  assert.equal(ledger.designations(peer.result).length, 1);
});

for (const shared of [true, false]) {
  test('adopting an answer requires supporting receipts for all readings and members, shared=' + shared, async () => {
    for (const mode of ['one', 'both', 'whole', 'grounds']) {
      const state = interpretedAnswer(shared);
      const { ledger, entry } = state;
      const execution = await peerDialog(state, (input, turn) => {
        if (turn === 1) {
          const read = { kind: 'entry', entry, content: mode !== 'grounds' };
          return { kind: 'tools', requests: mode === 'whole' || mode === 'grounds' ? [read]
            : (mode === 'both' ? ['a', 'b'] : ['a']).map(interpretation => ({ ...read, interpretation })) };
        }
        const value = input.responses[0]!;
        assert.equal(value.tool, 'contribution');
        assert.deepEqual(value.purposes, ['support']);
        if (mode === 'one') {
          assert.deepEqual((value.value as { omittedInterpretations: string[] }).omittedInterpretations, ['b']);
          assert.doesNotMatch(JSON.stringify(value), /Alternative explanation|Deadline configured|Requests may time out/);
        }
        return endorse(input, entry);
      });
      const accepted = mode === 'both' || mode === 'whole';
      const peer = ledger.invoke(request('peer')).result.id;
      assert.equal(ledger.designations(peer).length, Number(accepted), JSON.stringify(execution.outcome));
      assert.equal(!!ledger.assessment(peer), accepted);
      if (!accepted) assert.match(JSON.stringify(execution.outcome), /whole answer/);
      if (mode === 'one') {
        assert.equal(execution.outcome.kind, 'contract-shortfall');
        assert.deepEqual(execution.outcome.problems[0]!.missing, { kind: 'entry', entry, interpretation: 'b' });
      }
    }
  });

  test('advisory receipts separate omitted interpretations from omitted items, shared=' + shared, () => {
    const { ledger, entry, detail } = interpretedAnswer(shared);
    const peer = ledger.begin({ invocation: ledger.invoke(request('peer')).invocation.id, producer: agentic() });
    const read = (interpretation: string) => peer.forPurposes(['guidance'], () =>
      peer.association(entry, { interpretation, content: true }));
    read('a');
    const advise = (grounds: string) => ledger.advise(peer, { target: entry, grounds }).advisory.receipt!;
    const partial = advise('Check the default settings.');
    assert.deepEqual(partial.omittedInterpretations, [{ entry, interpretation: 'b' }]);
    assert.deepEqual(partial.omittedMembers, shared ? [] : [{ entry, member: { kind: 'item', item: detail } }]);
    read('b');
    const complete = advise('Compare the two explanations.');
    assert.deepEqual(complete.omittedInterpretations, []);
    assert.deepEqual(complete.omittedMembers, []);
    assert.equal(partial.omittedInterpretations.length, 1);
    ledger.abandon(peer, 'Comparison complete');
  });
}

function compareInputs({ ledger, store }: ReturnType<typeof setup>) {
  const seen: DialogInput[] = [];
  const evaluator = contributionEvaluation(store, ledger, { lookup: id => store.lookup(id),
    query() { throw new Error('Unexpected evidence request'); } }, new InvestigationUsage(), {
    agent: { identity: { provider: 'test', model: 'controlled', origin: 'scripted', configuration: {} },
      open: () => ({ close() {}, async exchange(input) { seen.push(input); return emptyAnswer(input); } }) },
  }, async () => {}, new AbortController().signal);
  const evaluate = (question: InvocationRequest, fresh = false) => evaluator.evaluate(question,
    { ...investigations.peer, subject: 'project', method: 'test/peer@1', objective: 'Compare the supplied judgments.' },
    null, { subject: session, fresh });
  return { seen, evaluate };
}

test('an inquiry cannot reuse its own judgment through a required current input', async () => {
  const state = populated();
  const { blockedInput } = await import('../src/lib/contributions/required-inputs.js');
  const { ledger, result, invocation } = state;
  const peer = ledger.invoke(request('peer'));
  submit(ledger, agentic(), handle => {
    ledger.acquireAssessment(handle, { informand: result, attribute: 'answers' }, 'support');
    return [];
  }, { invocation: peer.invocation.id });
  assert.equal(ledger.settlement(peer.result.id).status, 'settled');
  // Probe preparation directly. Registration fixes the inputs, and an active
  // recipient also prevents an investigator from forming the reverse edge.
  const recipient = ledger.invocation(invocation);
  const target = { informand: peer.result.id, attribute: 'answers' };
  const refusal = blockedInput(ledger, { ...recipient, request: { ...recipient.request, inputs: [{ kind: 'current', target }] } });
  assert.equal(refusal?.reason, 'ineligible');
  assert.deepEqual(refusal?.path, [peer.result.id]);
  assert.equal(blockedInput(ledger, { ...recipient, request: { ...recipient.request,
    inputs: [{ kind: 'fixed', target, assessment: ledger.assessment(peer.result.id)!.id }] } }), undefined);
});

test('a retained option preserves fixed context and assessment while current support follows the binding', async () => {
  const state = interpretedAnswer(false);
  const { ledger, result, entry } = state;
  const { seen, evaluate } = compareInputs(state);
  const alpha = ledger.assessment(result)!;
  const target = { informand: result, attribute: 'answers' };
  const fixed = { kind: 'fixed', target, assessment: alpha.id } as const;
  const current = { kind: 'current', target } as const;
  const optionRequest = { ...request('peer'), context: [{ kind: 'designation' as const, association: entry }], inputs: [fixed, current] };
  const options = (question: InvocationRequest) => submit(ledger, agentic(), [{ key: 'options', qualification: caveat,
    options: [{ key: 'compare', meaning: 'Compare original and current judgments.', request: question }] }],
    { invocation: ledger.invoke(request('peer')).invocation.id });
  assert.throws(() => options({ ...optionRequest, inputs: [{ kind: 'current', target: entry } as never] }), /required attribute/);
  assert.throws(() => options({ ...optionRequest, inputs: [{ ...fixed, assessment: evidenceRecord }] }), /selected assessment/);
  const owner = options(optionRequest).investigram('options');
  const option = { investigram: owner, key: 'compare' };
  const question = { ...ledger.investigram(owner).options[0]!.request, option };
  assert.throws(() => ledger.invoke({ ...question, inputs: [fixed] }), /differs from the retained option/);
  const initial = await evaluate(question);
  assert.equal(initial.execution?.outcome.kind, 'accepted');
  const inputReads = (input: DialogInput) => input.responses.flatMap(response =>
    response.tool === 'contribution' && response.kind === 'assessment'
      ? [{ purposes: response.purposes, value: response.value as ReturnType<typeof ledger.acquireAssessment> }] : []);
  const first = inputReads(seen[0]!);
  assert.deepEqual(first.map(read => [read.purposes, read.value.assessment]), [[['fixed-examination'], alpha.id], [['support'], alpha.id]]);
  assert.deepEqual(ledger.assessment(initial.result)!.support.map(value => value.target), [target]);
  const critic = ledger.begin({ invocation: ledger.invoke(request('peer')).invocation.id, producer: agentic() });
  ledger.acquireAssessment(critic, target, 'guidance');
  const { advisory } = ledger.advise(critic, { target, grounds: 'Recheck the timeout explanation.' });
  ledger.abandon(critic, 'Asked for review');
  assert.equal((await evaluate(question)).reused, true);
  const blocked = await evaluate(question, true);
  assert.equal(blocked.blocked?.reason, 'automatic-settlement-not-implemented');
  assert.deepEqual(blocked.blocked?.path, [result]);
  assert.equal(ledger.executionsOf(initial.result).length, 1);
  assert.equal(seen.length, 1);
  const fixedOnly = await evaluate({ ...optionRequest, inputs: [fixed] });
  assert.equal(fixedOnly.execution?.outcome.kind, 'accepted');
  assert.deepEqual(ledger.assessment(fixedOnly.result)!.support, []);
  const producer = ledger.begin({ invocation: ledger.invoke(request('survey'), { fresh: true }).invocation.id, producer: agentic() });
  const work: SubmittedInvestigram = { key: 'withdraw', qualification: caveat,
    declarations: [{ key: 'remove', operation: 'withdraw', displaces: [entry], grounds }] };
  ledger.accept([{ production: producer, contribution: { investigrams: [work], assessment: {
    ...assess(producer, [work], 'The earlier explanation is unsupported.'), responses: [
      { advisory: advisory.id, outcome: 'accept', reason: 'Withdraw the account.' },
    ] } } }]);
  const revised = await evaluate(question, true);
  assert.equal(revised.execution?.outcome.kind, 'accepted');
  const [historical, present] = inputReads(seen.at(-1)!);
  assert.equal(historical!.value.assessment, alpha.id);
  assert.equal(historical!.value.entries[0]!.status.standing.state, 'displaced');
  assert.equal(present!.value.assessment, ledger.assessment(result)!.id);
  assert.deepEqual(present!.value.entries, []);
  assert.deepEqual(ledger.assessment(initial.result)!.support.map(value => value.assessment), [present!.value.assessment]);
  assert.deepEqual(initial.execution!.production.deliveries.filter(d => d.kind === 'association').map(d => d.purposes),
    [['fixed-examination'], ['fixed-examination'], ['support']]);
});

test('a required fixed assessment that exceeds delivery limits leaves no target execution', async () => {
  const state = interpretedAnswer(false, 'x'.repeat(80_000));
  const { ledger, result } = state;
  const { evaluate, seen } = compareInputs(state);
  const question: InvocationRequest = { ...request('peer'), inputs: [{ kind: 'fixed',
    target: { informand: result, attribute: 'answers' }, assessment: ledger.assessment(result)!.id }] };
  const blocked = await evaluate(question);
  assert.equal(blocked.blocked?.reason, 'input-unavailable');
  assert.equal(seen.length, 0);
  assert.deepEqual(ledger.executionsOf(blocked.result), []);
  const bypass = ledger.begin({ invocation: blocked.invocation.id, producer: agentic() });
  const assessment = assess(bypass, [], 'No decision.');
  assert.throws(() => ledger.accept([{ production: bypass, contribution: { investigrams: [], assessment } }]), /required fixed and current/);
  ledger.abandon(bypass, 'Missing receipt');
});
