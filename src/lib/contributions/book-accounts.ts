import { list, record, text } from './catalog.js';
import type { ContentTypeContract } from './catalog.js';
import type { ResultContract } from './outcomes.js';
import type { ContributionOperationCatalog } from './operations.js';
import { isFocusedInvestigation } from './book-assessment.js';
import { methods } from '../identity.js';

export const organizingPrinciples = 'Look for meaningful responsibilities, boundaries, shared state, interactions and useful contrasts. Module ancestry, imports and names are leads, not proof of architectural roles or broader context. Follow concrete evidence and distinguish demonstrated behavior from expectation. Prefer coherent accounts of related subjects over a list of structural labels; do not invent unity when responsibilities differ. Explain uncertainty and material omissions explicitly.';

const aspects = {
  'architectural-survey': ['responsibilities', 'interactions', 'structuralContext', 'uncertainties'],
  'organizing-focus': ['decisions', 'grounds', 'alternatives', 'uncertainties'],
  'node-characterization': ['grounds', 'uncertainties'],
} as const;

export const bookAccountContent: readonly ContentTypeContract[] = Object.entries(aspects).map(([type, fields]) => ({
  type, method: `postcode/content-${type}@${type === 'organizing-focus' ? 2 : 1}`, domain: type === 'architectural-survey' ? 'architecture' : 'book',
  meaning: type === 'architectural-survey' ? 'A qualified architectural account of an identified subject set.' : type === 'organizing-focus' ? 'A continuing organizing brief and its qualified rationale.' : 'A qualified assessment of one node’s description, complete tag selection and local relationships.',
  accept(body) {
    const focus = type === 'organizing-focus', focused = isFocusedInvestigation(type);
    const value = record(body, ['summary', ...fields, ...(focus ? ['title'] : []), ...(focused ? ['recommendations'] : [])], type);
    return { body: { summary: text(value.summary, 'account summary'), ...(focus && value.title !== undefined ? { title: text(value.title, 'focus title') } : {}),
      ...(focused ? { recommendations: list(value.recommendations ?? [], 'unapplied recommendations').map(entry => text(entry, 'recommendation')) } : {}),
      ...Object.fromEntries(fields.map(field => [field,
      value[field] === undefined ? [] : list(value[field], field).map(entry => text(entry, field))])) }, entities: [], content: [], components: [] };
  },
}));

export const bookAccountResults: readonly ResultContract[] = Object.entries(aspects).map(([type, fields]) => ({
  id: `postcode/${type}-answer@1`, ...(isFocusedInvestigation(type) ? { focusedAssessment: true as const } : {}), requirements: [
    { kind: 'designated-answer', description: 'An explicit qualified answer to the identified account inquiry.' },
    { kind: 'content', type, description: `A ${type} account with summary and explicit ${fields.join(', ')}.`,
      unmet(body) {
        const value = body as Record<string, unknown>;
        const missing: string[] = fields.filter(field => !Array.isArray(value[field]) || !value[field].length);
        if (type === 'organizing-focus' && !value.title) missing.push('title');
        return missing.length ? `Missing account aspects: ${missing.join(', ')}. State limitations where an aspect could not be established.` : null;
      } },
  ],
}));

const shapeGuidance = (type: keyof typeof aspects) =>
  `Supply type "${type}" with body { ${type === 'organizing-focus' ? 'title: string, ' : ''}summary: string, ${aspects[type].map(field => field + ': [string]').join(', ')}${type === 'architectural-survey' ? '' : ', recommendations: [string]'} }. Fill each aspect, explaining any unknowns. Name only unapplied changes in recommendations. Designate the account item. Supply evidence and support on the item.`;

const account = { audience: 'agent-facing', authority: 'book-account', maintenance: { answers: 'required', dynamic: false } } as const;

export const bookAccountOperations: ContributionOperationCatalog = {
  'architectural-survey': { ...account, id: 'architectural-survey', domain: 'architecture', subject: 'architecture-set',
    maintenance: { answers: 'required', dynamic: true },
    resultContracts: [bookAccountResults[0]!.id], method: `${methods.contributionDialog} postcode/architectural-survey@3`,
    objective: 'Explain the architecture of this unordered set of established Entities or configured project. Assess responsibilities, interactions, structural context and uncertainty independently.',
    guidance: [organizingPrinciples, 'Inspect program evidence afresh. Use explicit referents for things included in the account. Use {kind:"modules"} to locate module record handles, then {kind:"source",subject:record} for code. Associate findings with relevant Entities through your own dynamic attributes where useful. Keep Book judgments outside the account.', shapeGuidance('architectural-survey')].join('\n') },
  'organizing-focus': { ...account, id: 'organizing-focus', domain: 'book', subject: 'none', identity: 'explicit',
    resultContracts: [bookAccountResults[1]!.id], method: `${methods.contributionDialog} postcode/organizing-focus@6`,
    objective: 'Which organizing principle addresses the fixed concern in your brief definition? Explain the rationale and maintain a coherent family of tags if warranted.',
    guidance: [organizingPrinciples, 'Use the brief attribute meaning as the fixed question. Maintain its current framing as one prose item on that attribute. The host links your answer to the resulting brief. Revise the answer whenever you change the framing. Explain tradeoffs and alternative arrangements. Recommend changes to nodes separately. Only advise Book maintainers. Direct coverage advice to Global or Local Book Survey. An Architectural Survey can inform your judgment but cannot receive your advice. Record material disagreement as a qualification of your own judgment.', shapeGuidance('organizing-focus')].join('\n') },
  'node-characterization': { ...account, id: 'node-characterization', domain: 'book', subject: 'node',
    registrations: ['local-book-survey'], evaluations: ['local-book-survey'],
    resultContracts: [bookAccountResults[2]!.id], method: `${methods.contributionDialog} postcode/node-characterization@5`,
    objective: 'How should this node fit into the book? Assess its description, label, complete tag selection and relationships even before a prospective page has an answer.',
    guidance: [organizingPrinciples, 'Start with the represented question, established accounts and direct program evidence. Acquire relevant vocabulary and architecture on demand. Request a Local Book Survey only for an important unresolved gap needing wider exploration. Avoid sending work back to a waiting survey. A qualified assessment can identify missing context and leave leads. Justify empty selections and distinguish tentative placements. Use existing tags and nodes. Recommend gaps to their maintainers. Page content and navigation are outside this judgment.', shapeGuidance('node-characterization')].join('\n') },
};
