import { NextResponse } from "next/server";
import { getCurrentUser, setSessionUser, clearSessionUser } from "@/shared/lib/auth-session";
import { db } from "@/shared/lib/storage";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, role, email } = body;

    if (action === "logout") {
      await clearSessionUser();
      return NextResponse.json({ success: true });
    }

    if (action === "switch_demo") {
      const user =
        role === "admin"
          ? await db.getProfile("u-admin-001")
          : await db.getProfile("u-student-001");

      if (user) {
        await setSessionUser(user);
        return NextResponse.json({ success: true, user });
      }
    }

    if (action === "login") {
      const user = await db.getProfileByEmail(email || "");
      if (user) {
        await setSessionUser(user);
        return NextResponse.json({ success: true, user });
      }
      return NextResponse.json(
        { error: "Kredensial tidak valid." },
        { status: 401 }
      );
    }

    return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Terjadi kesalahan sistem." },
      { status: 500 }
    );
  }
}
