/** Shared instrumentation for the integrated trial. Keep output and budget outside the captured checkout. */
import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { requestBudget } from '../module-investigation/request-budget.mjs';
import { trialAgent } from '../trial-agent.mjs';
import { chatGPTDialogAgent, contributionWireProtocol } from '../../_build/src/lib/investigation/openai/contribution-protocol.js';
import { productionChatGPTCredentials } from '../../_build/src/lib/application/accounts.js';
import { methods } from '../../_build/src/lib/identity.js';

const digest = data => createHash('sha256').update(data).digest('hex');
function verify(project) {
  const git = (...args) => execFileSync('git', ['-C', project, ...args], { encoding: 'utf8' }).trim();
  assert.equal(git('rev-parse', 'HEAD'), '80b5ed67966dfcc5410a912285fcb3eeb2dc5e5e');
  assert.equal(git('status', '--porcelain'), '');
  const files = git('ls-files').split('\n').sort();
  const manifest = Object.fromEntries(files.map(file => [file, digest(readFileSync(path.join(project, file)))]));
  assert.equal(digest(JSON.stringify(manifest)), '163f9eb7ffbea0cde4bdab2cc8299f950c0f05702e538c523e2196f0864fb5d3');
  assert.equal(digest(readFileSync(path.join(project, 'node_modules/.package-lock.json'))),
    '7694196b3b46700bc6004c10ed58ff99e270bd2ae1d31279b7d041bbb39b0965');
}

export async function trial(run, reserveForLater = 0, singleSurvey = false) {
  const [, , root, name, consent] = process.argv;
  assert.equal(consent, '--send-fixture-to-openai');
  assert.match(name, /^[a-z0-9-]+$/);
  const project = path.resolve(root, 'project'), output = path.resolve(root, name);
  verify(project);
  const file = path.resolve(root, 'requests.json');
  const { ceiling, requests } = JSON.parse(readFileSync(file));
  if (singleSurvey) {
    assert.ok(ceiling <= 564 && ceiling - requests.length <= 96);
  } else assert.ok(ceiling <= 480);
  let available = ceiling - requests.length - reserveForLater;
  mkdirSync(output, { mode: 0o700 });
  const budget = requestBudget(file);
  let stage = 'setup', ordinal, operation, attempt, stopped = false;
  const record = data => appendFileSync(path.join(output, 'trial.jsonl'),
    JSON.stringify({ at: new Date().toISOString(), stage, ...data }) + '\n', { mode: 0o600 });
  const phase = label => { stage = label; record({ started: true }); };
  try {
    const session = await (await productionChatGPTCredentials()).session();
    const transport = {
      fetch: async (url, options) => {
        assert.equal(String(url), 'https://api.openai.com/v1/responses');
        if (stopped) throw Error('Trial stopped');
        if (available-- <= 0) { stopped = true; throw Error('Trial allocation exhausted'); }
        ordinal = budget.reserve(name);
        if (!ordinal) { stopped = true; throw Error('Trial request ceiling reached'); }
        try {
          const response = await fetch(url, options);
          budget.record(ordinal, { stage, operation, attempt, status: 'headers', httpStatus: response.status });
          if (!response.ok) stopped = true;
          return response;
        } catch (error) {
          stopped = true;
          budget.record(ordinal, { stage, operation, status: 'transport-failed' });
          throw error;
        }
      },
      onExchange(exchange) {
        if (ordinal) budget.record(ordinal, { status: exchange.failure?.code ?? 'response',
          usage: exchange.response?.usage ?? null, model: exchange.response?.model });
        record({ ordinal, operation, attempt, exchange });
        ordinal = undefined;
      },
    };
    const hosted = chatGPTDialogAgent(session, transport);
    record({ methods, contributionWireProtocol, identity: hosted.identity, node: process.version });
    const agent = trialAgent(hosted, exchange => async (input, signal, usage) => {
      operation = input.request.operation;
      attempt = input.attempt;
      record({ input });
      const reply = await exchange(input, signal, usage);
      record({ operation, attempt, reply });
      return reply;
    });
    await run({ agent, record, phase, project, output, configPath: path.join(project, 'tsconfig.json'), session, transport });
  } finally {
    budget.close();
    verify(project);
  }
}
