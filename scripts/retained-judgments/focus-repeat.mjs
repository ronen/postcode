/** Repeat the two briefs that attempted Architecture advice, on fresh evidence. */
import { readFileSync } from 'node:fs';
import { trial } from './trial.mjs';
import { laboratory } from './session.mjs';
import { applicationCatalog, captureApplicationCatalog } from '../../_build/src/lib/application/catalog.js';

const destinations = JSON.parse(readFileSync(new URL('../book-organization/representative-repertoire.json', import.meta.url)));
const { operations } = captureApplicationCatalog({ ...applicationCatalog,
  operations: { ...applicationCatalog.operations, ...destinations },
  repertoire: [...Object.keys(destinations), 'functionality', 'state-behavior'].map(operation => ({ operation, implementation: 'dialog' })) });

await trial(async context => {
  const { record } = context;
  for (const global of [true, false]) {
    const { ledger, organizer, question, project, entities, run, inspect } = await laboratory(context, operations);
    const subject = global ? [project] : entities('retry-policy');
    const A = await run(global ? 'project' : 'retry', question('architectural-survey', subject));
    if (!ledger.assessment(A)) continue;
    const survey = organizer();
    const account = ledger.establishAccountNode(survey, A);
    const description = global
      ? "Execution and composition boundaries: how caller-supplied work passes through Policy.wrap, filters, ExecuteWrapper and concrete policies; contrast handled failure against unhandled errors and bulkhead's direct admission path."
      : 'Provide one concrete tag for finding where a retry delay is calculated and scheduled. Help a reader tracing the timing of another attempt.';
    if (global) {
      for (const perspective of ['responsibilities', 'interactions', 'state'])
        ledger.registerInquiry(survey, question('project-guide', [project], { perspective }));
      ledger.registerInquiry(survey, question('entity-context', entities('bulkhead-policy', 'circuit-breaker-policy', 'retry-policy'), { perspective: 'contrast' }));
    }
    const F = ledger.establishBrief(survey, description).maintainer;
    ledger.abandon(survey, 'Registration only');
    record({ brief: description, F });
    const placement = question('node-characterization', [{ kind: 'book-object', object: account.id }]);
    const N = ledger.attribute(account.id, 'tag-assignment').maintainer;
    if (!global) await run('prior', placement);
    await run(global ? 'execution-focus' : 'timing-focus', question('organizing-focus'), { result: F });
    record({ states: [A, F, N].map(inspect) });
    if (!global && ledger.advisoryHistory(N, 'book').entries.length) await run('return', placement, { fresh: true });
  }
}, 18); // Leave the independent readings and possible repairs available.
