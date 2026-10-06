"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, ShieldAlert, KeyRound, ArrowRight, Check } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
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
        body: JSON.stringify({ action: "login", email, password }),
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
    <div className="max-w-md mx-auto my-10 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 bg-sky border-2 border-charcoal flex items-center justify-center mx-auto shadow-brutal-sm">
          <KeyRound className="w-6 h-6 text-charcoal" />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tight">
          MASUK KE SISTEM
        </h1>
        <p className="text-xs text-graphite">
          Sistem Pendukung Keputusan Peminatan Mahasiswa
        </p>
      </div>

      {error && (
        <div className="p-3 bg-rainbow-coral/20 border-2 border-charcoal text-xs text-charcoal font-semibold">
          ⚠ {error}
        </div>
      )}

      {/* Main Login Form */}
      <div className="brutal-card p-6 space-y-4">
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase mb-1">
              Email Pengguna
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@kampus.ac.id"
              className="w-full px-3 py-2 brutal-input text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 brutal-input text-sm"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 brutal-btn-primary text-xs uppercase tracking-mono flex items-center justify-center gap-2"
          >
            {loading ? "Memproses..." : "Masuk dengan Kredensial"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-charcoal/30"></div>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase">
            <span className="bg-frost px-2 text-pencil">
              Atau Gunakan Akun Demo
            </span>
          </div>
        </div>

        {/* Demo Fast Logins */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => handleDemoLogin("student")}
            disabled={loading}
            className="w-full p-3 brutal-btn-secondary text-left flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-lg">🎓</span>
              <div>
                <div className="text-xs font-bold leading-tight">
                  Masuk sebagai Mahasiswa
                </div>
                <div className="text-[10px] text-pencil">
                  Arya Wirawan (NIM: 102022001)
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-pencil group-hover:text-charcoal group-hover:translate-x-1 transition-all" />
          </button>

          <button
            type="button"
            onClick={() => handleDemoLogin("admin")}
            disabled={loading}
            className="w-full p-3 brutal-btn-secondary text-left flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-lg">🛡️</span>
              <div>
                <div className="text-xs font-bold leading-tight">
                  Masuk sebagai Admin Prodi
                </div>
                <div className="text-[10px] text-pencil">
                  Koordinator Program Studi SI
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-pencil group-hover:text-charcoal group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      </div>
    </div>
  );
}
