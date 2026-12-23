"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [credential, setCredential] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", email: credential, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal masuk.");
      }

      if (data.user?.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/mahasiswa/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (role: "student" | "admin") => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "switch_demo", role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      if (role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/mahasiswa/dashboard");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-sm mx-auto my-8 space-y-4">
      <div className="text-center space-y-1">
        <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center mx-auto shadow-xs">
          <KeyRound className="w-4 h-4 text-[#e4f222]" />
        </div>
        <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
          Masuk ke Akun
        </h1>
        <p className="text-xs text-slate-500">
          SPK Rekomendasi Peminatan Sistem Informasi
        </p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Main Login Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs">
        <form onSubmit={handleLogin} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              NIM / Email
            </label>
            <input
              type="text"
              value={credential}
              onChange={(e) => setCredential(e.target.value)}
              placeholder="Contoh: A12.2023.06974"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800 transition-colors font-mono"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800 transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg hover:bg-[#d8e51b] font-semibold text-xs tracking-wide flex items-center justify-center gap-2 shadow-xs transition-all disabled:opacity-50"
          >
            {loading ? "Memproses..." : "Masuk"}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="relative my-3">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase tracking-wide">
            <span className="bg-white px-2 text-slate-400">
              Atau Akun Demo
            </span>
          </div>
        </div>

        {/* Demo Fast Logins */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => handleDemoLogin("student")}
            disabled={loading}
            className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-700">
                <GraduationCap className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-900 leading-tight">
                  Mahasiswa Demo
                </div>
                <div className="text-[10px] text-slate-500 font-mono">
                  Zaky (A12.2023.06974)
                </div>
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin("admin")}
            disabled={loading}
            className="w-full p-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left flex items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center text-slate-700">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-900 leading-tight">
                  Admin Prodi Demo
                </div>
                <div className="text-[10px] text-slate-500">
                  Koordinator Program Studi
                </div>
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </div>

        <div className="p-2.5 bg-slate-50 rounded-lg text-[11px] text-slate-500 leading-relaxed">
          <strong>Info:</strong> Tersedia 5 akun mahasiswa di database. Password default: <code className="font-mono text-slate-800">password123</code> atau NIM masing-masing.
        </div>
      </div>
    </div>
  );
}
