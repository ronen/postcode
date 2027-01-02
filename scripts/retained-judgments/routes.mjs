/** Offline reconstructions. Call numbers are historical landmarks, not a replay. */
import assert from 'node:assert/strict';
import path from 'node:path';
import { assess } from '../../_build/test/assessment-helpers.js';
import { laboratory, interrupt } from './session.mjs';
import { InvalidAcquisition } from '../../_build/src/lib/contributions/model.js';

const configPath = path.resolve(process.argv[2], 'project/tsconfig.json');
const log = data => console.log(JSON.stringify(data));
const book = id => ({ id, domain: 'book', subject: 'project', audience: 'agent-facing',
  objective: 'Examine recovery.', method: 'trial/' + id + '@1', parameters: {}, resultContracts: [null],
  maintenance: { answers: 'may-be-empty', dynamic: false } });

async function reconstruct(sequence, purpose) {
  const application = sequence === 'application';
  const lab = await laboratory({ configPath, record() {} }, { parent: book('parent'), browse: book('browse'), count: book('count') });
  const { ledger, entities, question, project, start, organizer, modules, inspect } = lab;
  const architecture = (...names) => question('architectural-survey', names.length ? entities(...names) : [project]);
  const changes = application ? ['policy'] : ['retry-policy', 'bulkhead-policy', 'timeout-policy'];
  const breaker = 'circuit-breaker-policy';
  const broad = application ? architecture() : architecture(...changes, breaker, 'policy', 'fallback-policy');
  const parent = question('parent', [project]);
  const publication = (request, action = () => {}, attribute, replace = false) => {
    const invocation = ledger.invoke(request, { fresh: true }).invocation;
    const result = invocation.result, handle = start(invocation, 'route');
    const before = ledger.assessment(result);
    const prior = ledger.designations(result)[0]?.address;
    const content = { key: 'reading', qualification: { limitations: ['Controlled routing only'] },
      items: [{ key: 'item', type: 'architectural-survey', body: { summary: 'Recovery reading at ' + ledger.position,
        responsibilities: ['Timing of recovery'], interactions: ['Invoking a callback'], structuralContext: ['Policy implementation'],
        uncertainties: ['Controlled example only'] } }],
      declarations: [] };
    const add = (key, target, old) => content.declarations.push({ key, target,
      ...(old ? { operation: 'supersede', displaces: [old] } : { operation: 'add' }),
      grounds: { text: 'Controlled enquiry' }, members: [{ kind: 'item', item: { investigram: { local: 'reading' }, item: 'item' } }] });
    if (attribute) {
      const entity = modules[attribute].entity;
      content.attributes = [{ key: 'view', entity, type: 'concern', label: 'View', meaning: 'Recovery in ' + attribute }];
      add('view', { kind: 'entity', entity, attribute: { local: 'view' } });
    }
    if ((!before || replace) && request.operation === 'architectural-survey') add('answer', { kind: 'result', result }, prior);
    action(handle);
    const investigrams = content.declarations.length ? [content] : [];
    ledger.accept([{ production: handle, contribution: { investigrams, assessment: assess(handle, investigrams, 'Controlled review') } }]);
    return result;
  };
  const catalogue = handle => handle.forPurposes([purpose], () => changes.forEach(name => handle.catalogue(modules[name].entity)));
  const A = publication(broad, catalogue, breaker);
  const initial = inspect(A);
  const answer = initial.entries[0].address;
  const association = initial.assessment.values.find(v => v.target.informand === modules[breaker].entity).entries[0];
  const addresses = application ? [answer, association] : [answer];
  const acquired = addresses.map(target => ({ kind: 'assessment', target }));
  const parentInput = application ? association : answer;
  const child = architecture('policy', breaker, 'retry-policy', 'timeout-policy', 'bulkhead-policy');
  const snapshots = [];
  let C;
  const status = label => snapshots.push({ label, position: ledger.position, prior: ledger.settlement(A), child: C && ledger.settlement(C) });
  function change() {
    const request = application ? child : architecture(changes[0]);
    ledger.invoke(request);
    status('registration');
    C = publication(request, handle => {
      if (application) ledger.acquireAssessment(handle, answer, 'support');
    }, changes[0]);
    status('first establishment');
    return [{ kind: 'modules' }];
  }
  const dispatch = [];
  const finish = input => ({ kind: 'submit', contribution: { investigrams: [], assessment: { previous: null,
    acknowledged: true, values: [{ target: { informand: input.request.result, attribute: 'answers' },
      scope: 'No further result in this control', grounds: 'Inspected account', limitations: [], confirm: [] }] } } });
  const resumed = await interrupt(lab, parent, [[{ kind: 'assessment', target: parentInput }], change, finish], d => {
    if (d.input) dispatch.push(d.input.responses.map(r => r.tool));
  });
  const blocked = purpose === 'support';
  assert.equal(resumed.outcome.kind === 'requires-reassessment-of-support', blocked);
  if (!blocked) assert.equal(resumed.outcome.kind, 'accepted');
  assert.equal(dispatch.length, blocked ? 2 : 3);
  for (const name of changes.slice(1)) {
    const request = architecture(name);
    ledger.invoke(request);
    status('registration ' + name);
    publication(request, undefined, name);
    status('establishment ' + name);
  }
  const late = start(ledger.invoke(application ? parent : architecture(breaker), { fresh: true }).invocation, 'late');
  let refused = 0;
  for (const { target } of acquired) {
    const read = () => ledger.acquireAssessment(late, target, 'support');
    const offset = late.deliveries.length;
    if (blocked) {
      assert.throws(read, InvalidAcquisition);
      assert.equal(late.deliveries.length, offset);
      refused++;
    } else read();
  }
  if (blocked) publication(broad, catalogue);
  status('ready');
  assert.equal(ledger.settlement(A).status, 'settled');
  assert.equal(ledger.settlement(C).status, 'settled');
  if (blocked) for (const { target } of acquired) ledger.acquireAssessment(late, target, 'support');
  ledger.abandon(late, 'Read comparison complete');
  const summary = { sequence, purpose, refused, dispatch, status: snapshots.map(s =>
    [s.label, s.prior.local.length, s.prior.routes.length, s.child?.routes.length]) };
  log({ summary, initial, snapshots, resumption: resumed.production, late: late.deliveries });
  if (application) {
    const incoming = question('count', [project]);
    const dependent = publication(incoming, h => h.inventory({ kind: 'entity', entity: modules[breaker].entity, role: 'any' }, 'all-history'));
    const unrelated = publication(architecture(breaker), undefined, breaker);
    const states = [dependent, unrelated, A, C].map(inspect);
    assert.deepEqual(states.map(x => x.status.status), ['unsettled', 'settled', 'settled', 'settled']);
    log({ breaker: states });
    return;
  }
  if (blocked) return;

  // Hold catalogue membership constant. Compare the changed current
  // designation to a fixed examination of its predecessor.
  const retry = architecture('retry-policy', 'policy');
  C = publication(retry);
  const read = start(ledger.invoke(parent).invocation, 'reader');
  const prior = ledger.designations(C)[0].address;
  ledger.acquireAssessment(read, prior, 'support');
  const scope = { kind: 'entity', entity: modules['retry-policy'].entity, role: 'any' };
  publication(retry, h => {
    assert.throws(() => h.inventory(scope, 'current-only'), /Inventory requires settled values/);
    h.inventory(scope, 'all-history');
  }, undefined, true);
  const updates = ledger.refreshSupport(read);
  ledger.abandon(read, 'Replacement observed');
  const fixed = start(ledger.invoke(parent).invocation, 'fixed');
  fixed.forPurposes(['fixed-examination'], () => fixed.association(prior));
  const current = ledger.designations(C);
  assert.equal(current.length, 1);
  assert.notDeepEqual(current[0].address, prior);
  const before = inspect(C);
  const added = () => ['exports', 'export'].flatMap(key => ledger.entries(modules['retry-policy'].entity, key).map(e => e.address));
  assert.equal(added().length, 0);
  lab.evidence.query({ kind: 'exports', subject: modules['retry-policy'].id });
  assert.equal(added().length, 5);
  const after = inspect(C);
  assert.equal(after.status.status, 'unsettled');
  assert.equal(after.status.local.length, 5);
  assert.equal(updates.length, 1);
  assert.deepEqual(ledger.refreshSupport(fixed), []);
  ledger.abandon(fixed, 'Fixed control');
  const scopes = handle => handle.discoverScope({ kind: 'questions', investigation: 'organizing-focus' });
  const B = publication(question('browse', [project]), h => h.forPurposes(['guidance'], () => scopes(h)));
  const S = publication(question('count', [project]), scopes);
  const survey = organizer();
  ledger.establishBrief(survey, 'Locate recovery decisions.');
  ledger.abandon(survey, 'Registration only');
  const focus = [B, S, A, C].map(inspect);
  assert.deepEqual(focus.map(x => x.status.status), ['settled', 'unsettled', 'settled', 'unsettled']);
  assert.deepEqual(focus[3].status, after.status);
  log({ updates, before, added: added(), after, fixed: fixed.deliveries, focus });
}
for (const sequence of ['application', 'controls']) {
  for (const purpose of ['guidance', 'support']) await reconstruct(sequence, purpose);
}
