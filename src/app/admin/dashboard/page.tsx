"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Layers,
  BookOpen,
  Sliders,
  FileSpreadsheet,
  ArrowRight,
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
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div className="space-y-2">
          <div className="inline-block px-2.5 py-0.5 bg-bone border border-hairline rounded-md text-[10px] text-ash uppercase tracking-caption font-normal">
            PANEL KONTROL ADMINISTRATOR
          </div>
          <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-ink">
            Dashboard Program Studi
          </h1>
          <p className="text-xs text-ash">
            Kelola master data alternatif, mata kuliah relevan, konfigurasi bobot MAUT, dan pantau rekapitulasi rekomendasi.
          </p>
        </div>

        <Link
          href="/admin/hasil"
          className="px-5 py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide flex items-center gap-2 shrink-0 transition-colors"
        >
          <span>Lihat Rekap Hasil</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <DisclaimerBanner />

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-ash uppercase tracking-caption">
            <span>Alternatif Peminatan</span>
            <Layers className="w-4 h-4 text-ash" />
          </div>
          <div className="text-3xl font-normal text-ink">{stats.specializations}</div>
          <p className="text-[11px] text-ash">A1, A2, A3 terdaftar aktif</p>
        </div>

        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-ash uppercase tracking-caption">
            <span>Mata Kuliah Terhubung</span>
            <BookOpen className="w-4 h-4 text-ash" />
          </div>
          <div className="text-3xl font-normal text-ink">{stats.courses}</div>
          <p className="text-[11px] text-ash">Pemetaan prasyarat akademik C1</p>
        </div>

        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-ash uppercase tracking-caption">
            <span>Konfigurasi Bobot</span>
            <Sliders className="w-4 h-4 text-ash" />
          </div>
          <div className="text-sm font-normal text-ink truncate mt-2">{stats.activeWeight}</div>
          <p className="text-[11px] text-ash">Versi aktif terverifikasi</p>
        </div>

        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-ash uppercase tracking-caption">
            <span>Total Rekomendasi</span>
            <FileSpreadsheet className="w-4 h-4 text-ash" />
          </div>
          <div className="text-3xl font-normal text-ink">{stats.recommendations}</div>
          <p className="text-[11px] text-ash">Eksekusi tersimpan mahasiswa</p>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/alternatif"
          className="bg-paper border border-hairline rounded-2xl p-6 hover:border-ink/30 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-caption text-ash">
              MASTER DATA
            </span>
            <h3 className="text-base font-normal text-ink">Kelola Alternatif Peminatan</h3>
            <p className="text-xs text-ash">
              Tambah peminatan, edit nama, dan atur status aktif/non-aktif tanpa menghapus data historis.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-ash group-hover:text-ink group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/mata-kuliah"
          className="bg-paper border border-hairline rounded-2xl p-6 hover:border-ink/30 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-caption text-ash">
              PEMETAAN KURIKULUM
            </span>
            <h3 className="text-base font-normal text-ink">Kelola Mata Kuliah & Relasi</h3>
            <p className="text-xs text-ash">
              Hubungkan mata kuliah dengan peminatan terkait sebagai dasar penentuan skor kriteria C1.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-ash group-hover:text-ink group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/bobot"
          className="bg-paper border border-hairline rounded-2xl p-6 hover:border-ink/30 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-caption text-ash">
              PARAMETER KEPUTUSAN
            </span>
            <h3 className="text-base font-normal text-ink">Konfigurasi Bobot MAUT</h3>
            <p className="text-xs text-ash">
              Buat versi konfigurasi bobot baru dengan validasi total 1.00 (100%) dan catat jejak audit aktivasi.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-ash group-hover:text-ink group-hover:translate-x-1 transition-all" />
        </Link>

        <Link
          href="/admin/hasil"
          className="bg-paper border border-hairline rounded-2xl p-6 hover:border-ink/30 transition-colors flex items-center justify-between group"
        >
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-caption text-ash">
              VALIDASI & AUDIT
            </span>
            <h3 className="text-base font-normal text-ink">Rekapitulasi Hasil Rekomendasi</h3>
            <p className="text-xs text-ash">
              Cari rekomendasi mahasiswa berdasarkan NIM atau nama, serta buka rincian perhitungan matematis.
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-ash group-hover:text-ink group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
}
