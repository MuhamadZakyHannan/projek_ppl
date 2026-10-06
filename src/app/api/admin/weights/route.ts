import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { masterDataService } from "@/modules/master-data/application/master-data-service";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  const data = await masterDataService.listWeightConfigurations();
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  try {
    const { academicWeight, interestWeight, careerWeight } = await req.json();

    const result = await masterDataService.createWeightConfiguration(
      Number(academicWeight),
      Number(interestWeight),
      Number(careerWeight),
      user.id
    );

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal membuat konfigurasi bobot baru." },
      { status: 400 }
    );
  }
}
