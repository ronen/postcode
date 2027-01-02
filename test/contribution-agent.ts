import { binding } from '../src/lib/contributions/assessment.js';
import { canonical } from '../src/lib/identity.js';
import assert from 'node:assert/strict';
import type { DialogAgent, DialogInput, DialogReply } from '../src/lib/contributions/dialog.js';
import type { ReportedUsage } from '../src/lib/investigation/contracts.js';
import type { EntityId, SubmittedContribution, SubmittedInvestigram } from '../src/lib/contributions/model.js';
import type { RecordId } from '../src/lib/records.js';
export type ContributionExchange = (input: DialogInput, signal: AbortSignal, usage: (value: ReportedUsage) => void) => DialogReply | Promise<DialogReply>;
/** Only the communication participant is replaced. Each execution starts the supplied script afresh. */
export class ScriptedContributionAgent implements DialogAgent {
  readonly identity = { provider: 'postcode-test', model: 'scripted', configuration: {}, origin: 'scripted' as const };
  readonly inputs: DialogInput[][] = [];
  closes = 0;
  constructor(readonly script: readonly ContributionExchange[], readonly assess = true) {}
  open() {
    const inputs: DialogInput[] = []; this.inputs.push(inputs);
    let position = 0, closed = false;
    return {
      exchange: async (input: DialogInput, signal: AbortSignal, usage: (value: ReportedUsage) => void) => {
        assert.equal(closed, false); inputs.push(input);
        const step = this.script[position++]; assert.ok(step, 'Unexpected contribution exchange');
        const reply = await step(input, signal, usage);
        return this.assess ? assessedReply(inputs[0]!, reply) : reply;
      },
      close: () => { assert.equal(closed, false); closed = true; this.closes++; },
    };
  }
}
export const caveat = { limitations: ['Controlled interpretation; not mechanically established.'] };
export function moduleRecord(input: DialogInput): RecordId {
  const value = input.request.subjects[0] as { moduleRecord?: RecordId };
  assert.ok(value.moduleRecord, 'Expected a discovered module subject'); return value.moduleRecord;
}
export function entitySubject(input: DialogInput): EntityId {
  const value = input.request.subjects[0] as { subject: { entity?: EntityId } };
  assert.ok(value.subject.entity); return value.subject.entity;
}
/** A flat explicitly designated prose answer; optional Entity association is a distinct qualified use. */
export function proseContribution(input: DialogInput, text = 'Controlled finding.', options: { key?: string; evidence?: readonly RecordId[]; associate?: EntityId } = {}): SubmittedContribution {
  const key = options.key ?? 'answer';
  const member = { kind: 'item' as const, item: { investigram: { local: key }, item: 'prose' } };
  const owner: SubmittedInvestigram = { key, qualification: caveat,
    ...(options.associate ? { attributes: [{ key: 'functionality', entity: options.associate, type: 'concern', label: 'Functionality', meaning: 'What this Entity does' }] } : {}),
    items: [{ key: 'prose', type: 'prose', body: { text }, evidence: options.evidence ?? [] }],
    declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: input.request.result }, members: [member] },
      ...(options.associate ? [{ key: 'about', operation: 'add' as const, target: { kind: 'entity' as const, entity: options.associate, attribute: { local: 'functionality' } }, members: [member] }] : [])] };
  return { investigrams: [owner] };
}

/** Scripted policy for application tests. A new version replaces the reviewed
 * answer. Keep untouched bindings, including empty ones, in the assessment. */
export function assessedReply(start: DialogInput, reply: DialogReply): DialogReply {
  if (reply.kind !== 'submit' || !start.review) return reply;
  const value = reply.contribution as SubmittedContribution;
  if (!value || value.assessment || !Array.isArray(value.investigrams)) return reply;
  const { definitions, assessment } = start.review;
  const answer = assessment?.values.find(value => value.target.informand === start.request.result && value.target.attribute === 'answers');
  const displaced = new Set<string>();
  const investigrams = value.investigrams.map((owner: SubmittedInvestigram) => !owner.declarations ? owner : { ...owner,
    declarations: owner.declarations.map(change => {
      const replace = change.operation === 'add' && change.target.kind === 'result' && change.target.result === start.request.result && answer?.entries.length;
      const displaces = replace ? answer.entries : change.operation === 'add' ? [] : change.displaces;
      for (const entry of displaces) displaced.add(canonical(entry));
      return { grounds: { text: 'Controlled observation' }, ...change, ...(replace ? { operation: 'supersede', displaces } : {}) };
    }) });
  const reasons = { scope: 'Selected fixture', grounds: 'Controlled observation', limitations: caveat.limitations };
  return { ...reply, contribution: { ...value, investigrams, assessment: { previous: assessment?.id ?? null, acknowledged: true, values: [
    ...definitions.map(definition => {
      const target = binding(definition), prior = assessment?.values.find(value => canonical(value.target) === canonical(target));
      return { target, ...reasons, confirm: prior?.entries.filter(entry => !displaced.has(canonical(entry))) ?? [] };
    }),
    ...investigrams.flatMap(owner => owner.attributes?.map(attribute => ({ target: { local: attribute.key }, ...reasons, confirm: [] })) ?? []),
  ] } } };
}
