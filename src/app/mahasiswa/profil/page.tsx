"use client";

import { useEffect, useState } from "react";
import { UserProfile } from "@/shared/types";
import { User, CheckCircle2, ShieldCheck, ArrowLeft } from "lucide-react";
import Link from "next/link";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export default function StudentProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/student/profile")
      .then((res) => res.json())
      .then((res) => {
        if (res.data) {
          setProfile(res.data);
          setName(res.data.name);
          setNim(res.data.nim || "");
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/student/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, nim }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setProfile(data.data);
      setMessage("Profil berhasil diperbarui!");
    } catch (err: any) {
      alert(err.message || "Gagal memperbarui profil.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="brutal-card p-12 text-center text-xs font-mono">
        Memuat profil mahasiswa...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/mahasiswa/dashboard"
          className="px-3 py-1.5 brutal-btn-secondary text-xs uppercase flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Dashboard</span>
        </Link>
        <span className="text-[11px] font-mono text-pencil">
          Status Akun: {profile?.isActive ? "Aktif" : "Non-Aktif"}
        </span>
      </div>

      <DisclaimerBanner />

      <div className="brutal-card p-6 sm:p-8 space-y-6 bg-frost">
        <div className="flex items-center gap-4 border-b-2 border-charcoal pb-4">
          <div className="w-12 h-12 bg-sky border-2 border-charcoal flex items-center justify-center text-charcoal shadow-brutal-sm">
            <User className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-canary border border-charcoal uppercase">
              DATA DIRI MAHASISWA
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight mt-1">
              Profil Mahasiswa
            </h1>
            <p className="text-xs text-graphite font-mono">
              Program Studi Sistem Informasi
            </p>
          </div>
        </div>

        {message && (
          <div className="p-3 bg-rainbow-mint/20 border-2 border-charcoal text-xs text-charcoal font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-rainbow-mint shrink-0" />
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-4 font-mono text-xs">
          <div>
            <label className="block font-bold uppercase mb-1">
              Nama Lengkap Mahasiswa
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 brutal-input font-bold text-sm"
              required
            />
          </div>

          <div>
            <label className="block font-bold uppercase mb-1">
              Nomor Induk Mahasiswa (NIM)
            </label>
            <input
              type="text"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="102022001"
              className="w-full px-3 py-2 brutal-input font-bold text-sm"
            />
          </div>

          <div className="p-4 bg-chalk border border-charcoal space-y-1">
            <div className="font-bold text-charcoal">Informasi Akun:</div>
            <div className="text-graphite">• Role Sistem: {profile?.role}</div>
            <div className="text-graphite">
              • ID Profil: {profile?.id}
            </div>
            <div className="text-graphite">
              • Tanggal Terdaftar:{" "}
              {profile?.createdAt
                ? new Date(profile.createdAt).toLocaleDateString("id-ID")
                : "-"}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 brutal-btn-primary text-xs uppercase font-bold"
          >
            {saving ? "Menyimpan Perubahan..." : "Simpan Perubahan Profil"}
          </button>
        </form>
      </div>
    </div>
  );
}
