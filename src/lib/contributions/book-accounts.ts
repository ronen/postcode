import { list, record, text } from './catalog.js';
import type { ContentTypeContract } from './catalog.js';
import type { ResultContract } from './outcomes.js';
import type { ContributionOperationCatalog } from './operations.js';
import { methods } from '../identity.js';

export const organizingPrinciples = 'Look for meaningful responsibilities, boundaries, shared state, interactions and useful contrasts. Module ancestry, imports and names are leads, not proof of architectural roles or broader context. Follow concrete evidence and distinguish demonstrated behavior from expectation. Prefer coherent accounts of related subjects over a list of structural labels; do not invent unity when responsibilities differ. Explain uncertainty and material omissions explicitly.';

const aspects = {
  'architectural-survey': ['responsibilities', 'interactions', 'structuralContext', 'uncertainties'],
  'organizing-rationale': ['decisions', 'grounds', 'alternatives', 'uncertainties'],
} as const;

export const bookAccountContent: readonly ContentTypeContract[] = Object.entries(aspects).map(([type, fields]) => ({
  type, method: `postcode/content-${type}@1`, domain: type === 'architectural-survey' ? 'architecture' : 'book',
  meaning: type === 'architectural-survey' ? 'A qualified architectural account of an identified subject set.' : 'A qualified account of the organization expressed by identified book objects.',
  accept(body) {
    const value = record(body, ['summary', ...fields], type);
    return { body: { summary: text(value.summary, 'account summary'), ...Object.fromEntries(fields.map(field => [field,
      value[field] === undefined ? [] : list(value[field], field).map(entry => text(entry, field))])) }, entities: [], content: [], components: [] };
  },
}));

export const bookAccountResults: readonly ResultContract[] = Object.entries(aspects).map(([type, fields]) => ({
  id: `postcode/${type}-answer@1`, requirements: [
    { kind: 'designated-answer', description: 'An explicit qualified answer to the identified account inquiry.' },
    { kind: 'content', type, description: `A ${type} account with summary and explicit ${fields.join(', ')}.`,
      unmet(body) {
        const value = body as Record<string, unknown>;
        const missing = fields.filter(field => !Array.isArray(value[field]) || !value[field].length);
        return missing.length ? `Missing account aspects: ${missing.join(', ')}. State limitations where an aspect could not be established.` : null;
      } },
  ],
}));

const shapeGuidance = (type: keyof typeof aspects) => `Supply type "${type}" with body { summary: string, ${aspects[type].map(field => `${field}: [string]`).join(', ')} }. Use each aspect to answer the identified inquiry, including candid unknowns, absence of support and material omissions. Empty or missing aspects remain retainable but do not fulfill the account contract. For direct execution omit acceptanceContract on your own items/declarations; when explicitly naming it use this investigation name, never the request.resultContract identifier. Put actual evidence and retained-account support in the common item evidence/support fields, with qualifications; a structural check does not establish relevance or truth.`;
export const bookAccountOperations: ContributionOperationCatalog = {
  'architectural-survey': { id: 'architectural-survey', audience: 'agent-facing', domain: 'architecture', subject: 'architecture-set', authority: 'book-account',
    resultContracts: [bookAccountResults[0]!.id], method: `${methods.contributionDialog} postcode/architectural-survey@1`,
    objective: 'What is the architectural account for this unordered set of established Entities and/or the configured project? Explain responsibilities, interactions, structural context and uncertainties. Assess current captured evidence, rather than reproducing an earlier answer.',
    guidance: `${organizingPrinciples}\nParticular book placements, tags and organizing judgments are not architectural evidence. Do not request them or justify architectural claims by them. General organizing principles only guide what architectural information is useful.\n${shapeGuidance('architectural-survey')}` },
  'organizing-rationale': { id: 'organizing-rationale', audience: 'agent-facing', domain: 'book', subject: 'book-set', authority: 'book-account',
    resultContracts: [bookAccountResults[1]!.id], method: `${methods.contributionDialog} postcode/organizing-rationale@1`,
    objective: 'What is the rationale for the organization expressed by this unordered set of book objects? Assess retained decisions, grounds, relevant accounts and alternatives. Distinguish recorded motives from a present interpretation; never invent historical motives.',
    guidance: `${organizingPrinciples}\nAcquire the objects’ qualified descriptions, tag assignments and relationship assertions, relevant registered rationale questions and architectural accounts. A current arrangement may lack retained justification or conflict with it: report that finding rather than silently repairing or rationalizing it. A changed subject set identifies a new inquiry; replacing an earlier account requires an addition on the new inquiry and a separate grounded withdrawal of the old designation, with the replacement reference in grounds.support. Never supersede across targets.\n${shapeGuidance('organizing-rationale')}` },
};

export const accountAuthoringGuidance = Object.values(bookAccountOperations).map(operation =>
  `${operation.id}: ${operation.objective} ${operation.guidance}`).join('\n');
