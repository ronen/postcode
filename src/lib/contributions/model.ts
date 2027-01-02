import type { Referent, ReferencePage } from './referents.js';
import type { Informand } from './attributes.js';
import type { Coverage, InventoryCoverage } from './acquisition.js';
import type { DiscoveryScope, RegistrationAddress } from './discovery.js';
import type { RecordId, SessionId } from '../records.js';

/**
 * Common qualified analysis contributions: Session identities, immutable investigrams,
 * association declarations, Query-result designations and recorded producer input.
 * Field spellings are implementation choices; the governing semantics are in
 * docs/decisions/common-analysis-contributions.md and association-organization-and-exposure.md.
 */
export type InvestigationAudience = 'human-facing' | 'agent-facing';
export type InvestigationDomain = 'architecture' | 'book';

export type BookObjectId = RecordId & { readonly bookObjectId: unique symbol };
export type BookNodeId = BookObjectId & { readonly bookNodeId: unique symbol };
export type BookTagId = BookObjectId & { readonly bookTagId: unique symbol };
export type BookObject =
  | { readonly kind: 'book'; readonly id: BookObjectId; readonly position: number }
  | { readonly kind: 'page-node' | 'account-node'; readonly id: BookNodeId; readonly result: QueryResultId; readonly position: number }
  | { readonly kind: 'book-tag'; readonly id: BookTagId; readonly position: number };
export type BookRole = `brief-${string}` | 'description' | 'tag-assignment' | 'relationship' | 'label';

export type EntityId = RecordId & { readonly entityId: unique symbol };
export type InvestigramId = RecordId & { readonly investigramId: unique symbol };
export type ProductionId = RecordId & { readonly productionId: unique symbol };
export type InvocationId = RecordId & { readonly invocationId: unique symbol };
export type QueryResultId = RecordId & { readonly queryResultId: unique symbol };

export interface ItemAddress { readonly investigram: InvestigramId; readonly item: string }
/** Every declaration is addressed through its owner. Additions and supersessions establish an association at that address. */
export interface DeclarationAddress { readonly investigram: InvestigramId; readonly declaration: string }
export type AssociationAddress = DeclarationAddress;
export interface EstablishmentAddress { readonly informand: Informand; readonly attribute: string }
export type ChangeAddress = DeclarationAddress | RegistrationAddress | EstablishmentAddress;
export interface MetadataAddress {
  readonly investigram: InvestigramId;
  readonly metadata: 'option' | 'illustration';
  readonly key: string;
}

/** Epistemic character follows the producing method, never producer-expressed confidence. */
export type EpistemicStatus = 'mechanically-derived' | 'recorded-assertion' | 'observation' | 'interpretation' | 'organizing-policy';

export interface Qualification {
  readonly status: EpistemicStatus;
  /** The producing method to which this qualification is attributable. */
  readonly method: string;
  readonly scope: string | null;
  readonly guarantee: string | null;
  readonly limitations: readonly string[];
  /**
   * The qualified claim's own Claim context, where the producing method retains it as
   * provider Claim-context records: this qualification's scope, guarantee and limitations
   * in full. It is not a way to cite another producer's context. Source context of reused
   * or supporting material stays with that material and is reached through content
   * references or supplied evidence.
   */
  readonly contexts: readonly RecordId[];
}

/** Identity only. Names and descriptions are qualified associated information. */
export interface Entity {
  readonly kind: 'entity';
  readonly id: EntityId;
  readonly session: SessionId;
  /** Kind of thing identified, such as module, symbol, group, state or role. */
  readonly entityKind: string;
  readonly modality: 'implemented' | 'hypothetical' | 'intended';
  /** Provider identity resolved under its explicit rule and basis scope; never the common ID. */
  readonly native: NativeIdentity | null;
  readonly introducedBy: InvestigramId;
  readonly position: number;
}
export interface NativeIdentity { readonly provider: string; readonly rule: string; readonly scope: string; readonly key: string }

export type SubjectRef =
  | { readonly kind: 'book-object'; readonly object: BookObjectId }
  | { readonly kind: 'entity'; readonly entity: EntityId }
  | { readonly kind: 'investigram'; readonly investigram: InvestigramId }
  /** An exact content selection; a selected component is identified within its enclosing item. */
  | { readonly kind: 'content'; readonly item: ItemAddress; readonly component: string | null }
  | { readonly kind: 'designation'; readonly association: AssociationAddress; readonly interpretation?: string }
  /** A non-Entity subject designation, such as the configured project. */
  | { readonly kind: 'scope'; readonly scope: string };

