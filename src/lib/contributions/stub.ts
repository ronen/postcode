import { binding } from './assessment.js';
import type { DialogAgent } from './dialog.js';
/** Explicit build-time stub binding. It reports its arguments and makes no explanatory claim. */
export const stubInvestigation: DialogAgent = {
  identity: { provider: 'postcode', model: 'declared-stub', configuration: {}, origin: 'scripted' },
  open() { return { close() {}, async exchange(input) {
    const review = input.review;
    if (!review) return { kind: 'ended' };
    const previous = review.assessment;
    const assessment = { previous: previous?.id ?? null, acknowledged: true,
      values: review.definitions.map(definition => ({ target: binding(definition),
        ...(previous ? { confirm: previous.values[0]!.entries, reaffirm: 'The fixed request is unchanged.' }
          : { confirm: [], scope: 'Request arguments only', grounds: 'Copied from the supplied request.', limitations: ['Stub only'] }) })),
      responses: review.advisories.map(advice => ({ advisory: advice.id, outcome: 'inapplicable', reason: 'The stub only echoes the fixed request.' })) };
    return { kind: 'submit', contribution: { assessment, investigrams: previous ? [] : [{ key: 'stub', qualification: { limitations: ['Stub implementation; no architectural explanation was investigated.'] },
      items: [{ key: 'answer', type: 'prose', body: { text: `STUB: ${JSON.stringify({ operation: input.request.operation, subjects: input.request.subjects, parameters: input.request.parameters, context: input.request.context })}` } }],
      declarations: [{ key: 'answer', operation: 'add', grounds: { text: 'Echo the fixed request.' }, target: { kind: 'result', result: input.request.result }, members: [{ kind: 'item', item: { investigram: { local: 'stub' }, item: 'answer' } }] }] }] } };
  } }; },
};
