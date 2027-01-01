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
  const acquisition = 'Browse with {kind:"discovery",scope,limit?,continuation?}. Try scope {kind:"tag-families"} or {kind:"family-tags",focus}. Listings and startup previews are guidance. Acquire needed values separately with assessment.';
  if (isBookSurvey(operation)) {
    const destinations = operations?.[operation]?.destinations ?? [];
    return [acquisition,
      'Maintain coverage only. Develop the guide by commissioning independent judgments with {kind:"evaluate",request:{operation,subjects},fresh?:true}. Read the returned status. Inspect the accepted values before relying on them. Use {kind:"register-inquiry",request} for registration alone.',
      'Ask architectural-survey about [{kind:"scope",scope:"configured-project"}] or a set of established Entities [{kind:"entity",entity}]. Use {kind:"establish-account-node",result} for a useful architecture or focus account.',
      'Reuse existing concerns deliberately. For a distinct perspective use {kind:"establish-brief",description:string} then evaluate {operation:"organizing-focus",result:the returned maintainer handle,subjects:[]}. For any established page or account node evaluate {operation:"node-characterization",subjects:[{kind:"book-object",object:node}]} to develop its placement.',
      destinations.length ? 'Register prospective pages using these human-facing operations and their subject and parameter declarations. ' + JSON.stringify(destinations.map(id => {
        const { subject, parameters, resultContracts } = operations![id]!;
        return { operation: id, subject, parameters, resultContracts };
      })) : 'No new destination operations are configured. Existing pages can still be characterized.',
    ].join('\n');
  }
  const map = 'Declare an entry on {kind:"book-object",object,role} using the exact informand and attribute key. For description select one book-description item {name,description}. For label use prose. Justify empty roles in the assessment. Designate the account item on your own result.';
  if (operation === 'organizing-focus') return [acquisition, map,
    'Use the fixed brief definition in review.definitions to target its framing declaration. For a new tag include bookObjects:[{key,kind:"book-tag"}] in the investigram, use object:{local:key} and supply a description. Assess both {local:"key/description"} and {local:"key/label"} replacing key with the tag key.',
  ].join('\n');
  if (operation === 'node-characterization') return [acquisition, map,
    'Use one entry per assignment or link. For tag-assignment select one book-tag-assignment item {tag,definitions:[exact description entry]}. For relationship select one whole book-relationship-assertion item {type:"broader-than",broader,narrower,perspectives:[{tag,definitions}],grounds:string}. Each must involve this node. For broader exploration you may evaluate local-book-survey about this node.',
  ].join('\n');
  return '';
}
