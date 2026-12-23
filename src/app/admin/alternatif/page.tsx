"use client";

import { useEffect, useState } from "react";
import { Specialization } from "@/shared/types";
import { Plus, Check, X } from "lucide-react";

export default function AdminSpecializationsPage() {
  const [list, setList] = useState<Specialization[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fetchList = () => {
    fetch("/api/admin/alternatif")
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setList(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/alternatif", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setCode("");
      setName("");
      fetchList();
    } catch (err: any) {
      setError(err.message || "Gagal menambah alternatif.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch("/api/admin/alternatif", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentActive }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      fetchList();
    } catch (err: any) {
      alert(err.message || "Gagal mengubah status.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
            MASTER DATA ALTERNATIF
          </span>
          <h1 className="text-2xl font-normal tracking-tight text-ink mt-1">
            Pengelolaan Alternatif Peminatan
          </h1>
          <p className="text-xs text-ash mt-0.5">
            Alternatif yang memiliki riwayat perhitungan tidak boleh dihapus secara permanen untuk menjaga integritas historis.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-bone border border-hairline rounded-xl text-xs text-ink flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-ink shrink-0"></span>
          <span>{error}</span>
        </div>
      )}

      {/* Form Tambah Alternatif */}
      <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-normal uppercase tracking-caption text-ash flex items-center gap-2">
          <Plus className="w-4 h-4 text-ink" />
          <span>Tambah Alternatif Peminatan Baru</span>
        </h3>

        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
              Kode Alternatif (Contoh: A4)
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="A4"
              className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink font-mono outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
              Nama Bidang Peminatan
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Keamanan Siber"
              className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors disabled:opacity-50"
          >
            {submitting ? "Menyimpan..." : "+ Tambah Alternatif"}
          </button>
        </form>
      </div>

      {/* Tabel Alternatif */}
      <div className="bg-paper border border-hairline rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-hairline text-xs font-normal uppercase tracking-caption text-ash">
          Daftar Master Alternatif
        </div>

        {loading ? (
          <div className="text-center py-12 text-xs text-ash">
            Memuat daftar alternatif...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="border-b border-hairline text-left text-ash text-[11px] uppercase tracking-caption">
                  <th className="py-3 px-4 font-normal">Kode</th>
                  <th className="py-3 px-4 font-normal">Nama Alternatif Peminatan</th>
                  <th className="py-3 px-4 font-normal">Status</th>
                  <th className="py-3 px-4 text-right font-normal">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {list.map((item) => (
                  <tr key={item.id} className="hover:bg-bone/60 transition-colors">
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 bg-bone border border-hairline rounded-md text-[11px] font-mono text-ink">
                        {item.code}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-ink font-normal">{item.name}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] uppercase tracking-caption font-normal ${
                          item.isActive
                            ? "bg-bone text-ink border border-hairline"
                            : "bg-bone text-ash"
                        }`}
                      >
                        {item.isActive ? "Aktif" : "Non-Aktif"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => handleToggle(item.id, item.isActive)}
                        className="px-3 py-1 bg-paper border border-hairline rounded-md hover:bg-bone text-[11px] text-ink transition-colors"
                      >
                        {item.isActive ? "Nonaktifkan" : "Aktifkan"}
                      </button>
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
