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
  type, method: `postcode/content-${type}@1`, domain: type === 'architectural-survey' ? 'architecture' : 'book',
  meaning: type === 'architectural-survey' ? 'A qualified architectural account of an identified subject set.' : type === 'organizing-focus' ? 'A continuing organizing brief and its qualified rationale.' : 'A qualified assessment of one node’s description, complete tag selection and local relationships.',
  accept(body) {
    const focus = type === 'organizing-focus', focused = isFocusedInvestigation(type);
    const value = record(body, ['summary', ...fields, ...(focus ? ['title', 'brief'] : []), ...(focused ? ['recommendations'] : [])], type);
    return { body: { summary: text(value.summary, 'account summary'), ...(focus && value.title !== undefined ? { title: text(value.title, 'focus title') } : {}),
      ...(focus && value.brief !== undefined ? { brief: text(value.brief, 'organizing brief') } : {}),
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
        if (type === 'organizing-focus') for (const key of ['title', 'brief']) if (!value[key]) missing.push(key);
        return missing.length ? `Missing account aspects: ${missing.join(', ')}. State limitations where an aspect could not be established.` : null;
      } },
  ],
}));

const shapeGuidance = (type: keyof typeof aspects, direct = true) => `Supply type "${type}" with body { ${type === 'organizing-focus' ? 'title: string, brief: string, ' : ''}summary: string, ${aspects[type].map(field => `${field}: [string]`).join(', ')}${type === 'architectural-survey' ? '' : ', recommendations: [string]'} }. Use each aspect to answer the identified inquiry, including candid unknowns, absence of support and material omissions. Empty or missing aspects remain retainable but do not fulfill the account contract.${direct ? ' For direct execution omit acceptanceContract on your own items/declarations; when explicitly naming it use this investigation name, never the request.resultContract identifier.' : ''} Put actual evidence and retained-account support in the common item evidence/support fields, with qualifications; a structural check does not establish relevance or truth.`;
export const recommendationGuidance = 'Describe applied changes and choices to keep an existing or empty selection in grounds. For each recommendation, name a concrete organizing change that remains to be made. Remove advice to keep, use or create something already retained, and omit advice about producing page content. Return recommendations: [] if no such change remains.';
const assessmentGuidance = `Designate only your own request.result. Submit one final atomic contribution containing the assessment and all map changes. Select the account item and exact entry members for the whole retained arrangement assessed, including unchanged selected uses and relevant labels. Exclude evidence, rejected alternatives and unapplied changes from membership. ${recommendationGuidance} Use support/evidence for acquired grounds. Supersede with grounds when revising the same judgment, or deliberately add a standing alternative. Omission never withdraws a use. Explicitly withdraw uses you judge should cease.`;

export const bookAccountOperations: ContributionOperationCatalog = {
  'architectural-survey': { id: 'architectural-survey', audience: 'agent-facing', domain: 'architecture', subject: 'architecture-set', authority: 'book-account',
    resultContracts: [bookAccountResults[0]!.id], method: `${methods.contributionDialog} postcode/architectural-survey@2`,
    objective: 'What is the architectural account for this unordered set of established Entities and/or the configured project? Explain responsibilities, interactions, structural context and uncertainties. Assess current captured evidence, rather than reproducing an earlier answer.',
    guidance: `${organizingPrinciples}\nParticular book placements, tags and organizing judgments are not architectural evidence. Do not request them or justify architectural claims by them. General organizing principles only guide what architectural information is useful. Inspect captured evidence for the subjects. Associate the account with relevant Entities using qualified entries on appropriate attributes. Identify explicit Entity referents on the account item for discovery. One account can span several subjects. A separate association for every subject is unnecessary. Submit only a final contribution.\n${shapeGuidance('architectural-survey')}` },
  'organizing-focus': { id: 'organizing-focus', audience: 'agent-facing', domain: 'book', subject: 'none', authority: 'book-account', identity: 'explicit', firstAnswer: 'required', answerDesignationScope: 'own-inquiry',
    resultContracts: [bookAccountResults[1]!.id], method: `${methods.contributionDialog} postcode/organizing-focus@2`,
    objective: 'What organization usefully expresses this continuing concern, and why?',
    guidance: `${organizingPrinciples} Examine the prior qualified answers as historical briefs. Identify which competing interpretation you address. If required history is unavailable, try exact acquisition and report the limitation if you cannot recover the concern. Explain any substantive refinement of the title or brief. Historical conclusions cannot independently substantiate themselves. You may create tags and relationships, change tag definitions and relationship descriptions/assertions, and label tags and relationships. For exact entry members select only descriptions/labels on tags and descriptions/assertions/labels on relationships. Node descriptions, node labels and tag assignments can inform your rationale as evidence, but cannot be changed or selected as focus answer members. If your judgment calls for such a change, leave it unapplied and explain it in recommendations. Group complementary tags and arrangements worth reconsidering together, even across disjoint endpoints. Explain tradeoffs, alternatives and uncertainties. A broad rationale or a conclusion that no tags or relationships are warranted is valid. If a genuinely different concern is needed, report it for an organizer. Supply title and brief as nonempty strings in the account body. ${shapeGuidance('organizing-focus')} ${assessmentGuidance}` },
  'node-characterization': { id: 'node-characterization', audience: 'agent-facing', domain: 'book', subject: 'node', authority: 'book-account', answerDesignationScope: 'own-inquiry',
    resultContracts: [bookAccountResults[2]!.id], method: `${methods.contributionDialog} postcode/node-characterization@2`,
    objective: 'How should this map node be described, tagged and related to other nodes in the book?',
    guidance: `${organizingPrinciples} Assess the identified node, its underlying question, current attributes, relevant vocabulary and neighbors. Assess its whole tag selection, including a justified empty selection. Discover relevant organizing-focus inquiries and selectively acquire their qualified rationale. Use existing tags and destinations. You may revise descriptions, labels and assignments on your subject node, and create, describe, assert or label its relationships. For exact entry members select only your subject node’s description, labels and tag assignments, and descriptions/assertions/labels on relationships with it as an endpoint. Use tag definitions as the dependencies of assignments or perspectives; exclude their description uses from your answer membership. Leave proposed tag definitions and changes to other nodes unapplied. Establish or revise only relationships with this node as an endpoint that belong to this judgment. Other incident edges can supply context. Keep page content and displayed links outside this assessment. ${shapeGuidance('node-characterization')} ${assessmentGuidance}` },
};

export function accountAuthoringGuidance(outputs: readonly string[]) {
  return (Object.keys(aspects) as (keyof typeof aspects)[]).filter(type => outputs.includes(type))
    .map(type => `${bookAccountOperations[type]!.objective} ${shapeGuidance(type, false)}`).join('\n');
}
