"use client";

import { useEffect, useState } from "react";
import { Course, Specialization, SpecializationCourseMapping } from "@/shared/types";
import { Plus, Link2 } from "lucide-react";

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [mappings, setMappings] = useState<SpecializationCourseMapping[]>([]);
  const [loading, setLoading] = useState(true);

  // Form add course
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [submittingCourse, setSubmittingCourse] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mapping editor
  const [selectedSpec, setSelectedSpec] = useState<string>("");
  const [selectedCourseIds, setSelectedCourseIds] = useState<string[]>([]);
  const [savingMapping, setSavingMapping] = useState(false);

  const fetchData = () => {
    Promise.all([
      fetch("/api/admin/courses").then((r) => r.json()),
      fetch("/api/admin/mappings").then((r) => r.json()),
    ])
      .then(([courseRes, mapRes]) => {
        if (courseRes.data) setCourses(courseRes.data);
        if (mapRes.specializations) {
          setSpecializations(mapRes.specializations);
          if (!selectedSpec && mapRes.specializations.length > 0) {
            setSelectedSpec(mapRes.specializations[0].id);
          }
        }
        if (mapRes.mappings) setMappings(mapRes.mappings);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update selectedCourseIds when selectedSpec changes
  useEffect(() => {
    if (!selectedSpec) return;
    const currentMapped = mappings
      .filter((m) => m.specializationId === selectedSpec)
      .map((m) => m.courseId);
    setSelectedCourseIds(currentMapped);
  }, [selectedSpec, mappings]);

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittingCourse(true);
    try {
      const res = await fetch("/api/admin/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setCode("");
      setName("");
      fetchData();
    } catch (err: any) {
      setError(err.message || "Gagal menambah mata kuliah.");
    } finally {
      setSubmittingCourse(false);
    }
  };

  const handleToggleCourseActive = async (id: string, currentActive: boolean) => {
    try {
      const res = await fetch("/api/admin/courses", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isActive: !currentActive }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      fetchData();
    } catch (err: any) {
      alert(err.message || "Gagal mengubah status mata kuliah.");
    }
  };

  const handleCheckboxCourse = (courseId: string) => {
    setSelectedCourseIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSaveMapping = async () => {
    if (!selectedSpec) return;
    setSavingMapping(true);
    try {
      const res = await fetch("/api/admin/mappings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          specializationId: selectedSpec,
          courseIds: selectedCourseIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      alert("Pemetaan mata kuliah berhasil disimpan!");
      fetchData();
    } catch (err: any) {
      alert(err.message || "Gagal menyimpan pemetaan.");
    } finally {
      setSavingMapping(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-paper border border-hairline rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] px-2.5 py-0.5 bg-bone border border-hairline rounded-md uppercase tracking-caption text-ash font-normal">
            KURIKULUM & PRASYARAT
          </span>
          <h1 className="text-2xl font-normal tracking-tight text-ink mt-1">
            Mata Kuliah & Pemetaan Peminatan
          </h1>
          <p className="text-xs text-ash mt-0.5">
            Mata kuliah yang dihubungkan ke suatu peminatan akan menjadi dasar perhitungan rata-rata skor Kriteria C1 (Akademik Relevan).
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 bg-bone border border-hairline rounded-xl text-xs text-ink flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-ink shrink-0"></span>
          <span>{error}</span>
        </div>
      )}

      {/* Grid: 1. Add course & list courses, 2. Mapping manager */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Courses list and creation */}
        <div className="space-y-6">
          <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-normal uppercase tracking-caption text-ash flex items-center gap-2">
              <Plus className="w-4 h-4 text-ink" />
              <span>Tambah Mata Kuliah Baru</span>
            </h3>

            <form onSubmit={handleAddCourse} className="space-y-3">
              <div>
                <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
                  Kode Mata Kuliah (Contoh: SI401)
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="SI401"
                  className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink font-mono uppercase outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
                  Nama Mata Kuliah
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Tata Kelola TI Enterprise"
                  className="w-full px-3.5 py-2.5 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submittingCourse}
                className="w-full py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors disabled:opacity-50"
              >
                {submittingCourse ? "Menyimpan..." : "+ Tambah Mata Kuliah"}
              </button>
            </form>
          </div>

          {/* List of Courses */}
          <div className="bg-paper border border-hairline rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-hairline text-xs font-normal uppercase tracking-caption text-ash flex justify-between items-center">
              <span>Daftar Mata Kuliah ({courses.length})</span>
            </div>

            <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
              <table className="w-full text-xs border-collapse">
                <thead className="sticky top-0 bg-bone border-b border-hairline">
                  <tr className="text-left text-ash text-[11px] uppercase tracking-caption">
                    <th className="py-2.5 px-4 font-normal">Kode</th>
                    <th className="py-2.5 px-4 font-normal">Nama Mata Kuliah</th>
                    <th className="py-2.5 px-4 text-right font-normal">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {courses.map((c) => (
                    <tr key={c.id} className="hover:bg-bone/60 transition-colors">
                      <td className="py-2.5 px-4 font-mono text-ink">{c.code}</td>
                      <td className="py-2.5 px-4 text-ink">{c.name}</td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          onClick={() => handleToggleCourseActive(c.id, c.isActive)}
                          className={`text-[10px] px-2 py-0.5 rounded-md uppercase tracking-caption transition-colors ${
                            c.isActive
                              ? "bg-bone text-ink border border-hairline hover:bg-hairline/60"
                              : "bg-bone text-ash"
                          }`}
                        >
                          {c.isActive ? "Aktif" : "Nonaktif"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Specialization Course Mapping Editor */}
        <div className="bg-paper border border-hairline rounded-2xl p-6 space-y-5">
          <div className="border-b border-hairline pb-4">
            <h3 className="text-sm font-normal uppercase tracking-caption text-ash flex items-center gap-2">
              <Link2 className="w-4 h-4 text-ink" />
              <span>Pengaturan Hubungan Mata Kuliah & Peminatan</span>
            </h3>
            <p className="text-xs text-ash mt-0.5">
              Tentukan mata kuliah mana saja yang menentukan skor akademik C1
            </p>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-caption text-ash mb-1.5 font-normal">
              Pilih Alternatif Peminatan:
            </label>
            <select
              value={selectedSpec}
              onChange={(e) => setSelectedSpec(e.target.value)}
              className="w-full px-3 py-2 bg-paper border border-hairline rounded-[10px] text-xs text-ink outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors"
            >
              {specializations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[11px] uppercase tracking-caption text-ash">Centang Mata Kuliah Relevan:</span>
              <span className="text-[11px] text-ash">
                Terpilih: <strong className="text-ink font-normal">{selectedCourseIds.length}</strong> mata kuliah
              </span>
            </div>

            <div className="border border-hairline rounded-xl max-h-[300px] overflow-y-auto divide-y divide-hairline bg-paper">
              {courses.map((c) => {
                const checked = selectedCourseIds.includes(c.id);
                return (
                  <label
                    key={c.id}
                    className={`flex items-center gap-3 p-2.5 text-xs cursor-pointer transition-colors ${
                      checked ? "bg-bone" : "hover:bg-bone/40"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleCheckboxCourse(c.id)}
                      className="w-4 h-4 rounded-[4px] border-hairline text-ink accent-ink"
                    />
                    <span className="font-mono text-ink text-[11px]">{c.code}</span>
                    <span className="text-ash">{c.name}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleSaveMapping}
            disabled={savingMapping || !selectedSpec}
            className="w-full py-2.5 bg-highlighter text-ink rounded-md hover:bg-[#d8e51b] font-medium text-xs tracking-wide transition-colors disabled:opacity-50"
          >
            <span>
              {savingMapping
                ? "Menyimpan Pemetaan..."
                : "Simpan Pemetaan Peminatan Terpilih"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
