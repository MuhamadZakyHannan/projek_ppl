import { db } from "@/shared/lib/storage";
import { academicService } from "@/modules/academic-data/application/academic-service";
import { calculateMaut, MautAlternativeInput } from "@/modules/maut/domain";
import { ValidationError } from "@/shared/errors";
import { RecommendationFullView, QuestionnaireSnapshot } from "@/shared/types";
import {
  calculateScoresFromQuestionnaire,
  QUESTIONNAIRE_QUESTIONS,
  SpecializationCode,
} from "@/modules/assessments/domain/questionnaire";

export const recommendationService = {
  /**
   * Executes the full MAUT recommendation workflow:
   * 1. If questionnaire answers provided, converts Likert scale (1-5) to scores (0-100) per alternative.
   * 2. Retrieves C1 (Academic) calculated separately per specialization from mapped courses.
   * 3. Retrieves C2 (Interest) and C3 (Career) per specialization.
   * 4. Invokes the pure MAUT domain calculator.
   * 5. Atomically persists run header, details, and questionnaire snapshot in one transaction.
   */
  async generateRecommendation(
    studentId: string,
    answers?: { [questionId: string]: number }
  ): Promise<RecommendationFullView> {
    const specializations = await db.getSpecializations(true);

    let questionnaireSnapshot: QuestionnaireSnapshot | undefined = undefined;

    // 1. Process questionnaire if provided or if saved in storage
    const activeAnswers =
      answers || (await db.getStudentQuestionnaire(studentId));

    if (activeAnswers) {
      const convertedScores = calculateScoresFromQuestionnaire(activeAnswers);

      // Save assessments for all specializations
      const assessmentPayload = specializations.map((spec) => {
        const code = spec.code as SpecializationCode;
        const conv = convertedScores[code] || {
          interestScore: 0,
          careerScore: 0,
        };
        return {
          specializationId: spec.id,
          interestScore: conv.interestScore,
          careerScore: conv.careerScore,
        };
      });

      await db.saveAssessmentScores(studentId, assessmentPayload);
      await db.saveStudentQuestionnaire(studentId, activeAnswers);

      questionnaireSnapshot = {
        version: "1.0",
        answers: activeAnswers,
        questions: QUESTIONNAIRE_QUESTIONS.map((q) => ({
          id: q.id,
          order: q.order,
          statement: q.statement,
          specializationCode: q.specializationCode,
          dimension: q.dimension,
        })),
        convertedScores: {
          A1: {
            interestScore: convertedScores.A1?.interestScore ?? 0,
            careerScore: convertedScores.A1?.careerScore ?? 0,
          },
          A2: {
            interestScore: convertedScores.A2?.interestScore ?? 0,
            careerScore: convertedScores.A2?.careerScore ?? 0,
          },
          A3: {
            interestScore: convertedScores.A3?.interestScore ?? 0,
            careerScore: convertedScores.A3?.careerScore ?? 0,
          },
        },
      };
    }

    // 2. Get active weight configuration
    const activeWeight = await db.getActiveWeightConfiguration();

    // 3. Compute academic scores (C1) for each specialization
    const academicScores =
      await academicService.calculateAcademicScoresForStudent(studentId);

    // 4. Get interest (C2) & career (C3) scores
    const assessments = await db.getAssessmentScores(studentId);
    const assessmentMap = new Map(
      assessments.map((a) => [a.specializationId, a])
    );

    // 5. Construct MAUT alternative inputs
    const mautInputs: MautAlternativeInput[] = [];

    for (const item of academicScores) {
      const assessment = assessmentMap.get(item.specializationId);
      if (!assessment) {
        throw new ValidationError(
          `Skor Minat dan Karier untuk peminatan ${item.specializationName} (${item.specializationCode}) belum lengkap.`
        );
      }

      mautInputs.push({
        specializationId: item.specializationId,
        code: item.specializationCode,
        name: item.specializationName,
        academicScore: item.averageScore,
        interestScore: assessment.interestScore,
        careerScore: assessment.careerScore,
      });
    }

    // 6. Execute pure domain calculation
    const mautWeights = {
      academic: activeWeight.academicWeight,
      interest: activeWeight.interestWeight,
      career: activeWeight.careerWeight,
    };

    const calcResult = calculateMaut(mautInputs, mautWeights);

    // 7. Atomically persist results including questionnaire snapshot
    const detailsToSave = calcResult.results.map((r) => ({
      specializationId: r.specializationId,
      academicScore: r.academicScore,
      interestScore: r.interestScore,
      careerScore: r.careerScore,
      academicUtility: r.academicUtility,
      interestUtility: r.interestUtility,
      careerUtility: r.careerUtility,
      academicContribution: r.academicContribution,
      interestContribution: r.interestContribution,
      careerContribution: r.careerContribution,
      finalScore: r.finalScore,
      rank: r.rank,
    }));

    const runId = await db.saveRecommendationResult(
      studentId,
      activeWeight.id,
      calcResult.topSpecialization.specializationId,
      calcResult.topSpecialization.finalScore,
      detailsToSave,
      questionnaireSnapshot
    );

    // 8. Retrieve persisted full view
    const fullView = await db.getRecommendationById(runId);
    if (!fullView) {
      throw new Error("Gagal mengambil data rekomendasi setelah disimpan.");
    }

    return fullView;
  },

  async getRecommendationById(runId: string): Promise<RecommendationFullView | null> {
    return db.getRecommendationById(runId);
  },

  async getStudentRecommendations(studentId: string) {
    return db.getRecommendationsByStudent(studentId);
  },

  async getAllRecommendations(page = 1, limit = 10, search?: string) {
    return db.getAllRecommendations(page, limit, search);
  },
};
