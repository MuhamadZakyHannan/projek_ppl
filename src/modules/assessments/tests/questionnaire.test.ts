import { describe, it, expect } from "vitest";
import {
  convertLikertToScore,
  calculateScoresFromQuestionnaire,
  QUESTIONNAIRE_QUESTIONS,
  QuestionnaireAnswers,
} from "../domain/questionnaire";
import { calculateMaut, normalizeBenefitValue } from "@/modules/maut/domain";

describe("Questionnaire Domain and Conversion", () => {
  it("should convert Likert scale 1-5 to score 0-100 accurately", () => {
    // Formula: ((avg - 1) / 4) * 100
    expect(convertLikertToScore(1)).toBe(0);
    expect(convertLikertToScore(5)).toBe(100);
    expect(convertLikertToScore(3)).toBe(50);
    expect(convertLikertToScore(4.2)).toBe(80);
    expect(convertLikertToScore(3.8)).toBe(70);
    expect(convertLikertToScore(4.4)).toBe(85);
    expect(convertLikertToScore(4.6)).toBe(90);
  });

  it("should throw an error for Likert ratings outside 1-5", () => {
    expect(() => convertLikertToScore(0.5)).toThrow("skala 1 sampai 5");
    expect(() => convertLikertToScore(5.5)).toThrow("skala 1 sampai 5");
    expect(() => convertLikertToScore(NaN)).toThrow();
  });

  it("should calculate separate C2 and C3 scores for each alternative", () => {
    // Construct sample 12 answers
    const answers: QuestionnaireAnswers = {
      q1: 4, // A1 int
      q2: 3, // A2 int
      q3: 5, // A3 int
      q4: 4, // A1 car
      q5: 5, // A2 car
      q6: 3, // A3 car
      q7: 5, // A1 int
      q8: 4, // A2 int
      q9: 4, // A3 int
      q10: 3, // A1 car
      q11: 4, // A2 car
      q12: 5, // A3 car
    };

    const scores = calculateScoresFromQuestionnaire(answers);

    // Verify all 3 alternatives have distinct records
    expect(scores.A1).toBeDefined();
    expect(scores.A2).toBeDefined();
    expect(scores.A3).toBeDefined();

    // Verify A1: interest (q1: 4, q7: 5 -> avg 4.5 -> score 87.5)
    // career (q4: 4, q10: 3 -> avg 3.5 -> score 62.5)
    expect(scores.A1.interestScore).toBe(87.5);
    expect(scores.A1.careerScore).toBe(62.5);

    // Verify A2: interest (q2: 3, q8: 4 -> avg 3.5 -> score 62.5)
    // career (q5: 5, q11: 4 -> avg 4.5 -> score 87.5)
    expect(scores.A2.interestScore).toBe(62.5);
    expect(scores.A2.careerScore).toBe(87.5);

    // Verify A3: interest (q3: 5, q9: 4 -> avg 4.5 -> score 87.5)
    // career (q6: 3, q12: 5 -> avg 4.0 -> score 75.0)
    expect(scores.A3.interestScore).toBe(87.5);
    expect(scores.A3.careerScore).toBe(75.0);

    // Ensure C2 and C3 are not shared across all alternatives
    expect(scores.A1.careerScore).not.toBe(scores.A2.careerScore);
  });

  it("should reject incomplete questionnaire if any of the 12 questions is missing", () => {
    const incompleteAnswers: QuestionnaireAnswers = {
      q1: 4,
      q2: 3,
      // q3 missing!
      q4: 4,
      q5: 5,
      q6: 3,
      q7: 5,
      q8: 4,
      q9: 4,
      q10: 3,
      q11: 4,
      q12: 5,
    };

    expect(() => calculateScoresFromQuestionnaire(incompleteAnswers)).toThrow(
      "Pertanyaan nomor 3 belum dijawab"
    );
  });

  it("should reject answers with invalid rating values outside 1-5", () => {
    const invalidAnswers: QuestionnaireAnswers = {
      q1: 6, // invalid!
      q2: 3,
      q3: 4,
      q4: 4,
      q5: 5,
      q6: 3,
      q7: 5,
      q8: 4,
      q9: 4,
      q10: 3,
      q11: 4,
      q12: 5,
    };

    expect(() => calculateScoresFromQuestionnaire(invalidAnswers)).toThrow(
      "tidak valid"
    );
  });

  it("should integrate with MAUT and match mandatory reference case", () => {
    // Reference case values:
    // A1: C1=75, C2=80, C3=70 -> Skor=0.200, Rank=3
    // A2: C1=80, C2=70, C3=90 -> Skor=0.367, Rank=2
    // A3: C1=90, C2=85, C3=75 -> Skor=0.850, Rank=1

    // Converted questionnaire scores matching 80, 70, 85, 75, 90:
    const c2_A1 = convertLikertToScore(4.2); // 80
    const c3_A1 = convertLikertToScore(3.8); // 70

    const c2_A2 = convertLikertToScore(3.8); // 70
    const c3_A2 = convertLikertToScore(4.6); // 90

    const c2_A3 = convertLikertToScore(4.4); // 85
    const c3_A3 = convertLikertToScore(4.0); // 75

    expect(c2_A1).toBe(80);
    expect(c3_A1).toBe(70);
    expect(c2_A2).toBe(70);
    expect(c3_A2).toBe(90);
    expect(c2_A3).toBe(85);
    expect(c3_A3).toBe(75);

    const mautInputs = [
      {
        specializationId: "spec-1",
        code: "A1",
        name: "E-Bisnis",
        academicScore: 75,
        interestScore: c2_A1,
        careerScore: c3_A1,
      },
      {
        specializationId: "spec-2",
        code: "A2",
        name: "Data Science",
        academicScore: 80,
        interestScore: c2_A2,
        careerScore: c3_A2,
      },
      {
        specializationId: "spec-3",
        code: "A3",
        name: "Perancangan Sistem",
        academicScore: 90,
        interestScore: c2_A3,
        careerScore: c3_A3,
      },
    ];

    const weights = {
      academic: 0.50,
      interest: 0.30,
      career: 0.20,
    };

    const result = calculateMaut(mautInputs, weights);

    const a1 = result.results.find((r) => r.code === "A1")!;
    const a2 = result.results.find((r) => r.code === "A2")!;
    const a3 = result.results.find((r) => r.code === "A3")!;

    expect(Math.abs(a3.finalScore - 0.850)).toBeLessThanOrEqual(0.001);
    expect(a3.rank).toBe(1);

    expect(Math.abs(a2.finalScore - 0.367)).toBeLessThanOrEqual(0.001);
    expect(a2.rank).toBe(2);

    expect(Math.abs(a1.finalScore - 0.200)).toBeLessThanOrEqual(0.001);
    expect(a1.rank).toBe(3);
  });
});
