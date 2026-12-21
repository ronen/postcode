import { canonical, methods } from '../identity.js';
import { list, record, text } from './catalog.js';
import type { ContentTypeContract } from './catalog.js';
import type { ContributionLedger } from './ledger.js';
import { InvalidContribution, addressKey, itemKey } from './model.js';
import type { AssociationAddress, BookNodeId, ItemAddress, SubjectRef } from './model.js';
import { assessFulfillment, designatedItems } from './outcomes.js';
import type { ResultContract } from './outcomes.js';
import type { ContributionOperationCatalog } from './operations.js';
import { organizingPrinciples } from './book-accounts.js';

/** Exact selection route is identity-bearing, even when two routes reach the same item. */
export interface PageAnswerSelection {
  readonly designation: AssociationAddress;
  readonly selection?: { readonly item: ItemAddress; readonly component: string | null };
}
export function capturePageAnswers(ledger: Pick<ContributionLedger, 'bookObject' | 'association' | 'item' | 'memberAssociations'>, page: BookNodeId, input: unknown): readonly PageAnswerSelection[] {
  const node = ledger.bookObject(page);
  if (node.kind !== 'page-node') throw new InvalidContribution('Page situation requires an existing PageNode');
  const answers = list(input, 'page answers').map(value => {
    const answer = record(value, ['designation', 'selection'], 'page answer');
    const address = (value: unknown, key: 'item' | 'declaration') => {
      const raw = record(value, ['investigram', key], 'exact address');
      return { investigram: text(raw.investigram, 'owner'), [key]: text(raw[key], key) };
    };
    const designation = address(answer.designation, 'declaration') as unknown as AssociationAddress;
    const target = ledger.association(designation).declaration.target;
    if (target.kind !== 'result' || target.result !== node.result) throw new InvalidContribution('Every supplied answer must designate the originating page inquiry');
    if (answer.selection === undefined) return { designation };
    const selection = record(answer.selection, ['item', 'component'], 'answer selection');
    const item = address(selection.item, 'item') as unknown as ItemAddress;
    if (!designatedItems(ledger, designation).some(member => itemKey(member) === itemKey(item))) throw new InvalidContribution('Selected content does not belong to this exact answer designation');
    const component = selection.component === undefined || selection.component === null ? null : text(selection.component, 'component');
    if (component !== null && !ledger.item(item).components.includes(component)) throw new InvalidContribution('Unknown selected answer component');
    return { designation, selection: { item, component } };
  });
  if (!answers.length) throw new InvalidContribution('At least one exact page answer is required');
  return [...new Map(answers.map(answer => [canonical(answer), answer])).entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0).map(([, answer]) => answer);
}
export const pageAnswerContext = (answers: readonly PageAnswerSelection[]): readonly SubjectRef[] => answers.map(answer => answer.selection
  ? { kind: 'content', ...answer.selection } : { kind: 'designation', association: answer.designation });

/** Exact uses on every membership path to a selected item, without acquiring unrelated branches. */
export function selectedAnswerUses(ledger: ContributionLedger, designation: AssociationAddress, item: ItemAddress): readonly {
  readonly association: AssociationAddress; readonly direct: boolean;
}[] {
  const uses = [designation, ...ledger.memberAssociations(designation)];
  const parents = new Map<string, string[]>(), selected = new Set<string>(), direct = new Set<string>();
  for (const association of uses) {
    const key = addressKey(association);
    for (const member of ledger.association(association).declaration.members) {
      if (member.kind === 'item') {
        if (itemKey(member.item) === itemKey(item)) { selected.add(key); direct.add(key); }
      } else {
        const child = addressKey(member.association), ancestors = parents.get(child) ?? [];
        ancestors.push(key); parents.set(child, ancestors);
      }
    }
  }
  const queue = [...selected];
  for (let index = 0; index < queue.length; index++) for (const parent of parents.get(queue[index]!) ?? []) {
    if (!selected.has(parent)) { selected.add(parent); queue.push(parent); }
  }
  return uses.filter(association => selected.has(addressKey(association)))
    .map(association => ({ association, direct: direct.has(addressKey(association)) }));
}

export interface SurveyCoverage {
  readonly coverage: string;
  readonly limitations: readonly string[];
  readonly unresolvedLeads: readonly string[];
  readonly stoppingReason: string;
}
export interface PageSituation {
  readonly status: 'complete' | 'limited';
  readonly tags: readonly { readonly tag: import('./model.js').BookTagId; readonly grounds: string }[];
  readonly destinations: readonly { readonly page: BookNodeId; readonly grounds: string }[];
  readonly relationships: readonly { readonly relationship: import('./model.js').BookRelationshipId; readonly grounds: string }[];
  /** Producer-reported changes; the application also returns exact host-observed changes. */
  readonly changes: readonly string[];
  readonly coverage: string;
  readonly uncertainties: readonly string[];
  readonly stoppingReason: string;
}

