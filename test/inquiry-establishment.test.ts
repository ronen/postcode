import assert from 'node:assert/strict';
import test from 'node:test';
import { ContentCatalog, proseContract } from '../src/lib/contributions/catalog.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import { selectContributionInspection } from '../src/lib/contributions/inspection.js';
import { availableSubject, exactSubjectShape } from '../src/lib/contributions/subjects.js';
import type { InvestigationContract } from '../src/lib/contributions/investigations.js';
import type { InvocationRequest, SubmittedContribution } from '../src/lib/contributions/model.js';
import { MemoryProgramRecordStore } from '../src/lib/memory-store.js';
import { agentic, caveat, derived, mechanical, session, submit, tableContract } from './contribution-helpers.js';

const topic: InvestigationContract = { id: 'research-topic', identity: 'explicit', firstAnswer: 'required', subjects: [], cardinality: 'none',
  resultContracts: ['table', null], parameters: {}, audience: 'human-facing', domain: 'architecture' };
const focus: InvestigationContract = { ...topic, id: 'organizing-focus', domain: 'book', audience: 'agent-facing', authority: 'book-account' };
const ordinary: InvestigationContract = { id: 'local-assessment', subjects: ['scope'], cardinality: 'one',
  resultContracts: [null], parameters: {}, audience: 'human-facing', domain: 'architecture' };
const characterization: InvestigationContract = { id: 'node-characterization', subjects: ['book-object'], cardinality: 'one', resultContracts: [null],
  parameters: {}, audience: 'agent-facing', domain: 'book', authority: 'book-account' };
const survey: InvestigationContract = { ...ordinary, id: 'organizer', registrations: [focus.id, characterization.id], outputs: [focus.id, characterization.id], domain: 'book', audience: 'agent-facing', authority: 'book-organizer' };
const project = { kind: 'scope' as const, scope: 'configured-project' };
const ledgerForTest = () => new ContributionLedger({ session, investigations: Object.fromEntries([topic, focus, ordinary, survey, characterization].map(c => [c.id, c])),
  catalog: new ContentCatalog([proseContract, tableContract]),
  resultContract: id => id === 'table' ? { id, requirements: [{ kind: 'content', type: 'test-table', description: 'A table of assessed findings.' }] } : undefined });
const request = (contract: InvestigationContract): InvocationRequest => ({ operation: contract.id, subjects: contract.cardinality === 'none' ? [] : [{ role: null, subject: project }],
  resultContract: contract.resultContracts[0]!, parameters: {}, context: [] });
const inquiry = (contract: InvestigationContract, key: string) => ({ key, request: { operation: contract.id, subjects: request(contract).subjects.map(s => s.subject) } });
const account = (key: string, type: 'test-table' | 'prose', book = false) => ({ key, qualification: book ? caveat : derived,
  items: [{ key: 'brief', type, body: type === 'prose' ? { text: 'same brief' } : { rows: ['same brief'] } }],
  declarations: [{ key: 'answer', operation: 'add' as const, target: { kind: 'result' as const, result: { local: key } },
    members: [{ kind: 'item' as const, item: { investigram: { local: key }, item: 'brief' } }] }] });

