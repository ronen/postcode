import { reviewProjection } from './review-projection.js';
import type { ProgramRecord } from '../../records.js';
import { contributionSubmissionGuidance, reportAnswerGuidance } from '../../contributions/outcomes.js';
import { componentSelectorGuidance } from '../../contributions/catalog.js';
import type { FunctionTool } from 'openai/resources/responses/responses.js';
import type { DialogAgent, DialogInput, DialogReply } from '../../contributions/dialog.js';
import type { ChatGPTSession } from './chatgpt-credentials.js';
import { hostedAgent } from './adapter.js';
import type { OpenAIExchange, WireProtocol } from './adapter.js';
import { InvestigatorReferences } from './references.js';

export const contributionWireProtocol = 'postcode/contribution-dialog-wire@29';

/**
 * Reference positions of the contribution dialog. A string at one of these keys is an exact
 * identity and travels as a short handle; arrays under these keys are lists of identities.
 * Everything else is literal: names, local keys, prose, labels, qualification text and scope
 * descriptions are never searched or substituted, even when they contain an identity.
 */
const referenceKeys = new Set(['session', 'informand', 'owner', 'from', 'introducedBy', 'entity', 'investigram', 'production', 'result', 'invocation', 'attempt', 'record', 'moduleRecord', 'target', 'referent', 'claim',
  'referents', 'evidence', 'contexts', 'exports', 'subject', 'cursor', 'object', 'endpoint', 'other', 'endpoints', 'tag', 'identity', 'population', 'next', 'continuation', 'registration',
  'inquiry', 'maintainer', 'recipient', 'assessment', 'previous', 'evaluation', 'advisory', 'report', 'after', 'focus',
  'unassessed', 'broader', 'narrower', 'broaderAssessment', 'narrowerAssessment', 'applicable', 'current', 'path']);
const depthLimit = 64;

function translate(value: unknown, key: string, path: string, map: (value: string, path: string) => string, special: (value: Record<string, unknown>, path: string) => unknown, direction: 'output' | 'input' = 'output', depth = 0): unknown {
  // Request parameters are opaque literal question context, even when their keys resemble references.
  if (key === 'parameters' || key === 'body') return value;
  if (typeof value === 'string') return referenceKeys.has(key) ? map(value, path) : value;
  // Domain validation rejects whatever lies beyond the structural bound, untouched.
  if (depth > depthLimit || value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) return value.map((item, index) => translate(item, key, `${path}[${index}]`, map, special, direction, depth + 1));
  if (direction === 'output' && 'kind' in value && value.kind === 'query-result' && 'origin' in value && typeof value.origin === 'string') {
    const { origin, ...rest } = value;
    return { ...translate(rest, key, path, map, special, direction, depth + 1) as object, origin: map(origin, path + '.origin') };
  }
  if ('production' in value && 'investigrams' in value && 'entities' in value && 'bookObjects' in value) {
    const { investigrams, entities, bookObjects, inquiries, attributes, ...rest } = value as Record<string, unknown>;
    const receipt = (entries: unknown, field: string) => entries && typeof entries === 'object' && !Array.isArray(entries)
      ? Object.fromEntries(Object.entries(entries).map(([name, reference]) => [name, typeof reference === 'string' ? map(reference, `${path}.${field}.${name}`) : reference])) : entries;
    return { ...translate(rest, key, path, map, special, direction, depth + 1) as object,
      ...(attributes ? { attributes } : {}), investigrams: receipt(investigrams, 'investigrams'), entities: receipt(entities, 'entities'), bookObjects: receipt(bookObjects, 'bookObjects'), ...(inquiries ? { inquiries: receipt(inquiries, 'inquiries') } : {}) };
  }
  if ('id' in value && ('contentOmitted' in value || 'inquiry' in value || 'citations' in value || 'recipient' in value ||
      'kind' in value && ['invocation', 'query-result', 'page-node', 'account-node', 'book-tag', 'book-relationship'].includes(String(value.kind)))) {
    const { id, ...rest } = value;
    return { ...translate(rest, key, path, map, special, direction, depth + 1) as object, id: typeof id === 'string' ? map(id, `${path}.id`) : id };
  }
  if ('operation' in value && value.operation === 'page-situation' && 'parameters' in value && value.parameters && typeof value.parameters === 'object') {
    const { parameters, ...rest } = value;
    return { ...translate(rest, key, path, map, special, direction, depth + 1) as object, parameters: { ...parameters,
      ...('answers' in parameters ? { answers: translate(parameters.answers, 'answers', `${path}.parameters.answers`, map, special, direction, depth + 1) } : {}) } };
  }
  const replaced = special(value as Record<string, unknown>, path);
  if (replaced !== undefined) return replaced;
  const fields = Object.fromEntries(Object.entries(value).map(([name, item]) => [name, translate(item, name, `${path}.${name}`, map, special, direction, depth + 1)]));
  if (direction === 'output') {
    if (fields.kind === 'association') fields.kind = 'entry';
    if ('association' in fields) { fields.entry = fields.association; delete fields.association; }
    if ('associationDependencies' in fields) { fields.entryDependencies = fields.associationDependencies; delete fields.associationDependencies; }
    if (fields.kind === 'predefined') delete fields.policy;
  } else {
    // An internal member spelling is never a hosted alias.
    if (fields.kind === 'association' || 'association' in fields ||
        fields.kind === 'entity' && ('topic' in fields || fields.role === 'identification' || fields.role === 'topic')) return null;
    if (fields.kind === 'designation' || fields.kind === 'entry' && (key === 'referents' || key === 'referent')) {
      fields.association = fields.entry;
      delete fields.entry;
    } else if (fields.kind === 'entry' && !path.startsWith('$.requests[')) {
      fields.association = fields.entry;
      delete fields.entry;
      if (fields.kind === 'entry') fields.kind = 'association';
    }
  }
  return fields;
}

