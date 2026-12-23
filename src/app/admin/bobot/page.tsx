"use client";

import { useEffect, useState } from "react";
import { WeightConfiguration } from "@/shared/types";
import { CheckCircle2, History, Plus, AlertCircle } from "lucide-react";

export default function AdminWeightsPage() {
  const [weights, setWeights] = useState<WeightConfiguration[]>([]);
  const [loading, setLoading] = useState(true);

  // New weight inputs
  const [academic, setAcademic] = useState("0.50");
  const [interest, setInterest] = useState("0.30");
  const [career, setCareer] = useState("0.20");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const fetchWeights = () => {
    fetch("/api/admin/weights")
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setWeights(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchWeights();
  }, []);

  const totalSum =
    (parseFloat(academic) || 0) +
    (parseFloat(interest) || 0) +
    (parseFloat(career) || 0);

  const isTotalValid = Math.abs(totalSum - 1.0) < 0.0001;

  const handleCreateWeight = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!isTotalValid) {
      setError(
        `Total bobot saat ini adalah ${totalSum.toFixed(
          2
        )}. Total bobot harus tepat 1.00 (100%).`
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/weights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          academicWeight: parseFloat(academic),
          interestWeight: parseFloat(interest),
          careerWeight: parseFloat(career),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccess("Konfigurasi bobot baru berhasil dibuat dan diaktifkan!");
      fetchWeights();
    } catch (err: any) {
      setError(err.message || "Gagal membuat konfigurasi bobot.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
            PARAMETER METODE MAUT
          </span>
          <h1 className="text-2xl font-normal tracking-tight text-ink mt-1">
            Konfigurasi Bobot Kriteria
          </h1>
          <p className="text-xs text-ash mt-0.5">
            Perubahan bobot akan membuat versi baru secara immutable. Riwayat perhitungan lama tetap mempertahankan bobot pada saat dihitung.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-bone border border-hairline rounded-xl text-xs text-ink flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-ink shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3.5 bg-bone border border-hairline rounded-xl text-xs text-ink flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-ink shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Create & Activate New Weight Version */}
        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-5">
          <div className="border-b border-hairline pb-4 flex justify-between items-center">
            <h3 className="text-sm font-normal uppercase tracking-caption text-ash flex items-center gap-2">
              <Plus className="w-4 h-4 text-ink" />
              <span>Buat Versi Bobot Baru</span>
            </h3>
            <span
              className={`text-xs px-2.5 py-1 rounded-md border ${
                isTotalValid
                  ? "bg-bone border-hairline text-ink"
                  : "bg-paper border-hairline text-ash"
              }`}
            >
              Total: {(totalSum * 100).toFixed(1)}% {isTotalValid ? "✔ Valid" : "✖ Harus 100%"}
            </span>
          </div>

          <form onSubmit={handleCreateWeight} className="space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
                Kriteria C1: Akademik Relevan (Desimal 0 - 1)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={academic}
                onChange={(e) => setAcademic(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors font-mono"
                required
              />
              <span className="text-[11px] text-ash mt-1 block">
                Persentase: {(parseFloat(academic) * 100 || 0).toFixed(0)}%
              </span>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
                Kriteria C2: Minat Mahasiswa (Desimal 0 - 1)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors font-mono"
                required
              />
              <span className="text-[11px] text-ash mt-1 block">
                Persentase: {(parseFloat(interest) * 100 || 0).toFixed(0)}%
              </span>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
                Kriteria C3: Preferensi Karier (Desimal 0 - 1)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={career}
                onChange={(e) => setCareer(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors font-mono"
                required
              />
              <span className="text-[11px] text-ash mt-1 block">
                Persentase: {(parseFloat(career) * 100 || 0).toFixed(0)}%
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || !isTotalValid}
              className="w-full py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors disabled:opacity-50"
            >
              {submitting
                ? "Menyimpan & Mengaktifkan..."
                : "Aktifkan Versi Bobot Ini"}
            </button>
          </form>
        </div>

        {/* History of Weight Configurations */}
        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-4">
          <div className="border-b border-hairline pb-4 flex justify-between items-center">
            <h3 className="text-sm font-normal uppercase tracking-caption text-ash flex items-center gap-2">
              <History className="w-4 h-4 text-ink" />
              <span>Riwayat Versi Bobot ({weights.length})</span>
            </h3>
            <span className="text-[11px] text-ash">Hanya 1 yang Aktif</span>
          </div>

          {loading ? (
            <div className="text-center py-10 text-xs text-ash">
              Memuat data bobot...
            </div>
          ) : (
            <div className="space-y-3">
              {weights.map((w) => (
                <div
                  key={w.id}
                  className={`p-4 rounded-xl border border-hairline space-y-2 transition-colors ${
                    w.isActive ? "bg-bone" : "bg-paper hover:bg-bone/40"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-ink">
                      {w.isActive ? (
                        <span className="px-2 py-0.5 bg-highlighter text-ink rounded-md text-[10px] uppercase tracking-caption mr-2 font-medium">
                          SEDANG AKTIF
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-paper border border-hairline rounded-md text-[10px] uppercase tracking-caption mr-2 text-ash">
                          ARSIP
                        </span>
                      )}
                      <span className="font-mono text-ash text-[11px]">ID: {w.id.slice(0, 10)}...</span>
                    </span>
                    <span className="text-[11px] text-ash">
                      {new Date(w.createdAt).toLocaleDateString("id-ID")}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs pt-1">
                    <div>
                      <span className="text-ash block text-[10px] uppercase tracking-caption">
                        C1: AKADEMIK
                      </span>
                      <span className="font-mono text-ink">
                        {(w.academicWeight * 100).toFixed(0)}% ({w.academicWeight})
                      </span>
                    </div>
                    <div>
                      <span className="text-ash block text-[10px] uppercase tracking-caption">
                        C2: MINAT
                      </span>
                      <span className="font-mono text-ink">
                        {(w.interestWeight * 100).toFixed(0)}% ({w.interestWeight})
                      </span>
                    </div>
                    <div>
                      <span className="text-ash block text-[10px] uppercase tracking-caption">
                        C3: KARIER
                      </span>
                      <span className="font-mono text-ink">
                        {(w.careerWeight * 100).toFixed(0)}% ({w.careerWeight})
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
