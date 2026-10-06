# Sistem Pendukung Keputusan Rekomendasi Peminatan Mahasiswa (Metode MAUT)

Aplikasi **Sistem Pendukung Keputusan (SPK)** berbasis web untuk membantu mahasiswa program studi Sistem Informasi dalam menentukan pilihan peminatan akademik secara objektif, ilmiah, dan transparan menggunakan metode **Multi Attribute Utility Theory (MAUT)**.

Desain visual aplikasi mengusung estetika **Neo-brutalist / MotherDuck Theme** (kombinasi warna cream hangat `#f4efea`, garis tepi tegas charcoal `#383838`, aksen sky crayon `#6fc2ff`, banner canary `#ffde00`, dan tipografi monospace yang berani).

> **Penafian Akademik Wajib:**  
> *"Hasil ini merupakan rekomendasi pendukung dan bukan keputusan akademik final."*  
> Sistem ini berfungsi sebagai alat bantu konsultasi dan refleksi diri, keputusan akhir tetap berada di tangan mahasiswa bersama dosen pembimbing akademik.

---

## Daftar Isi

1. [Fitur Utama](#fitur-utama)
2. [Metodologi MAUT & Aturan Domain](#metodologi-maut--aturan-domain)
3. [Alur Rekomendasi Mahasiswa (4 Tahap)](#alur-rekomendasi-mahasiswa-4-tahap)
4. [Arsitektur & Clean Code](#arsitektur--clean-code)
5. [Struktur Direktori](#struktur-direktori)
6. [Teknologi yang Digunakan](#teknologi-yang-digunakan)
7. [Panduan Instalasi & Menjalankan](#panduan-instalasi--menjalankan)
8. [Akun Uji Coba (Demo Fast Login)](#akun-uji-coba-demo-fast-login)
9. [Pengujian Otomatis (Testing)](#pengujian-otomatis-testing)
10. [Basis Data & Migrasi](#basis-data--migrasi)

---

## Fitur Utama

### 🎓 Portal Mahasiswa
- **Alur Pengisian Ramah Pengguna (Zero Jargon):** Mahasiswa tidak lagi diintimidasi oleh istilah teknis (seperti C1/C2/C3, bobot, utility, atau input angka 0–100).
- **Nilai Akademik Otomatis:** Nilai kesiapan akademik ($C_1$) ditarik otomatis dari transkrip mata kuliah peminatan yang sudah dipetakan. Mahasiswa tidak mengisi nilai akademik secara manual.
- **Kuesioner 12 Butir Pernyataan:** Mengukur minat pribadi ($C_2$) dan preferensi karier ($C_3$) melalui 12 pernyataan netral berskala Likert 1–5 disajikan **1 soal per layar**, dilengkapi *progress bar*, tombol kembali/lanjut, pelestarian jawaban, dan navigasi keyboard (`1`–`5`, `Panah`, `Enter`).
- **Tinjau Jawaban:** Halaman rekapitulasi 12 jawaban sebelum kalkulasi, lengkap dengan tombol `[Ubah]` ke masing-masing butir soal.
- **Hasil Rekomendasi & Audit:** Kartu peminatan rekomendasi utama, tabel perangkingan ramah mahasiswa, serta bagian akordeon *collapsible* **"Rincian Perhitungan Teknis"** untuk audit transparansi perhitungan MAUT.
- **Riwayat Rekomendasi:** Riwayat lengkap kalkulasi terdahulu yang menyimpan snapshot pertanyaan, jawaban kuesioner, nilai kriteria, dan matriks utility secara permanen (*immutable*).

### 🛡️ Portal Admin Program Studi
- **Dashboard Ringkasan:** Statistik mahasiswa, riwayat kalkulasi, konfigurasi bobot aktif, dan distribusi pilihan rekomendasi.
- **Manajemen Peminatan & Mata Kuliah:** Kelola data master peminatan ($A_1, A_2, A_3$) dan pemetaan mata kuliah relevan tiap peminatan.
- **Versi Bobot Kriteria:** Konfigurasi bobot kriteria bertingkat (*versioned*). Perubahan bobot otomatis membuat versi baru tanpa menimpa (*rewrite*) riwayat rekomendasi mahasiswa sebelumnya.
- **Audit Detail Hasil:** Tinjau rincian perhitungan MAUT mahasiswa termasuk snapshot jawaban kuesionernya.

---

## Metodologi MAUT & Aturan Domain

### 1. Alternatif Peminatan ($A_i$)
- **A1**: E-Bisnis
- **A2**: Data Science
- **A3**: Perancangan Sistem

### 2. Kriteria & Bobot Aktif ($C_j, w_j$)
Semua kriteria merupakan kriteria **benefit** (semakin tinggi nilainya, semakin baik):

| Kode | Kriteria | Bobot ($w_j$) | Sumber Data |
|:---:|:---|:---:|:---|
| **C1** | Akademik Relevan | **0,50** | Rata-rata nilai mata kuliah wajib per peminatan (otomatis) |
| **C2** | Minat Pribadi | **0,30** | Konversi 6 pernyataan kuesioner minat (2 soal per alternatif) |
| **C3** | Preferensi Karier | **0,20** | Konversi 6 pernyataan kuesioner karier (2 soal per alternatif) |
| | **Total Bobot** | **1,00** | *(Wajib berjumlah tepat 1,00)* |

### 3. Konversi Skala Likert Kuesioner ke Nilai Kriteria
Skala Likert pilihan:
1. Sangat Tidak Sesuai
2. Tidak Sesuai
3. Cukup Sesuai
4. Sesuai
5. Sangat Sesuai

Untuk setiap kriteria ($C_2$ Minat, $C_3$ Karier) pada setiap alternatif peminatan ($A_1, A_2, A_3$), nilai dikonversi ke skala 0–100 menggunakan rumus:

$$\text{Skor} = \left(\frac{\text{rata-rata jawaban} - 1}{4}\right) \times 100$$

> **Catatan Domain:** Skor dihitung **secara independen per alternatif**, menghasilkan vektor kriteria terpisah: $C_2(A_1), C_2(A_2), C_2(A_3)$ dan $C_3(A_1), C_3(A_2), C_3(A_3)$.

### 4. Normalisasi Nilai Utility ($U_{ij}$)
Untuk setiap alternatif $i$ pada kriteria benefit $j$:

$$U_{ij} = \frac{x_{ij} - \min_j}{\max_j - \min_j}$$

- Jika $\max_j == \min_j$, nilai utility diberikan $1,0$ kepada seluruh alternatif pada kriteria tersebut.

### 5. Perhitungan Nilai Akhir ($V_i$) & Perangkingan
$$V_i = \sum_{j=1}^{m} (w_j \times U_{ij})$$

- Alternatif diurutkan secara menurun (*descending*) berdasarkan $V_i$.
- Perhitungan dilakukan pada presisi penuh (*unrounded*). Pembulatan hanya diterapkan pada antarmuka pengguna.
- Alternatif dengan skor akhir yang persis sama memperoleh peringkat yang sama tanpa *tie-breaker* tersembunyi.

### 6. Kasus Uji Referensi Wajib (Reference Test Case)

| Alternatif | C1 | C2 | C3 | Utility C1 | Utility C2 | Utility C3 | Skor Akhir ($V_i$) | Peringkat |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **E-Bisnis ($A_1$)** | 75 | 80 | 70 | 0,000 | 0,667 | 0,000 | **0,200** | **3** |
| **Data Science ($A_2$)** | 80 | 70 | 90 | 0,333 | 0,000 | 1,000 | **0,367** | **2** |
| **Perancangan Sistem ($A_3$)** | 90 | 85 | 75 | 1,000 | 1,000 | 0,250 | **0,850** | **1** |

*Implementasi diverifikasi memenuhi nilai skor akhir di atas dengan toleransi $\le 0,001$.*

---

## Alur Rekomendasi Mahasiswa (4 Tahap)

```mermaid
graph TD
    A["1. Data Akademik<br/>(Review nilai transkrip C1 per peminatan)"] --> B["2. Kuesioner Singkat<br/>(12 Pernyataan Likert, 1 per layar)"]
    B --> C["3. Tinjau Jawaban<br/>(Rekap 12 jawaban & navigasi ubah)"]
    C --> D["4. Hasil Rekomendasi<br/>(Pemenang, tabel peringkat & rincian MAUT)"]
```

1. **Tahap 1: Data Akademik**
   - Menampilkan ringkasan kesiapan akademik otomatis berdasarkan mata kuliah peminatan yang telah ditempuh mahasiswa.
2. **Tahap 2: Kuesioner Singkat**
   - 12 pernyataan netral tanpa menyebut nama peminatan target.
   - Pilihan radio card 1–5 dengan navigasi keyboard (`1`–`5`, `Panah`, `Enter`).
   - Tombol "Lanjut" hanya aktif setelah pilihan ditentukan.
3. **Tahap 3: Tinjau Jawaban**
   - Memastikan seluruh pertanyaan telah terjawab sebelum dikalkulasi.
   - Tersedia tombol `[Ubah]` untuk melompat kembali ke nomor pertanyaan tertentu.
4. **Tahap 4: Hasil Rekomendasi**
   - Kartu ucapan dan sorotan peminatan rekomendasi tertinggi.
   - Teks penafian resmi.
   - Bagian akordeon collapsible rincian perhitungan matematis MAUT.

---

## Arsitektur & Clean Code

Aplikasi menggunakan pola **Pragmatic Modular Monolith** dengan prinsip *Dependency Inversion*:

- **Domain Murni (`src/modules/maut/domain`):** Modul perhitungan MAUT murni tanpa ketergantungan pada HTTP, antarmuka, basis data, atau framework.
- **Domain Kuesioner (`src/modules/assessments/domain`):** Modul pemetaan pernyataan kuesioner dan formula konversi Likert 1–5 ke skala 0–100 murni.
- **Application Services (`src/modules/*/application`):** Mengorkestrasi input mahasiswa, pengambilan data akademik, eksekusi MAUT domain, dan penyimpanan atomik.
- **Presentation (`src/app`):** Halaman Next.js App Router yang tipis, memformat data untuk pengguna tanpa menduplikasi logika bisnis.
- **Persistence (`src/shared/lib`):** Klien Supabase dengan fallback penyimpanan lokal yang aman jika basis data eksternal belum dikonfigurasi.

---

## Struktur Direktori

```text
c:/PPL_Proyek/
├── src/
│   ├── app/                                 # Next.js App Router
│   │   ├── (auth)/login/                    # Halaman Login & Fast Switch Akun Demo
│   │   ├── admin/                           # Portal Admin (Dashboard, Master Data, Bobot, Hasil)
│   │   ├── mahasiswa/                       # Portal Mahasiswa (Dashboard, Rekomendasi, Riwayat)
│   │   ├── api/                             # REST API Endpoints (Auth, MAUT, Kuesioner, Admin)
│   │   ├── globals.css                      # Styling Brutalist Tailwind
│   │   ├── layout.tsx                       # Root Layout & Navigation Bar
│   │   └── page.tsx                         # Landing Page
│   ├── modules/
│   │   ├── academic-data/                   # Agregasi data nilai mata kuliah (C1)
│   │   ├── assessments/                     # Kuesioner Likert & konversi skor (C2 & C3)
│   │   ├── master-data/                     # Pengelolaan alternatif & bobot kriteria
│   │   ├── maut/                            # Domain murni perhitungan MAUT & pengujian
│   │   └── recommendations/                 # Layanan orkestrasi rekomendasi & snapshot
│   └── shared/
│       ├── components/                      # Komponen UI bersama (Brutalist Badge, Modal, Card)
│       ├── lib/                             # Supabase client/server helper & local storage fallback
│       └── types/                           # Kontrak tipe TypeScript domain & API
├── supabase/
│   ├── migrations/                          # Skrip migrasi skema database relasional
│   └── seed.sql                             # Data awal (Alternatif, Mata Kuliah, Bobot)
├── AGENTS.md                                # Aturan rekayasa perangkat lunak & guardrails
├── DESIGN.md                                # Panduan desain sistem Neo-brutalist MotherDuck
├── PRD.md                                   # Dokumen Persyaratan Produk (PRD)
├── vitest.config.ts                         # Konfigurasi pengujian unit Vitest
└── package.json
```

---

## Teknologi yang Digunakan

- **Framework Web:** [Next.js 14](https://nextjs.org/) (App Router, Server & Client Components)
- **Bahasa Pemrograman:** [TypeScript 5](https://www.typescriptlang.org/) (Strict typing, no `any`)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) dengan palet Neo-brutalist MotherDuck
- **Ikon Antarmuka:** [Lucide React](https://lucide.dev/)
- **Validasi Skema:** [Zod](https://zod.dev/)
- **Basis Data:** [Supabase](https://supabase.com/) (PostgreSQL dengan RLS & JSONB Snapshots)
- **Pengujian Unit:** [Vitest](https://vitest.dev/)

---

## Panduan Instalasi & Menjalankan

### Prasyarat
- **Node.js** versi `18.18.0` atau yang lebih baru.
- **npm** (bawaan dari Node.js).

### Langkah Instalasi

1. **Clone repositori:**
   ```bash
   git clone <url-repository>
   cd PPL_Proyek
   ```

2. **Pasang dependensi:**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variables:**
   Salin file `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Isi variabel koneksi Supabase Anda:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-never-expose-to-browser
   ```
   *(Catatan: Jika variabel Supabase dikosongkan, sistem otomatis menggunakan lapisan persistensi penyimpanan lokal bawaan sehingga aplikasi tetap dapat berjalan penuh untuk keperluan demo/pengujian).*

4. **Jalankan server pengembangan (Dev Mode):**
   ```bash
   npm run dev
   ```
   Buka peramban di `http://localhost:3000`.

5. **Build & Jalankan Mode Produksi:**
   ```bash
   npm run build
   npm run start
   ```

---

## Akun Uji Coba (Demo Fast Login)

Pada halaman login (`/login`), tersedia tombol **1-Click Demo Login** tanpa perlu mengetikkan kredensial:

| Peran | Profil Pengguna | Deskripsi Akses |
|:---|:---|:---|
| **Mahasiswa** | **Arya Wirawan** (NIM: `102022001`) | Mengakses dashboard akademik, mengisi kuesioner rekomendasi, melihat hasil MAUT, dan riwayat mandiri. |
| **Admin Prodi** | **Koordinator Program Studi SI** | Mengelola alternatif peminatan, mata kuliah, konfigurasi bobot kriteria, dan melihat audit seluruh rekomendasi. |

---

## Pengujian Otomatis (Testing)

Suite pengujian unit mencakup verifikasi matematis MAUT, konversi skala Likert kuesioner, validasi rentang input, dan ketahanan terhadap data tidak lengkap.

Untuk menjalankan seluruh pengujian:
```bash
npm test
```

### Cakupan Pengujian:
1. `src/modules/maut/tests/maut.test.ts`:
   - Normalisasi nilai benefit $U_{ij}$.
   - Penanganan kasus khusus nilai minimum sama dengan maksimum ($\max_j == \min_j \Rightarrow U = 1,0$).
   - Validasi total bobot kriteria wajib $1,00$.
   - Verifikasi presisi kasus referensi baku ($A_1 = 0,200, A_2 = 0,367, A_3 = 0,850$).
   - Penanganan nilai akhir yang identik (peringkat sama tanpa tie-breaker manipulatif).
2. `src/modules/assessments/tests/questionnaire.test.ts`:
   - Konversi skala Likert 1–5 ke rentang 0–100.
   - Perhitungan skor kriteria independen untuk setiap alternatif.
   - Penolakan submission kuesioner yang belum dijawab lengkap.
   - Validasi nilai di luar batas skala 1–5.
   - Pencocokan studi kasus referensi end-to-end melalui kuesioner.

---

## Basis Data & Migrasi

Jika menghubungkan ke proyek Supabase PostgreSQL:
1. Jalankan skrip migrasi yang berada di folder `supabase/migrations/` secara berurutan:
   - `20261006000001_initial_schema.sql` (Tabel pengguna, peminatan, mata kuliah, bobot, rekomendasi, dan fungsi transaksi atomik).
   - `20261006000002_add_questionnaire_snapshot.sql` (Penambahan kolom `questionnaire_snapshot` JSONB pada tabel `recommendation_runs`).
2. Jalankan skrip seed data:
   - `supabase/seed.sql` (Data awal peminatan, 9 mata kuliah wajib, relasi pemetaan, dan konfigurasi bobot awal).

---

## Lisensi & Kontribusi

Proyek ini dikembangkan untuk kebutuhan akademik Program Studi Sistem Informasi.  
Setiap perubahan kode wajib mempertahankan domain invariant MAUT murni, privasi data mahasiswa, dan etika rekomendasi akademik.