const exact = { type: 'string', description: 'An exact handle supplied in this dialogue.' };
const address = (second: string) => ({ type: 'object', properties: { investigram: exact, [second]: { type: 'string' } }, required: ['investigram', second] });
// The submission's structure, matching the shapes stated in the instructions. Item bodies are typed by their content type.
const strings = { type: 'array', items: { type: 'string' } };
const acceptanceContract = { type: 'string', description: 'Optional permitted investigation NAME within the producing Domain, e.g. organizing-focus. A Book organizer cannot supply architectural outputs. Never a result-contract ID (postcode/...-answer@1), Query result or invocation handle. Omit for an ordinary item/declaration under this producing inquiry; an organizer supplying an account under another investigation must name that permitted investigation.' };
const qualification = { type: 'object', additionalProperties: false, required: ['limitations'], properties: { limitations: strings } };
const local = { type: 'object', additionalProperties: false, required: ['local'], properties: { local: { type: 'string' } } };
const reference = { description: 'A supplied handle, or { local: <key> } for something in this submission.', anyOf: [{ type: 'string' }, local] };
const content = { type: 'object', additionalProperties: false, required: ['investigram', 'item'], properties: { investigram: reference, item: { type: 'string' } } };
const use = { type: 'object', additionalProperties: false, required: ['investigram', 'declaration'], properties: { investigram: reference, declaration: { type: 'string' } } };

