import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { masterDataService } from "@/modules/master-data/application/master-data-service";
import { db } from "@/shared/lib/storage";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  const specializations = await db.getSpecializations(false);
  const courses = await db.getCourses(false);
  const mappings = await masterDataService.getMappings();

  return NextResponse.json({
    specializations,
    courses,
    mappings,
  });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  try {
    const { specializationId, courseIds } = await req.json();
    if (!specializationId || !Array.isArray(courseIds)) {
      return NextResponse.json(
        { error: "Parameter pemetaan tidak valid." },
        { status: 400 }
      );
    }
    await masterDataService.updateSpecializationCourses(specializationId, courseIds);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal memperbarui pemetaan mata kuliah." },
      { status: 400 }
    );
  }
}
