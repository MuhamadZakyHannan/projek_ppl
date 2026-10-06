import {
  MautAlternativeInput,
  CriterionExtremes,
  CriterionExtremesSet,
  MautNormalizedScores,
} from "./types";

/**
 * Validates that scores are within [0, 100].
 */
export function validateInputScores(inputs: MautAlternativeInput[]): void {
  if (!inputs || inputs.length === 0) {
    throw new Error("Daftar alternatif tidak boleh kosong.");
  }

  for (const item of inputs) {
    if (
      item.academicScore < 0 ||
      item.academicScore > 100 ||
      Number.isNaN(item.academicScore)
    ) {
      throw new Error(
        `Nilai akademik (${item.name}) harus berada dalam rentang 0 sampai 100.`
      );
    }
    if (
      item.interestScore < 0 ||
      item.interestScore > 100 ||
      Number.isNaN(item.interestScore)
    ) {
      throw new Error(
        `Nilai minat (${item.name}) harus berada dalam rentang 0 sampai 100.`
      );
    }
    if (
      item.careerScore < 0 ||
      item.careerScore > 100 ||
      Number.isNaN(item.careerScore)
    ) {
      throw new Error(
        `Nilai preferensi karier (${item.name}) harus berada dalam rentang 0 sampai 100.`
      );
    }
  }
}

/**
 * Finds min and max values for each criterion across all alternatives.
 */
export function calculateExtremes(
  inputs: MautAlternativeInput[]
): CriterionExtremesSet {
  if (inputs.length === 0) {
    throw new Error("Alternatif tidak boleh kosong.");
  }

  const academicScores = inputs.map((i) => i.academicScore);
  const interestScores = inputs.map((i) => i.interestScore);
  const careerScores = inputs.map((i) => i.careerScore);

  return {
    academic: {
      min: Math.min(...academicScores),
      max: Math.max(...academicScores),
    },
    interest: {
      min: Math.min(...interestScores),
      max: Math.max(...interestScores),
    },
    career: {
      min: Math.min(...careerScores),
      max: Math.max(...careerScores),
    },
  };
}

/**
 * Normalizes a single value for a benefit criterion:
 * U_ij = (x_ij - min_j) / (max_j - min_j)
 * If max_j == min_j, U_ij = 1.0
 */
export function normalizeBenefitValue(
  value: number,
  extremes: CriterionExtremes
): number {
  const range = extremes.max - extremes.min;
  if (Math.abs(range) < 1e-12) {
    return 1.0;
  }
  return (value - extremes.min) / range;
}

/**
 * Computes utility values U_ij for all criteria for a given alternative.
 */
export function calculateUtilities(
  input: MautAlternativeInput,
  extremes: CriterionExtremesSet
): MautNormalizedScores {
  return {
    academicUtility: normalizeBenefitValue(input.academicScore, extremes.academic),
    interestUtility: normalizeBenefitValue(input.interestScore, extremes.interest),
    careerUtility: normalizeBenefitValue(input.careerScore, extremes.career),
  };
}
