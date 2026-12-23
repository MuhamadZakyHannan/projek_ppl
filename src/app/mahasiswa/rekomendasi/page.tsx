"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RecommendationFullView } from "@/shared/types";
import {
  ArrowRight,
  ArrowLeft,
  Award,
  RefreshCw,
  Edit3,
  BookOpen,
  Sparkles,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
} from "lucide-react";
import DisclaimerBanner from "@/components/DisclaimerBanner";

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
      setStage(3);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx((prev) => prev - 1);
    }
  };

  const handleEditQuestion = (index: number) => {
    setCurrentQuestionIdx(index);
    setStage(2);
  };

  const handleApplyReferencePreset = () => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.code.startsWith("SI1")) return { ...c, score: 75 };
        if (c.code.startsWith("SI2")) return { ...c, score: 80 };
        if (c.code.startsWith("SI3")) return { ...c, score: 90 };
        return c;
      })
    );

    const presetAnswers: { [qId: string]: number } = {
      q1: 4,
      q2: 4,
      q3: 5,
      q4: 4,
      q5: 5,
      q6: 4,
      q7: 4,
      q8: 3,
      q9: 4,
      q10: 3,
      q11: 4,
      q12: 4,
    };
    setAnswers(presetAnswers);
  };

  const handleCalculateRecommendation = async () => {
    setError(null);
    setSubmitting(true);
    try {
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
      <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-xs text-slate-500 w-full">
        Memuat data rekomendasi...
      </div>
    );
  }

  const currentQ = questions[currentQuestionIdx];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const isCurrentAnswered = currentQ ? Boolean(answers[currentQ.id]) : false;
  const progressPercent = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  return (
    <div className="space-y-6 w-full py-2">
      {/* Compact Stepper Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
              Langkah {stage} dari 4
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-slate-900 mt-0.5">
              {stage === 1 && "1. Konfirmasi Nilai Mata Kuliah Prasyarat"}
              {stage === 2 && "2. Kuesioner Minat & Karier"}
              {stage === 3 && "3. Tinjau Jawaban Anda"}
              {stage === 4 && "4. Hasil Rekomendasi Peminatan"}
            </h1>
          </div>

          {stage < 4 && (
            <button
              type="button"
              onClick={handleApplyReferencePreset}
              className="px-2.5 py-1 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-md text-[11px] text-slate-600 flex items-center gap-1.5 transition-colors"
              title="Isi otomatis contoh jawaban"
            >
              <Sparkles className="w-3 h-3 text-slate-500" />
              <span>Contoh Jawaban Cepat</span>
            </button>
          )}
        </div>

        {/* Compact Stepper Pills */}
        <div className="grid grid-cols-4 gap-2 pt-1 text-xs text-center font-medium">
          <div
            className={`py-1.5 rounded-lg border text-[11px] transition-all ${
              stage === 1
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : stage > 1
                ? "bg-slate-100 text-slate-700 border-slate-200"
                : "bg-white text-slate-400 border-slate-200"
            }`}
          >
            1. Akademik
          </div>
          <div
            className={`py-1.5 rounded-lg border text-[11px] transition-all ${
              stage === 2
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : stage > 2
                ? "bg-slate-100 text-slate-700 border-slate-200"
                : "bg-white text-slate-400 border-slate-200"
            }`}
          >
            2. Kuesioner
          </div>
          <div
            className={`py-1.5 rounded-lg border text-[11px] transition-all ${
              stage === 3
                ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                : stage > 3
                ? "bg-slate-100 text-slate-700 border-slate-200"
                : "bg-white text-slate-400 border-slate-200"
            }`}
          >
            3. Tinjau
          </div>
          <div
            className={`py-1.5 rounded-lg border text-[11px] transition-all ${
              stage === 4
                ? "bg-[#e4f222] text-slate-900 border-[#d4e21a] font-semibold shadow-xs"
                : "bg-white text-slate-400 border-slate-200"
            }`}
          >
            4. Hasil
          </div>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-center gap-2">
          <span>⚠ {error}</span>
        </div>
      )}

      {/* STAGE 1: DATA AKADEMIK */}
      {stage === 1 && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <span className="text-xs font-semibold text-slate-800">
                Nilai Mata Kuliah Prasyarat
              </span>
              <span className="text-[11px] text-slate-500">
                Nilai skala 0 - 100
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-slate-400 font-medium bg-slate-50/30">
                    <th className="py-2.5 px-4">Kode</th>
                    <th className="py-2.5 px-4">Nama Mata Kuliah</th>
                    <th className="py-2.5 px-4 text-right">Nilai Akhir</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {courses.map((c) => (
                    <tr key={c.courseId} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-2.5 px-4 font-mono font-medium text-slate-700">{c.code}</td>
                      <td className="py-2.5 px-4 text-slate-800">{c.name}</td>
                      <td className="py-2.5 px-4 text-right">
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
                          className="w-16 px-2 py-1 bg-white border border-slate-300 rounded-md text-right text-xs font-semibold text-slate-900 outline-none focus:border-slate-800 focus:ring-1 focus:ring-slate-800"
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
              className="px-5 py-2.5 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg hover:bg-[#d8e51b] font-semibold text-xs tracking-wide flex items-center gap-2 shadow-xs transition-all"
            >
              <span>Lanjut ke Kuesioner</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: KUESIONER SINGKAT */}
      {stage === 2 && currentQ && (
        <div className="space-y-4">
          {/* Progress bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2 shadow-xs">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-slate-800">
                Pertanyaan {currentQuestionIdx + 1} dari {totalQuestions}
              </span>
              <span className="text-slate-400 text-[11px]">
                {answeredCount}/{totalQuestions} terjawab
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-900 transition-all duration-300 rounded-full"
                style={{ width: `${((currentQuestionIdx + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 shadow-xs min-h-[280px] flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                Pernyataan Nomor {currentQuestionIdx + 1}
              </span>
              <h2 className="text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
                "{currentQ.statement}"
              </h2>
              <p className="text-xs text-slate-400">
                Pilih jawaban yang paling sesuai dengan diri Anda.
              </p>
            </div>

            {/* 5 Likert Options */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {options.map((opt) => {
                const isSelected = answers[currentQ.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectOption(currentQ.id, opt.value)}
                    className={`p-3 rounded-lg border text-left sm:text-center transition-all flex sm:flex-col items-center justify-between sm:justify-center gap-1.5 ${
                      isSelected
                        ? "bg-[#e4f222] border-[#d4e21a] text-slate-900 font-semibold shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full border border-slate-300 flex items-center justify-center text-[11px] shrink-0 bg-white text-slate-800 font-medium">
                      {opt.value}
                    </span>
                    <span className="text-xs font-normal">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={handlePrevQuestion}
              disabled={currentQuestionIdx === 0}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5 disabled:opacity-40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={handleNextQuestion}
              disabled={!isCurrentAnswered}
              className={`px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide flex items-center gap-2 transition-all ${
                isCurrentAnswered
                  ? "bg-[#e4f222] text-slate-900 border border-[#d4e21a] hover:bg-[#d8e51b] shadow-xs"
                  : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
              }`}
            >
              <span>
                {currentQuestionIdx === totalQuestions - 1
                  ? "Tinjau Jawaban"
                  : "Lanjut"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: TINJAU JAWABAN */}
      {stage === 3 && (
        <div className="space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <span className="text-xs font-semibold text-slate-800">
                Ringkasan Respon Kuesioner ({answeredCount}/{totalQuestions})
              </span>
              <span className="text-[11px] text-emerald-600 font-medium">
                {answeredCount === totalQuestions ? "✔ Semua telah dijawab" : "Belum lengkap"}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {questions.map((q, idx) => {
                const userVal = answers[q.id];
                const opt = options.find((o) => o.value === userVal);
                return (
                  <div
                    key={q.id}
                    className="p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex-1">
                      <span className="text-[10px] text-slate-400 font-mono mr-2">#{q.order}</span>
                      <span className="text-xs text-slate-800 font-normal">"{q.statement}"</span>
                    </div>

                    <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
                      <span className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                        {opt ? opt.label : "Belum dijawab"}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleEditQuestion(idx)}
                        className="px-2 py-0.5 border border-slate-200 rounded-md hover:bg-slate-100 text-[11px] text-slate-600 flex items-center gap-1 transition-colors"
                      >
                        <Edit3 className="w-3 h-3 text-slate-400" />
                        <span>Ubah</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => {
                setCurrentQuestionIdx(0);
                setStage(2);
              }}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400" />
              <span>Kembali</span>
            </button>

            <button
              type="button"
              onClick={handleCalculateRecommendation}
              disabled={submitting || answeredCount < totalQuestions}
              className={`px-6 py-2.5 rounded-lg text-xs font-semibold tracking-wide flex items-center gap-2 transition-all ${
                answeredCount === totalQuestions
                  ? "bg-[#e4f222] text-slate-900 border border-[#d4e21a] hover:bg-[#d8e51b] shadow-xs"
                  : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
              }`}
            >
              <span>
                {submitting ? "Memproses Rekomendasi..." : "Dapatkan Hasil Rekomendasi"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: HASIL REKOMENDASI (Compact & Non-Technical) */}
      {stage === 4 && result && (
        <div className="space-y-6">
          <DisclaimerBanner />

          {/* Primary Recommendation Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#e4f222] text-slate-900 rounded-md text-[11px] font-semibold">
                <Award className="w-3.5 h-3.5" />
                <span>Peminatan Paling Direkomendasikan</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                {result.run.topSpecializationName}
              </h2>
              <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
                Peminatan ini memperoleh kesesuaian tertinggi berdasarkan integrasi capaian nilai mata kuliah prasyarat, minat pribadi, dan arah karier yang Anda pilih.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center min-w-[140px] shrink-0">
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide block">
                Skor Kesesuaian
              </span>
              <span className="text-3xl font-semibold text-slate-900 font-mono block my-0.5">
                {Number(result.run.topScore).toFixed(3)}
              </span>
              <span className="text-[10px] px-2 py-0.5 bg-slate-900 text-white rounded font-medium inline-block">
                Peringkat #1
              </span>
            </div>
          </div>

          {/* Simple Ranking Table */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 shadow-xs">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Urutan Peringkat Rekomendasi Peminatan
              </h3>
              <p className="text-xs text-slate-500">
                Peringkat diurutkan dari skor kesesuaian tertinggi ke terendah
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              {result.details.map((item) => (
                <div
                  key={item.specializationId}
                  className={`p-3.5 rounded-lg border flex items-center justify-between transition-colors ${
                    item.rank === 1
                      ? "bg-slate-50/80 border-slate-300"
                      : "bg-white border-slate-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-semibold ${
                        item.rank === 1
                          ? "bg-[#e4f222] text-slate-900"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.rank}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-slate-900">
                        {item.specializationName}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">
                        Kode: {item.specializationCode}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-mono font-semibold text-slate-900">
                      {Number(item.finalScore).toFixed(3)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Collapsible Technical Detail (Hidden by default) */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
            <button
              type="button"
              onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
              className="w-full flex justify-between items-center text-left text-xs"
            >
              <div>
                <span className="font-medium text-slate-700">
                  Rincian Perhitungan Matematis (Opsional)
                </span>
                <p className="text-[11px] text-slate-400">
                  Klik untuk melihat nilai komponen dan pembobotan kriteria
                </p>
              </div>
              <span className="p-1 rounded border border-slate-200 text-slate-500">
                {showTechnicalDetails ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </span>
            </button>

            {showTechnicalDetails && (
              <div className="pt-4 mt-3 border-t border-slate-100 space-y-4 text-xs">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100 text-left text-slate-400 text-[11px] font-medium">
                        <th className="py-2 px-2">Peminatan</th>
                        <th className="py-2 px-2 text-right">Nilai Akademik</th>
                        <th className="py-2 px-2 text-right">Skor Minat</th>
                        <th className="py-2 px-2 text-right">Skor Karier</th>
                        <th className="py-2 px-2 text-right">Skor Akhir</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {result.details.map((item) => (
                        <tr key={item.specializationId}>
                          <td className="py-2 px-2 font-medium text-slate-800">
                            {item.specializationName}
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-slate-600">
                            {Number(item.academicScore).toFixed(1)}
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-slate-600">
                            {Number(item.interestScore).toFixed(1)}
                          </td>
                          <td className="py-2 px-2 text-right font-mono text-slate-600">
                            {Number(item.careerScore).toFixed(1)}
                          </td>
                          <td className="py-2 px-2 text-right font-mono font-semibold text-slate-900">
                            {Number(item.finalScore).toFixed(3)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-between items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setStage(1);
                setCurrentQuestionIdx(0);
              }}
              className="px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 text-xs font-medium text-slate-700 flex items-center gap-2 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
              <span>Ulangi Perhitungan</span>
            </button>

            <Link
              href="/mahasiswa/riwayat"
              className="px-5 py-2.5 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg hover:bg-[#d8e51b] font-semibold text-xs tracking-wide flex items-center gap-2 shadow-xs transition-all"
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
