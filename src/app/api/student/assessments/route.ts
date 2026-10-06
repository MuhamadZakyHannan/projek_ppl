import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { assessmentService } from "@/modules/assessments/application/assessment-service";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await assessmentService.getStudentAssessments(user.id);
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { assessments } = body;

    if (!Array.isArray(assessments)) {
      return NextResponse.json(
        { error: "Format data asesmen tidak valid." },
        { status: 400 }
      );
    }

    await assessmentService.saveStudentAssessments(user.id, assessments);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal menyimpan asesmen minat dan karier." },
      { status: 400 }
    );
  }
}
