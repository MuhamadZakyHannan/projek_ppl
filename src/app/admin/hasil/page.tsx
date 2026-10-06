"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecommendationRun } from "@/shared/types";
import { Search, ArrowRight, FileSpreadsheet, ChevronLeft, ChevronRight } from "lucide-react";
import DisclaimerBanner from "@/components/DisclaimerBanner";

export default function AdminResultsPage() {
  const [list, setList] = useState<RecommendationRun[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  const fetchResults = (currentPage = 1, currentSearch = "") => {
    setLoading(true);
    const query = new URLSearchParams({
      page: String(currentPage),
      limit: "10",
      ...(currentSearch ? { search: currentSearch } : {}),
    });

    fetch(`/api/admin/results?${query.toString()}`)
      .then((res) => res.json())
      .then((res) => {
        setList(res.data || []);
        setTotal(res.total || 0);
        setTotalPages(res.totalPages || 1);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchResults(page, search);
  }, [page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchResults(1, search);
  };

  return (
    <div className="space-y-6">
      <div className="brutal-card p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 bg-rainbow-mint border border-charcoal uppercase">
            AUDIT & VALIDASI MAHASISWA
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1">
            Rekapitulasi Hasil Rekomendasi
          </h1>
          <p className="text-xs text-graphite">
            Semua hasil tersimpan bersifat immutable. Admin dapat memeriksa rincian perhitungan tetapi tidak dapat mengubah skor atau ranking secara manual.
          </p>
        </div>
      </div>

      <DisclaimerBanner />

      {/* Search and Filters */}
      <div className="brutal-card p-4">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berdasarkan NIM, Nama Mahasiswa, atau Peminatan..."
              className="w-full pl-9 pr-3 py-2 brutal-input text-xs font-mono"
            />
            <Search className="w-4 h-4 text-pencil absolute left-3 top-2.5" />
          </div>

          <button
            type="submit"
            className="px-5 py-2 brutal-btn-primary text-xs uppercase"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Table of Results */}
      <div className="brutal-card overflow-hidden">
        <div className="p-4 bg-frost border-b-2 border-charcoal font-bold text-xs uppercase flex justify-between items-center">
          <span>Daftar Rekomendasi ({total} Total)</span>
          <span className="text-[11px] text-pencil">
            Halaman {page} dari {totalPages}
          </span>
        </div>

        {loading ? (
          <div className="text-center py-10 text-xs font-mono">
            Memuat data rekomendasi...
          </div>
        ) : list.length === 0 ? (
          <div className="text-center py-10 text-xs text-pencil">
            Tidak ditemukan data rekomendasi yang cocok.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono border-collapse">
              <thead>
                <tr className="bg-chalk border-b-2 border-charcoal text-left">
                  <th className="p-3">Waktu</th>
                  <th className="p-3">NIM</th>
                  <th className="p-3">Nama Mahasiswa</th>
                  <th className="p-3">Peminatan Terpilih (Rank 1)</th>
                  <th className="p-3 text-right">Skor Akhir (V)</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/20">
                {list.map((r) => (
                  <tr key={r.id} className="hover:bg-ice/20">
                    <td className="p-3 text-graphite">
                      {new Date(r.createdAt).toLocaleString("id-ID")}
                    </td>
                    <td className="p-3 font-bold">{r.studentNim || "-"}</td>
                    <td className="p-3">{r.studentName || "Mahasiswa"}</td>
                    <td className="p-3 font-bold">
                      <span className="px-2 py-0.5 bg-canary border border-charcoal text-[10px] mr-2">
                        {r.topSpecializationCode}
                      </span>
                      {r.topSpecializationName}
                    </td>
                    <td className="p-3 text-right font-bold text-sm">
                      {Number(r.topScore).toFixed(3)}
                    </td>
                    <td className="p-3 text-right">
                      <Link
                        href={`/admin/hasil/${r.id}`}
                        className="px-3 py-1 bg-frost border border-charcoal hover:bg-sky text-xs font-bold inline-flex items-center gap-1"
                      >
                        <span>Rincian</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Controls */}
        <div className="p-4 bg-frost border-t border-charcoal/20 flex justify-between items-center text-xs">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="px-3 py-1 brutal-btn-secondary text-xs flex items-center gap-1 disabled:opacity-50"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Sebelumnya</span>
          </button>

          <span className="text-pencil">
            Halaman {page} dari {totalPages}
          </span>

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="px-3 py-1 brutal-btn-secondary text-xs flex items-center gap-1 disabled:opacity-50"
          >
            <span>Selanjutnya</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
