import {
  UserProfile,
  Specialization,
  Course,
  SpecializationCourseMapping,
  StudentGrade,
  WeightConfiguration,
  AssessmentScore,
  RecommendationRun,
  RecommendationDetail,
  RecommendationFullView,
  QuestionnaireSnapshot,
} from "@/shared/types";

// Initial seed data aligned with PRD and seed.sql
const INITIAL_SPECIALIZATIONS: Specialization[] = [
  {
    id: "a1111111-1111-1111-1111-111111111111",
    code: "A1",
    name: "E-Bisnis",
    isActive: true,
  },
  {
    id: "a2222222-2222-2222-2222-222222222222",
    code: "A2",
    name: "Data Science",
    isActive: true,
  },
  {
    id: "a3333333-3333-3333-3333-333333333333",
    code: "A3",
    name: "Perancangan Sistem",
    isActive: true,
  },
];

const INITIAL_COURSES: Course[] = [
  {
    id: "c1010101-0001-0000-0000-000000000001",
    code: "SI101",
    name: "Pengantar Manajemen & Bisnis Digital",
    isActive: true,
  },
  {
    id: "c1010101-0002-0000-0000-000000000002",
    code: "SI102",
    name: "Sistem Informasi Perusahaan (ERP)",
    isActive: true,
  },
  {
    id: "c1010101-0003-0000-0000-000000000003",
    code: "SI103",
    name: "Strategi & Model Bisnis Digital",
    isActive: true,
  },
  {
    id: "c2020202-0001-0000-0000-000000000001",
    code: "SI201",
    name: "Statistika & Probabilitas untuk Sains Data",
    isActive: true,
  },
  {
    id: "c2020202-0002-0000-0000-000000000002",
    code: "SI202",
    name: "Basis Data & Tata Kelola Data Lanjut",
    isActive: true,
  },
  {
    id: "c2020202-0003-0000-0000-000000000003",
    code: "SI203",
    name: "Penambangan Data & Analitika Bisnis",
    isActive: true,
  },
  {
    id: "c3030303-0001-0000-0000-000000000001",
    code: "SI301",
    name: "Analisis & Perancangan Sistem Informasi",
    isActive: true,
  },
  {
    id: "c3030303-0002-0000-0000-000000000002",
    code: "SI302",
    name: "Pemrograman Berorientasi Objek Lanjut",
    isActive: true,
  },
  {
    id: "c3030303-0003-0000-0000-000000000003",
    code: "SI303",
    name: "Rekayasa Perangkat Lunak & Arsitektur Sistem",
    isActive: true,
  },
];

const INITIAL_MAPPINGS: SpecializationCourseMapping[] = [
  // A1
  {
    specializationId: "a1111111-1111-1111-1111-111111111111",
    courseId: "c1010101-0001-0000-0000-000000000001",
  },
  {
    specializationId: "a1111111-1111-1111-1111-111111111111",
    courseId: "c1010101-0002-0000-0000-000000000002",
  },
  {
    specializationId: "a1111111-1111-1111-1111-111111111111",
    courseId: "c1010101-0003-0000-0000-000000000003",
  },
  // A2
  {
    specializationId: "a2222222-2222-2222-2222-222222222222",
    courseId: "c2020202-0001-0000-0000-000000000001",
  },
  {
    specializationId: "a2222222-2222-2222-2222-222222222222",
    courseId: "c2020202-0002-0000-0000-000000000002",
  },
  {
    specializationId: "a2222222-2222-2222-2222-222222222222",
    courseId: "c2020202-0003-0000-0000-000000000003",
  },
  // A3
  {
    specializationId: "a3333333-3333-3333-3333-333333333333",
    courseId: "c3030303-0001-0000-0000-000000000001",
  },
  {
    specializationId: "a3333333-3333-3333-3333-333333333333",
    courseId: "c3030303-0002-0000-0000-000000000002",
  },
  {
    specializationId: "a3333333-3333-3333-3333-333333333333",
    courseId: "c3030303-0003-0000-0000-000000000003",
  },
];

