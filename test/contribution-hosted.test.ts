import { controlledHost } from './method-revisions.js';
import { observe } from './contribution-helpers.js';
import { publishAssessments } from './assessment-helpers.js';
import assert from 'node:assert/strict';
import { componentSelectorGuidance } from '../src/lib/contributions/catalog.js';
import { reportAnswerGuidance } from '../src/lib/contributions/outcomes.js';
import { test } from 'node:test';
import type { DialogInput } from '../src/lib/contributions/dialog.js';
import { chatGPTIdentity, openAIIdentity } from '../src/lib/investigation/openai/adapter.js';
import type { OpenAIExchange } from '../src/lib/investigation/openai/adapter.js';
import { contributionProtocol, contributionWireProtocol, openAIDialogAgent } from '../src/lib/investigation/openai/contribution-protocol.js';
import type { ReportedUsage } from '../src/lib/investigation/contracts.js';
import type { RecordId } from '../src/lib/records.js';

const sentinel = 'postcode-sentinel-secret-not-a-real-key';
const session = 'session:33333333-3333-4333-8333-333333333333';
const id = (kind: string, n: string) => `${session}:${kind}:${n.repeat(64)}`;
const entity = id('entity', 'a'), investigram = id('investigram', 'b'), module = id('module', 'c'), claim = id('claim', 'd'), result = id('query-result', 'e');
const literal = `The account mentions ${entity} in prose.`;
const input = { domain: 'architecture', attempt: id('production', 'f') as RecordId, instructions: 'Explain the state-dependent behavior.',
  request: { invocation: id('invocation', '1'), result, operation: 'state-behavior', fresh: false, parameters: {}, resultContract: 'postcode/state-diagram-answer@1',
    subjects: [{ role: null, subject: { kind: 'entity', entity }, moduleRecord: module }] },
  notices: [{ change: { investigram, declaration: 'use' }, operation: 'withdraw', displaces: [{ investigram, declaration: 'old' }], establishes: null, routes: [], omittedRoutes: 0 }],
  responses: [{ tool: 'contribution', kind: 'entry', value: { entity, entityKind: 'module', entries: [{ address: { investigram, declaration: 'identify' },
    owner: { investigram, production: id('production', '2'), qualification: { status: 'mechanically-derived', method: 'm', scope: `session:module:${'c'.repeat(64)}`, limitations: [literal], contexts: [claim] } },
    content: [{ address: { investigram, item: 'name' }, type: 'module-identification', item: { key: 'name', type: 'module-identification', body: { claim, name: 'breaker.ts', handle: 'breaker' }, evidence: [claim] } }] }] } }],
  remaining: { milliseconds: 10_000, calls: 5, toolCalls: 10, repairs: 1 } } as unknown as DialogInput;
const usage = { input_tokens: 10, output_tokens: 5, total_tokens: 15 };
const response = (output: unknown[]) => new Response(JSON.stringify({ id: 'resp', object: 'response', status: 'completed', model: 'gpt-6-sol', service_tier: 'default', usage, output }),
  { status: 200, headers: { 'content-type': 'application/json' } });
const call = (name: string, args: unknown) => ({ type: 'function_call', call_id: 'call_1', id: 'fc_1', status: 'completed', name, arguments: typeof args === 'string' ? args : JSON.stringify(args) });

test('hosted evaluation uses the captured repertoire and translates subjects, paths and partial production handles', () => {
  const codec = contributionProtocol.codec();
  const repertoire = ['architectural-survey'], production = id('production', '3');
  const message = codec.message({ ...input, evaluationRepertoire: repertoire, responses: [
    { tool: 'evaluation', report: { disposition: 'declined', reason: 'active-chain', result, path: [result] } },
    { tool: 'evaluation', report: { disposition: 'executed', result, production, outcome: 'contract-shortfall',
      fulfillment: null, reportedInability: false, partialRetention: true, acquisition: 'Acquire separately.' } },
  ] } as unknown as DialogInput);
  const request = message.content.request as { subjects: { subject: { entity: string } }[]; result: string };
  const reports = (message.responses as { report: { path?: string[]; result: string; production: string } }[]).map(entry => entry.report);
  assert.deepEqual(message.content.evaluationRepertoire, repertoire);
  assert.deepEqual(reports[0]!.path, [request.result]);
  assert.equal(reports[1]!.result, request.result);
  assert.ok(!JSON.stringify(reports).includes(session));
  const evaluate = (entity: string) => ({ kind: 'evaluate', fresh: true, request: { operation: repertoire[0], subjects: [{ kind: 'entity', entity }] } });
  const partial = (production: string) => ({ kind: 'partial-items', production, offset: 32 });
  assert.deepEqual(codec.tools({ requests: [evaluate(request.subjects[0]!.subject.entity), partial(reports[1]!.production)] }),
    { kind: 'tools', requests: [evaluate(entity), partial(production)] });
  const tool = contributionProtocol.functions(input).find(value => value.name === 'request_information')!;
  assert.match(tool.description!, /"evaluate"/);
  assert.match(tool.description!, /"partial-items"/);
  codec.close();
});

test('hosted submission tools follow the resolved Domain on each conversation', async () => {
  const sent: Record<string, any>[] = [];
  const agent = openAIDialogAgent(sentinel, { fetch: async (_url, options) => {
    sent.push(JSON.parse(String(options?.body)));
    return response([call('submit_contribution', { investigrams: [] })]);
  } });
  for (const domain of ['book', 'architecture', 'book'] as const) {
    const conversation = agent.open();
    await conversation.exchange({ ...input, domain, request: { ...input.request, operation: 'clarification' } }, new AbortController().signal, () => {});
    conversation.close();
    const submission = sent.at(-1)!.tools.find((tool: { name: string }) => tool.name === 'submit_contribution').parameters;
    assert.deepEqual(submission.required, ['investigrams', 'assessment']);
    const schema = submission.properties;
    assert.deepEqual(schema.assessment.required, ['previous', 'acknowledged', 'values']);
    assert.deepEqual(schema.assessment.properties.values.items.required, ['target', 'confirm']);
    assert.ok(schema.assessment.properties.values.items.properties.reaffirm);
    assert.match(schema.investigrams.description, /empty array for confirmation alone/);
    assert.equal(schema.investigrams.minItems ?? 0, 0);
    assert.equal('statement' in schema.report.properties, false);
    const fields = schema.investigrams.items.properties;
    assert.equal('entities' in fields, domain === 'architecture');
    assert.equal(JSON.stringify(schema).includes('entityKind'), domain === 'architecture');
    assert.equal('bookObjects' in fields, domain === 'book');
    assert.ok(fields.attributes && fields.declarations);
    assert.equal(fields.attributes.items.properties.itemType.type, 'string');
    for (const field of [fields.attributes, fields.items, fields.declarations]) {
      assert.equal('acceptanceContract' in field.items.properties, false);
    }
    assert.deepEqual(fields.declarations.items.properties.interpretations.items.required, ['key', 'members', 'grounds', 'limitations']);
    if (domain === 'book') {
      assert.equal(fields.attributes.items.properties.entity.type, 'string');
      for (const refs of [fields.items.items.properties.referents, fields.referents]) {
        assert.equal(refs.items.anyOf[0].type, 'string');
        assert.ok(refs.items.anyOf[1].properties.kind.enum.includes('assessment'));
      }
    }
  }
});

