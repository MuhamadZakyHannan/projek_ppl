import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { db } from "@/shared/lib/storage";
import { gradeSchema } from "@/shared/validation/schemas";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const courses = await db.getCourses(true);
  const mappings = await db.getSpecializationMappings();
  const specializations = await db.getSpecializations(true);
  const grades = await db.getStudentGrades(user.id);

  const gradeMap = new Map(grades.map((g) => [g.courseId, g.score]));

  const coursesWithGrades = courses.map((c) => {
    // Find which specializations this course belongs to
    const specIds = mappings
      .filter((m) => m.courseId === c.id)
      .map((m) => m.specializationId);
    const specNames = specializations
      .filter((s) => specIds.includes(s.id))
      .map((s) => `${s.code} (${s.name})`);

    return {
      courseId: c.id,
      code: c.code,
      name: c.name,
      score: gradeMap.get(c.id) ?? 0,
      isFilled: gradeMap.has(c.id),
      specializations: specNames,
    };
  });

  return NextResponse.json({ data: coursesWithGrades });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { grades } = body;

    if (!Array.isArray(grades)) {
      return NextResponse.json(
        { error: "Format data nilai tidak valid." },
        { status: 400 }
      );
    }

    for (const g of grades) {
      const parsed = gradeSchema.safeParse(g);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.errors[0].message },
          { status: 400 }
        );
      }
    }

    await db.saveStudentGrades(user.id, grades);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal menyimpan nilai." },
      { status: 500 }
    );
  }
}
