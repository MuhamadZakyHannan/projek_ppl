/**
 * Pure Domain Model for Multi Attribute Utility Theory (MAUT)
 * Zero dependencies on HTTP, database, UI, or frameworks.
 */

export interface MautCriterionWeight {
  academic: number; // C1 (0..1)
  interest: number; // C2 (0..1)
  career: number;   // C3 (0..1)
}

export interface MautAlternativeInput {
  specializationId: string;
  code: string;
  name: string;
  academicScore: number; // C1 (0..100)
  interestScore: number; // C2 (0..100)
  careerScore: number;   // C3 (0..100)
}

export interface CriterionExtremes {
  min: number;
  max: number;
}

export interface CriterionExtremesSet {
  academic: CriterionExtremes;
  interest: CriterionExtremes;
  career: CriterionExtremes;
}

export interface MautNormalizedScores {
  academicUtility: number;
  interestUtility: number;
  careerUtility: number;
}

export interface MautContributions {
  academicContribution: number;
  interestContribution: number;
  careerContribution: number;
}

export interface MautAlternativeResult {
  specializationId: string;
  code: string;
  name: string;
  // Raw inputs
  academicScore: number;
  interestScore: number;
  careerScore: number;
  // Utility values (U_ij)
  academicUtility: number;
  interestUtility: number;
  careerUtility: number;
  // Weighted contributions (w_j * U_ij)
  academicContribution: number;
  interestContribution: number;
  careerContribution: number;
  // Final composite score (V_i)
  finalScore: number;
  // Display rounded score (3 decimals)
  displayScore: number;
  // Rank (1 = highest score, equal scores get same rank)
  rank: number;
}

export interface MautCalculationResult {
  weights: MautCriterionWeight;
  extremes: CriterionExtremesSet;
  results: MautAlternativeResult[];
  topSpecialization: MautAlternativeResult;
}
