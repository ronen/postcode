import { bookDiscoveryScopes } from './discovery.js';
import { parseInquiry } from './investigations.js';
import type { ContributionLedger } from './ledger.js';
import type { ProductionHandle } from './production.js';
import type { ContributionOperationCatalog } from './operations.js';
import { isBookSurvey } from './book-assessment.js';

/** External registration uses captured declarations and exact references, never inferred signatures. */
export function registerBookInquiry(ledger: ContributionLedger, producer: ProductionHandle, input: unknown) {
  return ledger.registerInquiry(producer, parseInquiry(ledger, input));
}

export function bookDialogGuidance(operation: string, operations?: ContributionOperationCatalog) {
  const acquisition = `Browse with {kind:"discovery",scope,limit?,continuation?}. Scopes: ${bookDiscoveryScopes} For more, pass next as continuation on the same scope. Listings and startup previews are guidance. Acquire needed values separately with assessment.`;
  const vocabulary = 'When proposing a new principle, normally acquire the relevant survey answers and advise on coverage. For a new tag under an existing principle acquire its brief assessment first. Consider particular nodes that may benefit. For an omitted tag acquire that node’s tag-assignment assessment as guidance, even if empty, or its definition and binding if unassessed. Check advice and object selectively. A tag lookup alone cannot establish the node’s selection.';
  if (isBookSurvey(operation)) {
    const destinations = operations?.[operation]?.destinations ?? [];
    return [acquisition, vocabulary,
      'Maintain coverage only. Develop the guide by commissioning independent judgments with {kind:"evaluate",request:{operation,subjects},fresh?:true}. Read the returned status. Inspect the accepted values before relying on them. Use {kind:"register-inquiry",request} for registration alone.',
      'Ask architectural-survey about [{kind:"scope",scope:"configured-project"}] or a set of established Entities [{kind:"entity",entity}]. Use {kind:"establish-account-node",result} for a useful architecture or focus account.',
      'Reuse existing concerns deliberately. For a distinct perspective use {kind:"establish-brief",description:string} then evaluate {operation:"organizing-focus",result:the returned maintainer handle,subjects:[]}. For any established page or account node evaluate {operation:"node-characterization",subjects:[{kind:"book-object",object:node}]} to develop its placement.',
      destinations.length ? 'Use register-inquiry to register prospective pages with {operation,subjects,parameters?,resultContract?}. subjectKind describes the subjects array. For a module use subjects:[{kind:"entity",entity:moduleEntityHandle}]. Supply only declared parameters, default {}. ' + JSON.stringify(destinations.map(id => {
        const { subject, parameters, resultContracts } = operations![id]!;
        return { operation: id, subjectKind: subject, parameters, resultContracts };
      })) : 'No new destination operations are configured. Existing pages can still be characterized.',
    ].join('\n');
  }
  const map = 'Declare an entry on {kind:"book-object",object,role} using the exact informand and attribute key. For description select one book-description item {name,description}. For label use prose. Justify empty roles in the assessment. Designate the account item on your own result.';
  if (operation === 'organizing-focus') return [acquisition, vocabulary, map,
    'For the fixed brief definition in review.definitions set the framing declaration target:{kind:"book-object",object:definition.informand,role:definition.key}. For a new tag include bookObjects:[{key,kind:"book-tag"}] in the investigram, use object:{local:key} and supply a description. Assess both {local:"key/description"} and {local:"key/label"} replacing key with the tag key.',
  ].join('\n');
  if (operation === 'node-characterization') return [acquisition, map,
    'Use one entry per assignment or link. For tag-assignment select one book-tag-assignment item {tag,definitions:[exact description entry]}. For relationship select one whole book-relationship-assertion item {type:"broader-than",broader,narrower,perspectives:[{tag,definitions}],grounds:string,label?:string,description?:string}. Each must involve this node. Check relevant families and tag definitions before assigning. Distinguish a justified choice from an exhaustive claim that no other tags apply.',
  ].join('\n');
  return '';
}
