import { parseInquiry } from './investigations.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';
import { accountAuthoringGuidance } from './book-accounts.js';

/** External registration uses captured declarations and exact references, never inferred signatures. */
export function registerBookInquiry(ledger: ContributionLedger, producer: ProductionHandle, input: unknown) {
  return ledger.registerInquiry(producer, parseInquiry(ledger, input));
}

export function bookDialogGuidance(ledger: ContributionLedger, producer: ProductionHandle, operations?: import('./operations.js').ContributionOperationCatalog): string {
  if (!producer.invocation) return '';
  const contract = ledger.investigation(ledger.invocation(producer.invocation).request.operation);
  if (!contract?.authority) return '';
  const acquisition = 'BOOK/ACCOUNT DISCOVERY: request_information accepts { kind: "discovery", scope, limit?, continuation? }. The questions scope investigation field is a literal declared operation NAME, e.g. "architectural-survey" or "organizing-focus", never an invocation, Query result, contribution or other handle. Scopes: { kind: "questions", investigation }, { kind: "book-objects", objectKind: "nodes" | "tags" }, { kind: "relationships", endpoint, other: node or null }, { kind: "nodes-by-tag", tag }. Follow next with continuation and the same scope. Listings are references, not acquired content. Acquire { kind: "book-object", object } for defining information, then inventory { kind: "book-object", object, role: "any" | "description" | "tag-assignment" | "relationship" | "label" } and exact associations for qualified content. Architecture-domain accounts may discover only architecture-domain inquiries and content; book objects and organizing judgments are withheld.';
  const focus = contract.id === 'organizing-focus';
  const node = contract.id === 'node-characterization';
  const objects = node ? '{ key, kind: "book-relationship", endpoints: [subject node, other node] }'
    : focus ? '{ key, kind: "book-tag" } or { key, kind: "book-relationship", endpoints: [node, node] }'
    : '{ key, kind: "book-tag" }, { key, kind: "account-node" | "page-node", result }, or { key, kind: "book-relationship", endpoints: [node, node] }';
  const roles = focus ? '"description" | "relationship" | "label"' : '"description" | "tag-assignment" | "relationship" | "label"';
  const assignment = focus ? '' : 'book-tag-assignment body { tag, definitions: [exact definition declaration address, ...] }; ';
  const mapShapes = `RETAIN BOOK CONTRIBUTIONS: investigram.bookObjects accepts ${objects}. Reuse an existing object deliberately; matching endpoints alone do not merge relationships. Submission-local book references are { local: key }. ${node ? 'Tag assignments use existing tags and their exact definitions.' : 'A new tag requires a description use in that submission.'} Book targets are { kind: "book-object", object, role: ${roles} }. Content: book-description body { name, description }; ${assignment}book-relationship-assertion body { type: "broader-than", broader, narrower, perspectives: [{ tag, definitions: [exact definition declaration address, ...] }], grounds: string }. A label selects qualified prose. Copy each definition address from a description use on that tag, or use a submission-local declaration address. Empty perspectives are permitted. Revise each relationship assertion atomically.`;
  if (focus) return [acquisition, mapShapes,
    'FOCUS SUBMISSION: every book-object target you create, revise, withdraw or select in your designation must be a tag or a relationship. Put suggested page tagging in the focus item body’s recommendations array. Review displaces as well as targets before submitting.'].join('\n');
  if (contract.authority !== 'book-organizer') return contract.domain === 'book' ? [acquisition, mapShapes].join('\n') : acquisition;
  return [acquisition, accountAuthoringGuidance,
    'REGISTER WITHOUT EXECUTING: { kind: "register-inquiry", request: { operation, subjects: [subject], parameters?: {}, resultContract? } }. Subjects are direct references, without the subject wrapper. Use a declared human-facing destination or permitted output account. Registration returns the exact inquiry/result and a PageNode for a human-facing destination. It does not produce an answer or execute that inquiry.',
    JSON.stringify(Object.values(ledger.investigations).filter(target => target.audience === 'human-facing' && (!contract.destinations || contract.destinations.includes(target.id)) || contract.outputs?.includes(target.id)).map(target => ({ ...target, meaning: operations?.[target.id]?.objective ?? target.id }))),
    mapShapes,
    'ANSWER ACCOUNTS: establish or select the named inquiry and designate its result with ordinary add/supersede declarations. Set acceptanceContract to the account operation on each account item and its designation, and give each its own qualification. Architectural account prose, support and declaration grounds must exclude organizing judgments. Own report.answer may name only answers of this executing inquiry, not the account inquiries. Acquire prior qualified uses and grounds before revising them. Establish an organizing-focus with its first answer in one submit_contribution: top-level inquiries: [{ key, request: { operation: "organizing-focus", subjects: [] } }], and designate result: { local: key }. Use the same inquiry form with one book-object subject for node-characterization, or use register-inquiry for that node.',
    'INTERIM RETENTION: submit_contribution may set continue: true to retain an atomic contribution and receive an acceptance receipt without ending this organizer conversation. Use new investigram keys on every submission. Only accepted work survives interruption; inspect retained questions/answers/objects on recovery. All submissions retain this actual shared production history. A final submission omits continue or sets it false. Interim retention and final answer fulfillment are distinct; update a materially outdated coverage answer explicitly before normal completion.',
  ].join('\n');
}
