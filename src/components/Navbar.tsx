"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { UserProfile } from "@/shared/types";
import {
  Sparkles,
  User,
  ShieldAlert,
  LogOut,
  RefreshCw,
  Compass,
  History,
  Settings,
  BookOpen,
  Sliders,
  FileSpreadsheet,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user);
        setLoading(false);
      })
      .catch(() => setLoading(false));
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
  };

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    router.push("/login");
  };

  const isStudent = user?.role === "student";
  const isAdmin = user?.role === "admin";

  return (
    <header className="w-full bg-frost border-b-2 border-charcoal sticky top-0 z-50">
      {/* Top Banner Ribbon */}
      <div className="bg-canary border-b border-charcoal px-4 py-1 text-xs text-charcoal flex justify-between items-center font-mono font-medium">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-duck-orange border border-charcoal animate-pulse"></span>
          <span>SISTEM PENDUKUNG KEPUTUSAN PEMINATAN PRODI SISTEM INFORMASI [MAUT METHOD]</span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <span className="text-charcoal/80">Demo Multi-Role:</span>
          <button
            onClick={() => handleSwitchRole("student")}
            className={`px-2 py-0.5 border border-charcoal text-[11px] ${
              isStudent ? "bg-sky text-charcoal font-bold" : "bg-white hover:bg-ice"
            }`}
          >
            Role Mahasiswa
          </button>
          <button
            onClick={() => handleSwitchRole("admin")}
            className={`px-2 py-0.5 border border-charcoal text-[11px] ${
              isAdmin ? "bg-sky text-charcoal font-bold" : "bg-white hover:bg-ice"
            }`}
          >
            Role Admin
          </button>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-duck-orange border-2 border-charcoal flex items-center justify-center shadow-brutal-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
            <span className="text-xl select-none">🦆</span>
          </div>
          <div>
            <span className="font-bold text-base tracking-mono text-charcoal block leading-tight">
              SPK-MAUT
            </span>
            <span className="text-[10px] text-pencil block leading-tight">
              SISTEM INFORMASI
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 font-mono text-xs font-semibold">
          {isStudent && (
            <>
              <Link
                href="/mahasiswa/dashboard"
                className={`px-3 py-2 border-2 ${
                  pathname === "/mahasiswa/dashboard"
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                DASHBOARD
              </Link>
              <Link
                href="/mahasiswa/rekomendasi"
                className={`px-3 py-2 border-2 ${
                  pathname.startsWith("/mahasiswa/rekomendasi")
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                HITUNG REKOMENDASI
              </Link>
              <Link
                href="/mahasiswa/riwayat"
                className={`px-3 py-2 border-2 ${
                  pathname.startsWith("/mahasiswa/riwayat")
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                RIWAYAT
              </Link>
              <Link
                href="/mahasiswa/profil"
                className={`px-3 py-2 border-2 ${
                  pathname === "/mahasiswa/profil"
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                PROFIL
              </Link>
            </>
          )}

          {isAdmin && (
            <>
              <Link
                href="/admin/dashboard"
                className={`px-3 py-2 border-2 ${
                  pathname === "/admin/dashboard"
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                DASHBOARD
              </Link>
              <Link
                href="/admin/alternatif"
                className={`px-3 py-2 border-2 ${
                  pathname === "/admin/alternatif"
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                ALTERNATIF
              </Link>
              <Link
                href="/admin/mata-kuliah"
                className={`px-3 py-2 border-2 ${
                  pathname === "/admin/mata-kuliah"
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                MATA KULIAH
              </Link>
              <Link
                href="/admin/bobot"
                className={`px-3 py-2 border-2 ${
                  pathname === "/admin/bobot"
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                BOBOT MAUT
              </Link>
              <Link
                href="/admin/hasil"
                className={`px-3 py-2 border-2 ${
                  pathname.startsWith("/admin/hasil")
                    ? "bg-sky border-charcoal"
                    : "border-transparent hover:border-charcoal hover:bg-chalk"
                }`}
              >
                REKAP HASIL
              </Link>
            </>
          )}
        </nav>

        {/* User Status / Action Button */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden lg:block text-right">
                <div className="text-xs font-bold leading-none">{user.name}</div>
                <div className="text-[10px] text-pencil uppercase mt-0.5">
                  {user.role} {user.nim ? `• NIM: ${user.nim}` : ""}
                </div>
              </div>

              <span
                className={`text-[10px] px-2 py-1 font-bold border border-charcoal uppercase ${
                  user.role === "admin" ? "bg-canary" : "bg-sky"
                }`}
              >
                {user.role}
              </span>

              <button
                onClick={handleLogout}
                title="Keluar"
                className="p-1.5 border border-charcoal hover:bg-rainbow-coral hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2 bg-sky border-2 border-charcoal font-bold text-xs uppercase shadow-brutal-sm hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
            >
              LOGIN
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
