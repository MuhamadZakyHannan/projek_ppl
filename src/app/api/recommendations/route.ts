import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { recommendationService } from "@/modules/recommendations/application/recommendation-service";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const runs = await recommendationService.getStudentRecommendations(user.id);
  return NextResponse.json({ data: runs });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    let answers = undefined;
    try {
      const body = await req.json();
      if (body && body.answers) {
        answers = body.answers;
      }
    } catch {
      // Body may be empty if called without payload
    }

    const result = await recommendationService.generateRecommendation(user.id, answers);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Perhitungan rekomendasi gagal." },
      { status: 400 }
    );
  }
}
