"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { RecommendationFullView } from "@/shared/types";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { ArrowLeft, User, Calendar, ShieldCheck } from "lucide-react";

export default function AdminResultDetailPage() {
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
      <div className="brutal-card p-12 text-center text-xs font-mono">
        Memuat rincian audit rekomendasi...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="brutal-card p-8 space-y-4 text-center">
        <div className="text-sm font-bold text-rainbow-coral">
          ⚠ {error || "Data rekomendasi tidak ditemukan."}
        </div>
        <Link
          href="/admin/hasil"
          className="inline-block px-4 py-2 brutal-btn-secondary text-xs uppercase"
        >
          Kembali ke Rekap
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/hasil"
          className="px-3 py-1.5 brutal-btn-secondary text-xs uppercase flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Rekap</span>
        </Link>

        <span className="text-[11px] font-mono text-pencil">
          ID Run: {data.run.id}
        </span>
      </div>

      <DisclaimerBanner />

      {/* Admin Audit Header */}
      <div className="brutal-card p-6 bg-frost space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b-2 border-charcoal pb-4">
          <div className="space-y-1">
            <span className="text-[11px] font-bold px-2 py-0.5 bg-canary border border-charcoal uppercase flex items-center gap-1.5 w-fit">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>AUDIT RINCIAN REKOMENDASI MAHASISWA</span>
            </span>
            <h1 className="text-2xl font-black uppercase mt-1">
              {data.run.studentName || "Mahasiswa"}
            </h1>
            <p className="text-xs text-graphite font-mono">
              NIM: {data.run.studentNim || "-"} • Waktu Eksekusi:{" "}
              {new Date(data.run.createdAt).toLocaleString("id-ID")}
            </p>
          </div>

          <div className="p-4 bg-cream-canvas border-2 border-charcoal text-center min-w-[160px] shadow-brutal-sm">
            <span className="text-[10px] font-bold text-graphite block uppercase">
              REKOMENDASI TERPILIH
            </span>
            <span className="text-xl font-black block my-1">
              {data.run.topSpecializationName}
            </span>
            <span className="text-xs font-bold text-duck-orange block">
              Skor: {Number(data.run.topScore).toFixed(3)}
            </span>
          </div>
        </div>

        {/* Weight Snapshot info */}
        <div className="bg-chalk p-3.5 border border-charcoal text-xs space-y-1">
          <div className="font-bold text-charcoal">
            Snapshot Bobot Kriteria yang Digunakan:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 font-mono">
            <div>• C1 (Akademik Relevan): {(data.weights.academicWeight * 100).toFixed(0)}%</div>
            <div>• C2 (Minat Pribadi): {(data.weights.interestWeight * 100).toFixed(0)}%</div>
            <div>• C3 (Preferensi Karier): {(data.weights.careerWeight * 100).toFixed(0)}%</div>
          </div>
        </div>
      </div>

      {/* Audit Matrix Breakdown Table */}
      <div className="brutal-card p-6 space-y-4">
        <h3 className="text-base font-bold uppercase tracking-tight border-b-2 border-charcoal pb-3">
          MATRIKS EVALUASI & PERHITUNGAN MAUT
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono border-collapse">
            <thead>
              <tr className="bg-chalk border-b-2 border-charcoal text-left">
                <th className="p-3">Rank</th>
                <th className="p-3">Peminatan</th>
                <th className="p-3 text-right">Skor Akhir (V)</th>
                <th className="p-3 text-right">C1 (Akad)</th>
                <th className="p-3 text-right">C2 (Minat)</th>
                <th className="p-3 text-right">C3 (Karier)</th>
                <th className="p-3 text-right">Utility (U1, U2, U3)</th>
                <th className="p-3 text-right">Kontribusi Bobot (w×U)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/20">
              {data.details.map((item) => (
                <tr
                  key={item.id}
                  className={
                    item.rank === 1 ? "bg-canary/20 font-bold" : "hover:bg-ice/20"
                  }
                >
                  <td className="p-3">
                    <span
                      className={`w-6 h-6 inline-flex items-center justify-center border border-charcoal ${
                        item.rank === 1
                          ? "bg-canary font-black"
                          : "bg-frost text-graphite"
                      }`}
                    >
                      {item.rank}
                    </span>
                  </td>
                  <td className="p-3 font-bold">
                    {item.specializationName} ({item.specializationCode})
                  </td>
                  <td className="p-3 text-right font-extrabold text-sm">
                    {Number(item.finalScore).toFixed(3)}
                  </td>
                  <td className="p-3 text-right">
                    {Number(item.academicScore).toFixed(1)}
                  </td>
                  <td className="p-3 text-right">
                    {Number(item.interestScore).toFixed(1)}
                  </td>
                  <td className="p-3 text-right">
                    {Number(item.careerScore).toFixed(1)}
                  </td>
                  <td className="p-3 text-right text-graphite text-[11px]">
                    {Number(item.academicUtility).toFixed(3)} |{" "}
                    {Number(item.interestUtility).toFixed(3)} |{" "}
                    {Number(item.careerUtility).toFixed(3)}
                  </td>
                  <td className="p-3 text-right text-graphite text-[11px]">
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
        <div className="brutal-card p-6 space-y-4">
          <div className="border-b-2 border-charcoal pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold uppercase tracking-tight">
                Snapshot Respon Kuesioner Mahasiswa (Audit)
              </h3>
              <p className="text-xs text-pencil">
                Versi Kuesioner: {data.run.questionnaireSnapshot.version || "1.0"} • Catatan Jawaban Asli
              </p>
            </div>
          </div>

          <div className="divide-y divide-charcoal/20 text-xs font-mono">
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
                    <span className="text-[10px] text-pencil font-bold">
                      No. {q.order} {q.specializationCode ? `[${q.specializationCode} - ${q.dimension}]` : ""}
                    </span>
                    <div className="font-medium text-charcoal">
                      "{q.statement}"
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-canary border border-charcoal font-bold text-xs shrink-0 self-end sm:self-auto">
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