export type AssessmentInput =
  | { readonly kind: 'fixed'; readonly target: EstablishmentAddress; readonly assessment: RecordId }
  | { readonly kind: 'current'; readonly target: EstablishmentAddress };

export interface InvocationRequest {
  /** Required value selections. Only a current selection follows reassessment. */
  readonly inputs?: readonly AssessmentInput[];
  /** Exact retained option delegating this question; different owner/key pairs are different questions. */
  readonly option?: { readonly investigram: InvestigramId; readonly key: string };
  readonly operation: string;
  readonly subjects: readonly { readonly role: string | null; readonly subject: SubjectRef }[];
  readonly parameters: Readonly<Record<string, unknown>>;
  /** Explicitly selected input context; context acquired during execution is production history instead. */
  readonly context: readonly SubjectRef[];
  /** Identity of the requested result contract, including required analysis content or forms. */
  readonly resultContract: string | null;
}
/** The particular request. Its Query result is a separate identity organizing designated answers. */
export interface Invocation {
  readonly kind: 'invocation';
  readonly id: InvocationId;
  readonly session: SessionId;
  readonly request: InvocationRequest;
  readonly audience: InvestigationAudience;
  readonly domain: InvestigationDomain;
  readonly result: QueryResultId;
  /** An explicit fresh investigation has its own invocation history and the repeated question's result. */
  readonly fresh: boolean;
  readonly position: number;
}
export interface QueryResult { readonly kind: 'query-result'; readonly id: QueryResultId; readonly session: SessionId; readonly origin: InvocationId }

/** A content contract's explicit reason to reconsider uses when this exact association changes. */
export interface AssociationDependency { readonly component?: string; readonly association: AssociationAddress; readonly meaning: string }

export function dependenciesFor(item: ContentItem, component?: string): readonly AssociationDependency[] {
  return component === undefined ? item.associationDependencies
    : item.associationDependencies.filter(dependency => dependency.component === undefined || dependency.component === component);
}

export interface ContentItem {
  readonly domain: InvestigationDomain;
  readonly acceptanceContract: string | null;
  readonly key: string;
  readonly type: string;
  readonly body: unknown;
  /** Explicitly identified things this item concerns; prose mentions are not referents. */
  readonly referents: readonly Referent[];
  readonly evidence: readonly RecordId[];
  /** Retained content cited as support. A reference is not proof of delivery. */
  readonly support: readonly ItemAddress[];
  /** Content dependencies declared once by the content-type contract. */
  readonly dependencies: readonly ItemAddress[];
  readonly associationDependencies: readonly AssociationDependency[];
  /** Locally addressable components of the body; these are not Entities. */
  readonly components: readonly string[];
  readonly qualification: Qualification | null;
}

export type AssociationTarget =
  | { readonly kind: 'book-object'; readonly object: BookObjectId; readonly role: BookRole }
  | { readonly kind: 'entity'; readonly entity: EntityId; readonly attribute: string }
  | { readonly kind: 'result'; readonly result: QueryResultId };
export type Member =
  | { readonly kind: 'item'; readonly item: ItemAddress }
  | { readonly kind: 'association'; readonly association: AssociationAddress };
export interface Grounds { readonly text: string; readonly evidence: readonly RecordId[]; readonly support: readonly ItemAddress[] }

export interface AnswerInterpretation {
  readonly key: string;
  readonly members: readonly Member[];
  readonly grounds: string;
  readonly limitations: readonly string[];
  /** Metadata keys in the declaring investigram. */
  readonly options: readonly string[];
  readonly illustrations: readonly string[];
}

interface DeclarationBase { readonly domain: InvestigationDomain; readonly acceptanceContract: string | null; readonly key: string; readonly qualification: Qualification | null }
export interface Addition extends DeclarationBase {
  readonly interpretations?: readonly AnswerInterpretation[];
  readonly operation: 'add'; readonly target: AssociationTarget; readonly members: readonly Member[]; readonly grounds: Grounds | null;
}
export interface Supersession extends DeclarationBase {
  readonly interpretations?: readonly AnswerInterpretation[];
  readonly operation: 'supersede'; readonly target: AssociationTarget; readonly members: readonly Member[];
  readonly displaces: readonly AssociationAddress[]; readonly grounds: Grounds;
}
export interface Withdrawal extends DeclarationBase {
  readonly operation: 'withdraw'; readonly displaces: readonly AssociationAddress[]; readonly grounds: Grounds;
}
export type Declaration = Addition | Supersession | Withdrawal;
export type AssociationDeclaration = Addition | Supersession;

