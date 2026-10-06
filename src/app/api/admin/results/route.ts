import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { recommendationService } from "@/modules/recommendations/application/recommendation-service";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page")) || 1;
  const limit = Number(searchParams.get("limit")) || 10;
  const search = searchParams.get("search") || undefined;

  const results = await recommendationService.getAllRecommendations(
    page,
    limit,
    search
  );

  return NextResponse.json(results);
}
