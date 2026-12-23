"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecommendationRun } from "@/shared/types";
import { Search, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
            AUDIT & VALIDASI MAHASISWA
          </span>
          <h1 className="text-2xl font-normal tracking-tight text-ink mt-1">
            Rekapitulasi Hasil Rekomendasi
          </h1>
          <p className="text-xs text-ash mt-0.5">
            Semua hasil tersimpan bersifat immutable. Admin dapat memeriksa rincian perhitungan tetapi tidak dapat mengubah skor atau ranking secara manual.
          </p>
        </div>
      </div>

      <DisclaimerBanner />

      {/* Search and Filters */}
      <div className="bg-paper border border-hairline rounded-2xl p-4">
        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berdasarkan NIM, Nama Mahasiswa, atau Peminatan..."
              className="w-full pl-9 pr-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
            />
            <Search className="w-4 h-4 text-ash absolute left-3 top-3" />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Table of Results */}
      <div className="bg-paper border border-hairline rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-hairline text-xs flex justify-between items-center text-ash">
          <span className="text-[11px] uppercase tracking-caption text-ink font-medium">
            Daftar Rekomendasi ({total} Total)
          </span>
          <span className="text-[11px]">
            Halaman {page} dari {totalPages}
          </span>
        </div>

        {loading ? (
          <div className="text-center py-12 text-xs text-ash">
            Memuat data rekomendasi...
          </div>
        ) : list.length === 0 ? (
          <div className="text-center py-12 text-xs text-ash">
            Tidak ada riwayat rekomendasi ditemukan.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-hairline text-left text-ash text-[11px] uppercase tracking-caption">
                  <th className="py-3 px-4 font-normal">Waktu Eksekusi</th>
                  <th className="py-3 px-4 font-normal">Mahasiswa (NIM)</th>
                  <th className="py-3 px-4 font-normal">Rekomendasi Utama (Rank 1)</th>
                  <th className="py-3 px-4 text-right font-normal">Skor Akhir (V)</th>
                  <th className="py-3 px-4 text-right font-normal">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {list.map((r) => (
                  <tr key={r.id} className="hover:bg-bone/60 transition-colors">
                    <td className="py-3 px-4 text-ash">
                      {new Date(r.createdAt).toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-4 text-ink">
                      <div>{r.studentName || "Mahasiswa"}</div>
                      <div className="text-[11px] text-ash font-mono">{r.studentNim || "-"}</div>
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
                        href={`/admin/hasil/${r.id}`}
                        className="px-3 py-1 bg-paper border border-hairline rounded-md hover:bg-bone text-xs text-ink inline-flex items-center gap-1 transition-colors"
                      >
                        <span>Audit Perhitungan</span>
                        <ArrowRight className="w-3.5 h-3.5 text-ash" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-hairline flex justify-between items-center text-xs">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-3 py-1.5 bg-paper border border-hairline rounded-md hover:bg-bone disabled:opacity-40 flex items-center gap-1 text-ink transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>

            <span className="text-[11px] text-ash">
              {page} / {totalPages}
            </span>

            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-3 py-1.5 bg-paper border border-hairline rounded-md hover:bg-bone disabled:opacity-40 flex items-center gap-1 text-ink transition-colors"
            >
              <span>Selanjutnya</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
