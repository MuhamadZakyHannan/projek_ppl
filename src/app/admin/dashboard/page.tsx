"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Layers,
  BookOpen,
  Sliders,
  FileSpreadsheet,
  ArrowRight,
  ShieldCheck,
  Award,
} from "lucide-react";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    specializations: 3,
    courses: 9,
    recommendations: 0,
    activeWeight: "50% Akad • 30% Minat • 20% Karier",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/alternatif").then((r) => r.json()),
      fetch("/api/admin/courses").then((r) => r.json()),
      fetch("/api/admin/results").then((r) => r.json()),
      fetch("/api/admin/weights").then((r) => r.json()),
    ])
      .then(([altRes, courseRes, recRes, weightRes]) => {
        const activeW = weightRes.data?.find((w: any) => w.isActive);
        setStats({
          specializations: altRes.data?.length || 3,
          courses: courseRes.data?.length || 9,
          recommendations: recRes.total || 0,
          activeWeight: activeW
            ? `${(activeW.academicWeight * 100).toFixed(0)}% Akad • ${(
                activeW.interestWeight * 100
              ).toFixed(0)}% Minat • ${(activeW.careerWeight * 100).toFixed(0)}% Karier`
            : "50% Akad • 30% Minat • 20% Karier",
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-8">
      {/* Admin Header */}
      <div className="brutal-card p-6 sm:p-8 bg-frost flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <div className="inline-block px-2 py-0.5 bg-canary border border-charcoal text-[11px] font-bold uppercase">
            PANEL KONTROL ADMINISTRATOR
          </div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase">
            Dashboard Program Studi
          </h1>
          <p className="text-xs text-graphite font-mono">
            Kelola master data alternatif, mata kuliah relevan, konfigurasi bobot MAUT, dan pantau rekapitulasi rekomendasi.
          </p>
        </div>

        <Link
          href="/admin/hasil"
          className="px-5 py-3 brutal-btn-primary flex items-center gap-2 text-xs uppercase shrink-0"
        >
          <span>Lihat Rekap Hasil</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <DisclaimerBanner />

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="brutal-card p-5 space-y-2 border-t-8 border-t-sky">
          <div className="flex justify-between items-center text-xs text-graphite font-bold uppercase">
            <span>Alternatif Peminatan</span>
            <Layers className="w-4 h-4 text-sky" />
          </div>
          <div className="text-3xl font-extrabold">{stats.specializations}</div>
          <p className="text-[11px] text-pencil">A1, A2, A3 terdaftar</p>
        </div>

        <div className="brutal-card p-5 space-y-2 border-t-8 border-t-duck-orange">
          <div className="flex justify-between items-center text-xs text-graphite font-bold uppercase">
            <span>Mata Kuliah Terhubung</span>
            <BookOpen className="w-4 h-4 text-duck-orange" />
          </div>
          <div className="text-3xl font-extrabold">{stats.courses}</div>
          <p className="text-[11px] text-pencil">Pemetaan prasyarat akademik</p>
        </div>

        <div className="brutal-card p-5 space-y-2 border-t-8 border-t-rainbow-mint">
          <div className="flex justify-between items-center text-xs text-graphite font-bold uppercase">
            <span>Konfigurasi Bobot</span>
            <Sliders className="w-4 h-4 text-rainbow-mint" />
          </div>
          <div className="text-sm font-bold truncate mt-2">{stats.activeWeight}</div>
          <p className="text-[11px] text-pencil">Versi aktif terverifikasi</p>
        </div>

        <div className="brutal-card p-5 space-y-2 border-t-8 border-t-canary">
          <div className="flex justify-between items-center text-xs text-graphite font-bold uppercase">
            <span>Total Rekomendasi</span>
            <FileSpreadsheet className="w-4 h-4 text-charcoal" />
          </div>
          <div className="text-3xl font-extrabold">{stats.recommendations}</div>
          <p className="text-[11px] text-pencil">Eksekusi tersimpan mahasiswa</p>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/alternatif"
          className="brutal-card p-6 hover:bg-ice/20 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold text-sky uppercase">
              MASTER DATA
            </span>
            <h3 className="text-lg font-bold">Kelola Alternatif Peminatan</h3>
            <p className="text-xs text-graphite">
              Tambah peminatan, edit nama, dan atur status aktif/non-aktif tanpa menghapus data historis.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-pencil group-hover:text-charcoal group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/admin/mata-kuliah"
          className="brutal-card p-6 hover:bg-ice/20 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold text-duck-orange uppercase">
              PEMETAAN KURIKULUM
            </span>
            <h3 className="text-lg font-bold">Kelola Mata Kuliah & Relasi</h3>
            <p className="text-xs text-graphite">
              Hubungkan mata kuliah dengan peminatan terkait sebagai dasar penentuan skor kriteria C1.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-pencil group-hover:text-charcoal group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/admin/bobot"
          className="brutal-card p-6 hover:bg-ice/20 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold text-rainbow-coral uppercase">
              PARAMETER KEPUTUSAN
            </span>
            <h3 className="text-lg font-bold">Konfigurasi Bobot MAUT</h3>
            <p className="text-xs text-graphite">
              Buat versi konfigurasi bobot baru dengan validasi total 1.00 (100%) dan catat jejak audit aktivasi.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-pencil group-hover:text-charcoal group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/admin/hasil"
          className="brutal-card p-6 hover:bg-ice/20 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-xs font-bold text-rainbow-mint uppercase">
              VALIDASI & AUDIT
            </span>
            <h3 className="text-lg font-bold">Rekapitulasi Hasil Rekomendasi</h3>
            <p className="text-xs text-graphite">
              Cari rekomendasi mahasiswa berdasarkan NIM atau nama, serta buka rincian perhitungan matematis.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-pencil group-hover:text-charcoal group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
