"use client";

import { useEffect, useState } from "react";
import { Course, Specialization, SpecializationCourseMapping } from "@/shared/types";
import { Plus, Check, Link2, BookOpen } from "lucide-react";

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
      <div className="brutal-card p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[11px] font-bold px-2 py-0.5 bg-duck-orange border border-charcoal uppercase">
            KURIKULUM & PRASYARAT
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1">
            Mata Kuliah & Pemetaan Peminatan
          </h1>
          <p className="text-xs text-graphite">
            Mata kuliah yang dihubungkan ke suatu peminatan akan menjadi dasar perhitungan rata-rata skor Kriteria C1 (Akademik Relevan).
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-rainbow-coral/20 border-2 border-charcoal text-xs font-semibold">
          ⚠ {error}
        </div>
      )}

      {/* Grid: 1. Add course & list courses, 2. Mapping manager */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Courses list and creation */}
        <div className="space-y-6">
          <div className="brutal-card p-6 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
              <Plus className="w-4 h-4 text-duck-orange" />
              <span>Tambah Mata Kuliah Baru</span>
            </h3>

            <form onSubmit={handleAddCourse} className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">
                  Kode Mata Kuliah (Contoh: SI401)
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="SI401"
                  className="w-full px-3 py-2 brutal-input text-xs font-bold uppercase"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">
                  Nama Mata Kuliah
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Tata Kelola TI Enterprise"
                  className="w-full px-3 py-2 brutal-input text-xs"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={submittingCourse}
                className="w-full py-2.5 brutal-btn-primary text-xs uppercase"
              >
                {submittingCourse ? "Menyimpan..." : "+ Tambah Mata Kuliah"}
              </button>
            </form>
          </div>

          {/* List of Courses */}
          <div className="brutal-card overflow-hidden">
            <div className="p-4 bg-frost border-b-2 border-charcoal font-bold text-xs uppercase flex justify-between items-center">
              <span>Daftar Mata Kuliah ({courses.length})</span>
            </div>

            <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead className="sticky top-0 bg-chalk border-b border-charcoal">
                  <tr className="text-left">
                    <th className="p-3">Kode</th>
                    <th className="p-3">Nama Mata Kuliah</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/20">
                  {courses.map((c) => (
                    <tr key={c.id} className="hover:bg-ice/20">
                      <td className="p-3 font-bold">{c.code}</td>
                      <td className="p-3">{c.name}</td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() =>
                            handleToggleCourseActive(c.id, c.isActive)
                          }
                          className={`text-[10px] px-2 py-0.5 border border-charcoal font-bold uppercase ${
                            c.isActive
                              ? "bg-canary hover:bg-rainbow-coral hover:text-white"
                              : "bg-pencil text-white hover:bg-sky"
                          }`}
                        >
                          {c.isActive ? "AKTIF" : "OFF"}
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
        <div className="brutal-card p-6 space-y-5">
          <div className="border-b-2 border-charcoal pb-3 flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
                <Link2 className="w-4 h-4 text-sky" />
                <span>Pengaturan Hubungan Mata Kuliah & Peminatan</span>
              </h3>
              <p className="text-[11px] text-pencil">
                Tentukan mata kuliah mana saja yang menentukan skor akademik C1
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">
              Pilih Alternatif Peminatan:
            </label>
            <select
              value={selectedSpec}
              onChange={(e) => setSelectedSpec(e.target.value)}
              className="w-full p-2.5 brutal-input text-xs font-bold"
            >
              {specializations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.code} — {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span>Centang Mata Kuliah Relevan:</span>
              <span className="text-[11px] text-pencil">
                Terpilih: {selectedCourseIds.length} mata kuliah
              </span>
            </div>

            <div className="border-2 border-charcoal max-h-[300px] overflow-y-auto divide-y divide-charcoal/20 bg-frost">
              {courses.map((c) => {
                const checked = selectedCourseIds.includes(c.id);
                return (
                  <label
                    key={c.id}
                    className={`flex items-center gap-3 p-2.5 text-xs font-mono cursor-pointer transition-colors ${
                      checked ? "bg-ice" : "hover:bg-chalk"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleCheckboxCourse(c.id)}
                      className="w-4 h-4 rounded-[2px] border-2 border-charcoal"
                    />
                    <span className="font-bold text-charcoal">{c.code}</span>
                    <span className="text-graphite">{c.name}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            onClick={handleSaveMapping}
            disabled={savingMapping || !selectedSpec}
            className="w-full py-3 brutal-btn-primary text-xs uppercase font-bold flex items-center justify-center gap-2"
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
