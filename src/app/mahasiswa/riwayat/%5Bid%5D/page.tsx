"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { RecommendationFullView } from "@/shared/types";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { ArrowLeft, Calendar } from "lucide-react";

export default function HistoryDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [data, setData] = useState<RecommendationFullView | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/recommendations/${id}`)
      .then((res) => res.json())
      .then((res) => {
        if (res.error) setError(res.error);
        else setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Gagal memuat rincian.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="bg-paper border border-hairline rounded-2xl p-12 text-center text-xs text-ash">
        Memuat rincian riwayat...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-paper border border-hairline rounded-2xl p-8 space-y-4 text-center">
        <div className="text-sm font-normal text-ink">
          {error || "Riwayat tidak ditemukan."}
        </div>
        <Link
          href="/mahasiswa/riwayat"
          className="inline-block px-4 py-2 bg-bone border border-hairline rounded-md text-xs text-ink hover:bg-hairline/50 transition-colors"
        >
          Kembali ke Riwayat
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/mahasiswa/riwayat"
          className="px-3 py-1.5 bg-paper border border-hairline rounded-md text-xs text-ink hover:bg-bone flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-ash" />
          <span>Kembali ke Riwayat</span>
        </Link>

        <span className="text-[11px] text-ash font-mono">
          ID Run: {data.run.id}
        </span>
      </div>

      <DisclaimerBanner />

      {/* Header Info Card */}
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 border-b border-hairline pb-5">
          <div className="space-y-1">
            <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
              REKOMENDASI HISTORIS (IMMUTABLE)
            </span>
            <h1 className="text-2xl font-normal tracking-tight text-ink mt-1">
              {data.run.topSpecializationName} ({data.run.topSpecializationCode})
            </h1>
            <p className="text-xs text-ash flex items-center gap-2 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-ash" />
              <span>
                Waktu Perhitungan:{" "}
                {new Date(data.run.createdAt).toLocaleString("id-ID")}
              </span>
            </p>
          </div>

          <div className="p-4 bg-bone rounded-xl text-center min-w-[140px] border border-hairline">
            <span className="text-[10px] uppercase tracking-caption text-ash block">
              SKOR AKHIR
            </span>
            <span className="text-2xl font-normal text-ink block mt-0.5 font-mono">
              {Number(data.run.topScore).toFixed(3)}
            </span>
          </div>
        </div>

        {/* Snapshot Weights used */}
        <div className="bg-bone p-4 rounded-xl text-xs space-y-1">
          <div className="text-[11px] uppercase tracking-caption text-ink font-medium">
            Snapshot Konfigurasi Bobot yang Digunakan pada Waktu Perhitungan:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-ash">
            <div>• C1 (Akademik): <span className="text-ink">{(data.weights.academicWeight * 100).toFixed(0)}%</span></div>
            <div>• C2 (Minat): <span className="text-ink">{(data.weights.interestWeight * 100).toFixed(0)}%</span></div>
            <div>• C3 (Karier): <span className="text-ink">{(data.weights.careerWeight * 100).toFixed(0)}%</span></div>
          </div>
        </div>
      </div>

      {/* Ranking & Calculations Table */}
      <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-normal uppercase tracking-caption text-ash border-b border-hairline pb-3">
          Rincian Skor, Utility, dan Kontribusi Bobot Lengkap
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-hairline text-left text-ash text-[11px] uppercase tracking-caption">
                <th className="py-3 px-3 font-normal">Rank</th>
                <th className="py-3 px-3 font-normal">Peminatan</th>
                <th className="py-3 px-3 text-right font-normal">Skor Akhir (V)</th>
                <th className="py-3 px-3 text-right font-normal">C1 (Raw)</th>
                <th className="py-3 px-3 text-right font-normal">C2 (Raw)</th>
                <th className="py-3 px-3 text-right font-normal">C3 (Raw)</th>
                <th className="py-3 px-3 text-right font-normal">Utility (U1, U2, U3)</th>
                <th className="py-3 px-3 text-right font-normal">Kontribusi (w×U)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {data.details.map((item) => (
                <tr
                  key={item.id}
                  className={
                    item.rank === 1 ? "bg-highlighter/10" : "hover:bg-bone/40 transition-colors"
                  }
                >
                  <td className="py-3 px-3">
                    <span
                      className={`w-6 h-6 inline-flex items-center justify-center rounded-md text-xs ${
                        item.rank === 1
                          ? "bg-highlighter text-ink font-medium"
                          : "bg-bone text-ash"
                      }`}
                    >
                      {item.rank}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-ink font-normal">
                    {item.specializationName} ({item.specializationCode})
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-ink text-sm">
                    {Number(item.finalScore).toFixed(3)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-ink">
                    {Number(item.academicScore).toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-ink">
                    {Number(item.interestScore).toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-ink">
                    {Number(item.careerScore).toFixed(1)}
                  </td>
                  <td className="py-3 px-3 text-right text-ash text-[11px] font-mono">
                    {Number(item.academicUtility).toFixed(3)} |{" "}
                    {Number(item.interestUtility).toFixed(3)} |{" "}
                    {Number(item.careerUtility).toFixed(3)}
                  </td>
                  <td className="py-3 px-3 text-right text-ash text-[11px] font-mono">
                    {Number(item.academicContribution).toFixed(3)} +{" "}
                    {Number(item.interestContribution).toFixed(3)} +{" "}
                    {Number(item.careerContribution).toFixed(3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Questionnaire Snapshot Review if available */}
      {data.run.questionnaireSnapshot && (
        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-4">
          <div className="border-b border-hairline pb-3">
            <h3 className="text-sm font-normal uppercase tracking-caption text-ash">
              Snapshot Respon Kuesioner Mahasiswa
            </h3>
            <p className="text-[11px] text-ash mt-0.5">
              Versi: {data.run.questionnaireSnapshot.version || "1.0"} • Tersimpan secara immutable
            </p>
          </div>

          <div className="divide-y divide-hairline text-xs">
            {data.run.questionnaireSnapshot.questions?.map((q) => {
              const val = data.run.questionnaireSnapshot?.answers?.[q.id];
              const labelMap: { [k: number]: string } = {
                1: "Sangat Tidak Sesuai (1)",
                2: "Tidak Sesuai (2)",
                3: "Cukup Sesuai (3)",
                4: "Sesuai (4)",
                5: "Sangat Sesuai (5)",
              };
              return (
                <div
                  key={q.id}
                  className="py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-ash uppercase tracking-caption">
                      No. {q.order}
                    </span>
                    <div className="text-ink">
                      "{q.statement}"
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-bone border border-hairline rounded-md text-ink text-xs shrink-0 self-end sm:self-auto">
                    {val ? labelMap[val] || val : "N/A"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
