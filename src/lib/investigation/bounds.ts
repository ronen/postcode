import { isBookSurvey } from '../contributions/book-assessment.js';

export interface InvestigationBounds { readonly milliseconds: number; readonly calls: number; readonly toolCalls: number; readonly characters: number }
export const investigationBounds: InvestigationBounds = Object.freeze({ milliseconds: 180_000, calls: 32, toolCalls: 96, characters: 2_000_000 });

/** Survey exploration can span several independent investigations. */
export const organizingBounds: InvestigationBounds = Object.freeze({ milliseconds: 480_000, calls: 32, toolCalls: 128, characters: 2_000_000 });
export const operationBounds = (operation: string, supplied?: InvestigationBounds): InvestigationBounds => supplied
  ?? (isBookSurvey(operation) || operation === 'page-situation' ? organizingBounds : investigationBounds);