export interface FollowUpOption {
  readonly domain: InvestigationDomain;
  readonly key: string;
  /** Retained meaning of the available further inquiry; no temporal recommendation is implied. */
  readonly meaning: string;
  readonly request: InvocationRequest;
  readonly references: readonly Member[];
  readonly qualification: Qualification | null;
}
export interface Illustration {
  readonly domain: InvestigationDomain;
  readonly key: string;
  readonly diagramType: string;
  readonly inputs: readonly ItemAddress[];
  readonly evidence: readonly RecordId[];
  readonly qualification: Qualification | null;
}
/** An immutable, addressable analysis contribution in a flat accepted pool. */
export interface Investigram {
  readonly kind: 'investigram';
  readonly domain: InvestigationDomain;
  readonly id: InvestigramId;
  readonly session: SessionId;
  readonly method: string;
  readonly production: ProductionId;
  /** Submission-local key retained for traceability. */
  readonly key: string;
  /** Provider contribution identity used to recognize equivalent recomputation. */
  readonly providerKey: string | null;
  readonly position: number;
  /** Position within its acceptance; enumeration only, never priority. */
  readonly ordinal: number;
  readonly qualification: Qualification | null;
  readonly referents: readonly Referent[];
  readonly items: readonly ContentItem[];
  readonly declarations: readonly Declaration[];
  readonly options: readonly FollowUpOption[];
  readonly illustrations: readonly Illustration[];
}

export interface Producer {
  readonly mechanism: 'mechanical' | 'agentic';
  readonly method: string;
  /** Actual agent/model provenance for agentic production. */
  readonly agent: Readonly<Record<string, unknown>> | null;
}

export type SelectionScope =
  | { readonly kind: 'entity'; readonly entity: EntityId; readonly attribute: string; readonly role?: never }
  | { readonly kind: 'book-object'; readonly object: BookObjectId; readonly role: BookRole | 'any' }
  /** Every entry across the Entity’s visible attributes. */
  | { readonly kind: 'entity'; readonly entity: EntityId; readonly role: 'any' }
  | { readonly kind: 'result'; readonly result: QueryResultId };

/** Only references already delivered to this producer; no restricted change identity or details. */
export type AffectedInput =
  | { readonly kind: 'scope'; readonly scope: SelectionScope }
  | { readonly kind: 'item'; readonly item: ItemAddress }
  | { readonly kind: 'association'; readonly association: AssociationAddress }
  | { readonly kind: 'declaration'; readonly declaration: DeclarationAddress }
  | { readonly kind: 'metadata'; readonly address: MetadataAddress };
export interface RestrictedConcernNotice {
  readonly operation: 'restricted-warning';
  readonly change: null;
  readonly count: number;
  readonly affected: readonly AffectedInput[];
  readonly omittedAffected: number;
  readonly limitation: string;
}
/**
 * Substantive information actually supplied to one producing execution, with its delivery position.
 * `causes` records the exact changes disclosed with a delivery as causes: producing-context
 * causes of the declaring owner and, for a use, its membership causes. They reached the
 * producer identified exactly, so the history must show them.
 */
export type DeliveryPurpose = 'guidance' | 'support' | 'historical-review' | 'fixed-examination';
export type Delivery = DeliveryRecord & { readonly purposes: readonly DeliveryPurpose[] };

/** The exact selection remains visible even when an alternative supplied the cause. */
export type EntryRoute = (
  | { readonly kind: 'membership'; readonly association: AssociationAddress }
  | { readonly kind: 'declared-dependency'; readonly association: AssociationAddress; readonly item: ItemAddress; readonly meaning: string }
  | { readonly kind: 'through-entry'; readonly association: AssociationAddress }
) & { readonly via?: AssociationAddress };

