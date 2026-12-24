import { NextResponse } from "next/server";
import { getCurrentUser, setSessionUser, clearSessionUser } from "@/shared/lib/auth-session";
import { db } from "@/shared/lib/storage";

export async function GET() {
  const user = await getCurrentUser();
  const students = await db.getAllStudents();
  return NextResponse.json({ user, students });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, role, email, userId } = body;

    if (action === "logout") {
      await clearSessionUser();
      const res = NextResponse.json({ success: true });
      res.cookies.set("spk_session_user", "", {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        maxAge: 0,
        expires: new Date(0),
      });
      res.cookies.delete("spk_session_user");
      return res;
    }

    if (action === "switch_demo") {
      let user = null;
      if (userId) {
        user = await db.getProfile(userId);
      } else if (role === "admin") {
        user = await db.getProfile("u-admin-001");
      } else {
        user = await db.getProfile("u-student-001");
      }

      if (user) {
        await setSessionUser(user);
        return NextResponse.json({ success: true, user });
      }
      return NextResponse.json(
        { error: "Akun demo tidak ditemukan." },
        { status: 404 }
      );
    }

    if (action === "login") {
      const { password } = body;
      if (!password || typeof password !== "string" || password.trim() === "") {
        return NextResponse.json(
          { error: "Password wajib diisi." },
          { status: 400 }
        );
      }

      const user = await db.verifyUserCredentials(email || "", password);
      if (user) {
        await setSessionUser(user);
        const { password: _, ...safeUser } = user;
        return NextResponse.json({ success: true, user: safeUser });
      }
      return NextResponse.json(
        { error: "NIM/Email atau Password salah." },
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
