export type UserRole = "student" | "admin";

export interface UserProfile {
  id: string;
  name: string;
  nim?: string | null;
  email?: string | null;
  password?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

export interface Specialization {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
  createdAt?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  isActive: boolean;
}

export interface SpecializationCourseMapping {
  specializationId: string;
  courseId: string;
}

export interface StudentGrade {
  id: string;
  studentId: string;
  courseId: string;
  score: number;
  updatedAt: string;
}

export interface WeightConfiguration {
  id: string;
  academicWeight: number; // 0..1 (C1)
  interestWeight: number; // 0..1 (C2)
  careerWeight: number;   // 0..1 (C3)
  isActive: boolean;
  createdBy?: string | null;
  createdAt: string;
}

export interface AssessmentScore {
  id: string;
  studentId: string;
  specializationId: string;
  interestScore: number; // 0..100
  careerScore: number;   // 0..100
  updatedAt: string;
}

export interface QuestionnaireSnapshot {
  version: string;
  answers: { [questionId: string]: number };
  questions: {
    id: string;
    order: number;
    statement: string;
    specializationCode?: string;
    dimension?: string;
  }[];
  convertedScores?: {
    [code: string]: {
      interestScore: number;
      careerScore: number;
    };
  };
}

export interface RecommendationRun {
  id: string;
  studentId: string;
  weightConfigurationId: string;
  topSpecializationId: string;
  topScore: number;
  createdAt: string;
  studentName?: string;
  studentNim?: string;
  topSpecializationName?: string;
  topSpecializationCode?: string;
  questionnaireSnapshot?: QuestionnaireSnapshot;
}

export interface RecommendationDetail {
  id: string;
  recommendationRunId: string;
  specializationId: string;
  specializationCode?: string;
  specializationName?: string;
  academicScore: number;
  interestScore: number;
  careerScore: number;
  academicUtility: number;
  interestUtility: number;
  careerUtility: number;
  academicContribution: number;
  interestContribution: number;
  careerContribution: number;
  finalScore: number;
  rank: number;
}

export interface RecommendationFullView {
  run: RecommendationRun;
  weights: WeightConfiguration;
  details: RecommendationDetail[];
}