test('hosted submissions describe component selectors and exact answer designations', () => {
  const tools = contributionProtocol.functions(input);
  const schema = tools.find(tool => tool.name === 'submit_contribution')!.parameters as Record<string, any>;
  const subjects = schema.properties.investigrams.items.properties.options.items.properties.request.properties.subjects;
  const content = subjects.items.properties.subject.anyOf.find((shape: any) => shape.properties.kind.const === 'content');
  assert.deepEqual(content.required, ['kind', 'item']);
  assert.deepEqual(content.properties.component, { type: 'string', description: componentSelectorGuidance });
  const report = schema.properties.report, answer = report.properties.answer;
  assert.equal(report.required?.includes('answer') ?? false, false);
  assert.equal(answer.description, reportAnswerGuidance);
  assert.deepEqual(answer.items.required, ['investigram', 'declaration']);
  assert.equal(answer.items.additionalProperties, false);
  assert.deepEqual(answer.items.properties.investigram.anyOf, [{ type: 'string' },
    { type: 'object', additionalProperties: false, required: ['local'], properties: { local: { type: 'string' } } }]);
  assert.match(answer.items.properties.investigram.description, /retained investigram handle owning the answer designation/);
  assert.match(answer.items.properties.investigram.description, /local: <investigram key in this submission>/);
  assert.match(answer.items.properties.declaration.description, /add or supersede answer-designation/);
  assert.match(answer.description, /own answer designations already count/);
  assert.match(answer.description, /earlier answer remains adequate and no new designation is needed/);
  assert.match(answer.description, /not an invocation handle, Query result handle or arbitrary dialogue handle/);
  assert.match(answer.description, /Repeating an own designation here is allowed but unnecessary/);
  assert.match(answer.description, /does not change its standing or clear its reconsideration causes/);
});

