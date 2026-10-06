"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecommendationRun } from "@/shared/types";
import { History, ArrowRight, Award } from "lucide-react";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export default function StudentHistoryPage() {
  const [runs, setRuns] = useState<RecommendationRun[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/recommendations")
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setRuns(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="brutal-card p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 bg-sky border border-charcoal uppercase">
            CATATAN REKOMENDASI
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1">
            RIWAYAT PERHITUNGAN MAHASISWA
          </h1>
          <p className="text-xs text-graphite">
            Semua hasil perhitungan tersimpan secara immutable beserta snapshot bobot dan input
          </p>
        </div>

        <Link
          href="/mahasiswa/rekomendasi"
          className="px-4 py-2.5 brutal-btn-primary text-xs uppercase"
        >
          + Hitung Rekomendasi Baru
        </Link>
      </div>

      <DisclaimerBanner />

      <div className="brutal-card p-6 space-y-4">
        {loading ? (
          <div className="text-center py-8 text-xs font-mono">
            Memuat riwayat...
          </div>
        ) : runs.length === 0 ? (
          <div className="text-center py-10 space-y-3">
            <p className="text-xs text-pencil">
              Belum ada riwayat rekomendasi tersimpan.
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
                  <th className="p-3">Waktu Eksekusi</th>
                  <th className="p-3">Peminatan Terpilih (Rank 1)</th>
                  <th className="p-3 text-right">Skor Akhir (V)</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/20">
                {runs.map((r) => (
                  <tr key={r.id} className="hover:bg-ice/30">
                    <td className="p-3 text-graphite">
                      {new Date(r.createdAt).toLocaleString("id-ID")}
                    </td>
                    <td className="p-3 font-bold">
                      <span className="px-2 py-0.5 bg-canary border border-charcoal inline-block mr-2 text-[11px]">
                        {r.topSpecializationCode}
                      </span>
                      {r.topSpecializationName}
                    </td>
                    <td className="p-3 text-right font-bold text-sm">
                      {Number(r.topScore).toFixed(3)}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/mahasiswa/riwayat/${r.id}`}
                        className="px-3 py-1 bg-frost border border-charcoal hover:bg-sky text-xs font-bold inline-flex items-center gap-1"
                      >
                        <span>Lihat Rincian</span>
                        <ArrowRight className="w-3.5 h-3.5" />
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
