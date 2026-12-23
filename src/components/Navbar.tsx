"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { UserProfile } from "@/shared/types";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user || null);
        setLoading(false);
      })
      .catch(() => {
        setUser(null);
        setLoading(false);
      });
  }, [pathname]);

  const handleSwitchRole = async (targetRole: "student" | "admin") => {
    setLoading(true);
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "switch_demo", role: targetRole }),
    });
    setLoading(false);
    if (targetRole === "admin") {
      router.push("/admin/dashboard");
    } else {
      router.push("/mahasiswa/dashboard");
    }
    router.refresh();
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "logout" }),
      });
    } catch (e) {
      console.error("Logout error:", e);
    }
    setUser(null);
    setLoading(false);
    router.push("/login");
    router.refresh();
  };

  const isStudent = user?.role === "student";
  const isAdmin = user?.role === "admin";

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1536px] w-full mx-auto px-4 sm:px-8 lg:px-12 h-14 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-white font-bold text-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e4f222]"></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-sm tracking-tight text-slate-900">
              SPK Peminatan
            </span>
            <span className="text-[10px] text-slate-500 font-medium hidden sm:inline">
              Sistem Informasi
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-xs">
          {isStudent && (
            <>
              <Link
                href="/mahasiswa/dashboard"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === "/mahasiswa/dashboard"
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/mahasiswa/rekomendasi"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname.startsWith("/mahasiswa/rekomendasi")
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Rekomendasi
              </Link>
              <Link
                href="/mahasiswa/riwayat"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname.startsWith("/mahasiswa/riwayat")
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Riwayat
              </Link>
              <Link
                href="/mahasiswa/profil"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === "/mahasiswa/profil"
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Profil
              </Link>
            </>
          )}

          {isAdmin && (
            <>
              <Link
                href="/admin/dashboard"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === "/admin/dashboard"
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/admin/alternatif"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === "/admin/alternatif"
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Alternatif
              </Link>
              <Link
                href="/admin/mata-kuliah"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === "/admin/mata-kuliah"
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Mata Kuliah
              </Link>
              <Link
                href="/admin/bobot"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === "/admin/bobot"
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Bobot
              </Link>
              <Link
                href="/admin/hasil"
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname.startsWith("/admin/hasil")
                    ? "bg-slate-100 text-slate-900 font-medium"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                Rekap Hasil
              </Link>
            </>
          )}
        </nav>

        {/* Right side: Role Demo Switcher & User Action */}
        <div className="flex items-center gap-3">
          {/* Compact Role Toggle Pills */}
          <div className="hidden sm:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px]">
            <button
              onClick={() => handleSwitchRole("student")}
              className={`px-2 py-1 rounded-md transition-all ${
                isStudent
                  ? "bg-white text-slate-900 font-medium shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Mahasiswa
            </button>
            <button
              onClick={() => handleSwitchRole("admin")}
              className={`px-2 py-1 rounded-md transition-all ${
                isAdmin
                  ? "bg-white text-slate-900 font-medium shadow-xs"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Admin
            </button>
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden lg:block text-right">
                <div className="text-xs font-medium text-slate-900 leading-tight">{user.name}</div>
                <div className="text-[10px] text-slate-400 font-mono">
                  {user.nim || user.role}
                </div>
              </div>

              <button
                onClick={handleLogout}
                title="Keluar"
                className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-3.5 py-1.5 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg font-semibold text-xs hover:bg-[#d8e51b] transition-colors"
            >
              Masuk
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