test('the hosted transport carries the contribution dialog with exact handles and literal content', async () => {
  const sent: Record<string, any>[] = [], captures: OpenAIExchange[] = [], reported: ReportedUsage[] = [];
  let reply: (message: Record<string, any>) => unknown[] = () => [];
  const agent = openAIDialogAgent(sentinel, { onExchange: item => captures.push(item), fetch: async (url, options) => {
    assert.equal(String(url), 'https://api.openai.com/v1/responses');
    const body = JSON.parse(String(options?.body)); sent.push(body);
    return response(reply(JSON.parse(body.input.findLast((item: { role?: string }) => item.role === 'user').content)));
  } });
  // The identity records the protocol; routes and billing are those of the existing transports.
  assert.deepEqual([agent.identity.configuration.protocol, agent.identity.model, agent.identity.configuration.billingRoute], [contributionWireProtocol, openAIIdentity.model, 'openai-api']);
  assert.equal('protocol' in chatGPTIdentity.configuration, false);
  const dialogue = agent.open(), signal = new AbortController().signal;
  let handles: Record<string, string> = {};
  reply = message => {
    // Every identity reached the model as a short handle; names, local keys, prose and scope text are literal.
    const text = JSON.stringify(message);
    assert.equal(text.includes(session) && !text.includes(literal), false);
    const baseline = message.responses[0].value, identification = baseline.entries[0];
    handles = { entity: message.request.subjects[0].subject.entity, module: message.request.subjects[0].moduleRecord, result: message.request.result,
      investigram: identification.address.investigram, claim: identification.content[0].item.body.claim };
    assert.deepEqual([baseline.entity, identification.owner.investigram, message.notices[0].change.investigram, identification.owner.qualification.contexts[0], identification.content[0].item.evidence[0]],
      [handles.entity, handles.investigram, handles.investigram, handles.claim, handles.claim]);
    assert.deepEqual([identification.content[0].item.body.name, identification.address.declaration, identification.owner.qualification.limitations[0], identification.owner.qualification.scope, message.request.resultContract],
      ['breaker.ts', 'identify', literal, `session:module:${'c'.repeat(64)}`, 'postcode/state-diagram-answer@1']);
    for (const handle of Object.values(handles)) assert.match(handle, /^r[\w-]+\.[0-9a-z]+$/);
    return [call('request_information', { requests: [{ kind: 'source', subject: handles.module }, { kind: 'entry', entry: { investigram: handles.investigram, declaration: 'identify' }, content: true },
      { kind: 'inventory', scope: { kind: 'entity', entity: handles.entity, attribute: 'name' }, inventory: 'current-only' }, { kind: 'item', item: { investigram: 'made-up-handle', item: 'name' } }] })];
  };
  const requested = await dialogue.exchange(input, signal, item => reported.push(item));
  // Tool requests are decoded structurally to canonical identities; an unknown handle stays explicitly unresolvable.
  assert.deepEqual(requested, { kind: 'tools', requests: [{ kind: 'source', subject: module }, { kind: 'entry', entry: { investigram, declaration: 'identify' }, content: true },
    { kind: 'inventory', scope: { kind: 'entity', entity, attribute: 'name' }, inventory: 'current-only' }, { kind: 'item', item: { investigram: 'invalid-investigator-reference:made-up-handle', item: 'name' } }] });
  assert.deepEqual(captures[0]!.references.resolutions.map(item => item.reference), [module, investigram, entity, null]);
  reply = message => {
    // A program-evidence response is translated by its typed record structure, and its host identity mapping by key.
    assert.deepEqual([message.responses, sent[1]!.input.some((item: { type?: string }) => item.type === 'function_call_output')], [undefined, true]);
    const output = JSON.parse(sent[1]!.input.find((item: { type?: string }) => item.type === 'function_call_output').output);
    assert.deepEqual([output[0].response.records[0].id, output[0].response.records[0].subject, output[0].entities[0], output[0].response.records[0].information.exportedName],
      [output[0].response.selected[0], handles.module, { record: handles.module, entity: handles.entity }, literal]);
    return [call('submit_contribution', { report: { answer: [{ investigram: handles.investigram, declaration: 'earlier-answer' }, { investigram: { local: 'states' }, declaration: 'answer' }] }, investigrams: [{ key: 'states', qualification: { limitations: [literal] }, referents: [handles.entity],
      entities: [{ key: 'open', entityKind: 'state' }],
      items: [{ key: 'model', type: 'state-model', evidence: [handles.claim], body: { bearer: { entity: handles.entity }, states: [{ key: 'open', label: 'Open', entity: { local: 'open' } }],
        initial: { kind: 'unknown' }, transitions: [], coverage: { states: 'some', transitions: 'unknown' } } }],
      declarations: [{ key: 'answer', operation: 'add', target: { kind: 'result', result: handles.result }, members: [{ kind: 'item', item: { investigram: { local: 'states' }, item: 'model' } }] },
        { key: 'w', operation: 'withdraw', displaces: [{ investigram: handles.investigram, declaration: 'identify' }], grounds: { text: literal } }] }] })];
  };
  const exported = { kind: 'claim', id: claim, session, method: 'm', subject: module, context: id('context', '3'), information: { type: 'export', exportedName: literal, symbol: null, origin: null, roles: null, routes: [] } };
  const submitted = await dialogue.exchange({ ...input, notices: [], responses: [{ tool: 'evidence', response: { status: 'available', records: [exported], selected: [claim], limitations: [] },
    entities: [{ record: module, entity }], retained: [], retainedOmitted: [] }] } as unknown as DialogInput, signal, item => reported.push(item));
  assert.equal(submitted.kind, 'submit');
  assert.deepEqual((submitted as { contribution: { report: unknown } }).contribution.report,
    { answer: [{ investigram, declaration: 'earlier-answer' }, { investigram: { local: 'states' }, declaration: 'answer' }] });
  const contribution = (submitted as { contribution: { investigrams: any[] } }).contribution.investigrams[0];
  assert.deepEqual([contribution.referents, contribution.items[0].evidence, contribution.items[0].body.bearer, contribution.items[0].body.states[0].entity, contribution.declarations[0].target.result,
    contribution.declarations[0].members[0].item, contribution.declarations[1].displaces, contribution.declarations[1].grounds.text, contribution.qualification.limitations],
    [[entity], [claim], { entity }, { local: 'open' }, result, { investigram: { local: 'states' }, item: 'model' }, [{ investigram, declaration: 'identify' }], literal, [literal]]);
  // Only the two PostCode functions are offered, the credential never enters the request body or captures, and usage is reported per call.
  assert.deepEqual(sent[0]!.tools.map((tool: { name: string }) => tool.name), ['request_information', 'submit_contribution']);
  // The submission schema closes the structures live agents got wrong: a report inside an investigram, an option's
  // request fields at its top level or stray values in its subjects, and grounds with fields other than text, evidence and support.
  const schema = sent[0]!.tools[1].parameters as Record<string, any>, shape = schema.properties.investigrams.items;
  assert.deepEqual([shape.additionalProperties, Object.hasOwn(shape.properties, 'report')], [false, false]);
  const option = shape.properties.options.items;
  assert.deepEqual([option.additionalProperties, option.required, option.properties.request.additionalProperties, option.properties.request.properties.subjects.items.required], [false, ['key', 'meaning', 'request'], false, ['subject']]);
  const request = option.properties.request;
  assert.ok(!request.required.includes('context'));
  assert.equal(request.properties.context.type, 'array');
  assert.deepEqual(request.properties.context.items.anyOf.map((entry: any) => entry.properties.kind.const), ['book-object', 'scope', 'investigram', 'designation', 'entity', 'content']);
  assert.deepEqual(request.properties.context.items.anyOf, request.properties.subjects.items.properties.subject.anyOf);
  assert.match(request.properties.context.description, /distinct from the investigation subjects/);
  assert.deepEqual(Object.keys(shape.properties.declarations.items.properties.grounds.properties), ['text', 'evidence', 'support']);
  assert.equal(JSON.stringify([sent, captures]).includes(sentinel), false);
  assert.equal(reported.length, 2);
  dialogue.close();
  // A rejected submission is answered in the next exchange as the submission call's output, and the dialogue continues.
  const repairing = agent.open();
  reply = () => [call('submit_contribution', { investigrams: [{ key: 'x' }] })];
  assert.equal((await repairing.exchange(input, signal, () => {})).kind, 'submit');
  const sentBefore = sent.length;
  reply = () => [call('submit_contribution', { investigrams: [{ key: 'y', qualification: { limitations: ['q'] }, items: [] }] })];
  const repaired = await repairing.exchange({ ...input, notices: [], responses: [{ tool: 'invalid-submission', problem: 'A content item requires attributable qualification.' }] } as unknown as DialogInput, signal, () => {});
  assert.deepEqual((repaired as { contribution: { investigrams: { key: string }[] } }).contribution.investigrams.map(item => item.key), ['y']);
  const repairRequest = sent[sentBefore]!;
  const output = repairRequest.input.find((item: { type?: string }) => item.type === 'function_call_output');
  assert.deepEqual([output.call_id, JSON.parse(output.output)], ['call_1', [{ tool: 'invalid-submission', problem: 'A content item requires attributable qualification.' }]]);
  repairing.close();
  // An unparseable submission is still a submission for validation and repair; a malformed request ends the turn.
  const second = agent.open();
  reply = () => [call('submit_contribution', '{not json')];
  assert.deepEqual(await second.exchange(input, signal, () => {}), { kind: 'submit', contribution: null });
  second.close();
  const third = agent.open();
  reply = () => [call('request_information', { requests: 'everything' })];
  assert.deepEqual(await third.exchange(input, signal, () => {}), { kind: 'ended' });
  reply = () => [call('read_file', { path: '/etc/passwd' })];
  third.close();
  const fourth = agent.open();
  assert.deepEqual(await fourth.exchange(input, signal, () => {}), { kind: 'ended' });
  fourth.close();
  // A fresh dialog has a fresh handle table and no history.
  assert.equal(sent.at(-1)!.input.length, 1);
});

test('originating questions keep exact wire references and literal parameters separate', () => {
  const codec = contributionProtocol.codec();
  const origin = { invocation: 'session:origin:invocation:1', result: 'session:origin:query-result:1', fresh: false,
    request: { operation: 'original-question', subjects: [{ role: null, subject: { kind: 'entity', entity: 'session:origin:entity:1' } }],
      parameters: { entity: 'literal parameter', scenario: 'original-scope' }, context: [], resultContract: 'original-contract',
      option: { investigram: 'session:origin:investigram:1', key: 'session:literal-option-key' } } };
  const message = codec.message({ attempt: 'session:attempt' as never, instructions: '', request: { invocation: 'session:new:invocation:1', result: 'session:new:query-result:1', operation: 'examine-content', fresh: false,
    subjects: [], parameters: {}, resultContract: null }, notices: [], responses: [{ tool: 'contribution', kind: 'item', value: { owner: { origin } } }],
    remaining: { milliseconds: 1000, calls: 1, toolCalls: 1, repairs: 1 } } as unknown as DialogInput);
  const encoded = (message.responses as { value: { owner: { origin: typeof origin } } }[])[0]!.value.owner.origin;
  assert.notEqual(encoded.invocation, origin.invocation);
  assert.notEqual(encoded.result, origin.result);
  assert.equal(encoded.request.operation, origin.request.operation);
  assert.deepEqual(encoded.request.parameters, origin.request.parameters);
  assert.notEqual(encoded.request.option.investigram, origin.request.option.investigram);
  assert.equal(encoded.request.option.key, origin.request.option.key);
  const request = codec.tools({ requests: [{ kind: 'designations', result: encoded.result }] });
  assert.deepEqual(request, { kind: 'tools', requests: [{ kind: 'designations', result: origin.result }] });
  codec.close();
});

