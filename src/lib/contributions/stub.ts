import type { DialogAgent } from './dialog.js';
/** Explicit build-time stub binding. It reports its arguments and makes no explanatory claim. */
export const stubInvestigation: DialogAgent = {
  identity: { provider: 'postcode', model: 'declared-stub', configuration: {}, origin: 'scripted' },
  open() { return { close() {}, async exchange(input) {
    return { kind: 'submit', contribution: { investigrams: [{ key: 'stub', qualification: { limitations: ['Stub implementation; no architectural explanation was investigated.'] },
      items: [{ key: 'answer', type: 'prose', body: { text: `STUB: ${JSON.stringify({ operation: input.request.operation, subjects: input.request.subjects, parameters: input.request.parameters, context: input.request.context })}` } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [{ kind: 'item', item: { investigram: { local: 'stub' }, item: 'answer' } }] }] }] } };
  } }; },
};