test('mixed creation validates before publication, and transport replay returns the exact accepted receipt', () => {
  const ledger = ledgerForTest(), production = ledger.begin({ producer: mechanical() });
  const inquiries = [inquiry(topic, 'one'), inquiry(topic, 'two'), inquiry(ordinary, 'ordinary')];
  const send = (contribution: SubmittedContribution) => ledger.accept([{ production, contribution }], { submissionKey: 'first-message' });
  for (const invalid of [[account('one', 'test-table')], [account('one', 'prose'), account('two', 'test-table')]]) {
    assert.throws(() => send({ inquiries, investigrams: invalid }), /first answer|no test-table/);
    assert.deepEqual([ledger.registrations(), ledger.investigrams(), ledger.position], [[], [], 0]);
  }
  const contribution = { inquiries, investigrams: [account('one', 'test-table'), account('two', 'test-table')] };
  const accepted = send(contribution), ids = accepted.productions[0]!.inquiries!;
  assert.equal(send(structuredClone(contribution)), accepted);
  assert.throws(() => send({ ...contribution, inquiries: inquiries.slice(1) }), /different work/);
  assert.notEqual(ids.one, ids.two);
  assert.equal(ledger.registrations().length, 3);
  assert.equal(ledger.invoke(request(ordinary)).result.id, ids.ordinary);
  const selected = ledger.invoke(request(topic), { result: ids.one! });
  const fresh = ledger.invoke(request(topic), { result: ids.one!, fresh: true });
  assert.equal(selected.result, fresh.result);
  assert.notEqual(selected.invocation.id, fresh.invocation.id);
  assert.throws(() => ledger.invoke(request(ordinary), { result: ids.one! }), /different fixed request/);
  assert.throws(() => ledger.invoke({ ...request(topic), resultContract: null }, { result: ids.one! }), /different fixed request/);
  assert.deepEqual(ledger.executionsOf(ids.one!), []);
  assert.throws(() => ledger.invoke(request(topic)), /supplied first answer/);
  assert.throws(() => ledger.registerPage(request(topic)), /supplied first answer/);
  assert.equal(ledger.registerPage(request(topic), undefined, ids.two!).result, ids.two);
});

test('keyed submissions accept undefined optional fields and replay the exact accepted body', () => {
  const ledger = ledgerForTest(), production = ledger.begin({ producer: mechanical() });
  const proposal = inquiry(ordinary, 'assessment');
  const request = { ...proposal.request, parameters: undefined };
  const inquiries = [{ ...proposal, request }];
  const contribution = { inquiries, investigrams: [], report: undefined };
  const send = (body: unknown) => ledger.accept([{ production, contribution: body }], { submissionKey: 'message' });

  assert.throws(() => send({ ...contribution, unexpected: undefined }), /Unexpected contribution field/);
  const accepted = send(contribution);
  assert.equal(send({ report: undefined, investigrams: [], inquiries: structuredClone(inquiries) }), accepted);
  assert.throws(() => send({ ...contribution, unexpected: undefined }), /different work/);
  assert.throws(() => send({ ...contribution, report: 'undefined' }), /different work/);
  assert.equal(ledger.questions(ordinary.id).length, 1);
});

test('focused inquiry discovery follows the answered contract and survives revision and withdrawal', () => {
  const ledger = ledgerForTest(), investigator = ledger.invoke(request(survey)).invocation;
  const scope = { kind: 'questions' as const, investigation: focus.id };
  const observer = submit(ledger, agentic(), handle => {
    assert.deepEqual(handle.discoverScope(scope).entries, []);
    return [{ key: 'observation', qualification: caveat, items: [{ key: 'seen', type: 'prose', body: { text: 'No focus yet.' } }] }];
  }, { invocation: investigator.id });
  const lost = ledger.begin({ producer: agentic(), invocation: investigator.id });
  assert.throws(() => ledger.registerInquiry(lost, request(focus)), /supplied first answer/);
  ledger.abandon(lost, 'interrupted');
  const contribution = { inquiries: [inquiry(focus, 'f')], investigrams: [account('f', 'test-table', true)] };
  assert.throws(() => ledger.accept([{ production: lost, contribution }]), /not open/);
  assert.deepEqual(ledger.questions(focus.id), []);
  const organizer = ledger.begin({ producer: agentic(), invocation: investigator.id });
  const created = ledger.accept([{ production: organizer, contribution }]).productions[0]!;
  const result = created.inquiries!.f!;
  const subject = { kind: 'result' as const, result };
  assert.ok(exactSubjectShape(subject) && availableSubject(ledger, subject));
  assert.equal(ledger.status.investigram(observer.investigram('observation')).producing.length, 1);
  assert.throws(() => ledger.discovery.page(scope, 'architecture'), /unavailable/);
  const discovery = ledger.discovery.page(scope, 'book');
  assert.deepEqual(discovery.entries.map(e => e.identity), [result]);
  assert.ok(!JSON.stringify(discovery).includes('same brief'));
  const fresh = ledger.invoke(request(focus), { result, fresh: true });
  const first = { investigram: created.investigrams.f!, declaration: 'answer' };
  const revision = submit(ledger, agentic(), [{ key: 'revision', qualification: caveat, items: [{ key: 'new', type: 'test-table', body: { rows: ['refined brief'] } }],
    declarations: [{ key: 'answer', operation: 'supersede', target: subject, members: [{ kind: 'item', item: { investigram: { local: 'revision' }, item: 'new' } }],
      displaces: [first], grounds: { text: 'Refining the same concern.' } }] }], { invocation: fresh.invocation.id });
  submit(ledger, agentic(), [{ key: 'closure', qualification: caveat, declarations: [{ key: 'withdraw', operation: 'withdraw', displaces: [revision.use('revision', 'answer')],
    grounds: { text: 'No standing assessment.' } }] }], { invocation: investigator.id });
  assert.deepEqual(ledger.designations(result), []);
  assert.equal(ledger.discovery.page(scope, 'book').entries[0]!.identity, result);
  const store = new MemoryProgramRecordStore();
  store.put([{ kind: 'session', id: session, session, method: 'test/session@1', methods: ['test/session@1'] }]);
  const inspected = selectContributionInspection(store, ledger, [subject]);
  assert.deepEqual(inspected.uses, [first, revision.use('revision', 'answer')]);
  assert.deepEqual(inspected.questions?.map(q => q.request), [request(focus)]);
  assert.deepEqual(inspected.investigations.map(i => i.id), [fresh.invocation.id]);
});