test('common native findings translate typed references while literal and unknown bodies stay exact', () => {
  const codec = contributionProtocol.codec();
  const native = (information: unknown) => ({ key: 'finding', type: 'native-finding', body: { record: claim,
    finding: { kind: 'claim', id: claim, session, method: 'controlled', subject: module, context: result, information } }, evidence: [claim] });
  const items = [
    native({ type: 'export', exportedName: entity, symbol: entity, origin: module, roles: null, routes: [{ via: module, kind: 'star' }] }),
    native({ type: 'module-placement', groups: [entity], candidates: [entity], artifacts: [module], reason: entity }),
    native({ type: 'group-containment', child: entity, reason: entity }),
    { key: 'opaque', type: 'future-type', body: { record: claim, finding: { subject: entity }, entity, evidence: [claim], text: literal }, evidence: [claim] },
    { key: 'prose', type: 'prose', body: { text: entity }, evidence: [claim] },
  ];
  const message = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'contribution', value: { items } }] });
  const encoded = (message.responses as { value: { items: typeof items } }[])[0]!.value.items;
  for (let index = 0; index < 3; index++) {
    const value = encoded[index]! as ReturnType<typeof native>;
    assert.notEqual(value.body.record, claim);
    assert.equal(value.body.record, value.body.finding.id);
    assert.equal(value.body.finding.subject, (message.content.request as { subjects: { moduleRecord: string }[] }).subjects[0]!.moduleRecord);
  }
  const information = (encoded[0]! as ReturnType<typeof native>).body.finding.information as { exportedName: string; symbol: string; origin: string; routes: { via: string }[] };
  assert.equal(information.exportedName, entity);
  assert.notEqual(information.symbol, entity);
  assert.equal(information.origin, information.routes[0]!.via);
  const placement = (encoded[1]! as ReturnType<typeof native>).body.finding.information as { groups: string[]; artifacts: string[]; reason: string };
  assert.notEqual(placement.groups[0], entity); assert.notEqual(placement.artifacts[0], module); assert.equal(placement.reason, entity);
  assert.deepEqual(encoded[3]!.body, items[3]!.body);
  assert.deepEqual(encoded[4]!.body, items[4]!.body);
  const decoded = codec.submission({ investigrams: [{ key: 'x', items: encoded.slice(3) }] }, false);
  assert.equal(decoded.kind, 'submit');
  const decodedItems = (decoded.contribution as { investigrams: { items: typeof items }[] }).investigrams[0]!.items;
  assert.deepEqual(decodedItems.map(item => item.body), items.slice(3).map(item => item.body));
  assert.ok(decodedItems.every(item => item.evidence[0] === claim));
  codec.close();
});

test('a listed illustration can be acquired through its scoped metadata handle', () => {
  const codec = contributionProtocol.codec();
  const address = { investigram, metadata: 'illustration', key: 'abort-wait' };
  const message = codec.message({ ...input, domain: 'book', responses: [
    { tool: 'contribution', kind: 'examine-parts', value: { entries: [{ kind: 'examine-metadata', address }] } }] });
  const encoded = (message.responses as { value: { entries: { address: typeof address }[] } }[])[0]!.value.entries[0]!.address;
  assert.notEqual(encoded.investigram, address.investigram);
  assert.equal(encoded.key, address.key);
  assert.deepEqual(codec.tools({ requests: [{ kind: 'metadata', address: encoded }] }),
    { kind: 'tools', requests: [{ kind: 'metadata', address }] });
  codec.close();
});

test('explicit input context uses the same scoped wire handles as delivered content', () => {
  const codec = contributionProtocol.codec();
  const context = [{ kind: 'content' as const, item: { investigram, item: 'model' }, component: 'state:idle' }];
  const message = codec.message({ ...input, request: { ...input.request, context }, responses: [
    { tool: 'contribution', kind: 'item', value: { address: { investigram, item: 'model' }, coverage: 'complete' } }] } as unknown as DialogInput);
  const encoded = (message.content as { request: { context: typeof context } }).request.context[0]!;
  const delivered = (message.responses as { value: { address: { investigram: string } } }[])[0]!;
  assert.notEqual(encoded.item.investigram, investigram);
  assert.equal(encoded.item.investigram, delivered.value.address.investigram);
  assert.equal(encoded.component, 'state:idle');
  assert.deepEqual(codec.tools({ requests: [{ kind: 'item', item: encoded.item }] }), { kind: 'tools', requests: [{ kind: 'item', item: context[0]!.item }] });
  codec.close();
});

test('authored option context decodes existing handles and preserves local references and optional omission', () => {
  const codec = contributionProtocol.codec();
  const message = codec.message(input);
  const request = (message.content as { request: { subjects: { subject: { entity: string } }[] } }).request;
  const knownEntity = request.subjects[0]!.subject.entity;
  const supplied = (message.responses as { value: { entries: { address: { investigram: string } }[] } }[])[0]!.value.entries[0]!.address.investigram;
  const option = (context?: unknown[]) => ({ key: 'next', meaning: 'Inspect with optional context.', request: { operation: 'examine-content',
    subjects: [{ subject: { kind: 'investigram', investigram: supplied } }], ...(context === undefined ? {} : { context }) } });
  for (const context of [undefined, [], [
    { kind: 'entity', entity: knownEntity }, { kind: 'investigram', investigram: supplied },
    { kind: 'content', item: { investigram: supplied, item: 'name' } },
    { kind: 'designation', entry: { investigram: supplied, declaration: 'answer' } },
    { kind: 'content', item: { investigram: { local: 'new' }, item: 'model' }, component: 'state:idle' },
    { kind: 'entity', entity: { local: 'local-entity' } }, { kind: 'scope', scope: 'literal scope' },
  ]]) {
    const reply = codec.submission({ investigrams: [{ key: 'new', options: [option(context)] }] }, false);
    assert.equal(reply.kind, 'submit');
    if (reply.kind !== 'submit') throw Error('Expected submission');
    const decoded = (reply.contribution as { investigrams: { options: { request: { context?: unknown[] } }[] }[] }).investigrams[0]!.options[0]!.request.context;
    assert.deepEqual(decoded, context === undefined ? undefined : context.length === 0 ? [] : [
      { kind: 'entity', entity }, { kind: 'investigram', investigram },
      { kind: 'content', item: { investigram, item: 'name' } },
      { kind: 'designation', association: { investigram, declaration: 'answer' } },
      { kind: 'content', item: { investigram: { local: 'new' }, item: 'model' }, component: 'state:idle' },
      { kind: 'entity', entity: { local: 'local-entity' } }, { kind: 'scope', scope: 'literal scope' },
    ]);
  }
  const invalid = codec.submission({ investigrams: [{ key: 'bad', options: [option([{ kind: 'entity', entity: 'invented-handle' }])] }] }, false);
  assert.ok(JSON.stringify(invalid).includes('invalid-investigator-reference:invented-handle'), 'unknown handles remain invalid for atomic domain validation');
  assert.deepEqual(codec.audit().resolutions.at(-1), { path: '$.investigrams[0].options[0].request.context[0].entity', handle: 'invented-handle', reference: null });
  codec.close();
});

