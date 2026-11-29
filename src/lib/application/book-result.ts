import type { PageSituation } from '../contributions/book-organizing.js';
import type { ContributionLedger } from '../contributions/ledger.js';
import type { AssociationAddress, BookNodeId, DeclarationAddress, Invocation, Production, ItemAddress } from '../contributions/model.js';
import type { RegistrationAddress } from '../contributions/discovery.js';
import { designatedItems } from '../contributions/outcomes.js';
import type { ContributionAnswer } from '../contributions/answers.js';

/** Host-observed state, separate from an organizer's qualified recommendations and change report. */
export interface OrganizingReport {
  readonly acceptedChanges: readonly DeclarationAddress[];
  readonly registrations: readonly RegistrationAddress[];
  readonly recommendations: readonly { readonly designation: AssociationAddress; readonly item: ItemAddress; readonly situation: PageSituation;
    readonly destinations: readonly { readonly page: BookNodeId; readonly inquiry: Invocation; readonly answers: readonly AssociationAddress[] }[] }[];
}
export function organizingReport(ledger: ContributionLedger, answer: ContributionAnswer, attempt: Production | null): OrganizingReport {
  return { acceptedChanges: attempt?.investigrams.flatMap(investigram => ledger.investigram(investigram).declarations.map(declaration => ({ investigram, declaration: declaration.key }))) ?? [],
    registrations: attempt ? ledger.registrations().filter(event => event.production === attempt.id).map(event => event.address) : [],
    recommendations: answer.alternatives.flatMap(alternative => designatedItems(ledger, alternative.designation).flatMap(item => {
      const value = ledger.item(item);
      if (value.type !== 'page-situation') return [];
      return [{ designation: alternative.designation, item, situation: value.body as PageSituation, destinations: (value.body as { destinations: { page: BookNodeId }[] }).destinations.map(destination => {
        const node = ledger.bookObject(destination.page);
        if (node.kind !== 'page-node') throw new Error('Expected destination page');
        return { page: node.id, inquiry: ledger.invocation(ledger.result(node.result).origin), answers: ledger.designations(node.result, 'current').map(answer => answer.address) };
      }) }];
    })) };
}