const strings = (value: unknown, field: string) => list(value, field).map(entry => text(entry, field));
export const organizingContent: readonly ContentTypeContract[] = [
  { type: 'book-survey-coverage', domain: 'book', method: 'postcode/book-survey-coverage@1', meaning: 'Qualified coverage of the survey as of submission, not a copy of its map.',
    accept(body) {
      const value = record(body, ['coverage', 'limitations', 'unresolvedLeads', 'stoppingReason'], 'survey coverage');
      return { body: { coverage: text(value.coverage, 'coverage'), limitations: strings(value.limitations, 'limitations'),
        unresolvedLeads: strings(value.unresolvedLeads, 'unresolved leads'), stoppingReason: text(value.stoppingReason, 'stopping reason') }, entities: [], content: [], components: [] };
    } },
  { type: 'page-situation', domain: 'book', method: 'postcode/page-situation@1', meaning: 'Recommendations for the requesting page, distinct from accepted organizing changes.',
    accept(body, resolve) {
      const value = record(body, ['tags', 'destinations', 'relationships', 'changes', 'coverage', 'uncertainties', 'stoppingReason', 'status'], 'page situation');
      if (!['complete', 'limited'].includes(String(value.status))) throw new InvalidContribution('Situation status must be complete or limited');
      const tags = list(value.tags, 'suggested tags').map(entry => {
        const raw = record(entry, ['tag', 'grounds'], 'tag suggestion'), tag = resolve.bookObject(raw.tag);
        if (tag.kind !== 'book-tag') throw new InvalidContribution('Suggested tag must already exist');
        return { tag: tag.id, grounds: text(raw.grounds, 'suggestion grounds') };
      });
      const destinations = list(value.destinations, 'destinations').map(entry => {
        const raw = record(entry, ['page', 'grounds'], 'destination'), page = resolve.bookObject(raw.page);
        if (page.kind !== 'page-node') throw new InvalidContribution('Destination must be a registered PageNode');
        return { page: page.id, grounds: text(raw.grounds, 'destination grounds') };
      });
      const relationships = list(value.relationships, 'relationships').map(entry => {
        const raw = record(entry, ['relationship', 'grounds'], 'relationship recommendation'), relationship = resolve.bookObject(raw.relationship);
        if (relationship.kind !== 'book-relationship') throw new InvalidContribution('Relationship must exist');
        return { relationship: relationship.id, grounds: text(raw.grounds, 'relationship grounds') };
      });
      return { body: { status: value.status, tags, destinations, relationships, changes: strings(value.changes, 'reported changes'),
        coverage: text(value.coverage, 'searched coverage'), uncertainties: strings(value.uncertainties, 'uncertainties'), stoppingReason: text(value.stoppingReason, 'stopping reason') }, entities: [], content: [], components: [] };
    } },
];
export const organizingResults: readonly ResultContract[] = organizingContent.map(content => ({ id: `postcode/${content.type}-answer@1`, requirements: [
  { kind: 'designated-answer', description: 'An explicit qualified answer for this organizing inquiry.' },
  { kind: 'content', type: content.type, description: content.meaning },
] }));
export const surveyContract = organizingResults[0]!;
export function hasQualifyingSurvey(ledger: ContributionLedger): boolean {
  return ledger.questions('book-survey').some(question => question.request.subjects.length === 1
    && question.request.subjects[0]!.subject.kind === 'scope' && question.request.subjects[0]!.subject.scope === 'configured-project'
    && ledger.designations(question.result, 'current').some(answer => assessFulfillment(ledger, surveyContract, question.result, [answer.address]).status === 'fulfilled'));
}
const shared = `${organizingPrinciples}\nUse the supplied destination repertoire and its parameter guidance for new destinations. Existing map PageNodes may be reused, recommended or related even when their investigations are outside that repertoire; an unplaced inquiry alone does not authorize creating an outside-repertoire PageNode. Only book-survey productions may add, supersede or withdraw designations on the book-survey result. Register useful questions without executing their explanations. Acquire current answer scopes as well as exact answers when relying on them. A PageNode and its descriptions, tags or relationships do not tell you whether its inquiry has an answer: use designations on the node’s underlying Query result to check current answer availability before claiming that a page is answered or unanswered. Empty book-attribute inventories, an unavailable request, or an earlier coverage statement do not establish an empty answer scope. On fresh runs reassess availability for pages mentioned in coverage; preserve uncertainty if it was not checked. Inspect current rationale before consequential changes. Preserve adequate prior accounts: clearer wording, terseness or a different emphasis alone warrants neither supersession nor withdrawal; add a complementary account when useful. Retain independently relevant coverage, limitations and evidence. Stop when the need is met or further work has diminishing value; disclose resource stops and unresolved work. A referenced object or discovery entry alone is not its content. Source requests require established subject references. Initial orientation gives established module/group identities and qualified containment. Navigate with orientation(group) when the view is partial; modules supplies the paginated module population, including unplaced modules. Read captured source directly for a purposeful sample; request exports, dependencies, placement or documentation only to resolve a specific uncertainty. Avoid systematically requesting inspect, exports and dependencies for every module. Use selective source acquisition, not repeated expanded inventories.\nAcquire independent architectural accounts where useful. Retain consequential organizing rationale under its own inquiries. Discover organizing-focus inquiries and selectively acquire their qualified briefs. Reuse a relevant concern, or establish a distinct concern together with its first answer. Use node-characterization for an individual map node, including a placed account. A broad explanation of the organizing concern and narrower focused assessments may be useful together. Place useful accounts deliberately. Before finishing, identify consequential decisions that lack adequate retained rationale. Reuse adequate existing accounts and local grounds for routine descriptions, tag applications and assertions. Add a rationale account for a substantive unexplained decision, and disclose any remaining rationale gaps at a resource stop. Preserve useful earlier answers and explain any substantive revision. Do not invent historical reasons. Recommendations and accepted changes are distinct.`;
export function organizingOperations(destinations: readonly string[]): ContributionOperationCatalog {
  const common = { audience: 'agent-facing' as const, domain: 'book' as const, authority: 'book-organizer' as const,
    registrations: ['architectural-survey', 'organizing-focus', 'node-characterization'],
    evaluations: ['architectural-survey'], outputs: ['organizing-focus', 'node-characterization'], destinations };
  return {
    'book-survey': { ...common, id: 'book-survey', subject: 'project', method: `${methods.contributionDialog} postcode/book-survey@2`,
      objective: 'Establish a useful bounded guide to the configured project and retain the editorial reasoning for its arrangement. For a substantial multi-page arrangement, supply a broad Organizing Focus explaining why these perspectives belong together, and characterize the individual nodes. Assess whether a separate vocabulary focus should group reusable distinctions across those pages. Return coverage and uncertainty for the survey itself.', resultContracts: [surveyContract.id],
      guidance: `${shared}\nOne conversation owns adaptive exploration. Make the guide useful across pages as well as within each page. When several destinations embody a common editorial choice, supply its continuing brief and qualified rationale in an organizing-focus answer. This is your present reasoning about the map; an architectural account of the program, a survey stopping report and separate accounts of individual nodes answer different questions. Even a decision to use only a hierarchy can warrant a rationale-only focus. Consider which distinctions help readers find related material across those destinations. Define and apply a small coherent tag vocabulary where justified. A vocabulary question that can change independently of the broader editorial choice merits a narrower focus; several related definitions can share one. A focus can cite a broad account as qualified support. Place an architectural or focus account in an AccountNode when navigating to the account serves a specific purpose. For each account you place, supply a Node Characterization of that AccountNode explaining its role. The reader’s page map shows PageNodes, their tags, and relationships between PageNodes. When proposing a reading route, check what a reader can follow on that map. Use page-to-page relationships where the questions genuinely support a broader/narrower judgment. If the intended order is only reading advice, explain it as advice in the focus and disclose that limit in survey coverage. Publish each coherent judgment once ready with its focused answers and continue from the receipt. Publish qualifying coverage once warranted, especially before costly further work. Cover only what the survey actually examined. Use initial mechanical module discovery as orientation, not architectural proof. Supply a small book-survey-coverage item with body { coverage: string, limitations: [string], unresolvedLeads: [string], stoppingReason: string } and designate this request.result. The map and accounts are separate retained side effects. On fresh runs acquire prior coverage. If work after an interim coverage answer materially changes coverage or unresolved leads, explicitly update that answer before normal completion, preserving independent limitations.` },
    'page-situation': { ...common, id: 'page-situation', subject: 'page', method: `${methods.contributionDialog} postcode/page-situation@2`,
      objective: 'Address the stated organizing need for the exact supplied collection of page answers. Find suitable existing tags and justified context destinations, investigating specific gaps when useful.', resultContracts: [organizingResults[1]!.id],
      parameters: { need: { meaning: 'The identity-bearing organizing need.' }, answers: { kind: 'page-answers', meaning: 'Unordered exact answer designations or selections belonging to the originating page inquiry.' } },
      guidance: `${shared}\nparameters.answers identifies the complete supplied collection, including displaced selections; do not replace it with a current answer or a single convenient answer. This is targeted organizing help, not a full survey or answer-repair service. Never recommend the requesting page itself as a destination. You may create suitable tags but MUST NOT add, supersede or withdraw tag assignments on the requesting page. When proposing different tags, supply a characterization for the requester that explains the retained selection, the unapplied change and the restriction. Select existing assignments that remain part of the assessment. Other nodes may be tagged. You may create or revise justified relationships involving the requesting page; the tag-assignment prohibition does not prohibit relationships. Do not create a relationship merely because the request was made. Supply type page-situation with body { status: "complete" | "limited", tags: [{ tag, grounds }], destinations: [{ page, grounds }], relationships: [{ relationship, grounds }], changes: [string], coverage: string, uncertainties: [string], stoppingReason: string }. All references must exist, including newly retained objects. changes reports actual accepted work, not recommendations. A complete bounded search can return empty arrays. A limited search is not proof of absence. The host supplies the exact destination questions and current answer availability with the result. Designate this request.result.` },
  };
}
