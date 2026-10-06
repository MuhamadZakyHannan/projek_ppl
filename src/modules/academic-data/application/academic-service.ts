import { db } from "@/shared/lib/storage";
import { ValidationError } from "@/shared/errors";

export interface AlternativeAcademicScore {
  specializationId: string;
  specializationCode: string;
  specializationName: string;
  courseScores: { courseCode: string; courseName: string; score: number }[];
  averageScore: number;
}

export const academicService = {
  /**
   * Calculates C1 (Akademik Relevan) separately for each active specialization
   * based on courses mapped to that specialization.
   */
  async calculateAcademicScoresForStudent(
    studentId: string
  ): Promise<AlternativeAcademicScore[]> {
    const specializations = await db.getSpecializations(true);
    const mappings = await db.getSpecializationMappings();
    const courses = await db.getCourses(true);
    const grades = await db.getStudentGrades(studentId);

    const gradeMap = new Map<string, number>();
    for (const g of grades) {
      gradeMap.set(g.courseId, g.score);
    }

    const courseMap = new Map<string, (typeof courses)[0]>();
    for (const c of courses) {
      courseMap.set(c.id, c);
    }

    const results: AlternativeAcademicScore[] = [];

    for (const spec of specializations) {
      const specMappings = mappings.filter(
        (m) => m.specializationId === spec.id
      );

      if (specMappings.length === 0) {
        throw new ValidationError(
          `Peminatan ${spec.name} (${spec.code}) belum memiliki mata kuliah relevan yang terhubung.`
        );
      }

      const courseScores: {
        courseCode: string;
        courseName: string;
        score: number;
      }[] = [];
      let total = 0;

      for (const mapping of specMappings) {
        const course = courseMap.get(mapping.courseId);
        if (!course) continue;

        const score = gradeMap.get(mapping.courseId);
        if (score === undefined || Number.isNaN(score)) {
          throw new ValidationError(
            `Nilai untuk mata kuliah ${course.name} (${course.code}) belum lengkap.`
          );
        }

        courseScores.push({
          courseCode: course.code,
          courseName: course.name,
          score,
        });
        total += score;
      }

      if (courseScores.length === 0) {
        throw new ValidationError(
          `Tidak ada mata kuliah aktif untuk peminatan ${spec.name}.`
        );
      }

      const averageScore = total / courseScores.length;

      results.push({
        specializationId: spec.id,
        specializationCode: spec.code,
        specializationName: spec.name,
        courseScores,
        averageScore,
      });
    }

    return results;
  },
};