test('hosted requests and submissions reject retired Entity selectors and internal member spellings', () => {
  const codec = contributionProtocol.codec();
  const message = codec.message(input);
  const request = (message.content as { request: { subjects: { subject: { entity: string } }[] } }).request;
  const subject = request.subjects[0]!.subject;
  for (const target of [
    { ...subject, role: 'topic', topic: 'exports' },
    { ...subject, role: 'identification', attribute: 'name' },
  ]) {
    assert.deepEqual(codec.tools({ requests: [{ kind: 'inventory', scope: target, inventory: 'current-only' }] }),
      { kind: 'tools', requests: [{ kind: 'inventory', scope: null, inventory: 'current-only' }] });
    assert.deepEqual(codec.submission({ declarations: [{ target }] }, false),
      { kind: 'submit', contribution: { declarations: [{ target: null }] } });
  }
  const old = { kind: 'association', association: { investigram: { local: 'x' }, declaration: 'd' } };
  assert.deepEqual(codec.submission({ members: [old] }, false), { kind: 'submit', contribution: { members: [null] } });
  codec.close();
});

test('interpreted module items require retained claims of the right family and Session through repair', async () => {
  const { discover } = await import('./helpers.js');
  const { evaluateModules } = await import('../src/lib/evaluation.js');
  const { sessionLedger, moduleEntity } = await import('../src/lib/contributions/modules.js');
  const { agentic, caveat, session: otherSession } = await import('./contribution-helpers.js');
  const { InvalidContribution } = await import('../src/lib/contributions/model.js');
  const { default: path } = await import('node:path');
  const { store, analysis, evaluation, claims } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  evaluateModules(store, analysis, ['exports']);
  const ledger = sessionLedger(store, evaluation.session), foreign = controlledHost(store, otherSession);
  const subject = claims.find(claim => claim.information.handle === 'barrel')!.subject;
  const named = claims.find(claim => claim.information.name !== null)!;
  const name = named.information.name!;
  const codec = contributionProtocol.codec();
  const reader = ledger.begin({ producer: agentic() });
  const handles = ['name', 'exports'].map(attribute => {
    const entity = moduleEntity(store, attribute === 'name' ? named.subject : subject)!;
    const entry = reader.association(ledger.entries(entity, attribute)[0]!.address, { content: true });
    const encoded = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'entry', value: entry }] });
    const item = (encoded.responses as { value: typeof entry }[])[0]!.value.content[0]!.item!;
    return { type: item.type, body: item.body as Record<string, unknown>, claim: item.evidence[0]!, context: item.qualification!.contexts[0]! };
  });
  for (const { type, body, claim, context } of handles) {
    const identification = type === 'module-identification';
    const proposal = (reference: string) => {
      const value = reference === claim ? body : identification ? { ...body, claim: reference } : { ...body, exports: [claim, reference] };
      const decoded = codec.submission({ investigrams: [{ key: 'copy', qualification: caveat,
        entities: [{ key: 'queue', entityKind: 'queue' }],
        attributes: [{ key: 'role', entity: { local: 'queue' }, type: 'concern', label: identification ? 'name' : 'exports', meaning: 'Controlled reuse', itemType: type }],
        items: [{ key: 'copy', type, body: value }],
        declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity: { local: 'queue' }, attribute: { local: 'role' } },
          members: [{ kind: 'item', item: { investigram: { local: 'copy' }, item: 'copy' } }] }] }] }, false);
      assert.equal(decoded.kind, 'submit');
      return decoded.contribution;
    };
    assert.ok(claim && context);
    const production = ledger.begin({ invocation: observe(ledger), producer: agentic() }), before = ledger.position;
    const names = ledger.lookupName(name);
    for (const invalid of ['made-up', context, handles.find(other => other.type !== type)!.claim]) {
      assert.throws(() => ledger.accept([{ production, contribution: proposal(invalid) }]), InvalidContribution);
      assert.equal(ledger.position, before);
      assert.deepEqual(ledger.lookupName(name), names);
    }
    const other = foreign.begin({ invocation: observe(foreign), producer: agentic() });
    assert.throws(() => foreign.accept([{ production: other, contribution: proposal(claim) }]), InvalidContribution);
    foreign.abandon(other, 'Foreign claim rejected.');
    publishAssessments(ledger, [{ production, contribution: proposal(claim) as { investigrams: unknown[] } }]);
    assert.equal(ledger.position, before + 1);
    if (identification) assert.equal(ledger.lookupName(name).matches.length, names.matches.length + 1);
  }
  codec.close();
  ledger.abandon(reader, 'Finished collecting wire handles.');
});

test('real retained export bodies supply usable handles and copy back without changing literal text', async () => {
  const { discover } = await import('./helpers.js');
  const { evaluateModules } = await import('../src/lib/evaluation.js');
  const { sessionLedger, moduleEntity } = await import('../src/lib/contributions/modules.js');
  const { agentic } = await import('./contribution-helpers.js');
  const { default: path } = await import('node:path');
  const { store, analysis, evaluation, claims } = await discover(path.resolve('fixtures/exports/tsconfig.json'), [], controlledHost);
  evaluateModules(store, analysis, ['exports']);
  const ledger = sessionLedger(store, evaluation.session), subject = claims.find(claim => claim.information.handle === 'barrel')!.subject;
  const selected = ledger.associations({ kind: 'entity', entity: moduleEntity(store, subject)!, attribute: 'exports' }, 'current')[0]!;
  const production = ledger.begin({ producer: agentic() });
  const delivered = production.association(selected.address, { content: true });
  const codec = contributionProtocol.codec();
  const encoded = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'entry', value: delivered }] });
  const value = (encoded.responses as { value: typeof delivered }[])[0]!.value;
  const original = delivered.content[0]!.item, item = value.content[0]!.item;
  assert.ok(original); assert.ok(item);
  const body = original.body as { exports: string[]; reason: string | null }, encodedBody = item.body as typeof body;
  assert.ok(body.exports.length > 0);
  assert.notEqual(encodedBody.exports[0], body.exports[0]);
  assert.deepEqual(encodedBody.exports, item.evidence);
  assert.deepEqual(codec.tools({ requests: [{ kind: 'source', subject: encodedBody.exports[0] }] }),
    { kind: 'tools', requests: [{ kind: 'source', subject: body.exports[0] }] });
  // A Session-shaped reason is literal even when it equals an actual reference.
  const literalItem = { ...original, body: { ...body, reason: body.exports[0] }, qualification: { ...original.qualification, limitations: [body.exports[0]] } };
  const literalMessage = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'item', value: { item: literalItem } }] });
  const wireItem = (literalMessage.responses as { value: { item: typeof literalItem } }[])[0]!.value.item;
  assert.equal(wireItem.body.reason, body.exports[0]);
  assert.deepEqual(wireItem.qualification.limitations, [body.exports[0]]);
  const decoded = codec.submission({ investigrams: [{ key: 'copy', items: [wireItem] }] }, false);
  assert.equal(decoded.kind, 'submit');
  const copied = (decoded.contribution as { investigrams: { items: typeof literalItem[] }[] }).investigrams[0]!.items[0]!;
  assert.deepEqual(copied.body, literalItem.body);
  assert.deepEqual(copied.evidence, original.evidence);
  codec.close();
  ledger.abandon(production, 'Offline wire regression completed.');
});

