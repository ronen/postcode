import assert from 'node:assert/strict';
import test from 'node:test';
import { assess } from './assessment-helpers.js';
import { ContentCatalog, proseContract } from '../src/lib/contributions/catalog.js';
import { ContributionLedger } from '../src/lib/contributions/ledger.js';
import type { InvestigationContract } from '../src/lib/contributions/investigations.js';
import type { InvocationRequest } from '../src/lib/contributions/model.js';
import { agentic, mechanical, session, tableContract } from './contribution-helpers.js';

const topic: InvestigationContract = { maintenance: { answers: 'may-be-empty', dynamic: true }, id: 'research-topic', identity: 'explicit', subjects: [], cardinality: 'none',
  resultContracts: ['table', null], parameters: {}, audience: 'human-facing', domain: 'architecture' };
const focus: InvestigationContract = { ...topic, id: 'organizing-focus', domain: 'book', audience: 'agent-facing', authority: 'book-account' };
const ordinary: InvestigationContract = { maintenance: topic.maintenance, id: 'local-assessment', subjects: ['scope'], cardinality: 'one',
  resultContracts: [null], parameters: {}, audience: 'human-facing', domain: 'architecture' };
const characterization: InvestigationContract = { maintenance: topic.maintenance, id: 'node-characterization', subjects: ['book-node'], cardinality: 'one', resultContracts: [null],
  parameters: {}, audience: 'agent-facing', domain: 'book', authority: 'book-account' };
const survey: InvestigationContract = { ...ordinary, id: 'organizer', registrations: [focus.id, characterization.id], domain: 'book', audience: 'agent-facing', authority: 'book-organizer' };
const project = { kind: 'scope' as const, scope: 'configured-project' };
const ledgerForTest = () => new ContributionLedger({ session, investigations: Object.fromEntries([topic, focus, ordinary, survey, characterization].map(c => [c.id, c])),
  catalog: new ContentCatalog([proseContract, tableContract]),
  resultContract: id => id === 'table' ? { id, requirements: [{ kind: 'content', type: 'test-table', description: 'A table of assessed findings.' }] } : undefined });
const request = (contract: InvestigationContract): InvocationRequest => ({ operation: contract.id, subjects: contract.cardinality === 'none' ? [] : [{ role: null, subject: project }],
  resultContract: contract.resultContracts[0]!, parameters: {}, context: [] });
const inquiry = (contract: InvestigationContract, key: string) => ({ key, request: { operation: contract.id, subjects: request(contract).subjects.map(s => s.subject) } });
test('a submission cannot establish or answer a new inquiry in the publication pool', () => {
  const ledger = ledgerForTest(), production = ledger.begin({ producer: mechanical() });
  assert.throws(() => ledger.accept([{ production, contribution: {
    inquiries: [inquiry(topic, 'one'), inquiry(ordinary, 'ordinary')], investigrams: [],
  } }]), /Register inquiries independently/);
  assert.deepEqual([ledger.registrations(), ledger.investigrams(), ledger.position], [[], [], 0]);
  assert.throws(() => ledger.invoke(request(topic)), /explicitly establish/);
  assert.throws(() => ledger.registerPage(request(topic)), /explicitly establish/);
});

test('keyed submissions accept undefined optional fields and replay the exact accepted body', () => {
  const ledger = ledgerForTest();
  const production = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request(ordinary)).invocation.id });
  const assessment = assess(production, [], 'No local changes needed.');
  const contribution = { assessment, investigrams: [], report: undefined };
  const send = (body: unknown) => ledger.accept([{ production, contribution: body }], { submissionKey: 'message' });

  assert.throws(() => send({ ...contribution, unexpected: undefined }), /Unexpected contribution field/);
  const accepted = send(contribution);
  assert.equal(send({ report: undefined, investigrams: [], assessment: structuredClone(assessment) }), accepted);
  assert.throws(() => send({ ...contribution, unexpected: undefined }), /different work/);
  assert.throws(() => send({ ...contribution, report: 'undefined' }), /different work/);
  assert.equal(ledger.questions(ordinary.id).length, 1);
});

test('ordinary node characterization can be registered without an answer and reused by node', () => {
  const ledger = ledgerForTest(), page = ledger.registerPage(request(ordinary));
  const organizer = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request(survey)).invocation.id });
  const subject = { kind: 'book-object' as const, object: page.id };
  const registered = ledger.registerInquiry(organizer, { ...request(characterization), subjects: [{ role: null, subject }] });
  assert.equal(registered.result.id, ledger.attribute(page.id, 'relationship').maintainer);
  ledger.accept([{ production: organizer, contribution: { assessment: assess(organizer, [], 'The page awaits characterization.'), investigrams: [] } }]);
  assert.deepEqual(ledger.designations(registered.result.id), []);
  assert.deepEqual(ledger.executionsOf(registered.result.id), []);
  assert.equal(ledger.bookObjects().length, 1);
});
