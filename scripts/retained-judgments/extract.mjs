/** Reduce private trial logs to a portable evidence packet. No raw wire bodies,
 * credentials or local paths. Resolve abbreviated record IDs in the companion index. */
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const [, , root, output, ...runs] = process.argv;
const requests = JSON.parse(readFileSync(path.join(root, 'requests.json'))).requests;
const records = {}, instructions = {}, evidence = {}, revisions = [], notices = [];
const digest = value => createHash('sha256').update(value).digest('hex');
const alias = (id, session, kind, hash) => {
  const key = session.slice(0, 6) + '/' + kind + '/' + hash.slice(0, 12);
  assert.ok(!records[key] || records[key] === id);
  records[key] = id;
  return key;
};
const serialize = data => {
  const result = JSON.stringify(data).replaceAll(path.resolve(root, 'project') + '/', '')
    .replace(/session:([\da-f-]+):([\w-]+):([\da-f]{64})/g, alias)
    .replace(/x{1000,}/g, s => '[padding x × ' + s.length + ']');
  assert.ok(!/\/Users\/|\/private\/|Bearer |access_token|api_key/.test(result), 'Inspect private paths before export');
  return result;
};
const keys = (data, fields) => Object.fromEntries(fields.split(' ').filter(k => data?.[k] !== undefined).map(k => [k, data[k]]));
function response(r) {
  if (r.tool === 'evaluation') return { nested: keys(r.report, 'disposition reason result production outcome answers fulfillment limitations') };
  if (r.tool === 'evidence') {
    const { status, selected, records, limitations } = r.response;
    const sources = records.filter(x => x.kind === 'captured-content').map(x => ({
      ...keys(x, 'path coverage id limitations'), characters: x.text?.length, sha256: x.text && digest(x.text),
    }));
    return { program: status, purposes: r.purposes, selected: selected?.length > 12 ? selected.length : selected,
      sources: sources.length ? sources : undefined, limitations: limitations?.slice(0, 2) };
  }
  if (r.tool !== 'contribution') return keys(r, 'tool problem limitations');
  const { kind, purposes, value } = r;
  let delivered;
  if (kind === 'assessment') delivered = {
    ...keys(value, 'assessment restricted path'), target: keys(value.attribute, 'informand key label maintainer'),
    entries: value.entries.map(e => ({ address: e.address, items: e.content.map(i => i.address) })) };
  else if (['reports','execution-report','advise','establish-brief','register-inquiry','establish-account-node','references','advisory-history'].includes(kind)) delivered = value;
  else if (kind === 'discovery') delivered = keys(value, 'scope complete total offset withheld');
  else delivered = keys(value, 'address identity assessment excerpt omitted withheld');
  return { kind, purposes, delivered };
}
const state = s => ({
  ...keys(s, 'id history'), status: keys(s?.status, 'status local routes'),
  assessment: keys(s?.assessment, 'id previous production responses citations values support'),
  entries: s?.entries?.map(e => e.address),
});
function capture(run) {
  const rows = readFileSync(path.join(root, run, 'trial.jsonl'), 'utf8').trimEnd().split('\n').map(x => JSON.parse(x));
  const events = [], calls = new Map(), pending = new Map();
  let input, ordinal;
  for (const row of rows) {
    const { stage, report, reply } = row;
    if (row.input && !row.controlled) input = row.input;
    if (row.exchange) ordinal = row.ordinal;
    if (row.controlled) {
      if (row.input) events.push({ stage, controlled: { requests: row.requests, responses: row.input.responses.map(response) } });
      if (row.execution) events.push({ stage, stopped: row.execution.outcome.kind, sender: row.execution.production.id });
    }
    if (reply) {
      const id = input.attempt;
      if (!calls.has(id)) {
        const version = digest(input.instructions);
        instructions[version] = input.instructions;
        const item = { stage, id, version, request: input.request, calls: [], prior: input.review?.assessment?.id,
          objections: input.review?.advisories, changes: input.review?.changes };
        events.push(item);
        calls.set(id, item);
      }
      const item = calls.get(id);
      const call = { ordinal, responses: input.responses.map(response), requests: reply.requests,
        newAdvisories: input.newAdvisories?.length ? input.newAdvisories : undefined,
        reviewPage: input.reviewPage && { offset: input.reviewPage.offset, length: input.reviewPage.excerpt.length },
        reply: reply.kind };
      item.calls.push(call);
      if (reply.kind === 'submit') {
        const assessment = reply.contribution.assessment;
        if (assessment?.previous) revisions.push({
          run, stage, ordinal, attempt: id, previous: assessment.previous,
          targets: assessment.citations?.map(citation => citation.target) ?? [],
        });
        item.submission = reply.contribution;
        item.proposedAt = ordinal;
      }
      pending.set(id, item);
      ordinal = undefined;
    }
    if (report) {
      const item = pending.get(report.attempt) ?? { stage, id: report.attempt };
      if (!pending.has(report.attempt)) events.push(item);
      Object.assign(item, keys(report, 'parent caller inquiry termination bounds spent'));
      item.receipts = report.contributionDeliveries?.flatMap((d, index) => {
        if (d.kind === 'program-evidence' && d.query.kind !== 'source') return [];
        if (!['program-evidence','association','item','scope','definition','discovery-scope','attribute-catalogue'].includes(d.kind)) return [];
        return [{ index, ...keys(d, 'kind position purposes assessment association item informand attribute scope query excerpt') }];
      });
    }
    if (row.result && row.map) {
      const { pages, tags, relationships } = row.map;
      events.push({ stage, outcome: row.outcome, request: row.request, elapsed: row.elapsed,
        map: { id: row.map.id, pages: pages.map(p => ({ node: p.node.identity, question: p.node.inquiry.request, answers: p.answers, assignments: p.assignments })),
          tags: tags.map(t => t.identity), relationships: relationships.length },
        advice: row.history?.advice?.entries.length ? row.history.advice : undefined,
        assessment: row.history?.assessments.at(-1), settlement: keys(row.history?.settlement, 'status local routes') });
    }
    // Preserve the final application inspection of open and disposed notices
    // separately from the event selections used for independent assessment.
    if (row.question && row.history.advice?.entries.length) {
      notices.push({ run, inquiry: row.question.result, advice: row.history.advice });
    }
    if (row.question) events.push({ stage, question: row.question, history: row.history.assessments?.map(a => keys(a, 'id production previous responses support')),
      settlement: keys(row.history.settlement, 'status local routes') });
    if (row.inspection) events.push({ stage, ...keys(row, 'blocked reused result elapsed'), inspection: state(row.inspection),
      outcome: row.attemptResult?.outcome.kind, retained: row.production?.investigrams });
    if (row.states) events.push({ stage, states: row.states.map(state) });
    if (row.publication) events.push({ stage, publication: state(row.publication), item: row.item, receipts: row.deliveries.map(d => keys(d, 'kind purposes item excerpt query')) });
    if (row.pending) events.push({ stage, pending: state(row.pending) });
    if (row.matches || row.brief || row.reused || row.before || row.sender) events.push(keys(row, 'stage target association matches inclusive miss restricted brief F reused before sender'));
  }
  return { identity: rows[0].identity, events };
}
mkdirSync(output, { recursive: true });
// Keep related receipts together while allowing reviewers to diff long histories.
function layout(value, indent = '') {
  const line = JSON.stringify(value);
  if (!value || typeof value !== 'object' || line.length <= 900) return line;
  const next = indent + '  ', array = Array.isArray(value);
  const lines = Object.entries(value).map(([key, v]) => next + (array ? '' : JSON.stringify(key) + ': ') + layout(v, next));
  return (array ? '[' : '{') + '\n' + lines.join(',\n') + '\n' + indent + (array ? ']' : '}');
}
function save(file, data) {
  const line = file === 'identities' ? JSON.stringify(data) : serialize(data);
  console.log(file, line.length);
  writeFileSync(path.join(output, file + '.json'), layout(JSON.parse(line)) + '\n');
}
for (const run of runs) {
  evidence[run] = capture(run);
  save(run, evidence[run]);
}
if (runs.includes('guide1')) {
  save('placement', readFileSync(path.join(root, 'placement.log'), 'utf8').trim().split('\n').map(line => JSON.parse(line)));
  const routes = readFileSync(path.join(root, 'routes.log'), 'utf8').trim().split('\n').map(line => JSON.parse(line));
  save('routes', routes.map(r => {
    if (r.summary) return { summary: r.summary, initial: state(r.initial), late: r.late,
      snapshots: r.snapshots.map(s => ({ label: s.label, position: s.position, prior: keys(s.prior, 'status local routes'),
        child: s.child && keys(s.child, 'status local routes') })), resumption: {
      ...keys(r.resumption, 'id invocation outcome'), deliveries: r.resumption.deliveries.map(d =>
        d.kind === 'program-evidence' ? { ...keys(d, 'kind position query purposes'), count: d.records.length } : d) } };
    if (r.breaker) return { breaker: r.breaker.map(state) };
    return { ...r, before: state(r.before), after: state(r.after), focus: r.focus.map(state) };
  }));
}
save('revision-targets', revisions);
if (notices.length) save('advisory-pages', notices);
save('costs', requests.map(({ usage, ...entry }) => ({ ...keys(entry, 'ordinal run stage operation status httpStatus attempt model'),
  ...keys(usage, 'input_tokens output_tokens'), cached: usage?.input_tokens_details?.cached_tokens })));
save('instructions', instructions);
save('identities', records);
