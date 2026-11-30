import { list, record, text } from './catalog.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';
import type { SubjectRef } from './model.js';
import { InvalidContribution } from './model.js';
import { accountAuthoringGuidance } from './book-accounts.js';

/** External registration uses captured declarations and exact references, never inferred signatures. */
export function registerBookInquiry(ledger: ContributionLedger, producer: ProductionHandle, input: unknown) {
  const value = record(input, ['operation', 'subjects', 'parameters', 'resultContract'], 'inquiry registration');
  const operation = text(value.operation, 'registered operation'), contract = ledger.investigation(operation);
  if (!contract) throw new InvalidContribution('Unknown investigation declaration');
  const parameters = record(value.parameters ?? {}, Object.keys(contract.parameters), 'inquiry parameters');
  const subjects = list(value.subjects, 'inquiry subjects').map(value => {
    const subject = record(value, ['kind', 'entity', 'object', 'scope', 'investigram', 'item', 'component', 'association'], 'inquiry subject');
    if (!['entity', 'book-object', 'scope', 'investigram', 'content', 'designation'].includes(String(subject.kind))) throw new InvalidContribution('Invalid inquiry subject kind');
    const field = subject.kind === 'entity' ? 'entity' : subject.kind === 'book-object' ? 'object' : subject.kind === 'scope' ? 'scope'
      : subject.kind === 'investigram' ? 'investigram' : subject.kind === 'content' ? 'item' : 'association';
    record(subject, ['kind', field, ...(subject.kind === 'content' ? ['component'] : [])], 'inquiry subject');
    if (field === 'item' || field === 'association') {
      const key = field === 'item' ? 'item' : 'declaration', address = record(subject[field], ['investigram', key], 'subject address');
      text(address.investigram, 'subject owner'); text(address[key], 'subject key');
    } else text(subject[field], 'subject reference');
    if (subject.component !== undefined && subject.component !== null) text(subject.component, 'component');
    return { role: null, subject: { ...subject, ...(subject.kind === 'content' ? { component: subject.component ?? null } : {}) } as unknown as SubjectRef };
  });
  return ledger.registerInquiry(producer, { operation, subjects, parameters, context: [],
    resultContract: value.resultContract === undefined ? contract.resultContracts[0]! : value.resultContract === null ? null : text(value.resultContract, 'result contract') });
}

export function bookDialogGuidance(ledger: ContributionLedger, producer: ProductionHandle, operations?: import('./operations.js').ContributionOperationCatalog): string {
  if (!producer.invocation) return '';
  const contract = ledger.investigation(ledger.invocation(producer.invocation).request.operation);
  if (!contract?.authority) return '';
  const acquisition = 'BOOK/ACCOUNT DISCOVERY: request_information accepts { kind: "discovery", scope, limit?, continuation? }. The questions scope investigation field is a literal declared operation NAME, e.g. "architectural-survey" or "organizing-rationale", never an invocation, Query result, contribution or other handle. Scopes: { kind: "questions", investigation }, { kind: "book-objects", objectKind: "nodes" | "tags" }, { kind: "relationships", endpoint, other: node or null }, { kind: "nodes-by-tag", tag }. Follow next with continuation and the same scope. Listings are references, not acquired content. Acquire { kind: "book-object", object } for defining information, then inventory { kind: "book-object", object, role: "any" | "description" | "tag-assignment" | "relationship" | "label" } and exact associations for qualified content. Architecture-domain accounts may discover only architecture-domain inquiries and content; book objects and organizing judgments are withheld.';
  if (contract.authority !== 'book-organizer') return acquisition;
  return [acquisition, accountAuthoringGuidance,
    'REGISTER WITHOUT EXECUTING: { kind: "register-inquiry", request: { operation, subjects: [subject], parameters?: {}, resultContract? } }. Subjects are direct references, without the subject wrapper. Use a declared human-facing destination or permitted output account. Registration returns the exact inquiry/result and a PageNode for a human-facing destination. It does not produce an answer or execute that inquiry.',
    JSON.stringify(Object.values(ledger.investigations).filter(target => target.audience === 'human-facing' && (!contract.destinations || contract.destinations.includes(target.id)) || contract.outputs?.includes(target.id)).map(target => ({ ...target, meaning: operations?.[target.id]?.objective ?? target.id }))),
    'RETAIN BOOK CONTRIBUTIONS: investigram.bookObjects accepts { key, kind: "book-tag" }, { key, kind: "account-node" | "page-node", result }, or { key, kind: "book-relationship", endpoints: [node, node] }. Reuse an existing object deliberately; matching endpoints alone do not merge relationships. Submission-local book references are { local: key }. A new tag requires a description use in that submission. Book targets are { kind: "book-object", object, role: "description" | "tag-assignment" | "relationship" | "label" }. Content: book-description body { name, description }; book-tag-assignment body { tag }; book-relationship-assertion body { type: "broader-than", broader, narrower, perspectives: [tag], grounds: string }. Revise each relationship assertion atomically.',
    'ANSWER ACCOUNTS: register their named inquiry first, then designate its result with ordinary add/supersede declarations. Set acceptanceContract to the account operation on each account item and its designation, and give each its own qualification. Architectural account prose, support and declaration grounds must exclude organizing judgments. Own report.answer may name only answers of this executing inquiry, not the account inquiries. Acquire prior qualified uses and grounds before revising them. For a changed rationale subject set, add the new answer and withdraw the old designation with replacement content in grounds.support; never supersede across targets.',
    'INTERIM RETENTION: submit_contribution may set continue: true to retain an atomic contribution and receive an acceptance receipt without ending this organizer conversation. Use new investigram keys on every submission. Only accepted work survives interruption; inspect retained questions/answers/objects on recovery. All submissions retain this actual shared production history. A final submission omits continue or sets it false. Interim retention and final answer fulfillment are distinct; update a materially outdated coverage answer explicitly before normal completion.',
  ].join('\n');
}
