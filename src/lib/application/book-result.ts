import type { ContributionLedger } from '../contributions/ledger.js';
import type { AssociationTarget, Declaration, DeclarationAddress, Production } from '../contributions/model.js';
import type { RegistrationAddress, RegistrationEvent } from '../contributions/discovery.js';
/** Host-observed state, separate from an organizer's qualified recommendations and change report. */
export interface OrganizingReport {
  /** All accepted declarations, including answer designations; targets distinguish map changes. */
  readonly acceptedChanges: readonly (DeclarationAddress & { readonly operation: Declaration['operation']; readonly targets: readonly AssociationTarget[] })[];
  readonly registrations: readonly (RegistrationAddress & { readonly subject: RegistrationEvent['subject'] })[];
}
export function organizingReport(ledger: ContributionLedger, attempt: Production | null): OrganizingReport {
  return { acceptedChanges: attempt?.investigrams.flatMap(investigram => ledger.investigram(investigram).declarations.map(declaration => ({ investigram, declaration: declaration.key,
      operation: declaration.operation, targets: declaration.operation === 'withdraw' ? declaration.displaces.map(address => ledger.association(address).declaration.target) : [declaration.target] }))) ?? [],
    registrations: attempt ? ledger.registrations().filter(event => event.production === attempt.id).map(event => ({ ...event.address, subject: event.subject })) : [] };
}