test('a fresh internal execution of a supplied inquiry receives the qualified answer and can be reused', async () => {
  const { contributionEvaluation } = await import('../src/lib/contributions/evaluation.js');
  const { InvestigationUsage } = await import('../src/lib/investigation/usage.js');
  const ledger = ledgerForTest();
  const initial = ledger.accept([{ production: ledger.begin({ producer: mechanical() }),
    contribution: { inquiries: [inquiry(topic, 'topic')], investigrams: [account('topic', 'test-table')] } }]).productions[0]!;
  const result = initial.inquiries!.topic!, operation = { id: topic.id, subject: 'none' as const, domain: 'architecture' as const,
    audience: 'human-facing' as const, method: 'test/research-topic@1', objective: 'Assess the retained topic.' };
  const seen: import('../src/lib/contributions/dialog.js').DialogInput[] = [];
  const agent: import('../src/lib/contributions/dialog.js').DialogAgent = {
    identity: { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' },
    open: () => ({ close() {}, async exchange(input) {
      seen.push(input);
      return { kind: 'submit', contribution: { investigrams: [], report: { answer: [{ investigram: initial.investigrams.topic, declaration: 'answer' }] } } };
    } }),
  };
  const evaluate = contributionEvaluation(new MemoryProgramRecordStore(), ledger, { lookup: () => undefined, query: () => { throw new Error('Unexpected source request'); } },
    new InvestigationUsage(), { agent, operations: { [operation.id]: operation } }, async () => {}, new AbortController().signal);
  const contract = { id: 'table', requirements: [{ kind: 'content' as const, type: 'test-table', description: 'A table.' }] };
  const fresh = await evaluate.evaluate(request(topic), operation, contract, { result, fresh: true, subject: result });
  assert.equal(fresh.attemptResult?.fulfillment?.status, 'fulfilled');
  assert.equal(seen[0]?.request.result, result);
  assert.match(JSON.stringify(seen[0]!.responses), /same brief/);
  assert.ok(fresh.execution!.production.deliveries.length);
  assert.equal((await evaluate.evaluate(request(topic), operation, contract, { result, subject: result })).reused, true);
  assert.equal(seen.length, 1);
});

test('ordinary node characterization can be registered without an answer and reused by node', () => {
  const ledger = ledgerForTest(), page = ledger.registerPage(request(ordinary));
  const organizer = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request(survey)).invocation.id });
  const subject = { kind: 'book-object' as const, object: page.id };
  const registered = ledger.registerInquiry(organizer, { ...request(characterization), subjects: [{ role: null, subject }] });
  const receipt = ledger.accept([{ production: organizer, contribution: { inquiries: [{ key: 'assessment', request: { operation: characterization.id, subjects: [subject] } }],
    investigrams: [], report: { statement: 'Registration only.' } } }]);
  assert.equal(receipt.productions[0]!.inquiries!.assessment, registered.result.id);
  assert.deepEqual(ledger.designations(registered.result.id), []);
  assert.deepEqual(ledger.executionsOf(registered.result.id), []);
  assert.equal(ledger.bookObjects().length, 1);
});

