export type SpecializationCode = "A1" | "A2" | "A3";
export type AssessmentDimension = "interest" | "career";

export interface QuestionnaireQuestion {
  id: string;
  order: number;
  statement: string;
  specializationCode: SpecializationCode;
  dimension: AssessmentDimension;
}

export interface LikertOption {
  value: number; // 1 to 5
  label: string;
  description?: string;
}

export const LIKERT_OPTIONS: LikertOption[] = [
  { value: 1, label: "Sangat Tidak Sesuai" },
  { value: 2, label: "Tidak Sesuai" },
  { value: 3, label: "Cukup Sesuai" },
  { value: 4, label: "Sesuai" },
  { value: 5, label: "Sangat Sesuai" },
];

/**
 * 12 neutral statements:
 * - 2 interest questions for A1 (E-Bisnis)
 * - 2 interest questions for A2 (Data Science)
 * - 2 interest questions for A3 (Perancangan Sistem)
 * - 2 career questions for A1 (E-Bisnis)
 * - 2 career questions for A2 (Data Science)
 * - 2 career questions for A3 (Perancangan Sistem)
 *
 * Interleaved and ordered neutrally without exposing the specialization target.
 */
export const QUESTIONNAIRE_QUESTIONS: QuestionnaireQuestion[] = [
  {
    id: "q1",
    order: 1,
    statement:
      "Saya tertarik memahami bagaimana layanan digital dapat memberi nilai bagi pengguna.",
    specializationCode: "A1",
    dimension: "interest",
  },
  {
    id: "q2",
    order: 2,
    statement:
      "Saya menikmati mengolah informasi untuk menemukan pola yang belum terlihat.",
    specializationCode: "A2",
    dimension: "interest",
  },
  {
    id: "q3",
    order: 3,
    statement:
      "Saya suka memetakan kebutuhan pengguna menjadi alur kerja yang jelas.",
    specializationCode: "A3",
    dimension: "interest",
  },
  {
    id: "q4",
    order: 4,
    statement:
      "Saya membayangkan diri mengembangkan produk atau strategi bisnis digital.",
    specializationCode: "A1",
    dimension: "career",
  },
  {
    id: "q5",
    order: 5,
    statement:
      "Saya tertarik bekerja dengan data untuk membantu pengambilan keputusan.",
    specializationCode: "A2",
    dimension: "career",
  },
  {
    id: "q6",
    order: 6,
    statement:
      "Saya ingin menerjemahkan kebutuhan organisasi menjadi rancangan sistem.",
    specializationCode: "A3",
    dimension: "career",
  },
  {
    id: "q7",
    order: 7,
    statement:
      "Saya tertarik merancang cara agar proses bisnis menjadi lebih efektif.",
    specializationCode: "A1",
    dimension: "interest",
  },
  {
    id: "q8",
    order: 8,
    statement:
      "Saya menikmati mencari pola, membandingkan angka, dan mengambil kesimpulan dari data.",
    specializationCode: "A2",
    dimension: "interest",
  },
  {
    id: "q9",
    order: 9,
    statement:
      "Saya senang menyusun struktur sistem dari masalah yang kompleks.",
    specializationCode: "A3",
    dimension: "interest",
  },
  {
    id: "q10",
    order: 10,
    statement:
      "Saya tertarik mengelola pertumbuhan layanan melalui kanal digital.",
    specializationCode: "A1",
    dimension: "career",
  },
  {
    id: "q11",
    order: 11,
    statement:
      "Saya nyaman menjelaskan hasil analisis melalui visualisasi dan laporan.",
    specializationCode: "A2",
    dimension: "career",
  },
  {
    id: "q12",
    order: 12,
    statement:
      "Saya tertarik menjadi penghubung antara pengguna, proses bisnis, dan tim teknis.",
    specializationCode: "A3",
    dimension: "career",
  },
];

/**
 * Converts average rating in Likert scale 1-5 to standard score 0-100:
 * Skor = ((rata_rata - 1) / 4) * 100
 */
export function convertLikertToScore(averageRating: number): number {
  if (averageRating < 1 || averageRating > 5 || Number.isNaN(averageRating)) {
    throw new Error(
      `Rata-rata jawaban (${averageRating}) harus berada dalam skala 1 sampai 5.`
    );
  }
  const raw = ((averageRating - 1) / 4) * 100;
  // Clean floating point rounding noise (e.g. 85.00000000000001 -> 85) while keeping full precision
  return Math.round(raw * 1e9) / 1e9;
}

export interface QuestionnaireAnswers {
  [questionId: string]: number; // 1 to 5
}

export interface ConvertedAlternativeScores {
  specializationCode: SpecializationCode;
  interestScore: number; // C2 (0..100)
  careerScore: number;   // C3 (0..100)
  interestAverage: number; // 1..5
  careerAverage: number;   // 1..5
}

/**
 * Validates and converts answers to separate C2 and C3 scores for each alternative.
 * Enforces that all 12 questions are answered and values are within 1..5.
 */
export function calculateScoresFromQuestionnaire(
  answers: QuestionnaireAnswers
): Record<SpecializationCode, ConvertedAlternativeScores> {
  // Validate completeness
  for (const q of QUESTIONNAIRE_QUESTIONS) {
    const val = answers[q.id];
    if (val === undefined || val === null) {
      throw new Error(`Pertanyaan nomor ${q.order} belum dijawab.`);
    }
    if (val < 1 || val > 5 || !Number.isInteger(val)) {
      throw new Error(
        `Jawaban untuk pertanyaan nomor ${q.order} tidak valid (harus skala 1 sampai 5).`
      );
    }
  }

  const codes: SpecializationCode[] = ["A1", "A2", "A3"];
  const result: Partial<Record<SpecializationCode, ConvertedAlternativeScores>> = {};

  for (const code of codes) {
    // Interest questions for this code
    const interestQuestions = QUESTIONNAIRE_QUESTIONS.filter(
      (q) => q.specializationCode === code && q.dimension === "interest"
    );
    const interestSum = interestQuestions.reduce(
      (sum, q) => sum + answers[q.id],
      0
    );
    const interestAverage = interestSum / interestQuestions.length;
    const interestScore = convertLikertToScore(interestAverage);

    // Career questions for this code
    const careerQuestions = QUESTIONNAIRE_QUESTIONS.filter(
      (q) => q.specializationCode === code && q.dimension === "career"
    );
    const careerSum = careerQuestions.reduce(
      (sum, q) => sum + answers[q.id],
      0
    );
    const careerAverage = careerSum / careerQuestions.length;
    const careerScore = convertLikertToScore(careerAverage);

    result[code] = {
      specializationCode: code,
      interestScore,
      careerScore,
      interestAverage,
      careerAverage,
    };
  }

  return result as Record<SpecializationCode, ConvertedAlternativeScores>;
}