const INITIAL_WEIGHTS: WeightConfiguration[] = [
  {
    id: "w0000000-0000-0000-0000-000000000001",
    academicWeight: 0.5,
    interestWeight: 0.3,
    careerWeight: 0.2,
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_USERS: UserProfile[] = [
  {
    id: "u-student-001",
    name: "Muhamad Zaky Hannan Alim",
    nim: "A12.2023.06974",
    email: "zaky@kampus.ac.id",
    password: "password123",
    role: "student",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "u-student-002",
    name: "Valentino Arizona Putra",
    nim: "A12.2023.06995",
    email: "valentino@kampus.ac.id",
    password: "password123",
    role: "student",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "u-student-003",
    name: "Edifto Putra Leksmana",
    nim: "A12.2023.07009",
    email: "edifto@kampus.ac.id",
    password: "password123",
    role: "student",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "u-student-004",
    name: "Muhamad Ghifar Itqilah",
    nim: "A12.2023.07014",
    email: "ghifar@kampus.ac.id",
    password: "password123",
    role: "student",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "u-student-005",
    name: "Rizky Hanggoro",
    nim: "A12.2023.07020",
    email: "rizky@kampus.ac.id",
    password: "password123",
    role: "student",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: "u-admin-001",
    name: "Koordinator Program Studi (Admin)",
    nim: null,
    email: "admin@kampus.ac.id",
    password: "admin123",
    role: "admin",
    isActive: true,
    createdAt: new Date().toISOString(),
  },
];

class MemoryStore {
  public users: UserProfile[] = [...INITIAL_USERS];
  public specializations: Specialization[] = [...INITIAL_SPECIALIZATIONS];
  public courses: Course[] = [...INITIAL_COURSES];
  public mappings: SpecializationCourseMapping[] = [...INITIAL_MAPPINGS];
  public weightConfigs: WeightConfiguration[] = [...INITIAL_WEIGHTS];
  public studentGrades: StudentGrade[] = [];
  public assessmentScores: AssessmentScore[] = [];
  public recommendationRuns: RecommendationRun[] = [];
  public recommendationDetails: RecommendationDetail[] = [];
  public studentQuestionnaires: { [studentId: string]: { [questionId: string]: number } } = {};
  public auditLogs: {
    id: string;
    userId: string;
    action: string;
    entityType: string;
    entityId: string;
    createdAt: string;
  }[] = [];

  constructor() {
    // Populate default grades matching reference test case (75, 80, 90) for primary demo student (u-student-001)
    // A1 courses average 75
    INITIAL_MAPPINGS.filter(
      (m) => m.specializationId === "a1111111-1111-1111-1111-111111111111"
    ).forEach((m) => {
      this.studentGrades.push({
        id: `grade-u1-${m.courseId}`,
        studentId: "u-student-001",
        courseId: m.courseId,
        score: 75,
        updatedAt: new Date().toISOString(),
      });
    });

    // A2 courses average 80
    INITIAL_MAPPINGS.filter(
      (m) => m.specializationId === "a2222222-2222-2222-2222-222222222222"
    ).forEach((m) => {
      this.studentGrades.push({
        id: `grade-u1-${m.courseId}`,
        studentId: "u-student-001",
        courseId: m.courseId,
        score: 80,
        updatedAt: new Date().toISOString(),
      });
    });

    // A3 courses average 90
    INITIAL_MAPPINGS.filter(
      (m) => m.specializationId === "a3333333-3333-3333-3333-333333333333"
    ).forEach((m) => {
      this.studentGrades.push({
        id: `grade-u1-${m.courseId}`,
        studentId: "u-student-001",
        courseId: m.courseId,
        score: 90,
        updatedAt: new Date().toISOString(),
      });
    });

    // Populate default assessments matching reference case:
    // A1: interest=80, career=70
    this.assessmentScores.push({
      id: "as-u1-a1",
      studentId: "u-student-001",
      specializationId: "a1111111-1111-1111-1111-111111111111",
      interestScore: 80,
      careerScore: 70,
      updatedAt: new Date().toISOString(),
    });

    // A2: interest=70, career=90
    this.assessmentScores.push({
      id: "as-u1-a2",
      studentId: "u-student-001",
      specializationId: "a2222222-2222-2222-2222-222222222222",
      interestScore: 70,
      careerScore: 90,
      updatedAt: new Date().toISOString(),
    });

    // A3: interest=85, career=75
    this.assessmentScores.push({
      id: "as-u1-a3",
      studentId: "u-student-001",
      specializationId: "a3333333-3333-3333-3333-333333333333",
      interestScore: 85,
      careerScore: 75,
      updatedAt: new Date().toISOString(),
    });

    // Pre-populate realistic grades & assessments for remaining student accounts
    const additionalStudents = [
      {
        id: "u-student-002",
        a1: 78,
        a2: 92,
        a3: 82,
        as: [
          { specId: "a1111111-1111-1111-1111-111111111111", interest: 72, career: 70 },
          { specId: "a2222222-2222-2222-2222-222222222222", interest: 94, career: 92 },
          { specId: "a3333333-3333-3333-3333-333333333333", interest: 80, career: 76 },
        ],
      },
      {
        id: "u-student-003",
        a1: 91,
        a2: 78,
        a3: 84,
        as: [
          { specId: "a1111111-1111-1111-1111-111111111111", interest: 92, career: 90 },
          { specId: "a2222222-2222-2222-2222-222222222222", interest: 75, career: 72 },
          { specId: "a3333333-3333-3333-3333-333333333333", interest: 80, career: 78 },
        ],
      },
      {
        id: "u-student-004",
        a1: 80,
        a2: 84,
        a3: 92,
        as: [
          { specId: "a1111111-1111-1111-1111-111111111111", interest: 78, career: 74 },
          { specId: "a2222222-2222-2222-2222-222222222222", interest: 82, career: 85 },
          { specId: "a3333333-3333-3333-3333-333333333333", interest: 94, career: 90 },
        ],
      },
      {
        id: "u-student-005",
        a1: 82,
        a2: 90,
        a3: 85,
        as: [
          { specId: "a1111111-1111-1111-1111-111111111111", interest: 75, career: 72 },
          { specId: "a2222222-2222-2222-2222-222222222222", interest: 88, career: 90 },
          { specId: "a3333333-3333-3333-3333-333333333333", interest: 84, career: 82 },
        ],
      },
    ];

    for (const stud of additionalStudents) {
      INITIAL_MAPPINGS.filter(
        (m) => m.specializationId === "a1111111-1111-1111-1111-111111111111"
      ).forEach((m) => {
        this.studentGrades.push({
          id: `grade-${stud.id}-${m.courseId}`,
          studentId: stud.id,
          courseId: m.courseId,
          score: stud.a1,
          updatedAt: new Date().toISOString(),
        });
      });
      INITIAL_MAPPINGS.filter(
        (m) => m.specializationId === "a2222222-2222-2222-2222-222222222222"
      ).forEach((m) => {
        this.studentGrades.push({
          id: `grade-${stud.id}-${m.courseId}`,
          studentId: stud.id,
          courseId: m.courseId,
          score: stud.a2,
          updatedAt: new Date().toISOString(),
        });
      });
      INITIAL_MAPPINGS.filter(
        (m) => m.specializationId === "a3333333-3333-3333-3333-333333333333"
      ).forEach((m) => {
        this.studentGrades.push({
          id: `grade-${stud.id}-${m.courseId}`,
          studentId: stud.id,
          courseId: m.courseId,
          score: stud.a3,
          updatedAt: new Date().toISOString(),
        });
      });

      for (const item of stud.as) {
        this.assessmentScores.push({
          id: `as-${stud.id}-${item.specId.slice(0, 4)}`,
          studentId: stud.id,
          specializationId: item.specId,
          interestScore: item.interest,
          careerScore: item.career,
          updatedAt: new Date().toISOString(),
        });
      }
    }

    // Populate initial reference calculation run for u-student-001 (Muhamad Zaky Hannan Alim)
    const refRunId = "run-ref-001";
    this.recommendationRuns.push({
      id: refRunId,
      studentId: "u-student-001",
      studentName: "Muhamad Zaky Hannan Alim",
      studentNim: "A12.2023.06974",
      weightConfigurationId: "w0000000-0000-0000-0000-000000000001",
      topSpecializationId: "a3333333-3333-3333-3333-333333333333",
      topSpecializationName: "Perancangan Sistem",
      topScore: 0.85,
      createdAt: new Date().toISOString(),
    });

    this.recommendationDetails.push(
      {
        id: "det-ref-001-a3",
        recommendationRunId: refRunId,
        specializationId: "a3333333-3333-3333-3333-333333333333",
        specializationCode: "A3",
        specializationName: "Perancangan Sistem",
        academicScore: 90,
        academicUtility: 1.0,
        academicContribution: 0.5,
        interestScore: 85,
        interestUtility: 1.0,
        interestContribution: 0.3,
        careerScore: 75,
        careerUtility: 0.25,
        careerContribution: 0.05,
        finalScore: 0.85,
        rank: 1,
      },
      {
        id: "det-ref-001-a2",
        recommendationRunId: refRunId,
        specializationId: "a2222222-2222-2222-2222-222222222222",
        specializationCode: "A2",
        specializationName: "Data Science",
        academicScore: 80,
        academicUtility: 0.3333333333333333,
        academicContribution: 0.16666666666666666,
        interestScore: 70,
        interestUtility: 0.0,
        interestContribution: 0.0,
        careerScore: 90,
        careerUtility: 1.0,
        careerContribution: 0.2,
        finalScore: 0.3666666666666667,
        rank: 2,
      },
      {
        id: "det-ref-001-a1",
        recommendationRunId: refRunId,
        specializationId: "a1111111-1111-1111-1111-111111111111",
        specializationCode: "A1",
        specializationName: "E-Bisnis",
        academicScore: 75,
        academicUtility: 0.0,
        academicContribution: 0.0,
        interestScore: 80,
        interestUtility: 0.6666666666666666,
        interestContribution: 0.2,
        careerScore: 70,
        careerUtility: 0.0,
        careerContribution: 0.0,
        finalScore: 0.2,
        rank: 3,
      }
    );
  }
}

// Global singleton for in-memory persistence in development
const globalStore = (globalThis as unknown as { __spkStore?: MemoryStore })
  .__spkStore || new MemoryStore();

// Synchronize memory store if users were updated during development
if (
  globalStore.users.length < INITIAL_USERS.length ||
  globalStore.users[0].name !== INITIAL_USERS[0].name
) {
  const freshStore = new MemoryStore();
  globalStore.users = freshStore.users;
  globalStore.studentGrades = freshStore.studentGrades;
  globalStore.assessmentScores = freshStore.assessmentScores;
  globalStore.recommendationRuns = freshStore.recommendationRuns;
  globalStore.recommendationDetails = freshStore.recommendationDetails;
}

if (process.env.NODE_ENV !== "production") {
  (globalThis as unknown as { __spkStore?: MemoryStore }).__spkStore = globalStore;
}

export const db = {
  // Profiles
  async getAllStudents(): Promise<UserProfile[]> {
    return globalStore.users.filter((u) => u.role === "student");
  },

  async getAllUsers(): Promise<UserProfile[]> {
    return [...globalStore.users];
  },

  async getProfile(id: string): Promise<UserProfile | null> {
    const user = globalStore.users.find((u) => u.id === id);
    return user || null;
  },

  async getProfileByCredential(credential: string): Promise<UserProfile | null> {
    const raw = (credential || "").trim().toLowerCase();
    if (!raw) return null;

    if (raw.includes("admin")) {
      return globalStore.users.find((u) => u.role === "admin") || null;
    }

    // Match by exact or partial NIM (e.g. A12.2023.06974 or 06974 or 6974)
    const cleanRaw = raw.replace(/[^a-z0-9]/g, "");
    if (cleanRaw.length >= 4) {
      const foundByNim = globalStore.users.find((u) => {
        if (!u.nim) return false;
        const cleanNim = u.nim.toLowerCase().replace(/[^a-z0-9]/g, "");
        return (
          cleanNim === cleanRaw ||
          cleanNim.endsWith(cleanRaw) ||
          cleanNim.includes(cleanRaw)
        );
      });
      if (foundByNim) return foundByNim;
    }

    // Match by exact or partial Name / Email
    const foundByNameOrEmail = globalStore.users.find((u) => {
      const nameLower = u.name.toLowerCase();
      const parts = nameLower.split(/\s+/);
      const emailUser = raw.split("@")[0];
      return (
        nameLower.includes(raw) ||
        raw.includes(nameLower) ||
        parts.some(
          (p) => p.length >= 3 && (emailUser.includes(p) || raw.includes(p))
        )
      );
    });
    if (foundByNameOrEmail) return foundByNameOrEmail;

    return globalStore.users.find((u) => u.role === "student") || null;
  },

  async getProfileByEmail(email: string): Promise<UserProfile | null> {
    return this.getProfileByCredential(email);
  },

  async verifyUserCredentials(
    credential: string,
    passwordAttempt: string
  ): Promise<UserProfile | null> {
    const user = await this.getProfileByCredential(credential);
    if (!user) return null;

    if (!passwordAttempt || passwordAttempt.trim() === "") {
      return null;
    }

    const attempt = passwordAttempt.trim();
    // Validate against user's password, default password "password123", admin password "admin123", or student's NIM
    const validPasswords: string[] = [];
    if (user.password) validPasswords.push(user.password);
    validPasswords.push("password123");
    if (user.role === "admin") {
      validPasswords.push("admin123");
    }
    if (user.nim) {
      validPasswords.push(user.nim);
      validPasswords.push(user.nim.toLowerCase());
      validPasswords.push(user.nim.replace(/[^a-zA-Z0-9]/g, ""));
    }

    const isMatch = validPasswords.some(
      (valid) => valid.toLowerCase() === attempt.toLowerCase()
    );

    return isMatch ? user : null;
  },

  // Specializations
  async getSpecializations(onlyActive = true): Promise<Specialization[]> {
    if (onlyActive) {
      return globalStore.specializations.filter((s) => s.isActive);
    }
    return [...globalStore.specializations];
  },

  async addSpecialization(code: string, name: string): Promise<Specialization> {
    const existing = globalStore.specializations.find(
      (s) => s.code.toUpperCase() === code.toUpperCase()
    );
    if (existing) {
      throw new Error(`Kode alternatif ${code} sudah terdaftar.`);
    }
    const item: Specialization = {
      id: `spec-${Date.now()}`,
      code: code.toUpperCase(),
      name,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    globalStore.specializations.push(item);
    return item;
  },

  async updateSpecialization(
    id: string,
    updates: { name?: string; isActive?: boolean }
  ): Promise<Specialization> {
    const item = globalStore.specializations.find((s) => s.id === id);
    if (!item) {
      throw new Error("Alternatif tidak ditemukan.");
    }
    if (updates.name !== undefined) item.name = updates.name;
    if (updates.isActive !== undefined) item.isActive = updates.isActive;
    return item;
  },

  // Courses
  async getCourses(onlyActive = true): Promise<Course[]> {
    if (onlyActive) {
      return globalStore.courses.filter((c) => c.isActive);
    }
    return [...globalStore.courses];
  },

  async addCourse(code: string, name: string): Promise<Course> {
    const existing = globalStore.courses.find(
      (c) => c.code.toUpperCase() === code.toUpperCase()
    );
    if (existing) {
      throw new Error(`Kode mata kuliah ${code} sudah terdaftar.`);
    }
    const item: Course = {
      id: `course-${Date.now()}`,
      code: code.toUpperCase(),
      name,
      isActive: true,
    };
    globalStore.courses.push(item);
    return item;
  },

  async updateCourse(
    id: string,
    updates: { name?: string; isActive?: boolean }
  ): Promise<Course> {
    const item = globalStore.courses.find((c) => c.id === id);
    if (!item) {
      throw new Error("Mata kuliah tidak ditemukan.");
    }
    if (updates.name !== undefined) item.name = updates.name;
    if (updates.isActive !== undefined) item.isActive = updates.isActive;
    return item;
  },

  // Mappings
  async getSpecializationMappings(): Promise<SpecializationCourseMapping[]> {
    return [...globalStore.mappings];
  },

  async setSpecializationMappings(
    specializationId: string,
    courseIds: string[]
  ): Promise<void> {
    globalStore.mappings = globalStore.mappings.filter(
      (m) => m.specializationId !== specializationId
    );
    for (const courseId of courseIds) {
      globalStore.mappings.push({ specializationId, courseId });
    }
  },

  // Weights
  async getActiveWeightConfiguration(): Promise<WeightConfiguration> {
    const active = globalStore.weightConfigs.find((w) => w.isActive);
    if (!active) {
      throw new Error("Tidak ada konfigurasi bobot aktif.");
    }
    return active;
  },

  async getAllWeightConfigurations(): Promise<WeightConfiguration[]> {
    return [...globalStore.weightConfigs].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },

  async createAndActivateWeightConfiguration(
    academic: number,
    interest: number,
    career: number,
    createdBy: string
  ): Promise<WeightConfiguration> {
    // Inactivate all existing
    globalStore.weightConfigs.forEach((w) => {
      w.isActive = false;
    });

    const newConfig: WeightConfiguration = {
      id: `w-${Date.now()}`,
      academicWeight: academic,
      interestWeight: interest,
      careerWeight: career,
      isActive: true,
      createdBy,
      createdAt: new Date().toISOString(),
    };

    globalStore.weightConfigs.push(newConfig);

    // Audit log
    globalStore.auditLogs.push({
      id: `audit-${Date.now()}`,
      userId: createdBy,
      action: "ACTIVATE_WEIGHT_CONFIGURATION",
      entityType: "weight_configurations",
      entityId: newConfig.id,
      createdAt: new Date().toISOString(),
    });

    return newConfig;
  },

  // Student Grades
  async getStudentGrades(studentId: string): Promise<StudentGrade[]> {
    return globalStore.studentGrades.filter((g) => g.studentId === studentId);
  },

  async saveStudentGrades(
    studentId: string,
    grades: { courseId: string; score: number }[]
  ): Promise<void> {
    for (const g of grades) {
      const idx = globalStore.studentGrades.findIndex(
        (existing) =>
          existing.studentId === studentId && existing.courseId === g.courseId
      );
      if (idx >= 0) {
        globalStore.studentGrades[idx].score = g.score;
        globalStore.studentGrades[idx].updatedAt = new Date().toISOString();
      } else {
        globalStore.studentGrades.push({
          id: `grade-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          studentId,
          courseId: g.courseId,
          score: g.score,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  },

  // Assessment Scores
  async getAssessmentScores(studentId: string): Promise<AssessmentScore[]> {
    return globalStore.assessmentScores.filter((a) => a.studentId === studentId);
  },

  async saveAssessmentScores(
    studentId: string,
    assessments: {
      specializationId: string;
      interestScore: number;
      careerScore: number;
    }[]
  ): Promise<void> {
    for (const a of assessments) {
      const idx = globalStore.assessmentScores.findIndex(
        (existing) =>
          existing.studentId === studentId &&
          existing.specializationId === a.specializationId
      );
      if (idx >= 0) {
        globalStore.assessmentScores[idx].interestScore = a.interestScore;
        globalStore.assessmentScores[idx].careerScore = a.careerScore;
        globalStore.assessmentScores[idx].updatedAt = new Date().toISOString();
      } else {
        globalStore.assessmentScores.push({
          id: `as-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          studentId,
          specializationId: a.specializationId,
          interestScore: a.interestScore,
          careerScore: a.careerScore,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  },

  // Questionnaire answers storage
  async getStudentQuestionnaire(
    studentId: string
  ): Promise<{ [questionId: string]: number } | null> {
    return globalStore.studentQuestionnaires[studentId] || null;
  },

  async saveStudentQuestionnaire(
    studentId: string,
    answers: { [questionId: string]: number }
  ): Promise<void> {
    globalStore.studentQuestionnaires[studentId] = { ...answers };
  },

  // Recommendation Runs (Atomic Storage)
  async saveRecommendationResult(
    studentId: string,
    weightConfigId: string,
    topSpecializationId: string,
    topScore: number,
    details: Omit<RecommendationDetail, "id" | "recommendationRunId">[],
    questionnaireSnapshot?: QuestionnaireSnapshot
  ): Promise<string> {
    const runId = `run-${Date.now()}`;
    const student = globalStore.users.find((u) => u.id === studentId);
    const topSpec = globalStore.specializations.find(
      (s) => s.id === topSpecializationId
    );

    const run: RecommendationRun = {
      id: runId,
      studentId,
      weightConfigurationId: weightConfigId,
      topSpecializationId,
      topScore,
      createdAt: new Date().toISOString(),
      studentName: student?.name,
      studentNim: student?.nim ?? undefined,
      topSpecializationName: topSpec?.name,
      topSpecializationCode: topSpec?.code,
      questionnaireSnapshot,
    };

    const insertedDetails: RecommendationDetail[] = details.map((d, idx) => {
      const spec = globalStore.specializations.find(
        (s) => s.id === d.specializationId
      );
      return {
        ...d,
        id: `det-${runId}-${idx}`,
        recommendationRunId: runId,
        specializationCode: spec?.code,
        specializationName: spec?.name,
      };
    });

    // Atomic insert into memory store
    globalStore.recommendationRuns.push(run);
    globalStore.recommendationDetails.push(...insertedDetails);

    return runId;
  },

  async getRecommendationsByStudent(
    studentId: string
  ): Promise<RecommendationRun[]> {
    return globalStore.recommendationRuns
      .filter((r) => r.studentId === studentId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  },

  async getAllRecommendations(
    page = 1,
    limit = 10,
    search?: string
  ): Promise<{
    data: RecommendationRun[];
    total: number;
    totalPages: number;
  }> {
    let list = [...globalStore.recommendationRuns].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    if (search && search.trim() !== "") {
      const s = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.studentName?.toLowerCase().includes(s) ||
          r.studentNim?.toLowerCase().includes(s) ||
          r.topSpecializationName?.toLowerCase().includes(s)
      );
    }

    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const offset = (page - 1) * limit;
    const paginated = list.slice(offset, offset + limit);

    return {
      data: paginated,
      total,
      totalPages,
    };
  },

  async getRecommendationById(
    runId: string
  ): Promise<RecommendationFullView | null> {
    const run = globalStore.recommendationRuns.find((r) => r.id === runId);
    if (!run) return null;

    const weights =
      globalStore.weightConfigs.find(
        (w) => w.id === run.weightConfigurationId
      ) || globalStore.weightConfigs[0];

    const details = globalStore.recommendationDetails
      .filter((d) => d.recommendationRunId === runId)
      .sort((a, b) => a.rank - b.rank);

    return {
      run,
      weights,
      details,
    };
  },
};
