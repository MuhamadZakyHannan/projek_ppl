import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { masterDataService } from "@/modules/master-data/application/master-data-service";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  const data = await masterDataService.listSpecializations(false);
  return NextResponse.json({ data });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  try {
    const { code, name } = await req.json();
    const result = await masterDataService.createSpecialization(code, name);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal membuat alternatif peminatan." },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden: Akses khusus Admin." }, { status: 403 });
  }

  try {
    const { id, isActive } = await req.json();
    const result = await masterDataService.toggleSpecializationActive(id, isActive);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal mengubah status peminatan." },
      { status: 400 }
    );
  }
}
