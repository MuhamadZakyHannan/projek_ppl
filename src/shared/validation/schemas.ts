import { z } from "zod";

export const gradeSchema = z.object({
  courseId: z.string().min(1, "ID mata kuliah wajib diisi."),
  score: z
    .number({ invalid_type_error: "Nilai harus berupa angka." })
    .min(0, "Nilai minimal adalah 0.")
    .max(100, "Nilai maksimal adalah 100."),
});

export const assessmentScoreSchema = z.object({
  specializationId: z.string().min(1, "ID peminatan wajib diisi."),
  interestScore: z
    .number({ invalid_type_error: "Skor minat harus berupa angka." })
    .min(0, "Skor minimal 0.")
    .max(100, "Skor maksimal 100."),
  careerScore: z
    .number({ invalid_type_error: "Skor preferensi karier harus berupa angka." })
    .min(0, "Skor minimal 0.")
    .max(100, "Skor maksimal 100."),
});

export const weightConfigurationSchema = z
  .object({
    academicWeight: z
      .number({ invalid_type_error: "Bobot akademik harus berupa angka." })
      .min(0, "Bobot tidak boleh negatif.")
      .max(1, "Bobot tidak boleh melebihi 1.00."),
    interestWeight: z
      .number({ invalid_type_error: "Bobot minat harus berupa angka." })
      .min(0, "Bobot tidak boleh negatif.")
      .max(1, "Bobot tidak boleh melebihi 1.00."),
    careerWeight: z
      .number({ invalid_type_error: "Bobot karier harus berupa angka." })
      .min(0, "Bobot tidak boleh negatif.")
      .max(1, "Bobot tidak boleh melebihi 1.00."),
  })
  .refine(
    (data) => {
      const sum = data.academicWeight + data.interestWeight + data.careerWeight;
      return Math.abs(sum - 1.0) < 0.0001;
    },
    {
      message: "Total seluruh bobot kriteria harus tepat sama dengan 1.00 (100%).",
      path: ["academicWeight"],
    }
  );

export const specializationSchema = z.object({
  code: z.string().trim().min(1, "Kode alternatif wajib diisi."),
  name: z.string().trim().min(1, "Nama peminatan wajib diisi."),
});

export const courseSchema = z.object({
  code: z.string().trim().min(1, "Kode mata kuliah wajib diisi."),
  name: z.string().trim().min(1, "Nama mata kuliah wajib diisi."),
});

export const loginSchema = z.object({
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(6, "Password minimal 6 karakter."),
});
