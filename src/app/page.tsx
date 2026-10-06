import Link from "next/link";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import { ArrowRight, CheckCircle2, Award, BookOpen, Layers, BarChart3, Database } from "lucide-react";

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="py-8 sm:py-14 text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-frost border border-charcoal text-xs font-mono font-semibold shadow-brutal-sm">
          <span className="w-2 h-2 rounded-full bg-duck-orange"></span>
          <span>PROGRAM STUDI SISTEM INFORMASI</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-charcoal leading-tight">
          SISTEM PENDUKUNG KEPUTUSAN <br />
          <span className="bg-sky px-2 border-2 border-charcoal shadow-brutal-sm inline-block mt-1">
            REKOMENDASI PEMINATAN
          </span>
        </h1>

        <p className="text-sm sm:text-base text-charcoal/80 max-w-2xl mx-auto font-mono leading-relaxed">
          Mengoptimalkan pemilihan peminatan mahasiswa berdasarkan kemampuan akademik relevan, minat pribadi, dan preferensi karier menggunakan metode <strong>Multi Attribute Utility Theory (MAUT)</strong>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            href="/mahasiswa/rekomendasi"
            className="px-6 py-3.5 brutal-btn-primary flex items-center gap-2 text-sm uppercase tracking-mono"
          >
            <span>Mulai Hitung Rekomendasi</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/login"
            className="px-6 py-3.5 brutal-btn-secondary flex items-center gap-2 text-sm uppercase tracking-mono"
          >
            <span>Masuk / Pilih Role</span>
          </Link>
        </div>
      </section>

      {/* Mandatory Official Disclaimer */}
      <DisclaimerBanner />

      {/* Marquee Banner Ribbon */}
      <div className="w-full bg-canary border-2 border-charcoal py-3 px-4 shadow-brutal overflow-hidden">
        <div className="flex items-center justify-around gap-8 text-xs sm:text-sm font-bold uppercase tracking-wider text-charcoal select-none">
          <span>★ C1: AKADEMIK RELEVAN (50%)</span>
          <span className="hidden sm:inline">✦</span>
          <span>★ C2: MINAT MAHASISWA (30%)</span>
          <span className="hidden sm:inline">✦</span>
          <span>★ C3: PREFERENSI KARIER (20%)</span>
          <span className="hidden sm:inline">✦</span>
          <span>★ NORMALISASI UTILITY RIGOROUS</span>
        </div>
      </div>

      {/* Alternatives Showcase Grid */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-charcoal pb-3">
          <div>
            <h2 className="text-2xl font-bold uppercase tracking-tight">
              TIGA PILIHAN ALTERNATIF PEMINATAN
            </h2>
            <p className="text-xs text-pencil">
              Pilihan peminatan resmi Program Studi Sistem Informasi
            </p>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 bg-frost border border-charcoal self-start sm:self-auto">
            KODE: A1, A2, A3
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card A1 */}
          <div className="brutal-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform border-t-8 border-t-rainbow-coral">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold px-2 py-1 bg-frost border border-charcoal">
                  A1
                </span>
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-lg font-bold">E-Bisnis</h3>
              <p className="text-xs text-graphite leading-relaxed">
                Fokus pada integrasi strategi bisnis digital, e-commerce, Enterprise Resource Planning (ERP), dan tata kelola inovasi teknologi perusahaan.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-charcoal/20 space-y-2 text-xs">
              <div className="font-semibold text-charcoal">Mata Kuliah Utama:</div>
              <ul className="text-[11px] text-graphite space-y-1 list-disc list-inside">
                <li>Manajemen & Bisnis Digital</li>
                <li>Sistem ERP Perusahaan</li>
                <li>Strategi Model Bisnis Digital</li>
              </ul>
            </div>
          </div>

          {/* Card A2 */}
          <div className="brutal-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform border-t-8 border-t-sky">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold px-2 py-1 bg-frost border border-charcoal">
                  A2
                </span>
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-lg font-bold">Data Science</h3>
              <p className="text-xs text-graphite leading-relaxed">
                Fokus pada pemodelan analitika data, penambangan data, statistik komputasi, kecerdasan bisnis, dan ekstraksi wawasan strategis dari big data.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-charcoal/20 space-y-2 text-xs">
              <div className="font-semibold text-charcoal">Mata Kuliah Utama:</div>
              <ul className="text-[11px] text-graphite space-y-1 list-disc list-inside">
                <li>Statistika & Probabilitas Data</li>
                <li>Basis Data & Tata Kelola Data</li>
                <li>Penambangan Data & Analitika</li>
              </ul>
            </div>
          </div>

          {/* Card A3 */}
          <div className="brutal-card p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform border-t-8 border-t-rainbow-mint">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold px-2 py-1 bg-frost border border-charcoal">
                  A3
                </span>
                <span className="text-2xl">⚙️</span>
              </div>
              <h3 className="text-lg font-bold">Perancangan Sistem</h3>
              <p className="text-xs text-graphite leading-relaxed">
                Fokus pada rekayasa perangkat lunak, arsitektur sistem informasi enterprise, perancangan antarmuka pengguna, dan pengembangan aplikasi skala besar.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-charcoal/20 space-y-2 text-xs">
              <div className="font-semibold text-charcoal">Mata Kuliah Utama:</div>
              <ul className="text-[11px] text-graphite space-y-1 list-disc list-inside">
                <li>Analisis & Perancangan SI</li>
                <li>Pemrograman Objek Lanjut</li>
                <li>Rekayasa Perangkat Lunak</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="brutal-card p-6 sm:p-8 space-y-6">
        <h2 className="text-xl font-bold uppercase tracking-tight flex items-center gap-2">
          <span>ALUR PERHITUNGAN MULTI ATTRIBUTE UTILITY THEORY</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-cream-canvas border border-charcoal space-y-2">
            <div className="font-bold text-sm text-duck-orange">01. INPUT DATA</div>
            <p className="text-graphite">
              Mahasiswa memasukkan nilai mata kuliah relevan, skor minat (0-100), dan preferensi karier (0-100).
            </p>
          </div>
          <div className="p-4 bg-cream-canvas border border-charcoal space-y-2">
            <div className="font-bold text-sm text-sky">02. MATRIKS & MIN/MAX</div>
            <p className="text-graphite">
              Sistem membentuk matriks keputusan dan mencari nilai minimum serta maksimum pada setiap kriteria.
            </p>
          </div>
          <div className="p-4 bg-cream-canvas border border-charcoal space-y-2">
            <div className="font-bold text-sm text-canary">03. UTILITY (U_ij)</div>
            <p className="text-graphite">
              Normalisasi benefit dihitung: Uij = (xij - min) / (max - min). Jika max = min, nilai utility bernilai 1.0.
            </p>
          </div>
          <div className="p-4 bg-cream-canvas border border-charcoal space-y-2">
            <div className="font-bold text-sm text-rainbow-coral">04. SKOR & RANKING</div>
            <p className="text-graphite">
              Skor akhir dihitung: Vi = Σ(wj × Uij). Alternatif diurutkan dari skor tertinggi dan disimpan secara atomik.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
