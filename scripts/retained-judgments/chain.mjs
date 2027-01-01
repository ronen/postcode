/** Isolated controlled contracts. Only the investigator supplies judgments, references and revisions.
 * Run after build with a fresh output directory and the path to a finite shared request ledger. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { appendFileSync, cpSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { requestBudget } from '../module-investigation/request-budget.mjs';
import { operations, request } from '../../_build/test/maintained-contracts.js';
import { agentic } from '../../_build/test/contribution-helpers.js';
import { sessionLedger, moduleEntity } from '../../_build/src/lib/contributions/modules.js';
import { bookAccountResults } from '../../_build/src/lib/contributions/book-accounts.js';
import { conductDialog } from '../../_build/src/lib/contributions/dialog.js';
import { openTypeScriptProject } from '../../_build/src/lib/typescript/project.js';
import { evaluateModules } from '../../_build/src/lib/evaluation.js';
import { MemoryProgramRecordStore } from '../../_build/src/lib/memory-store.js';
import { evidenceAccess } from '../../_build/src/lib/evidence-access.js';
import { hostedAgent } from '../../_build/src/lib/investigation/openai/adapter.js';
import { productionChatGPTCredentials } from '../../_build/src/lib/investigation/openai/accounts.js';
import { InvestigatorReferences } from '../../_build/src/lib/investigation/openai/references.js';

const [, , output, file, optIn, scenario] = process.argv;
assert.ok(scenario === undefined || scenario === '--review-update');
assert.equal(optIn, '--send-fixture-to-openai');
mkdirSync(output);
const root = path.resolve(output, 'fixture');
cpSync('fixtures/module-investigation-assessment', root, { recursive: true });
execFileSync('git', ['init', '--quiet', root]);
const opened = await openTypeScriptProject({ configPath: path.join(root, 'tsconfig.json') });
assert.equal(opened.status, 'opened');
const check = async () => assert.equal(await opened.changed(), false);
const store = new MemoryProgramRecordStore();
opened.retainOpeningBasis(store);
const ledger = sessionLedger(store, opened.session, operations);
const modules = evaluateModules(store, opened.analysis).modules;
const counter = modules.find(id => /counter/i.test(store.get(store.get(id).claim).information.handle));
assert.ok(counter, JSON.stringify(modules.map(id => store.get(store.get(id).claim).information.handle)));
const entity = moduleEntity(store, counter);
const evidence = evidenceAccess(store, opened.analysis, opened.session);
const survey = ledger.begin({ producer: agentic(), invocation: ledger.invoke(request('global-book-survey')).invocation.id });
const brief = ledger.establishBrief(survey, 'How should readers find isolation boundaries in the counter?');
const page = ledger.registerInquiry(survey, request('guide')).node;
const A = ledger.registerInquiry(survey, request('architectural-survey')).result.id;
const F = brief.maintainer, N = ledger.attribute(page.id, 'tag-assignment').maintainer;
ledger.abandon(survey, 'Controlled registration only');
const K = ledger.invoke({ ...request('architectural-survey'), subjects: [{ role: null, subject: { kind: 'entity', entity } }] }).result.id;

// This limited wire vocabulary is confined to the fixture. Opaque bodies, source and prose remain literal.
const fields = new Set(['session','id','result','entity','informand','object','tag','invocation','assessment','previous','inquiry',
  'investigram','subject','record','evidence','production','attempt','maintainer','report','records','advisory','introducedBy','registration']);
function protocol(locators) {
  return { protocol: 'controlled/maintenance@1', requestFunction: 'request_information', submitFunction: 'submit_contribution',
    description: 'Controlled maintenance trial', functions: () => [
      { type: 'function', name: 'request_information', strict: false, description: 'Request evidence or reports using the provided request kinds.',
        parameters: { type: 'object', properties: { requests: { type: 'array', items: { type: 'object' } } }, required: ['requests'] } },
      { type: 'function', name: 'submit_contribution', strict: false, description: 'Publish the complete assessment and any proposed investigrams.',
        parameters: { type: 'object', properties: { investigrams: { type: 'array', items: { type: 'object' } }, assessment: {
          type: 'object', required: ['previous','acknowledged','values'], properties: {
            previous: { type: ['string','null'] }, acknowledged: { type: 'boolean' },
            values: { type: 'array', items: { type: 'object', required: ['target','confirm'], properties: {
              target: { type: 'object' }, confirm: { type: 'array', items: { type: 'object' } },
              scope: { type: 'string' }, grounds: { type: 'string' }, limitations: { type: 'array', items: { type: 'string' } },
              reaffirm: { type: 'string' } } } }, citations: { type: 'array', items: { type: 'object' } } } } }, required: ['investigrams','assessment'] } }],
    codec() {
      const refs = new InvestigatorReferences();
      function visit(value, key, at, encode) {
        if (typeof value === 'string' && fields.has(key)) return encode ? refs.handle(value) : refs.resolve(value, at);
        if (!value || typeof value !== 'object') return value;
        if (Array.isArray(value)) return value.map((v, i) => visit(v, key, at + '[' + i + ']', encode));
        return Object.fromEntries(Object.entries(value).map(([k,v]) =>
          [k, encode && k === 'response' && value.tool === 'evidence' ? refs.evidenceResponse(v, at + '.response') : visit(v, k, at + '.' + k, encode)]));
      }
      return { audit: () => refs.audit(), close: () => refs.close(),
        message({ instructions, responses, ...rest }) {
          refs.begin();
          return { content: visit({ ...rest, locators }, '', '$', true), responses: visit(responses, '', '$.responses', true) };
        },
        tools: args => Array.isArray(args?.requests) ? { kind: 'tools', requests: visit(args.requests, '', '$.requests', false) } : null,
        submission: args => ({ kind: 'submit', contribution: visit(args, '', '$', false) }) };
    } };
}
const common = `Use only tools relevant to this operation. Once you have the requested evidence, submit promptly. Avoid repeating failed requests. All tool and submission arguments use JSON. locators supplies addresses only. Request tools as {requests:[{kind:...},...]}. Publish {investigrams:[...],assessment:{previous:review.assessment.id or null,acknowledged:true,values:[...]}}.
One assessed value per review definition with target:{informand,attribute:definition.key}, plus one per new attribute with target:{local:key}. Each NEW or REVISED assessment value has scope:string, grounds:string (plain text here, never an object), limitations:[string], confirm:[exact {investigram,declaration} for every retained entry of that field, initially []], or for unchanged values ONLY {target,confirm,reaffirm:string}. An entry added or superseded in this submission is NEVER listed in confirm. No new declarations needed on confirmation. Empty investigrams array allowed.
An investigram is {key:"work",qualification:{limitations:[string]},items:[{key,type,body,evidence?:[acquired program record id]}],declarations:[{key,operation:"add",target,members:[{kind:"item",item:{investigram:{local:"work"},item:itemKey}}],grounds:{text,support?:[{investigram,item}]}}]}. Use {local:"work"} for local investigram references, never the bare string "work". Declaration grounds are objects with a text string, unlike the plain string in assessment values. Include an answer declaration targeting {kind:"result",result:request.result} using the required answer item. For replacement use operation:"supersede",displaces:[old entry address] and the original target. Different declarations may use the same item. On reassessment keep all still accurate judgments verbatim by reaffirming, supersede obsolete judgments. Cite fresh evidence. Do not put handles in prose.`;
const architecture = `This architectural investigation needs no Book or registration inventories. Request {kind:"source",subject:locators.record} for counter.ts, and {kind:"support-catalogue",informand:locators.entity} for its visible definitions. Cite the source selected record handle in the answer item evidence. Use just {text:string} for all declaration grounds, omit support here. Answer item type architectural-survey body {summary,responsibilities:[string],interactions:[string],structuralContext:[string],uncertainties:[string]}. Also declare this item on that module attribute with target {kind:"entity",entity,attribute:{local:"issue"}} on initial publication only, supplying investigram attributes:[{key:"issue",entity,label,meaning,type:"concern"}]. On revision use existing string attribute key.`;
const book = `This controlled Book inquiry uses one supplied locator. Acquire just that assessment, then submit. No need to discover other sources or inventory counts. Omit evidence fields on Book items and grounds. Use support for credits. For assessment.citations replacements supply evidence:[] and support:[{investigram,item}]. `;
const focus = book + `Acquire {kind:"assessment",target:locators.account} as support. Maintain the organizing brief, answer and exactly one useful tag for the prospective guide. Cite that account's item in definition declaration grounds.support. Answer item type organizing-focus body {title,brief,summary,decisions:[string],grounds:[string],alternatives:[string],uncertainties:[string]}. Initial publication also needs a prose item body {text:brief} declared at {kind:"book-object",object:brief definition informand,role:brief definition key}, and investigram bookObjects:[{kind:"book-tag",key:"topic"}] with a book-description item body {name,description} declared at {kind:"book-object",object:{local:"topic"},role:"description"}. Assess both new {local:"topic/description"} and empty {local:"topic/label"}. On reassessment check the exact credit for the definition against the current account and update assessment.citations for EVERY retained item and declaration that cites a superseded source. Address each credit at its original target. Do not redeclare unchanged values.`;
const node = book + `Acquire {kind:"assessment",target:locators.definition}. Consider the prospective guide to counter isolation. The guide has no contents yet. Limit the decision to placement and the answer. Assess other node values as well, explaining any empty selections. Supply an answer item type node-characterization body {summary,grounds:[string],uncertainties:[string]}. For a relevant tag also declare a book-tag-assignment item body {tag:definition object handle,definitions:[locators.definition]} at {kind:"book-object",object:locators.object,role:"tag-assignment"}.`;
const budget = requestBudget(file);
let stage, ordinal;
const log = data => appendFileSync(path.join(output, 'trial.jsonl'), JSON.stringify({ stage, ...data }) + '\n');
try {
  const session = await (await productionChatGPTCredentials()).session();
  let registeredDuringSubmission = false;
  async function run(name, id, locators, guidance, retry = false) {
    stage = retry ? name + '-retry' : name;
    await check();
    const previous = ledger.assessment(id);
    const original = ledger.invocation(ledger.result(id).origin);
    const invocation = previous || retry ? ledger.invoke(original.request, { result: id, fresh: true }).invocation : original;
    const operation = operations[original.request.operation];
    const hosted = hostedAgent({ session }, protocol(locators), { fetch: async (...args) => {
      ordinal = budget.reserve(stage);
      if (!ordinal) throw new Error('Request limit reached');
      return fetch(...args);
    }, onExchange: e => { if (ordinal) budget.record(ordinal, { status: e.failure?.code ?? 'response', model: e.response?.model, usage: e.response?.usage ?? null }); } });
    const agent = { identity: hosted.identity, open() {
      const conversation = hosted.open();
      let unavailable = 0;
      return { close: () => conversation.close(), async exchange(input, ...args) {
        unavailable = input.responses.length && input.responses.every(r => r.tool === 'unavailable') ? unavailable + 1 : 0;
        if (unavailable >= 3) return { kind: 'ended' };
        const reply = await conversation.exchange(input, ...args);
        log({ ordinal, input, reply });
        if (name === 'review-update' && reply.kind === 'submit' && !registeredDuringSubmission) {
          // Change the earlier supporting inventory between proposal and
          // acceptance. The investigator alone decides whether to revise.
          const other = moduleEntity(store, modules.find(id => id !== counter));
          ledger.invoke({ ...request('architectural-survey'), subjects: [{ role: null, subject: { kind: 'entity', entity: other } }] });
          registeredDuringSubmission = true;
        }
        console.log(stage, ordinal, reply.kind, reply.code ?? '', input.responses.filter(r => r.tool === 'invalid-submission' || r.tool === 'unavailable'));
        return reply;
      } };
    } };
    const result = await conductDialog({ ledger, store, agent, evidence, invocation: invocation.id, operations, check,
      operation: { ...operation, contract: bookAccountResults.find(c => c.id === original.request.resultContract), guidance: common + '\n' + guidance } });
    await check();
    log({ deliveries: result.production.deliveries, outcome: result.production.outcome, assessment: ledger.assessment(id), status: ledger.settlement(N) });
    if (!retry && result.outcome.kind === 'invalid-submission' && !ledger.assessment(id)) {
      return run(name, id, locators, guidance, true);
    }
    assert.ok(ledger.assessment(id) && ledger.assessment(id) !== previous, JSON.stringify(result.production.outcome).slice(0,800));
  }
  const subject = { entity, record: counter };
  if (scenario === '--review-update') {
    const answer = 'Examine isolation in counter.ts only. Acquire {kind:"source",subject:locators.record} and cite the selected program record in the answer item evidence. Maintain just the answer, no new attributes. Use item type architectural-survey with body {summary,responsibilities:[string],interactions:[string],structuralContext:[string],uncertainties:[string]}.';
    await run('review-initial', A, subject, answer + ' In the same batch also acquire {kind:"support-discovery",scope:{kind:"questions",investigation:"architectural-survey"}} to check for overlapping work. Keep the answer about the code.');
    assert.ok(ledger.production(ledger.assessment(A).production).deliveries.some(d => d.kind === 'discovery-scope' && d.purposes.includes('support')));
    await run('review-update', A, subject, answer);
    assert.ok(registeredDuringSubmission);
    assert.equal(ledger.assessments(A).length, 2);
    assert.equal(ledger.settlement(A).status, 'settled');
  } else {
    const account = () => ledger.assessment(A).values.find(v => v.target.informand === entity).entries[0];
    const issue = 'Explain counter isolation and explicitly report whether a visible attribute for recovery policy exists in the catalogue. Maintain this combined account as one module concern and the answer.';
    await run('A', A, subject, architecture + issue + ' Also send {kind:"execution-report",report:{kind:"source-relevance",acquisition:index of source program-evidence receipt,explanation:string explaining source relevance}} before submission.');
    await run('F', F, { account: account() }, focus);
    const definition = ledger.assessment(F).values.find(v => v.target.attribute === 'description').entries[0];
    await run('N', N, { definition, object: page.id }, node);
    assert.equal(ledger.settlement(N).status, 'settled');
    await run('K', K, subject, architecture + ' Independently examine recovery policy for failed increments and establish a distinct recovery policy concern.');
    assert.equal(ledger.settlement(N).status, 'unsettled');
    await run('A2', A, subject, architecture + issue + ' First retrieve {kind:"reports",selection:{inquiry:request.result,kind:"source-relevance"}} and follow {kind:"report-source",report:id}. Explain how the note vs receipt guided selection. Reacquire source and catalogue before judging.');
    await run('F2', F, { account: account() }, focus);
    console.log('N after F2', ledger.settlement(N).status);
  }
} finally { budget.close(); }