/** How a recorded change reached the status bearer. Proximal references; not an enumeration of every path. */
export type CauseRoute =
  | { readonly kind: 'attribute-catalogue'; readonly informand: Informand }
  | { readonly kind: 'discovery-scope'; readonly scope: DiscoveryScope; readonly effect: 'addition' | 'removal' }
  /** Later displacement of an exact association use that was received. */
  | { readonly kind: 'exact'; readonly association: AssociationAddress }
  /** Later addition within, or removal from, an acquired inventory or selection scope. */
  | { readonly kind: 'scope'; readonly scope: SelectionScope; readonly effect: 'addition' | 'removal'; readonly association: AssociationAddress }
  /** A producing-context concern of supplied information's generating investigram. */
  | { readonly kind: 'inherited'; readonly from: InvestigramId }
  | { readonly kind: 'value'; readonly scope: SelectionScope; readonly association: AssociationAddress }
  | EntryRoute;

export interface NoticeRoutes {
  readonly routes: readonly CauseRoute[];
  /** Total omitted for size or Domain, including the withheld subset below. */
  readonly omittedRoutes: number;
  readonly withheldRoutes?: number;
}
export interface ReviewPage {
  readonly offset: number;
  readonly excerpt: string;
  readonly next: number | null;
  readonly total: number;
}
export type DeliveryRecord =
  | { readonly kind: 'refresh'; readonly position: number; readonly replaces: readonly number[]; readonly first: number }
  | { readonly kind: 'review-page'; readonly position: number; readonly page: ReviewPage }
  | { readonly kind: 'program-evidence'; readonly position: number; readonly query: import('../evidence-access.js').EvidenceQuery;
      readonly records: readonly RecordId[]; readonly response: Omit<import('../evidence-access.js').EvidenceResponse, 'records'> }
  | { readonly kind: 'history'; readonly position: number; readonly scope: import('./acquisition.js').HistoryScope;
      readonly page: Coverage & { readonly entries: readonly import('./acquisition.js').HistoryEntry[] } }
  | { readonly kind: 'references'; readonly position: number; readonly page: ReferencePage }
  | (NoticeRoutes & { readonly kind: 'establishment-notice'; readonly position: number; readonly change: EstablishmentAddress })
  | { readonly kind: 'attribute-catalogue'; readonly informand: Informand; readonly position: number; readonly domain: InvestigationDomain;
      readonly listed: readonly string[]; readonly compact: readonly string[]; readonly coverage: Coverage }
  | { readonly kind: 'definition'; readonly assessment?: RecordId; readonly informand: Informand; readonly attribute: string; readonly position: number; readonly domain: InvestigationDomain }
  | { readonly kind: 'restricted-concern-notice'; readonly position: number; readonly notice: RestrictedConcernNotice }
  | { readonly kind: 'discovery-scope'; readonly position: number; readonly coverage: Coverage; readonly withheld: number; readonly scope: DiscoveryScope; readonly domain: InvestigationDomain; readonly population: RecordId; readonly listed: readonly (QueryResultId | BookObjectId)[]; readonly assignments: readonly AssociationAddress[]; readonly relationships?: readonly AssociationAddress[]; readonly complete: boolean }
  | (NoticeRoutes & { readonly kind: 'registration-notice'; readonly position: number; readonly change: RegistrationAddress })
  | { readonly kind: 'item'; readonly position: number; readonly item: ItemAddress;
    /** The exact association route when delivered as a particular use. */
    readonly route: AssociationAddress | null; readonly component?: string; readonly coverage: 'complete' | 'excerpt';
    /**
     * The portion actually delivered when bounded: a prefix of the item's serialized body, by
     * UTF-16 code units. With the immutable item this identifies exactly what arrived. Null for complete delivery.
     */
    readonly excerpt: { readonly deliveredCharacters: number; readonly omittedCharacters: number } | null;
    readonly causes: readonly ChangeAddress[] }
  | { readonly kind: 'association'; readonly position: number; readonly association: AssociationAddress; readonly assessment?: RecordId; readonly interpretation?: string;
    /** Displacements already accepted and disclosed with this delivery. */
    readonly disclosed: readonly DeclarationAddress[]; readonly causes: readonly ChangeAddress[] }
  | { readonly kind: 'declaration'; readonly position: number; readonly declaration: DeclarationAddress; readonly causes: readonly ChangeAddress[] }
  | { readonly kind: 'scope'; readonly position: number; readonly scope: SelectionScope; readonly domain: InvestigationDomain;
    readonly assessments?: readonly Omit<import('./settlement.js').SupportInput, 'acquisition'>[];
      readonly inventory: 'current-only' | 'all-history'; readonly coverage?: InventoryCoverage; readonly listed: readonly AssociationAddress[]; readonly complete: boolean }
  /** An exact change notice; not delivery of replacement content. */
  | (NoticeRoutes & { readonly kind: 'notice'; readonly position: number; readonly change: DeclarationAddress })
  | { readonly kind: 'metadata'; readonly position: number; readonly address: MetadataAddress; readonly causes: readonly ChangeAddress[] }
  /** Discovery-only handles; no content exposure. */
  | { readonly kind: 'discovery'; readonly position: number; readonly referent: EntityId; readonly handles: readonly ItemAddress[]; readonly complete: boolean; readonly withheld: number };

