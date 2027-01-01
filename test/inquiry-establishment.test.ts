import assert from 'node:assert/strict';
import test from 'node:test';
import { ContentCatalog, proseContract } from '../src/lib/contributions/catalog.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { InvestigationContract } from '../src/lib/contributions/investigations.js';
import type { InvocationRequest, SubmittedContribution } from '../src/lib/contributions/model.js';
import { agentic, caveat, derived, mechanical, session, tableContract } from './contribution-helpers.js';

const topic: InvestigationContract = { id: 'research-topic', identity: 'explicit', subjects: [], cardinality: 'none',
  resultContracts: ['table', null], parameters: {}, audience: 'human-facing', domain: 'architecture' };
const focus: InvestigationContract = { ...topic, id: 'organizing-focus', domain: 'book', audience: 'agent-facing', authority: 'book-account' };
const ordinary: InvestigationContract = { id: 'local-assessment', subjects: ['scope'], cardinality: 'one',
  resultContracts: [null], parameters: {}, audience: 'human-facing', domain: 'architecture' };
const characterization: InvestigationContract = { id: 'node-characterization', subjects: ['book-object'], cardinality: 'one', resultContracts: [null],
  parameters: {}, audience: 'agent-facing', domain: 'book', authority: 'book-account' };
const survey: InvestigationContract = { ...ordinary, id: 'organizer', registrations: [focus.id, characterization.id], domain: 'book', audience: 'agent-facing', authority: 'book-organizer' };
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
  for (const invalid of [[account('one', 'prose'), account('two', 'test-table')]]) {
    assert.throws(() => send({ inquiries, investigrams: invalid }), /no test-table/);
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
  assert.throws(() => ledger.invoke(request(topic)), /explicitly establish/);
  assert.throws(() => ledger.registerPage(request(topic)), /explicitly establish/);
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

test('ordinary node characterization can be registered without an answer and reused by node', () => {
  const ledger = ledgerForTest(), page = ledger.registerPage(request(ordinary));
  const organizer = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request(survey)).invocation.id });
  const subject = { kind: 'book-object' as const, object: page.id };
  const registered = ledger.registerInquiry(organizer, { ...request(characterization), subjects: [{ role: null, subject }] });
  const receipt = ledger.accept([{ production: organizer, contribution: { inquiries: [{ key: 'assessment', request: { operation: characterization.id, subjects: [subject] } }],
    investigrams: [], report: { answer: [] } } }]);
  assert.equal(receipt.productions[0]!.inquiries!.assessment, registered.result.id);
  assert.deepEqual(ledger.designations(registered.result.id), []);
  assert.deepEqual(ledger.executionsOf(registered.result.id), []);
  assert.equal(ledger.bookObjects().length, 1);
});