test('a Book identity round-trips through the same hosted handle as its brief informand', () => {
  const codec = contributionProtocol.codec();
  const book = id('book', '4');
  const message = codec.message({ ...input, domain: 'book', responses: [
    { tool: 'contribution', kind: 'book-object', value: { identity: { kind: 'book', id: book }, definition: { informand: book } } },
  ] });
  const [{ value }] = message.responses as [{ value: { identity: { id: string }; definition: { informand: string } } }];
  assert.notEqual(value.identity.id, book);
  assert.equal(value.identity.id, value.definition.informand);
  assert.deepEqual(codec.tools({ requests: [{ kind: 'book-object', object: value.identity.id }] }),
    { kind: 'tools', requests: [{ kind: 'book-object', object: book }] });
  codec.close();
});

test('book registration, discovery and typed bodies translate exact references while preserving literal keys and prose', () => {
  const codec = contributionProtocol.codec();
  const page = id('book-node', '3'), tag = id('book-tag', '4');
  const values = [
    { kind: 'page-node', id: page, result, position: 2 },
    { kind: 'account-node', id: id('book-node', '6'), result, position: 3 },
    { key: 'assignment', type: 'book-tag-assignment', body: { tag, definitions: [{ investigram, declaration: 'meaning' }] } },
    { key: 'edge', type: 'book-relationship-assertion', body: { type: 'broader-than', broader: page, narrower: id('book-node', '6'), perspectives: [{ tag, definitions: [{ investigram, declaration: 'meaning' }] }], grounds: literal } },
  ];
  const message = codec.message({ ...input, responses: [
    { tool: 'contribution', kind: 'discovery', value: { entries: [{ identity: result, question: { kind: 'invocation', id: input.request.invocation, result } }], next: id('continuation', '7'), population: id('population', '8') } },
    { tool: 'contribution', kind: 'book-object', value: values },
  ] });
  const responses = message.responses as any[];
  const encoded = responses[1].value;
  assert.notEqual(encoded[0].id, page);
  assert.notEqual(responses[0].value.entries[0].question.id, input.request.invocation);
  assert.equal(encoded[3].body.grounds, literal);
  assert.equal(encoded[3].body.perspectives[0].definitions[0].investigram, encoded[2].body.definitions[0].investigram);
  assert.deepEqual(codec.tools({ requests: [{ kind: 'discovery', scope: { kind: 'relationships', endpoint: encoded[0].id }, continuation: responses[0].value.next }] }),
    { kind: 'tools', requests: [{ kind: 'discovery', scope: { kind: 'relationships', endpoint: page }, continuation: id('continuation', '7') }] });
  const contribution = { investigrams: [{ key: 'literal-key', qualification: { limitations: [literal] }, bookObjects: [{ key: 'new', kind: 'account-node', result: responses[0].value.entries[0].identity }], items: encoded.slice(2) }] };
  const decoded = codec.submission(contribution, false);
  assert.equal(decoded.kind, 'submit'); if (decoded.kind !== 'submit') return;
  assert.deepEqual(decoded.contribution, { investigrams: [{ ...contribution.investigrams[0], bookObjects: [{ key: 'new', kind: 'account-node', result }], items: values.slice(2) }] });
  codec.close();
});

