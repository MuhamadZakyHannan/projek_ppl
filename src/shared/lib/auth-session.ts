import { cookies } from "next/headers";
import { UserProfile } from "@/shared/types";
import { db } from "@/shared/lib/storage";

const SESSION_COOKIE_NAME = "spk_session_user";

export async function getCurrentUser(): Promise<UserProfile | null> {
  const cookieStore = cookies();
  const sessionUser = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionUser) {
    return null;
  }

  try {
    const parsed = JSON.parse(sessionUser);
    if (!parsed || !parsed.id) return null;
    const profile = await db.getProfile(parsed.id);
    return profile || null;
  } catch {
    return null;
  }
}

export async function setSessionUser(user: UserProfile) {
  const cookieStore = cookies();
  const { password: _, ...safeUser } = user;
  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(safeUser), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSessionUser() {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 0,
    expires: new Date(0),
  });
  cookieStore.delete(SESSION_COOKIE_NAME);
}
