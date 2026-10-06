import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { recommendationService } from "@/modules/recommendations/application/recommendation-service";

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await recommendationService.getRecommendationById(params.id);
  if (!result) {
    return NextResponse.json({ error: "Data tidak ditemukan." }, { status: 404 });
  }

  // Ownership authorization check
  if (user.role !== "admin" && result.run.studentId !== user.id) {
    return NextResponse.json(
      { error: "Akses ditolak: Anda tidak memiliki izin untuk melihat riwayat ini." },
      { status: 403 }
    );
  }

  return NextResponse.json({ data: result });
}
