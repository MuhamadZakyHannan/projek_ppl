import { db } from "@/shared/lib/storage";
import { ValidationError } from "@/shared/errors";
import { assessmentScoreSchema } from "@/shared/validation/schemas";

export const assessmentService = {
  async getStudentAssessments(studentId: string) {
    const specializations = await db.getSpecializations(true);
    const saved = await db.getAssessmentScores(studentId);

    const savedMap = new Map(saved.map((s) => [s.specializationId, s]));

    return specializations.map((spec) => {
      const existing = savedMap.get(spec.id);
      return {
        specializationId: spec.id,
        code: spec.code,
        name: spec.name,
        interestScore: existing ? existing.interestScore : 0,
        careerScore: existing ? existing.careerScore : 0,
        isFilled: !!existing,
      };
    });
  },

  async saveStudentAssessments(
    studentId: string,
    inputs: {
      specializationId: string;
      interestScore: number;
      careerScore: number;
    }[]
  ) {
    for (const item of inputs) {
      const parsed = assessmentScoreSchema.safeParse(item);
      if (!parsed.success) {
        throw new ValidationError(
          parsed.error.errors.map((e) => e.message).join(", ")
        );
      }
    }

    await db.saveAssessmentScores(studentId, inputs);
  },
};
