import { db } from "@/shared/lib/storage";
import { ValidationError } from "@/shared/errors";
import {
  specializationSchema,
  courseSchema,
  weightConfigurationSchema,
} from "@/shared/validation/schemas";

export const masterDataService = {
  // Specializations
  async listSpecializations(onlyActive = false) {
    return db.getSpecializations(onlyActive);
  },

  async createSpecialization(code: string, name: string) {
    const parsed = specializationSchema.safeParse({ code, name });
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors[0].message);
    }
    return db.addSpecialization(code, name);
  },

  async toggleSpecializationActive(id: string, isActive: boolean) {
    return db.updateSpecialization(id, { isActive });
  },

  // Courses
  async listCourses(onlyActive = false) {
    return db.getCourses(onlyActive);
  },

  async createCourse(code: string, name: string) {
    const parsed = courseSchema.safeParse({ code, name });
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors[0].message);
    }
    return db.addCourse(code, name);
  },

  async toggleCourseActive(id: string, isActive: boolean) {
    return db.updateCourse(id, { isActive });
  },

  // Mappings
  async getMappings() {
    return db.getSpecializationMappings();
  },

  async updateSpecializationCourses(specializationId: string, courseIds: string[]) {
    return db.setSpecializationMappings(specializationId, courseIds);
  },

  // Weights
  async getActiveWeight() {
    return db.getActiveWeightConfiguration();
  },

  async listWeightConfigurations() {
    return db.getAllWeightConfigurations();
  },

  async createWeightConfiguration(
    academic: number,
    interest: number,
    career: number,
    adminId: string
  ) {
    const parsed = weightConfigurationSchema.safeParse({
      academicWeight: academic,
      interestWeight: interest,
      careerWeight: career,
    });

    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors[0].message);
    }

    return db.createAndActivateWeightConfiguration(
      academic,
      interest,
      career,
      adminId
    );
  },
};
