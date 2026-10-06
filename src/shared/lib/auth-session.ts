import { cookies } from "next/headers";
import { UserProfile } from "@/shared/types";
import { db } from "@/shared/lib/storage";

const SESSION_COOKIE_NAME = "spk_session_user";

export async function getCurrentUser(): Promise<UserProfile | null> {
  const cookieStore = cookies();
  const sessionUser = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionUser) {
    // Default to student demo user if nothing is set in dev
    return db.getProfile("u-student-001");
  }

  try {
    const parsed = JSON.parse(sessionUser);
    const profile = await db.getProfile(parsed.id);
    return profile || null;
  } catch {
    return null;
  }
}

export async function setSessionUser(user: UserProfile) {
  const cookieStore = cookies();
  cookieStore.set(SESSION_COOKIE_NAME, JSON.stringify(user), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSessionUser() {
  const cookieStore = cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
