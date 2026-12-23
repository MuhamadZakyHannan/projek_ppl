"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { UserProfile, RecommendationRun } from "@/shared/types";
import {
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
    <div className="space-y-6 w-full py-2">
      {/* Compact Welcome Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
              Portal Mahasiswa
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-[11px] text-emerald-600 font-medium">Akun Aktif</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
            Halo, {user?.name || "Mahasiswa"}!
          </h1>
          <p className="text-xs text-slate-500 font-mono">
            NIM: {user?.nim || "A12.2023.06974"} • Program Studi Sistem Informasi
          </p>
        </div>

        <Link
          href="/mahasiswa/rekomendasi"
          className="px-5 py-2.5 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg hover:bg-[#d8e51b] font-semibold text-xs tracking-wide flex items-center gap-2 shadow-xs transition-all shrink-0"
        >
          <span>Hitung Rekomendasi</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <DisclaimerBanner />

      {/* 3 Compact Dimension Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-slate-700" />
            </div>
            <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
              Kriteria 1
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Nilai Akademik</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Diambil otomatis dari nilai mata kuliah prasyarat yang relevan dengan setiap peminatan.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              <Heart className="w-4 h-4 text-slate-700" />
            </div>
            <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
              Kriteria 2
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Minat Bidang</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Diukur melalui 6 pertanyaan singkat mengenai ketertarikan Anda pada topik keilmuan.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-slate-700" />
            </div>
            <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
              Kriteria 3
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Preferensi Karier</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Diukur melalui 6 pertanyaan tentang profesi dan industri yang ingin Anda tuju setelah lulus.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Recommendations (Compact & Clean) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-slate-700" />
            <h2 className="text-sm font-semibold text-slate-900">
              Riwayat Rekomendasi Terakhir
            </h2>
          </div>
          <Link
            href="/mahasiswa/riwayat"
            className="text-xs text-slate-500 hover:text-slate-900 font-medium transition-colors"
          >
            Lihat Semua
          </Link>
        </div>

        {recentRuns.length === 0 ? (
          <div className="text-center py-8 space-y-2">
            <p className="text-xs text-slate-500">
              Belum ada riwayat rekomendasi. Silakan jalankan perhitungan pertama Anda.
            </p>
            <Link
              href="/mahasiswa/rekomendasi"
              className="inline-block px-4 py-2 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg text-xs font-semibold hover:bg-[#d8e51b] transition-colors"
            >
              Mulai Rekomendasi
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-left text-slate-400 font-medium">
                  <th className="py-2.5 px-3">Waktu</th>
                  <th className="py-2.5 px-3">Peminatan Teratas</th>
                  <th className="py-2.5 px-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentRuns.slice(0, 5).map((run) => (
                  <tr key={run.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3 px-3 text-slate-500">
                      {new Date(run.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 bg-[#e4f222] text-slate-900 rounded font-semibold text-[10px] mr-2">
                        {run.topSpecializationCode || "A?"}
                      </span>
                      <span className="font-medium text-slate-900">
                        {run.topSpecializationName || "Peminatan Terpilih"}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Link
                        href={`/mahasiswa/riwayat/${run.id}`}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-xs font-medium transition-colors"
                      >
                        Buka Hasil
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
