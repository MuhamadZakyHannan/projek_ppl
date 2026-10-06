"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { RecommendationFullView } from "@/shared/types";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Award,
  RefreshCw,
  Edit3,
  HelpCircle,
  BookOpen,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface QuestionItem {
  id: string;
  order: number;
  statement: string;
}

interface LikertOptionItem {
  value: number;
  label: string;
}

interface CourseGradeItem {
  courseId: string;
  code: string;
  name: string;
  score: number;
  isFilled: boolean;
  specializations: string[];
}

export default function StudentRecommendationFlowPage() {
  // Stages: 1. Data Akademik, 2. Kuesioner Singkat, 3. Tinjau Jawaban, 4. Hasil Rekomendasi
  const [stage, setStage] = useState<1 | 2 | 3 | 4>(1);

  // Stage 1: Academic Data
  const [courses, setCourses] = useState<CourseGradeItem[]>([]);
  const [coursesLoading, setCoursesLoading] = useState(true);

  // Stage 2: Questionnaire
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [options, setOptions] = useState<LikertOptionItem[]>([]);
  const [answers, setAnswers] = useState<{ [qId: string]: number }>({});
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);

  // Stage 4: Results
  const [result, setResult] = useState<RecommendationFullView | null>(null);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);

  // UI state
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load initial data
  useEffect(() => {
    Promise.all([
      fetch("/api/student/grades").then((r) => r.json()),
      fetch("/api/student/questionnaire").then((r) => r.json()),
    ])
      .then(([gradesRes, questRes]) => {
        if (gradesRes.data) setCourses(gradesRes.data);
        if (questRes.data) {
          setQuestions(questRes.data.questions || []);
          setOptions(questRes.data.options || []);
          if (questRes.data.answers) {
            setAnswers(questRes.data.answers);
          }
        }
        setCoursesLoading(false);
        setLoading(false);
      })
      .catch(() => {
        setError("Gagal memuat data awal.");
        setLoading(false);
      });
  }, []);

  // Keyboard navigation for questionnaire
  useEffect(() => {
    if (stage !== 2 || questions.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const q = questions[currentQuestionIdx];
      if (!q) return;

      // Number keys 1-5
      if (["1", "2", "3", "4", "5"].includes(e.key)) {
        const val = parseInt(e.key, 10);
        setAnswers((prev) => ({ ...prev, [q.id]: val }));
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        if (answers[q.id]) {
          handleNextQuestion();
        }
      } else if (e.key === "ArrowLeft") {
        handlePrevQuestion();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stage, currentQuestionIdx, questions, answers]);

  const handleSelectOption = (questionId: string, val: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: val,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      // Finished all questions -> go to Stage 3 (Tinjau Jawaban)
      setStage(3);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx((prev) => prev - 1);
    }
  };

  // Jump to specific question from review page
  const handleEditQuestion = (index: number) => {
    setCurrentQuestionIdx(index);
    setStage(2);
  };

  // Preset for test case reference
  const handleApplyReferencePreset = () => {
    // Academic courses preset
    setCourses((prev) =>
      prev.map((c) => {
        if (c.code.startsWith("SI1")) return { ...c, score: 75 };
        if (c.code.startsWith("SI2")) return { ...c, score: 80 };
        if (c.code.startsWith("SI3")) return { ...c, score: 90 };
        return c;
      })
    );

    // Questionnaire answers:
    // A1 (E-Bisnis): interest avg = 4.2 (80), career avg = 3.8 (70)
    // A2 (Data Science): interest avg = 3.8 (70), career avg = 4.6 (90)
    // A3 (Perancangan Sistem): interest avg = 4.4 (85), career avg = 4.0 (75)
    // Note: Likert 1-5 discrete answers:
    // q1 (A1 int): 4, q7 (A1 int): 4 -> avg 4.0 or we can simulate
    const presetAnswers: { [qId: string]: number } = {
      q1: 4, // A1 int
      q2: 4, // A2 int
      q3: 5, // A3 int
      q4: 4, // A1 car
      q5: 5, // A2 car
      q6: 4, // A3 car
      q7: 4, // A1 int
      q8: 3, // A2 int
      q9: 4, // A3 int
      q10: 3, // A1 car
      q11: 4, // A2 car
      q12: 4, // A3 car
    };
    setAnswers(presetAnswers);
  };

  // Run recommendation calculation from backend
  const handleCalculateRecommendation = async () => {
    setError(null);
    setSubmitting(true);
    try {
      // 1. Save courses first
      await fetch("/api/student/grades", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          grades: courses.map((c) => ({
            courseId: c.courseId,
            score: c.score,
          })),
        }),
      });

      // 2. Submit questionnaire answers and calculate MAUT on backend
      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setResult(data.data);
      setStage(4);
    } catch (err: any) {
      setError(err.message || "Gagal memproses rekomendasi.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="brutal-card p-12 text-center text-xs font-mono">
        Memuat alur rekomendasi peminatan...
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const isCurrentAnswered = currentQ ? Boolean(answers[currentQ.id]) : false;
  const progressPercent = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  return (
    <div className="space-y-6">
      {/* Step Stepper Header */}
      <div className="brutal-card p-4 sm:p-5 bg-frost">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-charcoal/20 pb-3">
          <div>
            <span className="text-[10px] font-bold px-2 py-0.5 bg-canary border border-charcoal uppercase">
              LANGKAH {stage} DARI 4
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight mt-1">
              {stage === 1 && "Data Akademik"}
              {stage === 2 && "Kuesioner Singkat"}
              {stage === 3 && "Tinjau Jawaban"}
              {stage === 4 && "Hasil Rekomendasi"}
            </h1>
          </div>

          {/* Quick preset helper for reference case testing */}
          {stage < 4 && (
            <button
              type="button"
              onClick={handleApplyReferencePreset}
              className="px-2.5 py-1 bg-frost border border-charcoal hover:bg-canary text-[11px] font-bold shadow-brutal-sm flex items-center gap-1.5"
              title="Isi otomatis data nilai dan contoh jawaban kuesioner"
            >
              <Sparkles className="w-3.5 h-3.5 text-duck-orange" />
              <span>Gunakan Contoh Jawaban</span>
            </button>
          )}
        </div>

        {/* Stepper Dots */}
        <div className="grid grid-cols-4 gap-2 pt-3 text-[11px] font-bold font-mono text-center">
          <div
            className={`py-1.5 border border-charcoal ${
              stage === 1
                ? "bg-sky text-charcoal font-black shadow-brutal-sm"
                : stage > 1
                ? "bg-notebook text-charcoal"
                : "bg-chalk text-pencil"
            }`}
          >
            1. Data Akademik
          </div>
          <div
            className={`py-1.5 border border-charcoal ${
              stage === 2
                ? "bg-sky text-charcoal font-black shadow-brutal-sm"
                : stage > 2
                ? "bg-notebook text-charcoal"
                : "bg-chalk text-pencil"
            }`}
          >
            2. Kuesioner
          </div>
          <div
            className={`py-1.5 border border-charcoal ${
              stage === 3
                ? "bg-sky text-charcoal font-black shadow-brutal-sm"
                : stage > 3
                ? "bg-notebook text-charcoal"
                : "bg-chalk text-pencil"
            }`}
          >
            3. Tinjau Jawaban
          </div>
          <div
            className={`py-1.5 border border-charcoal ${
              stage === 4
                ? "bg-sky text-charcoal font-black shadow-brutal-sm"
                : "bg-chalk text-pencil"
            }`}
          >
            4. Hasil
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-rainbow-coral/20 border-2 border-charcoal text-xs text-charcoal font-semibold">
          ⚠ {error}
        </div>
      )}

      {/* =========================================================================
          STAGE 1: DATA AKADEMIK
         ========================================================================= */}
      {stage === 1 && (
        <div className="space-y-6">
          <div className="brutal-card p-5 bg-chalk text-xs space-y-1">
            <div className="font-bold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-duck-orange" />
              <span>Informasi Kesiapan Akademik:</span>
            </div>
            <p className="text-graphite">
              Nilai mata kuliah di bawah ini diambil dari riwayat studi Anda dan digunakan oleh sistem untuk mengevaluasi kesiapan studi pada masing-masing peminatan secara otomatis. Anda tidak perlu menghitung rumus apa pun.
            </p>
          </div>

          <div className="brutal-card overflow-hidden">
            <div className="p-3.5 bg-frost border-b-2 border-charcoal font-bold text-xs uppercase flex justify-between items-center">
              <span>Daftar Mata Kuliah Prasyarat ({courses.length})</span>
              <span className="text-[11px] text-pencil">Nilai Terdata</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-chalk border-b border-charcoal text-left">
                    <th className="p-3">Kode</th>
                    <th className="p-3">Nama Mata Kuliah</th>
                    <th className="p-3 text-right">Nilai Akhir</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/20">
                  {courses.map((c) => (
                    <tr key={c.courseId} className="hover:bg-ice/30">
                      <td className="p-3 font-bold">{c.code}</td>
                      <td className="p-3">{c.name}</td>
                      <td className="p-3 text-right">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={c.score}
                          onChange={(e) => {
                            const val = Math.max(
                              0,
                              Math.min(100, Number(e.target.value) || 0)
                            );
                            setCourses((prev) =>
                              prev.map((item) =>
                                item.courseId === c.courseId
                                  ? { ...item, score: val }
                                  : item
                              )
                            );
                          }}
                          className="w-20 px-2 py-1 brutal-input text-right font-bold text-xs"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage(2)}
              className="px-6 py-3.5 brutal-btn-primary text-xs uppercase flex items-center gap-2"
            >
              <span>Lanjut ke Kuesioner Singkat</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 2: KUESIONER SINGKAT (1 Pertanyaan per Layar)
         ========================================================================= */}
      {stage === 2 && currentQ && (
        <div className="space-y-6">
          {/* Progress Bar & Header */}
          <div className="brutal-card p-4 bg-frost space-y-2">
            <div className="flex justify-between items-center text-xs font-bold font-mono">
              <span className="text-charcoal uppercase">
                Pertanyaan {currentQuestionIdx + 1} dari {totalQuestions}
              </span>
              <span className="text-pencil text-[11px]">
                {answeredCount} dari {totalQuestions} terjawab ({Math.round(progressPercent)}%)
              </span>
            </div>

            {/* Visual progress bar */}
            <div className="w-full h-3 bg-chalk border-2 border-charcoal overflow-hidden">
              <div
                className="h-full bg-sky transition-all duration-300"
                style={{ width: `${((currentQuestionIdx + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Neutral Statement Card */}
          <div className="brutal-card-lg p-6 sm:p-10 bg-frost space-y-8 min-h-[340px] flex flex-col justify-between">
            <div className="space-y-4">
              <div className="inline-block px-2.5 py-0.5 bg-chalk border border-charcoal text-[11px] font-bold text-graphite uppercase">
                PERNYATAAN NO. {currentQuestionIdx + 1}
              </div>

              {/* Big, clear, neutral statement font */}
              <h2 className="text-lg sm:text-2xl font-bold text-charcoal leading-relaxed font-mono">
                "{currentQ.statement}"
              </h2>

              {/* Mandatory friendly companion text */}
              <p className="text-xs text-graphite font-mono italic">
                Jawab berdasarkan diri Anda sendiri. Tidak ada jawaban benar atau salah, dan Anda tidak perlu menghitung nilai apa pun.
              </p>
            </div>

            {/* 5 Likert Selectable Cards / Radio Buttons */}
            <div className="space-y-2.5 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                {options.map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, opt.value)}
                      className={`p-3.5 border-2 text-left sm:text-center transition-all flex sm:flex-col items-center justify-between sm:justify-center gap-2 rounded-[2px] font-mono ${
                        isSelected
                          ? "bg-sky border-charcoal font-black shadow-brutal translate-x-0.5 translate-y-0.5"
                          : "bg-frost border-charcoal/40 hover:border-charcoal hover:bg-ice/30"
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full border border-charcoal flex items-center justify-center text-xs font-bold shrink-0 bg-white">
                        {opt.value}
                      </span>
                      <span className="text-xs leading-tight font-medium">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex justify-between text-[10px] text-pencil px-1 font-mono">
                <span>(Tekan tombol angka 1 untuk Sangat Tidak Sesuai)</span>
                <span>(Tekan tombol angka 5 untuk Sangat Sesuai)</span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={handlePrevQuestion}
              disabled={currentQuestionIdx === 0}
              className="px-4 py-2.5 brutal-btn-secondary text-xs uppercase flex items-center gap-2 disabled:opacity-40"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={handleNextQuestion}
              disabled={!isCurrentAnswered}
              className={`px-6 py-3 text-xs uppercase font-bold flex items-center gap-2 ${
                isCurrentAnswered
                  ? "brutal-btn-primary"
                  : "bg-pencil/30 text-pencil border-2 border-pencil cursor-not-allowed"
              }`}
            >
              <span>
                {currentQuestionIdx === totalQuestions - 1
                  ? "Selesai & Tinjau Jawaban"
                  : "Lanjut"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 3: TINJAU JAWABAN
         ========================================================================= */}
      {stage === 3 && (
        <div className="space-y-6">
          <div className="brutal-card p-5 bg-notebook text-xs space-y-1">
            <div className="font-bold text-charcoal">
              Tinjau Pilihan Jawaban Anda:
            </div>
            <p className="text-graphite">
              Berikut adalah ringkasan respon kuesioner Anda. Anda dapat mengubah jawaban pernyataan kapan saja sebelum sistem memproses rekomendasi peminatan.
            </p>
          </div>

          <div className="brutal-card overflow-hidden">
            <div className="p-3.5 bg-frost border-b-2 border-charcoal font-bold text-xs uppercase flex justify-between items-center">
              <span>Ringkasan 12 Pernyataan Kuesioner</span>
              <span className="text-[11px] text-duck-orange font-bold">
                {answeredCount === totalQuestions
                  ? "✔ Lengkap"
                  : `Belum Lengkap (${answeredCount}/${totalQuestions})`}
              </span>
            </div>

            <div className="divide-y divide-charcoal/20">
              {questions.map((q, idx) => {
                const userVal = answers[q.id];
                const opt = options.find((o) => o.value === userVal);
                return (
                  <div
                    key={q.id}
                    className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-ice/20 transition-colors"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="text-[10px] font-bold text-pencil uppercase">
                        No. {q.order}
                      </div>
                      <div className="text-xs font-mono font-medium text-charcoal">
                        "{q.statement}"
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                      <span
                        className={`text-xs px-2.5 py-1 border border-charcoal font-bold ${
                          opt ? "bg-canary text-charcoal" : "bg-rainbow-coral text-white"
                        }`}
                      >
                        {opt ? opt.label : "Belum Dijawab"}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleEditQuestion(idx)}
                        className="px-2.5 py-1 brutal-btn-secondary text-[11px] font-bold flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Ubah</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button
              type="button"
              onClick={() => {
                setCurrentQuestionIdx(0);
                setStage(2);
              }}
              className="px-4 py-2.5 brutal-btn-secondary text-xs uppercase flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Kuesioner</span>
            </button>

            <button
              type="button"
              onClick={handleCalculateRecommendation}
              disabled={submitting || answeredCount < totalQuestions}
              className={`px-8 py-3.5 text-xs uppercase font-bold flex items-center gap-2 shadow-brutal ${
                answeredCount === totalQuestions
                  ? "brutal-btn-primary bg-sky"
                  : "bg-pencil/30 text-pencil border-2 border-pencil cursor-not-allowed"
              }`}
            >
              <span>
                {submitting
                  ? "Memproses Rekomendasi..."
                  : "Hitung Rekomendasi Peminatan"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          STAGE 4: HASIL REKOMENDASI
         ========================================================================= */}
      {stage === 4 && result && (
        <div className="space-y-8">
          {/* Mandatory Official Disclaimer */}
          <div className="bg-canary border-2 border-charcoal p-3.5 shadow-brutal-sm flex items-start gap-3">
            <div className="p-1 bg-charcoal text-canary rounded-[2px] shrink-0 font-bold">
              ★
            </div>
            <div className="text-xs font-mono font-medium text-charcoal leading-relaxed">
              <strong>Catatan Penting:</strong> Hasil ini merupakan rekomendasi pendukung dan bukan keputusan akademik final.
            </div>
          </div>

          {/* Winner Card */}
          <div className="brutal-card-lg p-6 sm:p-8 bg-frost border-t-8 border-t-sky flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-canary border border-charcoal text-xs font-bold uppercase shadow-brutal-sm">
                <Award className="w-4 h-4 text-duck-orange" />
                <span>Peminatan Terpilih (Peringkat 1)</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black uppercase text-charcoal">
                {result.run.topSpecializationName}
              </h2>
              <p className="text-xs text-graphite max-w-xl font-mono leading-relaxed">
                Peminatan ini memperoleh kesesuaian tertinggi berdasarkan integrasi kesiapan akademik prasyarat, minat pribadi, dan arah preferensi karier Anda.
              </p>
            </div>

            <div className="p-6 bg-cream-canvas border-2 border-charcoal text-center min-w-[180px] shadow-brutal">
              <span className="text-[10px] uppercase font-bold text-graphite block">
                Skor Rekomendasi
              </span>
              <span className="text-4xl font-extrabold text-charcoal block my-1">
                {Number(result.run.topScore).toFixed(3)}
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-sky border border-charcoal inline-block uppercase font-bold">
                Peringkat #1
              </span>
            </div>
          </div>

          {/* Clean Student Ranking Table (No Technical Terms) */}
          <div className="brutal-card p-6 space-y-4">
            <div className="border-b-2 border-charcoal pb-3 flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold uppercase tracking-tight">
                  Tabel Peringkat Rekomendasi Peminatan
                </h3>
                <p className="text-xs text-pencil">
                  Urutan peminatan dari skor kesesuaian tertinggi
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-chalk border-b-2 border-charcoal text-left">
                    <th className="p-3 w-16">Peringkat</th>
                    <th className="p-3">Nama Peminatan</th>
                    <th className="p-3 text-right">Skor Rekomendasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/20">
                  {result.details.map((item) => (
                    <tr
                      key={item.specializationId}
                      className={
                        item.rank === 1
                          ? "bg-canary/20 font-bold"
                          : "hover:bg-ice/30"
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
                      <td className="p-3 font-bold text-sm">
                        {item.specializationName}
                      </td>
                      <td className="p-3 text-right font-black text-sm">
                        {Number(item.finalScore).toFixed(3)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Collapsible Technical Details (Only shown when requested by user) */}
          <div className="brutal-card p-6 space-y-4">
            <button
              type="button"
              onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
              className="w-full flex justify-between items-center text-left"
            >
              <div>
                <h3 className="text-sm font-bold uppercase tracking-tight flex items-center gap-2">
                  <span>Rincian Perhitungan Teknis (MAUT)</span>
                </h3>
                <p className="text-[11px] text-pencil">
                  Buka untuk melihat matriks keputusan, utilitas, bobot kriteria, dan kontribusi
                </p>
              </div>
              <span className="p-1 border border-charcoal bg-frost">
                {showTechnicalDetails ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </span>
            </button>

            {showTechnicalDetails && (
              <div className="space-y-6 pt-4 border-t border-charcoal/20">
                {/* Decision Matrix & Utility Table */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase text-charcoal">
                    1. Matriks Keputusan & Utilitas (U_ij)
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono border-collapse">
                      <thead>
                        <tr className="bg-chalk border-b border-charcoal text-left">
                          <th className="p-2.5">Alternatif</th>
                          <th className="p-2.5 text-right">C1 (Akademik)</th>
                          <th className="p-2.5 text-right">C2 (Minat)</th>
                          <th className="p-2.5 text-right">C3 (Karier)</th>
                          <th className="p-2.5 text-right">U1 (Utilitas C1)</th>
                          <th className="p-2.5 text-right">U2 (Utilitas C2)</th>
                          <th className="p-2.5 text-right">U3 (Utilitas C3)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-charcoal/20">
                        {result.details.map((item) => (
                          <tr key={item.specializationId} className="hover:bg-ice/20">
                            <td className="p-2.5 font-bold">
                              {item.specializationName} ({item.specializationCode})
                            </td>
                            <td className="p-2.5 text-right">
                              {Number(item.academicScore).toFixed(1)}
                            </td>
                            <td className="p-2.5 text-right">
                              {Number(item.interestScore).toFixed(1)}
                            </td>
                            <td className="p-2.5 text-right">
                              {Number(item.careerScore).toFixed(1)}
                            </td>
                            <td className="p-2.5 text-right text-graphite">
                              {Number(item.academicUtility).toFixed(3)}
                            </td>
                            <td className="p-2.5 text-right text-graphite">
                              {Number(item.interestUtility).toFixed(3)}
                            </td>
                            <td className="p-2.5 text-right text-graphite">
                              {Number(item.careerUtility).toFixed(3)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Weighted Contribution Table */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase text-charcoal">
                    2. Kontribusi Bobot Kriteria (w_j × U_ij)
                  </div>
                  <div className="p-3 bg-frost border border-charcoal text-xs font-mono space-y-1">
                    <div>• Bobot C1 (Akademik): {(result.weights.academicWeight * 100).toFixed(0)}%</div>
                    <div>• Bobot C2 (Minat): {(result.weights.interestWeight * 100).toFixed(0)}%</div>
                    <div>• Bobot C3 (Karier): {(result.weights.careerWeight * 100).toFixed(0)}%</div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-xs font-mono border-collapse">
                      <thead>
                        <tr className="bg-chalk border-b border-charcoal text-left">
                          <th className="p-2.5">Alternatif</th>
                          <th className="p-2.5 text-right">Kontribusi C1</th>
                          <th className="p-2.5 text-right">Kontribusi C2</th>
                          <th className="p-2.5 text-right">Kontribusi C3</th>
                          <th className="p-2.5 text-right">Skor Akhir (V_i)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-charcoal/20">
                        {result.details.map((item) => (
                          <tr key={item.specializationId} className="hover:bg-ice/20">
                            <td className="p-2.5 font-bold">
                              {item.specializationName} ({item.specializationCode})
                            </td>
                            <td className="p-2.5 text-right">
                              {Number(item.academicContribution).toFixed(3)}
                            </td>
                            <td className="p-2.5 text-right">
                              {Number(item.interestContribution).toFixed(3)}
                            </td>
                            <td className="p-2.5 text-right">
                              {Number(item.careerContribution).toFixed(3)}
                            </td>
                            <td className="p-2.5 text-right font-black">
                              {Number(item.finalScore).toFixed(3)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-between items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setStage(1);
                setCurrentQuestionIdx(0);
              }}
              className="px-5 py-3 brutal-btn-secondary text-xs uppercase flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Ulangi Alur Rekomendasi</span>
            </button>

            <Link
              href="/mahasiswa/riwayat"
              className="px-6 py-3.5 brutal-btn-primary text-xs uppercase flex items-center gap-2"
            >
              <span>Buka Catatan Riwayat</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