/** Entity references and introduction are determined by the resolved producing Domain. */
function functionsForDomain(domain: DialogInput['domain'], maintained = false): FunctionTool[] {
  const entity = domain === 'architecture' ? reference : exact;
  const attribute = { type: 'object', additionalProperties: false, required: ['key', 'entity', 'type', 'label', 'meaning'], properties: {
    key: { type: 'string' }, entity, type: { enum: ['concern', 'collection'] }, label: { type: 'string' }, meaning: { type: 'string' },
    itemType: { type: 'string' }, acceptanceContract } };
  const member = { anyOf: [
    { type: 'object', additionalProperties: false, required: ['kind', 'item'], properties: { kind: { const: 'item' }, item: content } },
    { type: 'object', additionalProperties: false, required: ['kind', 'entry'], properties: { kind: { const: 'entry' }, entry: use } }] };
  const grounds = { type: 'object', additionalProperties: false, required: ['text'], properties: { text: { type: 'string' }, evidence: strings, support: { type: 'array', items: content } } };
  const subject = { anyOf: [
    { type: 'object', additionalProperties: false, required: ['kind', 'object'], properties: { kind: { const: 'book-object' }, object: reference } },
    { type: 'object', additionalProperties: false, required: ['kind', 'scope'], properties: { kind: { const: 'scope' }, scope: { type: 'string' } } },
    { type: 'object', additionalProperties: false, required: ['kind', 'investigram'], properties: { kind: { const: 'investigram' }, investigram: reference } },
    { type: 'object', additionalProperties: false, required: ['kind', 'entry'], properties: { kind: { const: 'designation' }, entry: use, interpretation: { type: 'string' } } },
    { type: 'object', additionalProperties: false, required: ['kind', 'entity'], properties: { kind: { const: 'entity' }, entity } },
    { type: 'object', additionalProperties: false, required: ['kind', 'item'], properties: { kind: { const: 'content' }, item: content, component: { type: 'string', description: componentSelectorGuidance } } }] };
  const inquiry = { type: 'object', additionalProperties: false, required: ['operation', 'subjects'], properties: {
    operation: { type: 'string' }, result: exact, subjects: { type: 'array', items: subject }, parameters: { type: 'object' }, resultContract: { type: 'string' } } };
  const referent = { anyOf: [entity, { type: 'object', required: ['kind'], properties: {
    kind: { enum: ['inquiry', 'attribute', 'registration', 'assessment', 'outcome', 'execution-report', 'investigram', 'entry', 'designation', 'content',
      ...(domain === 'book' ? ['book-object'] : [])] },
    result: exact, informand: exact, attribute: { type: 'string' }, registration: exact, inquiry: exact, assessment: exact,
    production: exact, report: exact, investigram: exact, interpretation: { type: 'string' }, entry: address('declaration'), item: address('item'), component: { type: 'string' },
    ...(domain === 'book' ? { object: reference } : {}),
  } }] };
  const binding = { type: 'object', additionalProperties: false, required: ['informand', 'attribute'],
    properties: { informand: exact, attribute: { type: 'string' } } };
  const target = { anyOf: [binding, address('declaration')] };
  const advice = { type: 'object', additionalProperties: false, required: ['target', 'grounds'],
    properties: { target, grounds: { type: 'string' }, proposal: { type: 'string' } } };
  const assessment = { type: 'object', additionalProperties: false, required: ['previous', 'acknowledged', 'values'], properties: {
    previous: { anyOf: [exact, { type: 'null' }] }, acknowledged: { const: true }, reconsidered: { type: 'integer' },
    values: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['target', 'confirm'], properties: {
      target: { anyOf: [binding, local] }, confirm: { type: 'array', items: address('declaration') },
      scope: { type: 'string' }, grounds: { type: 'string' }, limitations: strings, reaffirm: { type: 'string' },
    } } },
    citations: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['target', 'support', 'evidence'],
      properties: { target: { anyOf: [address('item'), address('declaration')] }, support: { type: 'array', items: address('item') }, evidence: strings } } },
    responses: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['advisory', 'outcome', 'reason'],
      properties: { advisory: exact, outcome: { enum: ['accept', 'partial', 'reject', 'inapplicable'] }, reason: { type: 'string' } } } },
  } };
  const investigram = { type: 'object', additionalProperties: false, required: ['key', 'qualification'], properties: {
    key: { type: 'string' }, qualification,
    bookObjects: { type: 'array', items: { type: 'object', required: ['key', 'kind'], properties: {
      key: { type: 'string' }, kind: { type: 'string', enum: ['page-node', 'account-node', 'book-tag', 'book-relationship'] }, result: reference,
      endpoints: { type: 'array', items: reference, minItems: 2, maxItems: 2 } } } },
    ...(domain === 'architecture' ? { entities: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['key', 'entityKind'], properties: { key: { type: 'string' }, entityKind: { type: 'string' } } } } } : {}),
    attributes: { type: 'array', items: attribute },
    referents: { type: 'array', items: referent },
    items: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['key', 'type', 'body'], properties: {
      key: { type: 'string' }, type: { type: 'string' }, body: { type: 'object', description: 'Always an object; for prose { text }.' },
      acceptanceContract, referents: { type: 'array', items: referent }, evidence: strings, support: { type: 'array', items: content }, qualification } } },
    declarations: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['key', 'operation'], properties: {
      key: { type: 'string' }, operation: { type: 'string', enum: ['add', 'supersede', 'withdraw'] },
      target: { type: 'object', description: '{ kind: "entity", entity, attribute: exact key or { local: key } } or { kind: "result", result }. Omitted for a withdrawal.' },
      interpretations: { type: 'array', minItems: 1, items: { type: 'object', additionalProperties: false,
        required: ['key', 'members', 'grounds', 'limitations'], properties: { key: { type: 'string' },
          members: { type: 'array', items: member, minItems: 1 }, grounds: { type: 'string' }, limitations: strings,
          options: strings, illustrations: strings } } },
      acceptanceContract, members: { type: 'array', items: member }, displaces: { type: 'array', items: use }, grounds, qualification } } },
    options: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['key', 'meaning', 'request'], properties: {
      key: { type: 'string' }, meaning: { type: 'string' },
      request: { type: 'object', additionalProperties: false, required: ['operation', 'subjects'], properties: {
        operation: { type: 'string' }, subjects: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['subject'], properties: { subject } } }, context: { type: 'array', description: 'Optional additional selected input, distinct from the investigation subjects. Omit when unnecessary. Entries are subject references directly, without a subject wrapper; a scope alone supplies no retained content.', items: subject },
        ...(maintained ? { inputs: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['kind', 'target'],
          properties: { kind: { enum: ['fixed', 'current'] }, target: binding, assessment: exact } } } } : {}),
        resultContract: { type: 'string' } } },
      references: { type: 'array', items: member }, qualification } } },
    illustrations: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['key', 'diagramType', 'inputs'], properties: {
      key: { type: 'string' }, diagramType: { type: 'string' }, inputs: { type: 'array', items: content }, qualification } } },
  } };

  return [
    { type: 'function', name: 'request_information', strict: false,
      description: [
        ...(maintained ? [
          'When review is supplied, read all definitions, prior values and advisories. For paged review request {kind:"continue-review",continuation:next} alone until complete.',
          'Use {kind:"assessment",target} with {informand,attribute} for an entire judgment or {investigram,declaration} for one entry. Check purposes for evidence eligibility. Guidance can inform advice. Only supporting acquisitions can justify publication.',
          'Use {kind:"history",scope:{kind:"executions",inquiry}} for terminal attempts or scope:{kind:"assessments",entry} for the assessments containing that use. History gives guidance. Page with limit and continuation using next.',
          'Before raising an objection inspect {kind:"advisory-history",inquiry,after?,limit?}. Supply the previous next as after. Use {kind:"advise",advice:{target,grounds,proposal?}} after receiving the target. Evaluation can include advice. Registration survives refusal or stopping. Wait for delivery before acting.',
          'Use {kind:"execution-report",report} for {kind:"work-note",text}, {kind:"source-relevance",acquisition,explanation} or survey progress {kind:"book-survey",territory,perspectives,limitations,acquisitions}. Use {kind:"reports",selection:{inquiry?,production?,kind?,after?,through?,limit?}} and {kind:"report-source",report:id}.',
        ] : []),
        'Discover explicit mentions via {kind:"references",referent,match:"exact"}. For an entry or designation "inclusive" adds members and components. These are guidance only. Page with limit and continuation using next.',
        'For one reading supply interpretation with entry or member, including on examine-entry and examine-member. Check omittedInterpretations. To adopt a whole answer acquire every reading and its complete members as support.',
        'Request qualified information. Results correspond to requests in order. Use exact supplied handles, never paths or names.',
        'Program evidence, by record handle: { kind: "orientation", subject?: group } gives a bounded configured-module hierarchy; navigate with orientation(group). { kind: "modules" | "organization" }, or { kind: "inspect" | "exports" | "dependencies" | "dependents" | "membership" | "group" | "source", subject }. Follow page.next by repeating the request with cursor.',
        'Retained analysis by exact identity. Use { kind: "entity-context", entity } or { kind: "attribute-catalogue", informand } for an Entity, result or accessible book object. Read { kind: "definition", informand, attribute } by exact key.',
        'Request { kind: "inventory", scope, inventory: "current-only" | "all-history" } for addresses only. Scope is { kind: "entity", entity, role: "any" }, { kind: "entity", entity, attribute } or { kind: "result", result }. For inventories and attribute catalogues set limit (1–256, default 32) and use next as continuation on the same scope for the frozen remainder.',
        'Use { kind: "entry", entry: { investigram, declaration }, content?: true } for one exact use with its grounds, standing and optionally direct content. Use { kind: "declaration", declaration: { investigram, declaration } } for a declaration, { kind: "item", item: { investigram, item }, excerptCharacters? } for content alone or { kind: "member", entry, item, excerptCharacters? } for content through an entry.',
        'For historical review only, follow a prior-answer history page with { kind: "review-inventory", continuation, limit? }. Use review-entry and review-member with the same arguments as entry and member for that inquiry’s earlier answers and their membership. Check the returned purposes of optional reads. For the exact object of examination use examine-entry, examine-member or examine-item to recover omitted material or an excerpt.',
        'For a fixed whole contribution, recovery.entries gives requests including examine-definition, examine-declaration and examine-metadata. Use { kind: "examine-parts", investigram, continuation?, limit? } with recovery.next as continuation. Addresses alone deliver no content. Follow continuations within this dialog.',
        '{ kind: "contribution", investigram } for a whole contribution; { kind: "designations", result, content?: true } for the current answers of a question; { kind: "metadata", address: { investigram, metadata: "option" | "illustration", key } }; { kind: "referents", entity } for handles of content that names a thing.',
        'An inventory, a handle or a notice is not the content it refers to. Unavailable or omitted information is not evidence of absence.',
        'Only for operations in evaluationRepertoire, request { kind: "evaluate", request: { operation, subjects, parameters?, resultContract? }, fresh?: true }. Requests run in order against the shared allowance. Acquire findings separately via inventory and entry. For partial retention use { kind: "partial-items", production, offset? } from a delivered report, then item.',
        'Book/account capabilities, when authorized by the inquiry: { kind: "book-object", object }; { kind: "discovery", scope, limit?, continuation? }; { kind: "register-inquiry", request: { operation, subjects, parameters?, resultContract? } }. Follow the operation guidance and captured declarations. Registration retains identity only; it never executes the registered question.',
      ].join(' '),
      parameters: { type: 'object', additionalProperties: false, required: ['requests'], properties: { requests: { type: 'array', items: { type: 'object', additionalProperties: true, required: ['kind'],
        properties: { kind: { type: 'string' }, subject: exact, cursor: { type: 'string' }, entity: exact, investigram: exact, result: exact,
          informand: exact, attribute: { type: 'string' }, entry: address('declaration'), interpretation: { type: 'string' }, declaration: address('declaration'), item: address('item'), content: { type: 'boolean' }, excerptCharacters: { type: 'integer', minimum: 0 },
          object: exact, continuation: { anyOf: [exact, { type: 'integer' }] }, limit: { type: 'integer' }, request: inquiry,
          referent, match: { enum: ['exact', 'inclusive'] },
          ...(maintained ? { inquiry: exact, target, advice, after: { anyOf: [exact, { type: 'integer' }] }, description: { type: 'string' },
          selection: { type: 'object' }, report: { anyOf: [exact, { type: 'object' }] } } : {}),
          fresh: { type: 'boolean' }, production: exact, offset: { type: 'integer', minimum: 0 },
          inventory: { type: 'string', enum: ['current-only', 'all-history'] }, scope: { type: 'object' }, address: { type: 'object' } } } } } } },
    { type: 'function', name: 'submit_contribution', strict: false,
      description: 'Submit the complete contribution for atomic validation, in the shapes the instructions give. Copy supplied handles exactly; refer to content of this same submission with { investigram: { local: <key> }, item | declaration }. A rejected submission can be returned for bounded repair. Correct every proposed declaration and satisfy each designated result contract. Schema conformance establishes neither valid references nor truth.',
      parameters: { type: 'object', additionalProperties: false, required: ['investigrams'], properties: {
        continue: { type: 'boolean', description: 'Only an organizing investigation may set true to retain this atomic submission and continue the same conversation. Omit or set false for the final submission.' },
        inquiries: { type: 'array', items: { type: 'object', required: ['key', 'request'], properties: { key: { type: 'string' }, request: inquiry } } },
        investigrams: { type: 'array', description: contributionSubmissionGuidance, items: investigram },
        ...(maintained ? { assessment, advice: { type: 'array', items: { ...advice, properties: { ...advice.properties, tag: reference } } } } : {}),
        report: { type: 'object', additionalProperties: false, properties: { inability: { type: 'string' }, answer: { type: 'array', description: reportAnswerGuidance,
            items: { type: 'object', additionalProperties: false, required: ['investigram', 'declaration'], properties: {
              investigram: { ...reference, description: 'The retained investigram handle owning the answer designation, or { local: <investigram key in this submission> }. Never an invocation or Query result handle.' },
              declaration: { type: 'string', description: 'The key of an add or supersede answer-designation declaration in that investigram, targeting this invocation’s Query result.' } } } } } } } } },
  ];
}