test('a continuing organizer can use the same local key for successive independent focuses', () => {
  const ledger = ledgerForTest(), production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request(survey)).invocation.id });
  const send = (owner: string, type: 'test-table' | 'prose') => {
    const assessment = account(owner, type, true);
    const contribution = { inquiries: [inquiry(focus, 'focus')], investigrams: [{ ...assessment,
      declarations: assessment.declarations.map(d => ({ ...d, target: { kind: 'result', result: { local: 'focus' } } })) }] };
    return ledger.accept([{ production, contribution }], { intermediate: true, submissionKey: owner });
  };
  const first = send('first', 'test-table'), position = ledger.position;
  assert.throws(() => send('second', 'prose'), /no test-table/);
  assert.equal(ledger.position, position);
  const second = send('second', 'test-table');
  assert.equal(send('first', 'test-table'), first);
  assert.equal(send('second', 'test-table'), second);
  const results = [first, second].map(receipt => receipt.productions[0]!.inquiries!.focus!);
  assert.notEqual(results[0], results[1]);
  assert.deepEqual(ledger.questions(focus.id).map(q => q.result), results);
  assert.deepEqual(results.map(id => ledger.designations(id).length), [1, 1]);
});

test('an organizer can place and characterize newly established pages and accounts in the same pool', () => {
  const ledger = ledgerForTest(), production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request(survey)).invocation.id });
  const assess = (key: string, local: string) => ({ key, request: { operation: characterization.id, subjects: [{ kind: 'book-object' as const, object: { local } }] } });
  const inquiries = [assess('page-assessment', 'page'), assess('account-assessment', 'account'), inquiry(ordinary, 'destination'), inquiry(focus, 'focus')];
  const map = { ...account('focus', 'test-table', true), bookObjects: [
    { kind: 'page-node' as const, key: 'page', result: { local: 'destination' } },
    { kind: 'account-node' as const, key: 'account', result: { local: 'focus' } },
  ] };
  const send = (contribution: SubmittedContribution) => ledger.accept([{ production, contribution }]);
  const before = ledger.position;
  for (const [contribution, reason] of [
    [{ inquiries: [assess('missing', 'elsewhere'), ...inquiries], investigrams: [map] }, /Unknown local book-object/],
    [{ inquiries, investigrams: [{ ...map, bookObjects: [{ kind: 'account-node', key: 'account', result: { local: 'account-assessment' } }, map.bookObjects[0]!] }] }, /Circular/],
    [{ inquiries, investigrams: [{ ...map, declarations: [] }] }, /supplied first answer/],
  ] as const) {
    assert.throws(() => send(contribution), reason);
    assert.equal(ledger.position, before);
    assert.deepEqual(ledger.questions(characterization.id), []);
    assert.deepEqual(ledger.bookObjects(), []);
  }
  const accepted = send({ inquiries, investigrams: [map, account('page-assessment', 'prose', true), account('account-assessment', 'prose', true)] }).productions[0]!;
  for (const key of ['page', 'account']) {
    const result = accepted.inquiries![key + '-assessment']!;
    const subject = { kind: 'book-object' as const, object: accepted.bookObjects[key]! };
    assert.deepEqual(ledger.invocation(ledger.result(result).origin).request.subjects, [{ role: null, subject }]);
    assert.equal(ledger.invoke({ ...request(characterization), subjects: [{ role: null, subject }] }).result.id, result);
    assert.equal(ledger.designations(result).length, 1);
  }
});
