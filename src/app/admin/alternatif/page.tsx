"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Specialization } from "@/shared/types";
import { Plus, Check, X, ShieldAlert, Layers } from "lucide-react";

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
      <div className="brutal-card p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 bg-sky border border-charcoal uppercase">
            MASTER DATA ALTERNATIF
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1">
            Pengelolaan Alternatif Peminatan
          </h1>
          <p className="text-xs text-graphite">
            Alternatif yang memiliki riwayat perhitungan tidak boleh dihapus secara permanen untuk menjaga integritas historis.
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-rainbow-coral/20 border-2 border-charcoal text-xs text-charcoal font-semibold">
          ⚠ {error}
        </div>
      )}

      {/* Form Tambah Alternatif */}
      <div className="brutal-card p-6 space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
          <Plus className="w-4 h-4 text-duck-orange" />
          <span>Tambah Alternatif Peminatan Baru</span>
        </h3>

        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Kode Alternatif (Contoh: A4)
            </label>
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="A4"
              className="w-full px-3 py-2 brutal-input text-xs font-bold uppercase"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-charcoal mb-1">
              Nama Peminatan
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Keamanan Siber"
              className="w-full px-3 py-2 brutal-input text-xs"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="py-2.5 px-4 brutal-btn-primary text-xs uppercase flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{submitting ? "Menyimpan..." : "Tambah Alternatif"}</span>
          </button>
        </form>
      </div>

      {/* Table of Alternatives */}
      <div className="brutal-card overflow-hidden">
        <div className="p-4 bg-frost border-b-2 border-charcoal font-bold text-xs uppercase flex justify-between items-center">
          <span>Daftar Alternatif Terdaftar ({list.length})</span>
          <span className="text-[11px] text-pencil">Status Aktif / Non-Aktif</span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-xs font-mono">Memuat alternatif...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs font-mono border-collapse">
              <thead>
                <tr className="bg-chalk border-b-2 border-charcoal text-left">
                  <th className="p-3.5">Kode</th>
                  <th className="p-3.5">Nama Alternatif Peminatan</th>
                  <th className="p-3.5 text-center">Status</th>
                  <th className="p-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/20">
                {list.map((alt) => (
                  <tr key={alt.id} className="hover:bg-ice/20">
                    <td className="p-3.5 font-bold">
                      <span className="px-2 py-0.5 bg-frost border border-charcoal">
                        {alt.code}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold">{alt.name}</td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`text-[10px] px-2 py-0.5 border border-charcoal font-bold uppercase ${
                          alt.isActive ? "bg-canary text-charcoal" : "bg-pencil text-white"
                        }`}
                      >
                        {alt.isActive ? "AKTIF" : "NON-AKTIF"}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => handleToggle(alt.id, alt.isActive)}
                        className={`px-3 py-1 border border-charcoal text-[11px] font-bold ${
                          alt.isActive
                            ? "bg-frost hover:bg-rainbow-coral hover:text-white"
                            : "bg-frost hover:bg-sky"
                        }`}
                      >
                        {alt.isActive ? "Non-Aktifkan" : "Aktifkan"}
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
