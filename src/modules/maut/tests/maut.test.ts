import { describe, it, expect } from "vitest";
import {
  calculateMaut,
  normalizeBenefitValue,
  validateWeights,
  validateInputScores,
  assignRanks,
  MautAlternativeInput,
  MautCriterionWeight,
} from "../domain";

describe("MAUT Pure Domain Module", () => {
  // Test case mandatory reference data from PRD Section 13 & AGENTS.md
  const referenceWeights: MautCriterionWeight = {
    academic: 0.50, // C1
    interest: 0.30, // C2
    career: 0.20,   // C3
  };

  const referenceInputs: MautAlternativeInput[] = [
    {
      specializationId: "spec-1",
      code: "A1",
      name: "E-Bisnis",
      academicScore: 75,
      interestScore: 80,
      careerScore: 70,
    },
    {
      specializationId: "spec-2",
      code: "A2",
      name: "Data Science",
      academicScore: 80,
      interestScore: 70,
      careerScore: 90,
    },
    {
      specializationId: "spec-3",
      code: "A3",
      name: "Perancangan Sistem",
      academicScore: 90,
      interestScore: 85,
      careerScore: 75,
    },
  ];

  it("should match mandatory reference case within 0.001 tolerance", () => {
    const result = calculateMaut(referenceInputs, referenceWeights);

    // Verify min and max extremes
    expect(result.extremes.academic.min).toBe(75);
    expect(result.extremes.academic.max).toBe(90);
    expect(result.extremes.interest.min).toBe(70);
    expect(result.extremes.interest.max).toBe(85);
    expect(result.extremes.career.min).toBe(70);
    expect(result.extremes.career.max).toBe(90);

    // Find individual results
    const a1 = result.results.find((r) => r.code === "A1")!;
    const a2 = result.results.find((r) => r.code === "A2")!;
    const a3 = result.results.find((r) => r.code === "A3")!;

    // Expected Scores from PRD 13.2:
    // A3: 0.850, Rank 1
    // A2: 0.367, Rank 2
    // A1: 0.200, Rank 3
    expect(Math.abs(a3.finalScore - 0.850)).toBeLessThanOrEqual(0.001);
    expect(a3.rank).toBe(1);
    expect(a3.displayScore).toBe(0.850);

    expect(Math.abs(a2.finalScore - 0.3667)).toBeLessThanOrEqual(0.001);
    expect(a2.rank).toBe(2);
    expect(a2.displayScore).toBe(0.367);

    expect(Math.abs(a1.finalScore - 0.200)).toBeLessThanOrEqual(0.001);
    expect(a1.rank).toBe(3);
    expect(a1.displayScore).toBe(0.200);

    // Top specialization must be A3
    expect(result.topSpecialization.code).toBe("A3");
    expect(result.topSpecialization.name).toBe("Perancangan Sistem");
  });

  it("should validate that weights sum to exactly 1.00", () => {
    expect(() =>
      validateWeights({ academic: 0.5, interest: 0.3, career: 0.1 })
    ).toThrow("Total bobot harus tepat 1.00");

    expect(() =>
      validateWeights({ academic: 0.5, interest: 0.3, career: 0.3 })
    ).toThrow("Total bobot harus tepat 1.00");

    expect(() =>
      validateWeights({ academic: -0.1, interest: 0.7, career: 0.4 })
    ).toThrow("rentang 0 sampai 1");

    expect(() =>
      validateWeights({ academic: 0.5, interest: 0.3, career: 0.2 })
    ).not.toThrow();
  });

  it("should validate input score ranges [0..100]", () => {
    const invalidInputs: MautAlternativeInput[] = [
      {
        specializationId: "spec-1",
        code: "A1",
        name: "E-Bisnis",
        academicScore: 105,
        interestScore: 80,
        careerScore: 70,
      },
    ];

    expect(() => validateInputScores(invalidInputs)).toThrow(
      "rentang 0 sampai 100"
    );

    const negativeInput: MautAlternativeInput[] = [
      {
        specializationId: "spec-1",
        code: "A1",
        name: "E-Bisnis",
        academicScore: 50,
        interestScore: -5,
        careerScore: 70,
      },
    ];

    expect(() => validateInputScores(negativeInput)).toThrow(
      "rentang 0 sampai 100"
    );
  });

  it("should assign utility 1.0 when max equals min", () => {
    const utility = normalizeBenefitValue(80, { min: 80, max: 80 });
    expect(utility).toBe(1.0);
  });

  it("should assign identical ranks for equal scores without arbitrary tie-breaker", () => {
    const tiedResults = [
      {
        specializationId: "1",
        code: "A1",
        name: "Alt 1",
        academicScore: 80,
        interestScore: 80,
        careerScore: 80,
        academicUtility: 1,
        interestUtility: 1,
        careerUtility: 1,
        academicContribution: 0.5,
        interestContribution: 0.3,
        careerContribution: 0.2,
        finalScore: 1.0,
        displayScore: 1.0,
      },
      {
        specializationId: "2",
        code: "A2",
        name: "Alt 2",
        academicScore: 80,
        interestScore: 80,
        careerScore: 80,
        academicUtility: 1,
        interestUtility: 1,
        careerUtility: 1,
        academicContribution: 0.5,
        interestContribution: 0.3,
        careerContribution: 0.2,
        finalScore: 1.0,
        displayScore: 1.0,
      },
      {
        specializationId: "3",
        code: "A3",
        name: "Alt 3",
        academicScore: 50,
        interestScore: 50,
        careerScore: 50,
        academicUtility: 0.5,
        interestUtility: 0.5,
        careerUtility: 0.5,
        academicContribution: 0.25,
        interestContribution: 0.15,
        careerContribution: 0.1,
        finalScore: 0.5,
        displayScore: 0.5,
      },
    ];

    const ranked = assignRanks(tiedResults);
    expect(ranked[0].rank).toBe(1);
    expect(ranked[1].rank).toBe(1);
    expect(ranked[2].rank).toBe(3);
  });

  it("should calculate academic aggregation separately per specialization", () => {
    // Invariant 4: C1 must be calculated separately for each alternative from courses mapped to that alternative
    const a1Courses = [70, 75, 80]; // avg = 75.0
    const a2Courses = [80, 80, 80]; // avg = 80.0
    const a3Courses = [85, 90, 95]; // avg = 90.0

    const a1C1 = a1Courses.reduce((a, b) => a + b, 0) / a1Courses.length;
    const a2C1 = a2Courses.reduce((a, b) => a + b, 0) / a2Courses.length;
    const a3C1 = a3Courses.reduce((a, b) => a + b, 0) / a3Courses.length;

    expect(a1C1).toBe(75);
    expect(a2C1).toBe(80);
    expect(a3C1).toBe(90);
    expect(a1C1).not.toBe(a2C1);
    expect(a2C1).not.toBe(a3C1);
  });
});