export interface ProducerReport {
  /** Producer-reported inability or incompleteness, distinct from PostCode's contract checks. */
  readonly inability: string | null;
  /** Exact existing designations returned as the answer without new declarations. */
  readonly answer: readonly AssociationAddress[];
}

export type MissingSelection =
  | { readonly kind: 'entry'; readonly entry: AssociationAddress; readonly interpretation?: string }
  | { readonly kind: 'member'; readonly entry: AssociationAddress; readonly item: ItemAddress };

export type MissingEvidence = MissingSelection | { readonly kind: 'external-item'; readonly item: ItemAddress };

/** A citation on a proposed or reviewed item or declaration's grounds. */
export type RejectedCitation = {
  readonly target: SubmittedItemRef | SubmittedDeclarationRef;
} & ({ readonly citedItem: ItemAddress } | { readonly record: RecordId });

export interface SubmissionProblem {
  readonly rejectedCitation?: RejectedCitation;
  readonly missing?: MissingEvidence;
  readonly kind: 'coverage' | 'fulfillment';
  readonly result: QueryResultId;
  readonly designation?: DeclarationAddress;
  readonly reason: string;
}

export interface PartialRetention {
  /** One-based within this execution, with the ledger position and actual inputs at submission. */
  readonly submission: number;
  readonly submittedAt: number;
  readonly deliveries: number;
  readonly evidence: readonly RecordId[];
  readonly retained: readonly ItemAddress[];
  readonly excluded: readonly { readonly address: ItemAddress; readonly reason: string }[];
  readonly unapplied: readonly DeclarationAddress[];
  readonly problems: readonly SubmissionProblem[];
  readonly reportedInability: string | null;
}

/** A retained terminal failure, independent of an evaluator's disposable reporting cache. */
export type ProductionFailure =
  | { readonly kind: 'requires-reassessment-of-support'; readonly reason: 'automatic-settlement-not-implemented' | 'assessment-changed' | 'selection-unavailable' | 'ineligible';
      readonly inquiry: QueryResultId; readonly acquisition: number; readonly assessment: RecordId | null }
  | { readonly kind: 'contract-shortfall'; readonly problems: readonly SubmissionProblem[] }
  | { readonly kind: 'limit-stop' | 'shared-stop' | 'investigation-failure'; readonly reason: string; readonly refresh?: true }
  | { readonly kind: 'invalid-submission'; readonly problems: readonly string[]; readonly category?: 'authority' }
  | { readonly kind: 'communication-failure' | 'configuration-unavailable'; readonly code: string; readonly diagnostic: string };

/** Execution stopped outside the investigation-outcome contract; never reusable as completed work. */
export type ProductionTermination = 'interrupted' | 'invalidated' | 'defect';

/** One producing execution. Each of its investigrams inherits exactly this input history. */
export interface Production {
  readonly kind: 'production';
  readonly id: ProductionId;
  readonly session: SessionId;
  readonly producer: Producer;
  readonly invocation: InvocationId | null;
  readonly opened: number;
  /** Terminal acceptance/stop position; null while accepted side effects belong to a continuing execution. */
  readonly concluded: number | null;
  readonly outcome: { readonly kind: 'running' } | { readonly kind: 'accepted' }
    | { readonly kind: 'terminated'; readonly termination: ProductionTermination; readonly reason: string }
    | { readonly kind: 'no-contribution' | 'incomplete'; readonly reason: string; readonly failure: ProductionFailure };
  readonly deliveries: readonly Delivery[];
  /** Program evidence actually supplied to, or acquired as the source basis of, this production. */
  readonly evidence: readonly RecordId[];
  readonly report: ProducerReport | null;
  readonly investigrams: readonly InvestigramId[];
  readonly partial?: PartialRetention;
  /** Accepted organizer submissions and their knowledge boundaries (delivery counts), independent of terminal outcome. */
  readonly submissions?: readonly { readonly position: number; readonly deliveries: number; readonly evidence: readonly RecordId[]; readonly investigrams: readonly InvestigramId[]; readonly report: ProducerReport | null }[];
}

