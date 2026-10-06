import { MautAlternativeResult } from "./types";

/**
 * Assigns ranks to alternatives sorted in descending order of finalScore.
 * Handles ties identically (equal scores receive the same rank).
 */
export function assignRanks(
  results: Omit<MautAlternativeResult, "rank">[]
): MautAlternativeResult[] {
  // Sort descending by finalScore
  const sorted = [...results].sort((a, b) => b.finalScore - a.finalScore);

  let currentRank = 1;
  const ranked: MautAlternativeResult[] = [];

  for (let i = 0; i < sorted.length; i++) {
    if (i > 0) {
      const prev = sorted[i - 1];
      const curr = sorted[i];
      // Compare at high precision
      if (Math.abs(curr.finalScore - prev.finalScore) > 1e-9) {
        currentRank = i + 1;
      }
    }

    ranked.push({
      ...sorted[i],
      rank: currentRank,
    });
  }

  return ranked;
}
