"use client";

import { useEffect, useState } from "react";
import { UserProfile } from "@/shared/types";
import { User, CheckCircle2, ArrowLeft } from "lucide-react";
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
      <div className="bg-paper border border-hairline rounded-2xl p-12 text-center text-xs text-ash">
        Memuat profil mahasiswa...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/mahasiswa/dashboard"
          className="px-3 py-1.5 bg-paper border border-hairline rounded-md text-xs text-ink hover:bg-bone flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-ash" />
          <span>Kembali ke Dashboard</span>
        </Link>
        <span className="text-[11px] text-ash">
          Status Akun: {profile?.isActive ? "Aktif" : "Non-Aktif"}
        </span>
      </div>

      <DisclaimerBanner />

      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-4 border-b border-hairline pb-4">
          <div className="w-10 h-10 rounded-md bg-ink text-paper flex items-center justify-center">
            <User className="w-5 h-5 text-highlighter" />
          </div>
          <div>
            <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash">
              DATA DIRI MAHASISWA
            </span>
            <h1 className="text-xl sm:text-2xl font-normal tracking-tight text-ink mt-1">
              Profil Mahasiswa
            </h1>
            <p className="text-xs text-ash">
              Program Studi Sistem Informasi
            </p>
          </div>
        </div>

        {message && (
          <div className="p-3 bg-bone border border-hairline rounded-xl text-xs text-ink flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-ink shrink-0" />
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleUpdate} className="space-y-4 text-xs">
          <div>
            <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
              Nama Lengkap Mahasiswa
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
              Nomor Induk Mahasiswa (NIM)
            </label>
            <input
              type="text"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              placeholder="A12.2023.06974"
              className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-sm text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors font-mono"
            />
          </div>

          <div className="p-4 bg-bone rounded-xl space-y-1 text-xs">
            <div className="text-[11px] uppercase tracking-caption text-ink font-medium">Informasi Akun:</div>
            <div className="text-ash">• Role Sistem: <span className="text-ink">{profile?.role}</span></div>
            <div className="text-ash">• ID Profil: <span className="text-ink font-mono">{profile?.id}</span></div>
            <div className="text-ash">
              • Tanggal Terdaftar:{" "}
              <span className="text-ink">
                {profile?.createdAt
                  ? new Date(profile.createdAt).toLocaleDateString("id-ID")
                  : "-"}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors disabled:opacity-50"
          >
            {saving ? "Menyimpan Perubahan..." : "Simpan Perubahan Profil"}
          </button>
        </form>
      </div>
    </div>
  );
}
