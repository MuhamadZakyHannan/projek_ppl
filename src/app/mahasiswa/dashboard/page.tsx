"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { UserProfile, RecommendationRun, WeightConfiguration } from "@/shared/types";
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  Heart,
  Briefcase,
  History,
  CheckCircle2,
} from "lucide-react";

export default function StudentDashboardPage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [recentRuns, setRecentRuns] = useState<RecommendationRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth").then((r) => r.json()),
      fetch("/api/recommendations").then((r) => r.json()),
    ])
      .then(([authRes, recRes]) => {
        if (authRes.user) setUser(authRes.user);
        if (recRes.data) setRecentRuns(recRes.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      {/* Student Welcome Banner */}
      <div className="brutal-card p-6 sm:p-8 bg-frost flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-2">
          <div className="inline-block px-2 py-0.5 bg-sky border border-charcoal text-[11px] font-bold uppercase">
            PORTAL MAHASISWA
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase">
            Selamat Datang, {user?.name || "Mahasiswa"}!
          </h1>
          <p className="text-xs text-graphite font-mono">
            NIM: {user?.nim || "102022001"} • Program Studi Sistem Informasi
          </p>
        </div>

        <Link
          href="/mahasiswa/rekomendasi"
          className="px-5 py-3 brutal-btn-primary flex items-center gap-2 text-xs uppercase tracking-mono shrink-0"
        >
          <span>Hitung Rekomendasi</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <DisclaimerBanner />

      {/* 3 Assessment Dimensions Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="brutal-card p-5 space-y-3 border-l-8 border-l-duck-orange">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold px-2 py-0.5 bg-frost border border-charcoal uppercase">
              DIMENSI EVALUASI
            </span>
            <GraduationCap className="w-5 h-5 text-duck-orange" />
          </div>
          <h3 className="text-base font-bold">Kesiapan Akademik</h3>
          <p className="text-xs text-graphite leading-relaxed">
            Dihitung otomatis dari nilai mata kuliah prasyarat yang relevan dengan setiap peminatan.
          </p>
          <div className="pt-2 text-[11px] font-mono text-pencil">
            Sumber: Riwayat Nilai Perkuliahan
          </div>
        </div>

        <div className="brutal-card p-5 space-y-3 border-l-8 border-l-sky">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold px-2 py-0.5 bg-frost border border-charcoal uppercase">
              DIMENSI EVALUASI
            </span>
            <Heart className="w-5 h-5 text-sky" />
          </div>
          <h3 className="text-base font-bold">Minat Pribadi</h3>
          <p className="text-xs text-graphite leading-relaxed">
            Tingkat ketertarikan Anda terhadap topik pembelajaran, diukur melalui kuesioner singkat 12 pernyataan.
          </p>
          <div className="pt-2 text-[11px] font-mono text-pencil">
            Sumber: Kuesioner Pernyataan
          </div>
        </div>

        <div className="brutal-card p-5 space-y-3 border-l-8 border-l-rainbow-mint">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold px-2 py-0.5 bg-frost border border-charcoal uppercase">
              DIMENSI EVALUASI
            </span>
            <Briefcase className="w-5 h-5 text-rainbow-mint" />
          </div>
          <h3 className="text-base font-bold">Preferensi Karier</h3>
          <p className="text-xs text-graphite leading-relaxed">
            Aspirasi bidang profesi dan rencana karier masa depan Anda setelah menyelesaikan studi.
          </p>
          <div className="pt-2 text-[11px] font-mono text-pencil">
            Sumber: Kuesioner Pernyataan
          </div>
        </div>
      </div>

      {/* Recent Recommendations History */}
      <div className="brutal-card p-6 space-y-4">
        <div className="flex items-center justify-between border-b-2 border-charcoal pb-3">
          <div>
            <h2 className="text-lg font-bold uppercase tracking-tight flex items-center gap-2">
              <History className="w-4 h-4" />
              <span>RIWAYAT REKOMENDASI TERAKHIR</span>
            </h2>
            <p className="text-xs text-pencil">
              Daftar hasil perhitungan yang tersimpan secara immutable
            </p>
          </div>
          <Link
            href="/mahasiswa/riwayat"
            className="text-xs font-bold underline hover:text-sky"
          >
            Lihat Semua
          </Link>
        </div>

        {recentRuns.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <p className="text-xs text-pencil">
              Belum ada riwayat rekomendasi. Silakan jalankan perhitungan pertama Anda.
            </p>
            <Link
              href="/mahasiswa/rekomendasi"
              className="inline-block px-4 py-2 brutal-btn-primary text-xs uppercase"
            >
              Mulai Perhitungan Sekarang
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono border-collapse">
              <thead>
                <tr className="bg-chalk border-b-2 border-charcoal text-left">
                  <th className="p-3">Waktu Perhitungan</th>
                  <th className="p-3">Rekomendasi Utama (Rank 1)</th>
                  <th className="p-3 text-right">Skor Akhir (V)</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/20">
                {recentRuns.slice(0, 5).map((run) => (
                  <tr key={run.id} className="hover:bg-ice/50">
                    <td className="p-3 text-graphite">
                      {new Date(run.createdAt).toLocaleString("id-ID")}
                    </td>
                    <td className="p-3 font-bold text-charcoal">
                      <span className="px-2 py-0.5 bg-canary border border-charcoal inline-block mr-2">
                        {run.topSpecializationCode || "A?"}
                      </span>
                      {run.topSpecializationName || "Peminatan Terpilih"}
                    </td>
                    <td className="p-3 text-right font-bold text-charcoal">
                      {Number(run.topScore).toFixed(3)}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/mahasiswa/riwayat/${run.id}`}
                        className="px-2.5 py-1 bg-frost border border-charcoal hover:bg-sky text-[11px] font-bold"
                      >
                        Buka Detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