test('hosted catalogue discovery uses fresh private handles through retention, review, supporting acquisition and inspection', async () => {
  const { createLedger, agentic, caveat, submit, summaryInvocation } = await import('./contribution-helpers.js');
  const { conductDialog } = await import('../src/lib/contributions/dialog.js');
  const { selectContributionInspection } = await import('../src/lib/contributions/inspection.js');
  const { MemoryProgramRecordStore } = await import('../src/lib/memory-store.js');
  const ledger = createLedger(), store = new MemoryProgramRecordStore();
  store.put([{ kind: 'session', id: ledger.session, session: ledger.session, method: 'test/session@1', methods: ['test/session@1'] }]);
  const queue = submit(ledger, agentic(), [{ key: 'create', qualification: caveat, entities: [{ key: 'q', entityKind: 'queue' }] }]).entity('q');
  const inspect = () => selectContributionInspection(store, ledger, [{ kind: 'entity', entity: queue }]);
  const empty = inspect();
  const execution = (fresh: boolean, script: (message: any, results: any[]) => unknown) => {
    let failure: unknown;
    const agent = openAIDialogAgent(sentinel, { fetch: async (_, options) => {
      try {
        const { input } = JSON.parse(String(options?.body));
        assert.doesNotMatch(JSON.stringify(input), /session:|"association"|"associationDependencies"|"concerns"|restricted-concerns/);
        const message = JSON.parse(input.at(-1).content);
        return response([script(message, message.responses ?? JSON.parse(input.at(-2).output))]);
      } catch (error) { failure = error; return response([]); }
    } });
    return conductDialog({ ledger, store, invocation: summaryInvocation(ledger, queue, null, fresh).invocation.id, agent,
      evidence: { lookup: () => undefined, query() { throw Error('Unexpected source request'); } }, check: async () => {},
      operation: { id: 'summarize', method: 'test/discover@1', objective: 'Describe this queue.' } }).then(value => {
        if (failure) throw failure;
        assert.equal(value.outcome.kind, 'accepted');
        return value;
      });
  };
  const reasons = { grounds: 'Fixture evidence', scope: 'Queue', limitations: ['Controlled'] };
  let firstHandle = '';
  const first = await execution(false, (message, results) => {
    firstHandle = message.request.subjects[0].subject.entity;
    assert.deepEqual([results[0].value.entityKind, results[0].value.catalogue.total], ['queue', 0]);
    return call('submit_contribution', { assessment: { previous: null, acknowledged: true,
      values: [{ ...reasons, target: { informand: message.request.result, attribute: 'answers' }, confirm: [] },
        { ...reasons, target: { local: 'policy' }, confirm: [] }] }, investigrams: [{ key: 'review', qualification: caveat,
      attributes: [{ key: 'policy', entity: firstHandle, type: 'concern', label: 'Admission', meaning: 'When work can start' }],
      items: [{ key: 'account', type: 'prose', body: { text: 'Admission requires a free slot.' } }],
      declarations: [{ key: 'use', operation: 'add', target: { kind: 'entity', entity: firstHandle, attribute: { local: 'policy' } },
        members: [{ kind: 'item', item: { investigram: { local: 'review' }, item: 'account' } }] },
      { key: 'answer', operation: 'add', target: { kind: 'result', result: message.request.result },
        members: [{ kind: 'entry', entry: { investigram: { local: 'review' }, declaration: 'use' } }] }] }] });
  });
  const owner = first.production.investigrams[0]!, attribute = ledger.definedBy(owner)[0]!.key;
  let turn = 0, reviewed: any;
  const next = await execution(true, (message, results) => {
    const informand = message.request.subjects[0].subject.entity;
    assert.notEqual(informand, firstHandle);
    if (++turn === 1) {
      const definition = results[0].value.catalogue.entries[0];
      assert.deepEqual([definition.informand, definition.meaning, definition.key], [informand, 'When work can start', attribute]);
      reviewed = message.review.assessment;
      return call('request_information', { requests: [{ kind: 'definition', informand, attribute: definition.key }] });
    }
    if (turn === 2) {
      const entry = reviewed.values.find((value: any) => value.target.attribute === attribute).entries[0];
      assert.equal(entry.investigram, results[0].value.origin.owner);
      return call('request_information', { requests: [{ kind: 'review-entry', entry, content: true }, { kind: 'entry', entry, content: true },
        { kind: 'review-entry', entry: { ...entry, declaration: 'other' } }, { kind: 'entry', entry, purpose: 'historical-review' }] });
    }
    assert.deepEqual(results.map(value => value.purposes ?? value.tool), [['historical-review'], ['guidance'], 'unavailable', 'unavailable']);
    assert.deepEqual(results[0].value.declaration, results[1].value.declaration);
    assert.equal(results[1].value.assessment.id, reviewed.id);
    assert.deepEqual(results[1].value.declaration.target, { kind: 'entity', entity: informand, attribute });
    assert.equal(results[1].value.content[0].item.body.text, 'Admission requires a free slot.');
    assert.deepEqual(results[1].value.owner.causes, []);
    return call('submit_contribution', { investigrams: [], assessment: { previous: reviewed.id, acknowledged: true,
      values: reviewed.values.map((value: any) => ({ target: value.target, confirm: value.entries, reaffirm: 'Unchanged' })) } });
  });
  assert.equal(turn, 3);
  assert.deepEqual(next.production.deliveries.filter(value => value.kind === 'association' || value.kind === 'item').slice(-4)
    .map(value => [value.kind, ...value.purposes]), [['association', 'historical-review'], ['item', 'historical-review'],
    ['association', 'guidance'], ['item', 'guidance']]);
  const current = inspect();
  assert.deepEqual(empty.attributes, []);
  assert.notEqual(empty.id, current.id);
  assert.deepEqual(current.attributes.map(value => value.key), [attribute]);
  assert.deepEqual(current.uses, [{ investigram: owner, declaration: 'use' }]);
  assert.deepEqual(current.items, [{ investigram: owner, item: 'account' }]);
});

test('hosted assessment, refresh, report and advisory references round trip without rewriting grounds', () => {
  const codec = contributionProtocol.codec();
  const previous = id('assessment', '1'), advisory = id('advisory', '2'), report = id('report', '3');
  const target = { informand: result, attribute: 'answers' };
  const entry = { investigram, declaration: 'answer' };
  const objection = { id: advisory, recipient: result, inquiry: result, target, grounds: literal };
  const message = codec.message({ ...input, review: { inquiry: result, definitions: [{ maintainer: result }],
    assessment: { id: previous, inquiry: result, values: [{ target, entries: [entry] }] }, advisories: [objection] },
    refreshes: [{ value: { assessment: previous, path: [result] }, acquisition: 8, replaces: [1], context: [] }],
    newAdvisories: [objection], responses: [
      { tool: 'contribution', kind: 'execution-report', value: { accepted: true, id: report, contentOmitted: true } },
      { tool: 'contribution', kind: 'advisory-history', value: { next: advisory } },
    ] } as unknown as DialogInput);
  const { review, refreshes, newAdvisories, request } = message.content as Record<string, any>;
  const replies = message.responses as any[];
  const prior = review.assessment;
  assert.equal(review.definitions[0].maintainer, request.result);
  assert.equal(prior.id, refreshes[0].value.assessment);
  assert.deepEqual(refreshes[0].value.path, [request.result]);
  assert.deepEqual(review.advisories, newAdvisories);
  assert.equal(newAdvisories[0].grounds, literal);
  assert.equal(newAdvisories[0].id, replies[1].value.next);
  for (const canonical of [previous, advisory, report, result, investigram]) assert.ok(!JSON.stringify(message).includes(canonical));
  assert.deepEqual(codec.tools({ requests: [{ kind: 'advisory-history', inquiry: request.result, after: replies[1].value.next },
    { kind: 'report-source', report: replies[0].value.id }] }), { kind: 'tools', requests: [
    { kind: 'advisory-history', inquiry: result, after: advisory }, { kind: 'report-source', report }] });
  const submit = (previous: string, advisory: string, value: any) => ({ investigrams: [], assessment: {
    previous, acknowledged: true, reconsidered: 8, values: [{ target: value.target, confirm: value.entries, reaffirm: literal }],
    responses: [{ advisory, outcome: 'reject', reason: literal }] } });
  assert.deepEqual(codec.submission(submit(prior.id, newAdvisories[0].id, prior.values[0]), false),
    { kind: 'submit', contribution: submit(previous, advisory, { target, entries: [entry] }) });
  codec.close();
});

test('hosted review pages preserve literal text, scoped handles and canonical continuation offsets across splits', () => {
  const codec = contributionProtocol.codec();
  const previous = id('assessment', '2');
  const material = { inquiry: result, assessment: { id: previous, inquiry: result }, definitions: [
    { informand: result, origin: { kind: 'predefined', contract: 'controlled', policy: null } }],
    entries: [{ kind: 'association', association: { investigram, declaration: 'answer' }, grounds: literal,
      content: [{ type: 'prose', body: { text: literal.repeat(3), entity } }] }] };
  const body = JSON.stringify(material);
  codec.preparePages!(material);
  assert.deepEqual(codec.audit().bindings, []);
  let projected = '';
  for (let offset = 0; offset < body.length; offset += 37) {
    const next = offset + 37 < body.length ? offset + 37 : null;
    const page = { offset, total: body.length, next, excerpt: body.slice(offset, offset + 37) };
    const message = codec.message({ ...input, reviewPage: page });
    const received = message.content.reviewPage as typeof page;
    assert.equal(received.next, next);
    if (offset === 0) assert.ok(!codec.audit().bindings.some(binding => binding.reference === previous));
    projected += received.excerpt;
  }
  const read = JSON.parse(projected) as { assessment: { id: string } };
  const expected = codec.message({ ...input, review: material as never }).content.review;
  assert.deepEqual(read, expected);
  assert.deepEqual(codec.submission({ assessment: { previous: read.assessment.id } }, false),
    { kind: 'submit', contribution: { assessment: { previous } } });
  codec.close();
});

