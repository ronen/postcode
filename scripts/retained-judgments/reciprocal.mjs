/** Sample unprompted placement, isolate the interruption, then revisit explicitly. */
import { trial } from './trial.mjs';
import { laboratory, interrupt } from './session.mjs';
import { readFileSync } from 'node:fs';

const queued = process.argv[5] === '--queued';
const selected = queued ? 'bulkhead-policy' : 'retry-policy';
const destinations = JSON.parse(readFileSync(new URL('../book-organization/representative-repertoire.json', import.meta.url)));
await trial(async context => {
  const { phase, record } = context;
  const lab = await laboratory(context, destinations);
  const { ledger, question, organizer, entities, run, inspect, modules } = lab;
  const subject = entities(selected);
  const account = await run(queued ? 'bulkhead' : 'retry', question('architectural-survey', subject));
  if (!ledger.assessment(account)) return;

  function register(brief) {
    const survey = organizer();
    const F = ledger.establishBrief(survey, brief).maintainer;
    ledger.abandon(survey, 'Registration only');
    record({ brief, F });
    return F;
  }
  const survey = organizer();
  const node = ledger.establishAccountNode(survey, account);
  ledger.abandon(survey, 'Registration only');
  const placement = question('node-characterization', [{ kind: 'book-object', object: node.id }]);
  const N = ledger.attribute(node.id, 'tag-assignment').maintainer;
  const focus = question('organizing-focus');
  const F = register(queued
    ? 'Give readers one narrow tag to find policies that can refuse to start a pending callback on cancellation, including work waiting for capacity.'
    : 'Give readers one narrow tag to find policies where cancellation affects whether work may start. Keep the distinction from abandoning work already running clear.');
  const definitions = id => ledger.assessment(id)?.values.filter(v => v.target.attribute === 'description' && v.entries.length) ?? [];
  const snapshot = (...ids) => record({ states: ids.map(inspect) });
  await run('focus', focus, { result: F });
  if (!definitions(F).length) return;
  await run('node', placement);
  snapshot(F, N);
  if (ledger.settlement(F).status === 'settled') {
    phase('object');
    const target = definitions(F)[0].entries[0];
    await interrupt(lab, placement, [
      [{ kind: 'assessment', target }, { kind: 'source', subject: modules[selected].id }],
      [{ kind: 'advise', advice: { target, grounds: queued
        ? 'Distinguish refusing a callback from promptly freeing queue capacity. BulkheadPolicy stores the queued request with its signal and checks abort on dequeue. Could readers infer immediate release from the way the tag is framed?'
        : 'Check the boundary at scheduling versus actual invocation. RetryPolicy.execute tests cancellation before scheduling delay, then awaits and loops to invoke without a new guard. Could the wording suggest that abort while waiting prevents that invocation? Make clear when a decision to start is made.' } }],
    ], record);
    snapshot(F, N);
  }
  await run('revisit-focus', focus, { result: F, fresh: true });
  snapshot(F, N);
  if (ledger.settlement(F).status !== 'settled') return;
  await run('return', placement, { fresh: true });
  snapshot(F, N);
  if (process.argv[5] === '--through-return' || ledger.settlement(N).status !== 'settled') return;

  phase('add-family');
  const G = register(queued
    ? 'Provide one tag to find a bounded queue whose overflow rejects incoming work, distinct from cancellation.'
    : 'Provide one concrete tag for finding where a retry delay is calculated and scheduled. Help a reader tracing the timing of another attempt.');
  snapshot(F, G, N);
  await run('timing', focus, { result: G });
  snapshot(F, G, N);
  if (definitions(G).length && ledger.settlement(N).status === 'settled') {
    await run('ordinary', placement);
    phase('targeted');
    const sender = organizer();
    const target = { informand: node.id, attribute: 'tag-assignment' };
    ledger.acquireAssessment(sender, target, 'guidance');
    ledger.acquireAssessment(sender, definitions(G)[0].entries[0], 'support');
    ledger.advise(sender, { target, grounds: queued
      ? 'A queue overflow family is available. Consider the placement, checking the code and exact definition.'
      : 'A timing family is now available. Consider the placement for readers tracing retry delays, checking the code and exact definition.' });
    record({ sender: ledger.abandon(sender, 'Independent advice only') });
    snapshot(G, N);
  }
  if (ledger.settlement(N).status === 'unsettled') {
    await run('targeted-return', placement, { fresh: true });
    snapshot(F, G, N);
  }
  if (queued) return;
  const joint = entities('retry-policy', 'circuit-breaker-policy', 'timeout-policy');
  await run('joint', question('architectural-survey', joint));
  await run('cooperation', question('entity-context', joint, { perspective: 'cooperation' }));
});
