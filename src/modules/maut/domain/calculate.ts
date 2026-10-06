import {
  MautAlternativeInput,
  MautAlternativeResult,
  MautCalculationResult,
  MautCriterionWeight,
} from "./types";
import {
  calculateExtremes,
  calculateUtilities,
  validateInputScores,
} from "./normalize";
import { assignRanks } from "./ranking";

/**
 * Validates that criterion weights sum to 1.00 within a strict tolerance
 * and each weight is within [0, 1].
 */
export function validateWeights(weights: MautCriterionWeight): void {
  if (
    weights.academic < 0 ||
    weights.interest < 0 ||
    weights.career < 0 ||
    weights.academic > 1 ||
    weights.interest > 1 ||
    weights.career > 1
  ) {
    throw new Error("Setiap bobot kriteria harus berada dalam rentang 0 sampai 1.");
  }

  const sum = weights.academic + weights.interest + weights.career;
  if (Math.abs(sum - 1.0) > 0.0001) {
    throw new Error(
      `Total bobot harus tepat 1.00. Total saat ini adalah: ${sum.toFixed(4)}`
    );
  }
}

/**
 * Pure MAUT calculation pipeline.
 * Computes decision matrix extremes, normalized utility, weighted contributions,
 * final composite scores, and ranks for all alternatives.
 */
export function calculateMaut(
  inputs: MautAlternativeInput[],
  weights: MautCriterionWeight
): MautCalculationResult {
  // 1. Invariant validations
  validateWeights(weights);
  validateInputScores(inputs);

  // 2. Compute min & max extremes across alternatives for each criterion
  const extremes = calculateExtremes(inputs);

  // 3. Compute utilities & weighted contributions at full precision
  const unrankedResults: Omit<MautAlternativeResult, "rank">[] = inputs.map(
    (alt) => {
      const utilities = calculateUtilities(alt, extremes);

      const academicContribution =
        weights.academic * utilities.academicUtility;
      const interestContribution =
        weights.interest * utilities.interestUtility;
      const careerContribution =
        weights.career * utilities.careerUtility;

      const finalScore =
        academicContribution + interestContribution + careerContribution;

      // Rounded strictly for display (3 decimal digits)
      const displayScore = Number(finalScore.toFixed(3));

      return {
        specializationId: alt.specializationId,
        code: alt.code,
        name: alt.name,
        academicScore: alt.academicScore,
        interestScore: alt.interestScore,
        careerScore: alt.careerScore,
        academicUtility: utilities.academicUtility,
        interestUtility: utilities.interestUtility,
        careerUtility: utilities.careerUtility,
        academicContribution,
        interestContribution,
        careerContribution,
        finalScore,
        displayScore,
      };
    }
  );

  // 4. Rank alternatives descending by finalScore
  const rankedResults = assignRanks(unrankedResults);

  // 5. Identify top recommendation
  const topSpecialization = rankedResults[0];

  return {
    weights,
    extremes,
    results: rankedResults,
    topSpecialization,
  };
}