// Submission shapes. References are either retained identities or submission-local keys.
export type EntityRef = EntityId | { readonly local: string };
export type InvestigramRef = InvestigramId | { readonly local: string };
export interface SubmittedItemRef { readonly investigram: InvestigramRef; readonly item: string }
export interface SubmittedDeclarationRef { readonly investigram: InvestigramRef; readonly declaration: string }
export type SubmittedMember =
  | { readonly kind: 'item'; readonly item: SubmittedItemRef }
  | { readonly kind: 'association'; readonly association: SubmittedDeclarationRef };
export interface SubmittedQualification {
  readonly status?: EpistemicStatus;
  readonly scope?: string | null;
  readonly guarantee?: string | null;
  readonly limitations?: readonly string[];
  readonly contexts?: readonly RecordId[];
}
export interface SubmittedGrounds { readonly text: string; readonly evidence?: readonly RecordId[]; readonly support?: readonly SubmittedItemRef[] }
export type SubmittedTarget =
  | { readonly kind: 'entity'; readonly entity: EntityRef; readonly attribute: string | { readonly local: string } }
  | { readonly kind: 'book-object'; readonly object: BookObjectId | { readonly local: string }; readonly role: BookRole }
  | { readonly kind: 'result'; readonly result: QueryResultId | { readonly local: string } };
export interface SubmittedInterpretation {
  readonly key: string;
  readonly members: readonly SubmittedMember[];
  readonly grounds: string;
  readonly limitations: readonly string[];
  readonly options?: readonly string[];
  readonly illustrations?: readonly string[];
}
export type SubmittedDeclaration = { readonly acceptanceContract?: string } & (
  | { readonly key: string; readonly operation: 'add'; readonly target: SubmittedTarget; readonly members: readonly SubmittedMember[];
    readonly interpretations?: readonly SubmittedInterpretation[];
    readonly grounds?: SubmittedGrounds | null; readonly qualification?: SubmittedQualification | null }
  | { readonly key: string; readonly operation: 'supersede'; readonly target: SubmittedTarget; readonly members: readonly SubmittedMember[];
    readonly interpretations?: readonly SubmittedInterpretation[];
    readonly displaces: readonly SubmittedDeclarationRef[]; readonly grounds: SubmittedGrounds; readonly qualification?: SubmittedQualification | null }
  | { readonly key: string; readonly operation: 'withdraw'; readonly displaces: readonly SubmittedDeclarationRef[];
    readonly grounds: SubmittedGrounds; readonly qualification?: SubmittedQualification | null });
export interface SubmittedEntity {
  readonly key: string;
  readonly entityKind: string;
  readonly modality?: Entity['modality'];
  readonly native?: NativeIdentity | null;
}
export type SubmittedSubject =
  | { readonly kind: 'book-object'; readonly object: BookObjectId }
  | { readonly kind: 'entity'; readonly entity: EntityRef }
  | { readonly kind: 'investigram'; readonly investigram: InvestigramRef }
  | { readonly kind: 'content'; readonly item: SubmittedItemRef; readonly component?: string | null }
  | { readonly kind: 'designation'; readonly association: SubmittedDeclarationRef; readonly interpretation?: string }
  | { readonly kind: 'scope'; readonly scope: string };