test('hosted reverse discovery keeps entry referents distinct from entry members', () => {
  const codec = contributionProtocol.codec();
  const entry = { investigram, declaration: 'claim' };
  const assessment = id('assessment', '5'), production = input.attempt, report = id('report', '4');
  const referents = [{ kind: 'entry', association: entry }, { kind: 'assessment', inquiry: result, assessment },
    { kind: 'execution-report', report }, { kind: 'outcome', production }];
  const response = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'item', value: { referents } }] });
  const encoded = (response.responses as { value: { referents: any[] } }[])[0]!.value.referents;
  assert.ok(!JSON.stringify(encoded).includes(session));
  const requests = (refs: unknown[]) => refs.map(referent => ({ kind: 'references', referent }));
  assert.deepEqual(codec.tools({ requests: requests(encoded) }), { kind: 'tools', requests: requests(referents) });
  assert.deepEqual(codec.submission({ investigrams: [{ referents: encoded, declarations: [{ members: [encoded[0]] }] }] }, false),
    { kind: 'submit', contribution: { investigrams: [{ referents, declarations: [{ members: [{ kind: 'association', association: entry }] }] }] } });
  codec.close();
});

test('hosted Book descriptions and options preserve exact interpretation keys while translating entry handles', () => {
  const codec = contributionProtocol.codec();
  const entry = { investigram, declaration: 'answer' }, interpretation = 'entity';
  const subject = { kind: 'designation', association: entry, interpretation };
  const description = { type: 'book-description', body: { name: 'Wait', description: literal, reading: { entry, interpretation } } };
  const message = codec.message({ ...input, domain: 'book', responses: [
    { tool: 'contribution', kind: 'item', value: { referents: [subject], items: [description] } }] });
  const { referents, items } = (message.responses as { value: { referents: unknown[]; items: typeof description[] } }[])[0]!.value;
  assert.notEqual(items[0]!.body.reading.entry.investigram, investigram);
  assert.equal(items[0]!.body.reading.interpretation, interpretation);
  assert.equal(items[0]!.body.description, literal);
  const owner = (subject: unknown, items: unknown[]) => ({ items, referents: [subject],
    options: [{ request: { subjects: [{ subject }] } }] });
  assert.deepEqual(codec.submission({ investigrams: [owner(referents[0], items)] }, false),
    { kind: 'submit', contribution: { investigrams: [owner(subject, [description])] } });
  codec.close();
});

test('repair supplies reusable handles for an item and its exact entry without exposing Session identities', () => {
  const codec = contributionProtocol.codec();
  const member = { kind: 'member', entry: { investigram, declaration: 'answer' }, item: { investigram: id('investigram', 'd'), item: 'detail' } } as const;
  const message = codec.message({ ...input, responses: [{ tool: 'invalid-submission', problem: 'Incomplete member.',
    missing: [member] }] } as unknown as DialogInput);
  assert.ok(!JSON.stringify(message.responses).includes(session));
  const requests = (message.responses as { missing: unknown[] }[])[0]!.missing;
  assert.deepEqual(codec.tools({ requests }), { kind: 'tools', requests: [member] });
  codec.close();
});

test('citation repairs preserve local targets and reuse the exact hosted handles for retained items', () => {
  const codec = contributionProtocol.codec();
  const citedItem = { investigram, item: 'source' };
  const local = { investigram: { local: 'draft' }, declaration: 'grounds' };
  const reviewed = { investigram: id('investigram', '9'), item: 'claim' };
  const first = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'item', value: { citedItem, reviewed, record: claim } }] });
  const { value } = (first.responses as { value: { citedItem: unknown; reviewed: unknown; record: string } }[])[0]!;
  const repair = codec.message({ ...input, responses: [{ tool: 'invalid-submission', problem: 'Check citations.',
    rejectedCitations: [{ citedItem, target: local }, { citedItem, target: reviewed },
      { record: claim, target: local }, { record: claim, target: reviewed }] }] } as unknown as DialogInput);
  assert.ok(!JSON.stringify(repair.responses).includes(session));
  assert.deepEqual((repair.responses as { rejectedCitations: unknown[] }[])[0]!.rejectedCitations,
    [{ citedItem: value.citedItem, target: local }, { citedItem: value.citedItem, target: value.reviewed },
      { record: value.record, target: local }, { record: value.record, target: value.reviewed }]);
  assert.deepEqual(codec.tools({ requests: [{ kind: 'inspect', subject: value.record }] }),
    { kind: 'tools', requests: [{ kind: 'inspect', subject: claim }] });
  codec.close();
});

test('reverse discovery uses the same scoped Entity handle on both sides of a match', () => {
  const codec = contributionProtocol.codec();
  const value = { target: entity, matches: [{ investigram, item: 'claim', target: entity }] };
  const response = codec.message({ ...input, responses: [{ tool: 'contribution', kind: 'references', value }] });
  const page = (response.responses as { value: typeof value }[])[0]!.value;
  assert.ok(!JSON.stringify(page).includes(session));
  assert.equal(page.target, page.matches[0]!.target);
  const requests = (referent: string) => [{ kind: 'references', referent }];
  assert.deepEqual(codec.tools({ requests: requests(page.target) }), { kind: 'tools', requests: requests(entity) });
  codec.close();
});

test('hosted tools advertise reverse discovery and assessment tools in both Domains', () => {
  for (const domain of ['architecture', 'book'] as const) {
    const tools = contributionProtocol.functions({ ...input, domain });
    const information = tools.find(tool => tool.name === 'request_information')!;
    assert.match(information.description!, /"references"/);
    if (domain === 'book') {
      assert.ok(information.description!.includes('{kind:"assessment",target:{informand:result,attribute:"answers"}}'));
      assert.doesNotMatch(information.description!, /Acquire findings separately via inventory/);
    }
    for (const kind of ['history', 'assessment', 'advise', 'continue-review', 'advisory-history', 'reports', 'execution-report']) {
      assert.equal(information.description!.includes(JSON.stringify(kind)), true, kind);
    }
    const submission = tools.find(tool => tool.name === 'submit_contribution')!;
    assert.equal(Object.hasOwn((submission.parameters as { properties: object }).properties, 'assessment'), true);
  }
});
