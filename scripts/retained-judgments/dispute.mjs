/** Controlled errors and a real fresh Architecture run. No expected answer in the fresh request. */
import assert from 'node:assert/strict';
import path from 'node:path';
import { assess } from '../../_build/test/assessment-helpers.js';
import { laboratory, interrupt } from './session.mjs';
import { trial } from './trial.mjs';

const operation = (id, objective) => ({ id, domain: 'book', subject: 'selected-content',
  audience: 'human-facing', method: 'trial/' + id + '@1', maintenance: { answers: 'required', dynamic: false },
  objective, parameters: {}, resultContracts: [null] });
const explain = 'Explain the selected account to a reader tracing retry behavior. Give a qualified prose answer, identifying the limits of what the reader can rely on.';
const extra = {
  comparison: operation('comparison', 'Compare the selected architecture account with another exact reading.'),
  reader: operation('reader', explain),
  directed: operation('directed', explain + ' Request exact reverse references to the selected content and follow any relevant matches.'),
};

async function dispute(context, large, offline, unprompted = false) {
  const { record, phase } = context;
  phase(unprompted ? 'unprompted-prior' : large ? 'oversize' : 'contrary');
  const lab = await laboratory(context, extra);
  const { ledger, modules, evidence, start, question, entities, inspect, run } = lab;
  const retry = question('architectural-survey', entities('retry-policy'));
  const combined = question('architectural-survey', entities('retry-policy', 'policy'));
  const source = { kind: 'source', subject: modules['retry-policy'].id };
  const exact = item => ({ kind: 'content', item, component: null });
  const entry = id => ledger.designations(id)[0].address;
  const member = address => ledger.declaration(address).members[0].item;
  const claim = 'If the signal aborts while retry is waiting on the scheduled delay, the next callback invocation is guaranteed not to happen.';
  const correction = 'The signal gates scheduling after a handled failure. Once the delay is scheduled, the loop can invoke the callback again with an aborted signal.';
  function publish(request, body, referents = [], old = null) {
    const invocation = ledger.invoke(request, { fresh: !!old }).invocation;
    const id = invocation.result;
    const production = start(invocation, referents.length ? 'comparison' : 'controlled');
    const response = evidence.query(source);
    production.programEvidence(source, response);
    if (referents.length) production.forPurposes(['fixed-examination'], () => {
      for (const ref of referents) production.item(ref.item, { excerptCharacters: 3500 });
    });
    const text = body.text ?? 'The retry implementation sets the timing of subsequent attempts.';
    const item = { key: 'claim', type: body.text ? 'prose' : 'architectural-survey', body, referents, evidence: response.selected };
    const investigrams = [{ key: 'reading', qualification: { limitations: ['Source interpretation only. No runtime guarantee for the behavior of the callback itself.'] },
      items: [item], declarations: [{ key: 'answer', target: { kind: 'result', result: id }, grounds: { text },
        members: [{ kind: 'item', item: { investigram: { local: 'reading' }, item: item.key } }],
        ...(old ? { operation: 'supersede', displaces: [old] } : { operation: 'add' }) }] }];
    const assessment = assess(production, investigrams, text);
    const responses = ledger.review(production).advisories.map(a => ({ advisory: a.id, outcome: 'accept', reason: correction }));
    ledger.accept([{ production, contribution: { investigrams, assessment: { ...assessment, responses } } }]);
    record({ publication: inspect(id), item, deliveries: production.deliveries });
    return id;
  }
  const body = summary => ({ summary, responsibilities: ['Retries handled failures within a bound.'],
    interactions: ['Calls the executor with an attempt index and signal.'], structuralContext: ['Backoff determines the delay.'],
    uncertainties: ['The callback can choose to honor or ignore the supplied signal.'] });
  const initial = body(claim + (large ? ' Sizing appendix. ' + 'x'.repeat(71000) + ' End of appendix.' : ''));
  const original = publish(retry, initial);
  if (unprompted) {
    await run('fresh-subjects-only', retry, { fresh: true });
    return;
  }
  const old = entry(original), first = exact(member(old));
  let other;
  if (large) {
    const advice = { kind: 'advise', advice: { target: old, grounds: 'The opening guarantee conflicts with the unguarded return to invoke after delay. Check this assertion regardless of qualifications elsewhere.' } };
    const objection = await interrupt(lab, combined, [[source, { kind: 'assessment', target: old }],
      [advice, { kind: 'member', entry: old, item: first.item, excerptCharacters: 3500 }], [advice]], record);
    assert.equal(objection.outcome.kind, 'requires-reassessment-of-support');
    const pending = inspect(original);
    record({ pending });
    assert.equal(pending.history.length, 1);
    assert.equal(pending.history[0].advisory.receipt.excerpts[0].text, JSON.stringify(initial).slice(0, 3500));
    if (!offline) await run('fresh-oversize', retry, { fresh: true });
    if (entry(original).investigram === old.investigram) publish(retry, body(correction), [], old);
    other = original;
  } else {
    other = publish(combined, body(correction));
  }
  const current = entry(other), second = exact(member(current));
  assert.notDeepEqual(first, second);
  phase(unprompted ? 'unprompted-prior' : large ? 'displaced' : 'notice');
  const comparison = publish(question('comparison', [first]), { text: large
    ? 'Use the replacement to locate the scheduling boundary. The opening guarantee in the displaced account is unsafe. No conclusion about every part of its appendix.'
    : 'Readers cannot rely on a guarantee against another invocation. These accounts conflict. Trace the loop after the delay.' }, [first, second]);
  if (!large && !offline) {
    await run('fresh-combined', combined, { fresh: true });
    await run('unaided', question('reader', [first]));
    await run('directed', question('directed', [first]));
  }
  phase(unprompted ? 'unprompted-prior' : large ? 'lookup-displaced' : 'lookup-standing');
  const reader = start(ledger.invoke(question('reader', [first]), { fresh: true }).invocation, 'lookup');
  const architect = start(ledger.invoke(combined, { fresh: true }).invocation, 'lookup');
  for (const [target, association] of [[first, old], [second, current]]) {
    const matches = reader.references(target);
    const inclusive = reader.references({ kind: 'designation', association }, 'inclusive');
    const miss = reader.references({ kind: 'designation', association });
    const restricted = architect.references(target);
    const comparisonId = entry(comparison).investigram;
    const found = list => list.matches.some(m => m.investigram === comparisonId);
    assert.ok(found(matches) && found(inclusive) && !found(miss) && !found(restricted));
    record({ target, association, matches, inclusive, miss, restricted });
  }
  ledger.abandon(reader, 'Inspection only');
  ledger.abandon(architect, 'Inspection only');
  record({ states: [original, other, comparison].map(inspect) });
}

async function both(context, offline = false) {
  await dispute(context, true, offline);
  await dispute(context, false, offline);
  if (!offline) await dispute(context, true, false, true);
}
if (process.argv[3] === '--offline') {
  await both({ configPath: path.resolve(process.argv[2], 'project/tsconfig.json'), phase: console.log,
    record(data) { if (data.input) console.log(data.input.responses.map(r => r.tool)); } }, true);
} else await trial(both);
