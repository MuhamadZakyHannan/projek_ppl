"use client";

import { useEffect, useState } from "react";
import { WeightConfiguration } from "@/shared/types";
import { Sliders, CheckCircle2, History, Plus, AlertCircle } from "lucide-react";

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
      <div className="brutal-card p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 bg-rainbow-coral text-white border border-charcoal uppercase">
            PARAMETER METODE MAUT
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1">
            Konfigurasi Bobot Kriteria
          </h1>
          <p className="text-xs text-graphite">
            Perubahan bobot akan membuat versi baru secara immutable. Riwayat perhitungan lama tetap mempertahankan bobot pada saat dihitung.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-rainbow-coral/20 border-2 border-charcoal text-xs text-charcoal font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rainbow-coral shrink-0" />
          <span>⚠ {error}</span>
        </div>
      )}

      {success && (
        <div className="p-3 bg-rainbow-mint/20 border-2 border-charcoal text-xs text-charcoal font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-rainbow-mint shrink-0" />
          <span>✔ {success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Create & Activate New Weight Version */}
        <div className="brutal-card p-6 space-y-5">
          <div className="border-b-2 border-charcoal pb-3 flex justify-between items-center">
            <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <Plus className="w-4 h-4 text-duck-orange" />
              <span>Buat Versi Bobot Baru</span>
            </h3>
            <span
              className={`text-xs font-bold px-2.5 py-1 border border-charcoal ${
                isTotalValid
                  ? "bg-canary text-charcoal"
                  : "bg-rainbow-coral text-white"
              }`}
            >
              Total: {(totalSum * 100).toFixed(1)}% {isTotalValid ? "✔ Valid" : "✖ Harus 100%"}
            </span>
          </div>

          <form onSubmit={handleCreateWeight} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1">
                Kriteria C1: Akademik Relevan (Desimal 0 - 1)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={academic}
                onChange={(e) => setAcademic(e.target.value)}
                className="w-full px-3 py-2 brutal-input text-xs font-bold"
                required
              />
              <span className="text-[10px] text-pencil">
                Persentase: {(parseFloat(academic) * 100 || 0).toFixed(0)}%
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Kriteria C2: Minat Mahasiswa (Desimal 0 - 1)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full px-3 py-2 brutal-input text-xs font-bold"
                required
              />
              <span className="text-[10px] text-pencil">
                Persentase: {(parseFloat(interest) * 100 || 0).toFixed(0)}%
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">
                Kriteria C3: Preferensi Karier (Desimal 0 - 1)
              </label>
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                value={career}
                onChange={(e) => setCareer(e.target.value)}
                className="w-full px-3 py-2 brutal-input text-xs font-bold"
                required
              />
              <span className="text-[10px] text-pencil">
                Persentase: {(parseFloat(career) * 100 || 0).toFixed(0)}%
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting || !isTotalValid}
              className="w-full py-3 brutal-btn-primary text-xs uppercase font-bold"
            >
              {submitting
                ? "Menyimpan & Mengaktifkan..."
                : "Aktifkan Versi Bobot Ini"}
            </button>
          </form>
        </div>

        {/* History of Weight Configurations */}
        <div className="brutal-card p-6 space-y-4">
          <div className="border-b-2 border-charcoal pb-3 flex justify-between items-center">
            <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <History className="w-4 h-4 text-sky" />
              <span>Riwayat Versi Bobot ({weights.length})</span>
            </h3>
            <span className="text-[11px] text-pencil">Hanya 1 yang Aktif</span>
          </div>

          {loading ? (
            <div className="text-center py-8 text-xs font-mono">
              Memuat data bobot...
            </div>
          ) : (
            <div className="space-y-3">
              {weights.map((w) => (
                <div
                  key={w.id}
                  className={`p-4 border-2 border-charcoal space-y-2 ${
                    w.isActive ? "bg-canary/20 shadow-brutal-sm" : "bg-frost"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold">
                      {w.isActive ? (
                        <span className="px-2 py-0.5 bg-canary border border-charcoal text-[10px] uppercase mr-2 font-bold">
                          SEDANG AKTIF
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-chalk border border-charcoal text-[10px] uppercase mr-2 text-pencil">
                          ARSIP
                        </span>
                      )}
                      ID: {w.id.slice(0, 10)}...
                    </span>
                    <span className="text-[10px] text-pencil">
                      {new Date(w.createdAt).toLocaleDateString("id-ID")}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono pt-1">
                    <div>
                      <span className="text-graphite block text-[10px]">
                        C1: AKADEMIK
                      </span>
                      <span className="font-bold">
                        {(w.academicWeight * 100).toFixed(0)}% ({w.academicWeight})
                      </span>
                    </div>
                    <div>
                      <span className="text-graphite block text-[10px]">
                        C2: MINAT
                      </span>
                      <span className="font-bold">
                        {(w.interestWeight * 100).toFixed(0)}% ({w.interestWeight})
                      </span>
                    </div>
                    <div>
                      <span className="text-graphite block text-[10px]">
                        C3: KARIER
                      </span>
                      <span className="font-bold">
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
