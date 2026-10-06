import { NextResponse } from "next/server";
import { getCurrentUser, setSessionUser } from "@/shared/lib/auth-session";
import { db } from "@/shared/lib/storage";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ data: user });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { name, nim } = await req.json();
    if (!name || name.trim() === "") {
      return NextResponse.json({ error: "Nama wajib diisi." }, { status: 400 });
    }

    // Update in memory store
    user.name = name.trim();
    if (nim !== undefined) user.nim = nim ? nim.trim() : null;

    await setSessionUser(user);
    return NextResponse.json({ success: true, data: user });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal memperbarui profil." },
      { status: 500 }
    );
  }
}
