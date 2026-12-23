import Link from "next/link";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { ArrowRight, BookOpen, Heart, Briefcase, Sparkles, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-10 py-4 w-full">
      {/* Compact Hero Section */}
      <section className="text-center py-6 sm:py-10 max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs text-slate-600 shadow-xs">
          <span className="w-2 h-2 rounded-full bg-[#e4f222]"></span>
          <span className="font-medium text-slate-800">Program Studi Sistem Informasi</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
          Temukan Peminatan Studi yang Tepat untuk Masa Depan Anda
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
          Sistem pendukung keputusan yang membantu pertimbangan pemilihan peminatan secara objektif berdasarkan nilai mata kuliah prasyarat, minat keilmuan, dan tujuan karier Anda.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/mahasiswa/rekomendasi"
            className="px-5 py-2.5 bg-[#e4f222] text-slate-900 border border-[#d4e21a] rounded-lg hover:bg-[#d8e51b] font-semibold text-xs tracking-wide flex items-center gap-2 shadow-xs transition-all"
          >
            <span>Mulai Rekomendasi</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="px-5 py-2.5 bg-white text-slate-800 border border-slate-300 rounded-lg hover:bg-slate-50 font-medium text-xs tracking-wide shadow-xs transition-all"
          >
            <span>Masuk Akun</span>
          </Link>
        </div>
      </section>

      {/* Mandatory Official Disclaimer */}
      <DisclaimerBanner />

      {/* 3 Alternatif Peminatan (Compact Cards) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Pilihan Peminatan Program Studi
          </h2>
          <span className="text-xs text-slate-500">
            3 Jalur Peminatan Resmi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card A1 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-400 transition-colors shadow-xs">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-800 rounded-md">
                  A1
                </span>
                <span className="text-xs text-slate-400 font-medium">Bisnis Digital</span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">E-Bisnis</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fokus pada integrasi strategi bisnis digital, e-commerce, sistem ERP enterprise, dan inovasi tata kelola teknologi.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Mata kuliah: Manajemen Bisnis, Sistem ERP, Model Bisnis Digital
            </div>
          </div>

          {/* Card A2 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-400 transition-colors shadow-xs">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-800 rounded-md">
                  A2
                </span>
                <span className="text-xs text-slate-400 font-medium">Analitika Data</span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">Data Science</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fokus pada pemodelan statistik, data mining, kecerdasan bisnis, dan ekstraksi wawasan strategis dari big data.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Mata kuliah: Statistika Data, Basis Data Lanjut, Data Mining
            </div>
          </div>

          {/* Card A3 */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-slate-400 transition-colors shadow-xs">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-semibold px-2 py-0.5 bg-slate-100 text-slate-800 rounded-md">
                  A3
                </span>
                <span className="text-xs text-slate-400 font-medium">Rekayasa Software</span>
              </div>
              <h3 className="text-base font-semibold text-slate-900">Perancangan Sistem</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fokus pada rekayasa perangkat lunak, arsitektur sistem informasi enterprise, perancangan UI/UX, dan pengembangan aplikasi.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
              Mata kuliah: Analisis & Perancangan SI, Pemrograman OOP, Rekayasa Perangkat Lunak
            </div>
          </div>
        </div>
      </section>

      {/* 3 Langkah Mudah (Compact & Non-Technical) */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-xs">
        <h2 className="text-base font-semibold text-slate-900">
          3 Langkah Mudah Mendapatkan Rekomendasi
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-lg space-y-1.5 border border-slate-100">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center text-[11px] font-bold">1</span>
              <span>Cek Nilai Akademik</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Sistem secara otomatis memeriksa capaian nilai mata kuliah prasyarat yang relevan.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg space-y-1.5 border border-slate-100">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center text-[11px] font-bold">2</span>
              <span>Isi Kuesioner Singkat</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Jawab 12 pertanyaan singkat mengenai topik yang Anda sukai dan profesi impian Anda.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg space-y-1.5 border border-slate-100">
            <div className="font-semibold text-slate-900 flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-800 flex items-center justify-center text-[11px] font-bold">3</span>
              <span>Dapatkan Rekomendasi</span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Sistem menampilkan peminatan yang paling sesuai beserta urutan peringkatnya.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