export const contributionFunctions = {
  architecture: functionsForDomain('architecture'),
  book: functionsForDomain('book'),
};

/** The contribution dialog over the hosted transport, with its own structural reference translation. */
export const contributionProtocol: WireProtocol<DialogInput, DialogReply> = {
  functions: input => input.maintained ? functionsForDomain(input.domain, true) : contributionFunctions[input.domain],
  requestFunction: 'request_information', submitFunction: 'submit_contribution',
  description: 'PostCode qualified information acquisition and explicit contribution submission', protocol: contributionWireProtocol,
  codec() {
    const references = new InvestigatorReferences();
    const item = (object: Record<string, unknown>, path: string, map: (value: string, path: string) => string, encodeNative: boolean, table = references): unknown => {
      if (typeof object.type !== 'string' || !Object.hasOwn(object, 'body')) return undefined;
      const { body, ...rest } = object;
      const fields = translate(rest, '', path, map, () => undefined, encodeNative ? 'output' : 'input') as Record<string, unknown>;
      if (!body || typeof body !== 'object' || Array.isArray(body)) return { ...fields, body };
      const value = body as Record<string, unknown>;
      const reference = (value: unknown, at: string) => typeof value === 'string' ? map(value, at) : value;
      if (object.type === 'page-situation') {
        const mapped = { ...value };
        for (const [field, key] of [['tags', 'tag'], ['destinations', 'page'], ['relationships', 'relationship']] as const) if (Array.isArray(value[field])) mapped[field] = value[field].map((entry: Record<string, unknown>, index: number) => ({ ...entry, [key]: reference(entry[key], `${path}.body.${field}[${index}].${key}`) }));
        return { ...fields, body: mapped };
      }
      const tagSelection = (selection: unknown, at: string) => translate(selection, '', at, map, () => undefined, encodeNative ? 'output' : 'input');
      if (object.type === 'book-description' && value.reading !== undefined) return { ...fields, body: { ...value,
        reading: tagSelection(value.reading, path + '.body.reading') } };
      if (object.type === 'book-tag-assignment') return { ...fields, body: tagSelection(value, `${path}.body`) };
      if (object.type === 'book-relationship-assertion') return { ...fields, body: { ...value,
        broader: reference(value.broader, `${path}.body.broader`), narrower: reference(value.narrower, `${path}.body.narrower`),
        perspectives: Array.isArray(value.perspectives) ? value.perspectives.map((entry, index) => tagSelection(entry, `${path}.body.perspectives[${index}]`)) : value.perspectives } };
      if (object.type === 'native-finding' && encodeNative) return { ...fields, body: { ...value,
        record: reference(value.record, `${path}.body.record`), finding: table.programRecord(value.finding as ProgramRecord, `${path}.body.finding`) } };
      if (object.type === 'module-identification') return { ...fields, body: { ...value, claim: reference(value.claim, `${path}.body.claim`) } };
      if (object.type === 'module-exports') return { ...fields, body: { ...value,
        exports: Array.isArray(value.exports) ? value.exports.map((entry, index) => reference(entry, `${path}.body.exports[${index}]`)) : value.exports } };
      if (object.type === 'state-model') {
        const entity = (value: unknown, at: string) => value && typeof value === 'object' && !Array.isArray(value)
          ? { ...value, ...(Object.hasOwn(value, 'entity') ? { entity: reference((value as Record<string, unknown>).entity, `${at}.entity`) } : {}) } : value;
        return { ...fields, body: { ...value, bearer: entity(value.bearer, `${path}.body.bearer`),
          states: Array.isArray(value.states) ? value.states.map((state, index) => entity(state, `${path}.body.states[${index}]`)) : value.states } };
      }
      // Unknown content types and literal bodies have no inferred reference positions.
      return { ...fields, body };
    };
    // Translate structural vocabulary at the transport boundary. Local keys, program
    // records, parameters, typed bodies and receipt dictionaries keep literal spelling.
    const encode = (value: unknown, path: string, table = references): unknown => translate(value, '', path, reference => table.handle(reference),
      // A program-evidence response is translated by its typed record structure; the wrapper's own fields by key.
      (object, at): unknown => object.tool === 'evidence' && 'response' in object ? { ...object, response: table.evidenceResponse(object.response, `${at}.response`),
        entities: encode(object.entities, `${at}.entities`, table), retained: encode(object.retained, `${at}.retained`, table), retainedOmitted: encode(object.retainedOmitted, `${at}.retainedOmitted`, table) }
        : object.kind === 'program-evidence' && Array.isArray(object.records)
          ? { ...object, records: object.records.map(value => table.handle(value)), query: encode(object.query, at + '.query', table),
            response: table.evidenceResponse(object.response, at + '.response') }
          : item(object, at, reference => table.handle(reference), true, table));
    const decode = (value: unknown, path: string) => translate(value, '', path, (handle, at) => references.resolve(handle, at),
      (object, at) => item(object, at, (handle, where) => references.resolve(handle, where), false), 'input');
    let pages: ReturnType<typeof reviewProjection> | undefined;
    return {
      preparePages(material) {
        // Staging must not issue usable handles for an undispatched page.
        const staging = new InvestigatorReferences();
        try {
          const encoded = encode(material, '$.review', staging);
          const aliases = new Map(staging.audit().bindings.map(({ handle, reference }) => [JSON.stringify(handle), reference]));
          pages = reviewProjection(material, encoded, aliases, reference => references.handle(reference));
        } finally { staging.close(); }
      },
      message(input) {
        references.begin();
        const { instructions, responses, attempt, domain, maintained, reviewPage, ...context } = input;
        const content = encode(context, '$') as Record<string, unknown>;
        if (reviewPage) {
          if (!pages) throw new Error('Missing prepared review');
          content.reviewPage = { ...reviewPage, excerpt: pages(reviewPage.offset, reviewPage.next) };
          if (reviewPage.next === null) pages = undefined;
        } else if (input.review) pages = undefined;
        return { content, responses: encode(responses, '$.responses') };
      },
      tools: args => !args || typeof args !== 'object' || !('requests' in args) || !Array.isArray(args.requests) ? null
        // Domain coordination validates every requested capability and reference.
        : { kind: 'tools', requests: decode(args.requests, '$.requests') as unknown[] },
      // An unparseable submission is still a submission: validation rejects it and bounded repair applies.
      submission: (args, malformed) => {
        if (malformed || !args || typeof args !== 'object' || Array.isArray(args)) return { kind: 'submit', contribution: null };
        const { continue: intermediate, ...contribution } = args as Record<string, unknown>;
        if (intermediate !== undefined && typeof intermediate !== 'boolean') return { kind: 'submit', contribution: null };
        return { kind: 'submit', ...(intermediate === undefined ? {} : { intermediate }), contribution: decode(contribution, '$') };
      },
      audit: () => references.audit(), close: () => { pages = undefined; references.close(); },
    };
  },
};

interface TransportOptions { fetch?: typeof fetch; onExchange?: (exchange: OpenAIExchange) => void }
export function openAIDialogAgent(apiKey: string, options: TransportOptions = {}): DialogAgent {
  return hostedAgent({ apiKey }, contributionProtocol, options);
}
export function chatGPTDialogAgent(session: ChatGPTSession, options: TransportOptions = {}): DialogAgent {
  return hostedAgent({ session }, contributionProtocol, options);
}
