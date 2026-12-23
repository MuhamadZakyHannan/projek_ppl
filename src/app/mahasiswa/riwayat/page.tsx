"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecommendationRun } from "@/shared/types";
import { ArrowRight } from "lucide-react";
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
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
            CATATAN REKOMENDASI
          </span>
          <h1 className="text-2xl font-normal tracking-tight text-ink mt-1">
            Riwayat Perhitungan Mahasiswa
          </h1>
          <p className="text-xs text-ash mt-0.5">
            Semua hasil perhitungan tersimpan secara immutable beserta snapshot bobot dan input
          </p>
        </div>

        <Link
          href="/mahasiswa/rekomendasi"
          className="px-5 py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide shrink-0 transition-colors"
        >
          + Hitung Rekomendasi Baru
        </Link>
      </div>

      <DisclaimerBanner />

      <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-4">
        {loading ? (
          <div className="text-center py-10 text-xs text-ash">
            Memuat riwayat...
          </div>
        ) : runs.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <p className="text-xs text-ash">
              Belum ada riwayat rekomendasi tersimpan.
            </p>
            <Link
              href="/mahasiswa/rekomendasi"
              className="inline-block px-4 py-2 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] text-xs font-medium transition-colors"
            >
              Mulai Perhitungan Sekarang
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-hairline text-left text-ash text-[11px] uppercase tracking-caption">
                  <th className="py-3 px-4 font-normal">Waktu Eksekusi</th>
                  <th className="py-3 px-4 font-normal">Peminatan Terpilih (Rank 1)</th>
                  <th className="py-3 px-4 text-right font-normal">Skor Akhir (V)</th>
                  <th className="py-3 px-4 text-right font-normal">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {runs.map((r) => (
                  <tr key={r.id} className="hover:bg-bone/60 transition-colors">
                    <td className="py-3 px-4 text-ash">
                      {new Date(r.createdAt).toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-4 text-ink">
                      <span className="px-2 py-0.5 bg-highlighter text-ink rounded-md inline-block mr-2 text-[10px] font-medium">
                        {r.topSpecializationCode}
                      </span>
                      <span>{r.topSpecializationName}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-ink text-sm">
                      {Number(r.topScore).toFixed(3)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/mahasiswa/riwayat/${r.id}`}
                        className="px-3 py-1 bg-paper border border-hairline rounded-md hover:bg-bone text-xs text-ink inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Lihat Rincian</span>
                        <ArrowRight className="w-3.5 h-3.5 text-ash" />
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