export type SubmittedReferent = EntityRef | Referent | { readonly kind: 'book-object'; readonly object: { readonly local: string } };
export interface SubmittedInvestigram {
  readonly key: string;
  readonly providerKey?: string | null;
  readonly qualification?: SubmittedQualification | null;
  readonly entities?: readonly SubmittedEntity[];
  readonly attributes?: readonly {
    readonly key: string; readonly entity: EntityRef; readonly type: 'concern' | 'collection';
    readonly label: string; readonly meaning: string; readonly itemType?: string; readonly acceptanceContract?: string;
  }[];
  readonly bookObjects?: readonly (
    | { readonly key: string; readonly kind: 'book-tag' }
    | { readonly key: string; readonly kind: 'page-node' | 'account-node'; readonly result: QueryResultId | { readonly local: string } }
  )[];
  readonly referents?: readonly SubmittedReferent[];
  readonly items?: readonly {
    readonly key: string; readonly type: string; readonly body: unknown; readonly acceptanceContract?: string; readonly referents?: readonly SubmittedReferent[];
    readonly evidence?: readonly RecordId[]; readonly support?: readonly SubmittedItemRef[]; readonly qualification?: SubmittedQualification | null;
  }[];
  readonly declarations?: readonly SubmittedDeclaration[];
  readonly options?: readonly {
    readonly key: string; readonly meaning: string;
    readonly request: { readonly operation: string; readonly subjects: readonly { readonly role?: string | null; readonly subject: SubmittedSubject }[];
      readonly parameters?: Readonly<Record<string, unknown>>; readonly context?: readonly SubmittedSubject[]; readonly inputs?: readonly AssessmentInput[]; readonly resultContract?: string | null };
    readonly references?: readonly SubmittedMember[]; readonly qualification?: SubmittedQualification | null;
  }[];
  readonly illustrations?: readonly { readonly key: string; readonly diagramType: string; readonly inputs: readonly SubmittedItemRef[];
    readonly evidence?: readonly RecordId[]; readonly qualification?: SubmittedQualification | null }[];
}
export interface SubmittedReport {
  readonly inability?: string | null;
  readonly answer?: readonly SubmittedDeclarationRef[];
}
export interface SubmittedContribution {
  readonly assessment?: import('./assessment.js').AssessmentProposal;
  readonly advice?: readonly import('./execution-journal.js').PublicationAdvice[];
  readonly inquiries?: readonly { readonly key: string; readonly request: {
    readonly operation: string; readonly subjects: readonly (SubjectRef | { readonly kind: 'book-object'; readonly object: { readonly local: string } })[]; readonly parameters?: Readonly<Record<string, unknown>>; readonly resultContract?: string | null;
  } }[];
  readonly investigrams: readonly SubmittedInvestigram[];
  readonly report?: SubmittedReport | null;
}

export class InvalidContribution extends Error {}
export class UnsuppliedEvidence extends InvalidContribution {
  constructor(readonly rejectedCitations: readonly RejectedCitation[]) {
    super('Evidence must identify program material supplied to this production in this Session. Acquire the indicated records or correct their citations.'
      + (rejectedCitations.some(value => 'citedItem' in value) ? ' Acquire rejected items through supporting entries or members, or remove those citations.' : ''));
  }
}
export class UnauthorizedContribution extends InvalidContribution {}
/** A reference to an identity or address this ledger does not retain, or of the wrong kind. */
export class UnknownReference extends Error {
  /** The diagnostic can contain a canonical identity. Only the explanation is dialog text. */
  constructor(readonly explanation: string, reference?: string) {
    super(reference === undefined ? explanation : `${explanation}: ${reference}`);
  }
}
/** A malformed acquisition request. Nothing is delivered or recorded for it. */
export class InvalidAcquisition extends Error {}

export const addressKey = (address: ChangeAddress): string => 'informand' in address ? `attribute ${address.informand} ${address.attribute}` : 'registration' in address ? `registration ${address.registration}` : `${address.investigram}#${address.declaration}`;
export const itemKey = (address: ItemAddress): string => `${address.investigram}#${address.item}`;
export function targetKey(target: AssociationTarget): string {
  return target.kind === 'book-object' ? `book ${target.object} ${target.role}` : target.kind === 'result' ? `result ${target.result}`
    : `entity ${target.entity} attribute ${JSON.stringify(target.attribute)}`;
}
export function inScope(scope: SelectionScope, target: AssociationTarget): boolean {
  if (scope.kind === 'book-object') return target.kind === 'book-object' && target.object === scope.object && (scope.role === 'any' || target.role === scope.role);
  if (scope.kind === 'result') return target.kind === 'result' && target.result === scope.result;
  if (target.kind !== 'entity' || target.entity !== scope.entity) return false;
  return scope.role === 'any' || target.attribute === scope.attribute;
}
