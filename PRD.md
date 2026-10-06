# Product Requirements Document Sistem Rekomendasi Peminatan Mahasiswa dengan MAUT

## 1 Informasi Dokumen

| Elemen | Isi |
|---|---|
| Nama produk | Sistem Pendukung Keputusan Rekomendasi Peminatan Mahasiswa |
| Program studi | Sistem Informasi |
| Metode | Multi Attribute Utility Theory |
| Versi PRD | 1.1 MVP |
| Platform | Aplikasi web responsif |
| Pengguna | Mahasiswa dan Admin |
| Status | Acuan implementasi MVP |

## 2 Overview

Sistem membantu mahasiswa memilih peminatan berdasarkan kemampuan akademik, minat, dan preferensi karier.

Sistem menggunakan MAUT untuk:

1. Membentuk matriks keputusan.
2. Menormalisasi nilai menjadi utility.
3. Mengalikan utility dengan bobot.
4. Menghitung skor akhir.
5. Menyusun ranking alternatif.

Hasil sistem merupakan rekomendasi dan tidak menjadi keputusan akademik final.

## 3 Tujuan MVP

MVP harus membuktikan bahwa:

- Mahasiswa dapat memasukkan data yang diperlukan.
- Sistem dapat menghitung MAUT dengan benar.
- Sistem dapat menampilkan ranking dan rincian perhitungan.
- Hasil dapat disimpan dan dibuka kembali.
- Admin dapat mengelola data dasar perhitungan.
- Data mahasiswa terlindungi berdasarkan hak akses.

## 4 Tech Stack MVP

| Bagian | Teknologi |
|---|---|
| Bahasa | TypeScript |
| Frontend dan backend | Next.js App Router |
| UI styling | Tailwind CSS |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Database client | Supabase JavaScript Client |
| Validasi | Zod |
| Unit testing | Vitest |
| Hosting | Vercel Hobby |
| Repository | GitHub |
| Database migration | Supabase SQL Migration |

Teknologi berikut tidak digunakan pada MVP:

- Drizzle ORM.
- Prisma.
- NestJS.
- Express terpisah.
- Redis.
- Message queue.
- Microservices.
- GraphQL.
- Docker untuk deployment.
- Playwright.
- Sentry.
- Realtime subscription.
- Machine learning.

Teknologi tambahan hanya boleh digunakan apabila terdapat kebutuhan yang tidak dapat diselesaikan dengan stack MVP.

## 5 Arsitektur MVP

```text
Browser
   |
   v
Next.js Application di Vercel
   |
   +-- Pages dan UI Components
   +-- Server Actions atau Route Handlers
   +-- Application Services
   +-- Pure MAUT Domain Module
   |
   v
Supabase
   +-- Authentication
   +-- PostgreSQL Database
   +-- Row Level Security
```

Aplikasi menggunakan satu deployment Next.js. Frontend dan backend tidak dipisahkan menjadi dua aplikasi.

### 5.1 Lapisan Aplikasi

```text
Presentation
    |
    v
Application Services
    |
    v
Domain
    |
    v
Supabase Infrastructure
```

Presentation menangani:

- Halaman.
- Formulir.
- Komponen UI.
- Loading dan error state.

Application Services menangani:

- Validasi proses.
- Pemeriksaan hak akses.
- Pengambilan konfigurasi.
- Pemanggilan domain MAUT.
- Penyimpanan hasil.

Domain menangani:

- Agregasi nilai akademik.
- Normalisasi.
- Perhitungan kontribusi bobot.
- Skor akhir.
- Ranking.

Infrastructure menangani:

- Supabase Auth.
- Query database.
- Penyimpanan hasil.
- SQL migration.

Domain MAUT tidak boleh mengakses Supabase secara langsung.

## 6 Struktur Folder

```text
src/
  app/
    (auth)/
      login/
    mahasiswa/
      dashboard/
      rekomendasi/
      riwayat/
    admin/
      dashboard/
      alternatif/
      mata-kuliah/
      bobot/
      hasil/
    api/

  modules/
    auth/
      application/
      infrastructure/

    master-data/
      application/
      infrastructure/

    academic-data/
      application/
      infrastructure/

    assessments/
      application/
      infrastructure/

    maut/
      domain/
        types.ts
        normalize.ts
        calculate.ts
        ranking.ts
      tests/

    recommendations/
      application/
      infrastructure/

    history/
      application/
      infrastructure/

  shared/
    validation/
    errors/
    types/

supabase/
  migrations/
  seed.sql

tests/
  unit/
```

Folder tambahan tidak dibuat sebelum benar-benar diperlukan.

## 7 Pengguna dan Hak Akses

### 7.1 Mahasiswa

Mahasiswa dapat:

- Login dan logout.
- Melihat profil.
- Memasukkan nilai mata kuliah.
- Memasukkan nilai Minat dan Preferensi Karier.
- Menjalankan perhitungan rekomendasi.
- Melihat hasil perhitungan.
- Melihat riwayat miliknya.

Mahasiswa tidak dapat:

- Mengubah bobot.
- Mengubah alternatif.
- Mengubah mata kuliah relevan.
- Melihat data mahasiswa lain.
- Mengubah skor hasil perhitungan.

### 7.2 Admin

Admin dapat:

- Login dan logout.
- Mengelola alternatif peminatan.
- Mengelola mata kuliah.
- Menghubungkan mata kuliah dengan alternatif.
- Mengelola kriteria dan bobot.
- Mengaktifkan konfigurasi bobot.
- Melihat rekap hasil.
- Membuka rincian hasil untuk validasi.

Admin tidak dapat mengubah skor atau ranking secara manual.

## 8 Ruang Lingkup MVP

### 8.1 In Scope

1. Login mahasiswa dan admin.
2. Pembatasan akses berdasarkan role.
3. Pengelolaan tiga alternatif.
4. Pengelolaan mata kuliah relevan.
5. Pengelolaan bobot.
6. Input nilai mata kuliah.
7. Input skor Minat.
8. Input skor Preferensi Karier.
9. Perhitungan MAUT.
10. Tampilan ranking.
11. Rincian perhitungan.
12. Riwayat rekomendasi.
13. Rekap sederhana untuk admin.
14. Unit test perhitungan MAUT.
15. Deployment ke Vercel dan Supabase.

### 8.2 Out of Scope

1. Integrasi dengan sistem akademik universitas.
2. Impor nilai otomatis.
3. Login dosen wali.
4. Pengelolaan KRS.
5. Dashboard analitik kompleks.
6. Ekspor PDF atau Excel.
7. Pengiriman email atau WhatsApp.
8. Aplikasi mobile native.
9. Machine learning.
10. AI recommendation.
11. Realtime notification.
12. Multi-university atau multi-tenant.
13. Sistem kuesioner dinamis.
14. Single Sign-On universitas.

## 9 Alternatif dan Kriteria

### 9.1 Alternatif

| Kode | Alternatif |
|---|---|
| A1 | E-Bisnis |
| A2 | Data Science |
| A3 | Perancangan Sistem |

### 9.2 Kriteria

| Kode | Kriteria | Atribut | Bobot |
|---|---|---|---:|
| C1 | Akademik Relevan | Benefit | 0,50 |
| C2 | Minat | Benefit | 0,30 |
| C3 | Preferensi Karier | Benefit | 0,20 |

Total bobot harus sama dengan 1,00.

## 10 Functional Requirements

### FR-01 Autentikasi

- FR-01.1 Sistem harus menampilkan halaman login.
- FR-01.2 Sistem harus melakukan autentikasi menggunakan Supabase Auth.
- FR-01.3 Sistem harus mengarahkan pengguna berdasarkan role.
- FR-01.4 Sistem harus menolak kredensial yang tidak valid.
- FR-01.5 Sistem harus menyediakan fungsi logout.
- FR-01.6 Halaman mahasiswa dan admin harus dilindungi di server.

### FR-02 Alternatif Peminatan

- FR-02.1 Admin dapat melihat daftar alternatif.
- FR-02.2 Admin dapat menambahkan alternatif.
- FR-02.3 Admin dapat mengubah nama alternatif.
- FR-02.4 Admin dapat mengaktifkan atau menonaktifkan alternatif.
- FR-02.5 Alternatif yang memiliki riwayat tidak boleh dihapus permanen.
- FR-02.6 Sistem menyediakan tiga alternatif awal sesuai proposal.

### FR-03 Mata Kuliah Relevan

- FR-03.1 Admin dapat mengelola mata kuliah.
- FR-03.2 Admin dapat menghubungkan mata kuliah dengan alternatif.
- FR-03.3 Satu mata kuliah dapat dihubungkan dengan beberapa alternatif.
- FR-03.4 Sistem menggunakan hubungan tersebut untuk menghitung C1.
- FR-03.5 Perubahan pemetaan tidak boleh mengubah riwayat lama.

### FR-04 Kriteria dan Bobot

- FR-04.1 Sistem menyediakan C1, C2, dan C3.
- FR-04.2 Seluruh kriteria pada MVP bertipe benefit.
- FR-04.3 Admin dapat membuat konfigurasi bobot.
- FR-04.4 Sistem harus memvalidasi total bobot sebesar 1,00.
- FR-04.5 Sistem harus menolak bobot negatif.
- FR-04.6 Hanya satu konfigurasi bobot yang aktif.
- FR-04.7 Perubahan bobot membuat konfigurasi baru.
- FR-04.8 Perubahan bobot tidak mengubah hasil lama.

### FR-05 Input Nilai Akademik

- FR-05.1 Mahasiswa dapat memasukkan nilai mata kuliah.
- FR-05.2 Nilai harus berada pada rentang 0 sampai 100.
- FR-05.3 Sistem harus menolak nilai yang tidak valid.
- FR-05.4 Sistem harus memastikan seluruh nilai wajib sudah diisi.
- FR-05.5 Sistem menghitung rata-rata mata kuliah relevan untuk setiap alternatif.
- FR-05.6 Sistem menghasilkan nilai C1 yang berbeda untuk setiap alternatif.

### FR-06 Input Minat dan Karier

- FR-06.1 Mahasiswa mengisi skor Minat untuk setiap alternatif.
- FR-06.2 Mahasiswa mengisi skor Preferensi Karier untuk setiap alternatif.
- FR-06.3 Skor harus berada pada rentang 0 sampai 100.
- FR-06.4 Sistem menolak data yang belum lengkap.
- FR-06.5 Sistem menampilkan ringkasan input sebelum perhitungan.

Pada MVP, skor Minat dan Preferensi Karier dimasukkan langsung. Sistem kuesioner dinamis dapat dikembangkan setelah MVP.

### FR-07 Perhitungan MAUT

- FR-07.1 Sistem membentuk matriks keputusan.
- FR-07.2 Sistem menentukan nilai minimum dan maksimum.
- FR-07.3 Sistem menghitung utility.
- FR-07.4 Sistem mengalikan utility dengan bobot.
- FR-07.5 Sistem menjumlahkan kontribusi menjadi skor akhir.
- FR-07.6 Sistem mengurutkan alternatif berdasarkan skor tertinggi.
- FR-07.7 Sistem menggunakan nilai dengan presisi penuh.
- FR-07.8 Sistem melakukan pembulatan hanya pada tampilan.
- FR-07.9 Jika maksimum sama dengan minimum, semua alternatif memperoleh utility yang sama.
- FR-07.10 Sistem menolak perhitungan jika input atau konfigurasi tidak valid.

### FR-08 Hasil Rekomendasi

- FR-08.1 Sistem menampilkan ranking.
- FR-08.2 Sistem menampilkan nama alternatif.
- FR-08.3 Sistem menampilkan skor akhir.
- FR-08.4 Sistem menandai alternatif dengan skor tertinggi.
- FR-08.5 Sistem menampilkan nilai awal.
- FR-08.6 Sistem menampilkan utility.
- FR-08.7 Sistem menampilkan kontribusi bobot.
- FR-08.8 Sistem menampilkan bobot yang digunakan.
- FR-08.9 Sistem menampilkan pernyataan bahwa hasil merupakan rekomendasi.
- FR-08.10 Alternatif dengan skor sama menerima ranking yang sama.

### FR-09 Riwayat

- FR-09.1 Sistem menyimpan perhitungan yang berhasil.
- FR-09.2 Sistem menyimpan input yang digunakan.
- FR-09.3 Sistem menyimpan konfigurasi bobot.
- FR-09.4 Sistem menyimpan utility dan kontribusi.
- FR-09.5 Sistem menyimpan skor dan ranking.
- FR-09.6 Mahasiswa hanya dapat melihat riwayat miliknya.
- FR-09.7 Perhitungan ulang membuat riwayat baru.
- FR-09.8 Riwayat lama tidak dapat diedit.

### FR-10 Rekap Admin

- FR-10.1 Admin dapat melihat daftar hasil rekomendasi.
- FR-10.2 Admin dapat mencari berdasarkan NIM atau nama.
- FR-10.3 Admin dapat melihat rincian perhitungan.
- FR-10.4 Admin tidak dapat mengubah skor atau ranking.
- FR-10.5 Daftar hasil menggunakan pagination sederhana.

## 11 Non Functional Requirements

### NFR-01 Performance

- Perhitungan harus selesai maksimal dua detik.
- Halaman utama harus tampil maksimal tiga detik pada koneksi normal.
- Sistem tidak boleh menjalankan perhitungan ganda akibat klik berulang.

### NFR-02 Security

- Autentikasi menggunakan Supabase Auth.
- Authorization diperiksa di server.
- Row Level Security harus diaktifkan.
- Mahasiswa hanya dapat membaca datanya sendiri.
- Supabase service-role key hanya boleh digunakan di server.
- Service-role key tidak boleh menggunakan awalan `NEXT_PUBLIC`.
- Seluruh input divalidasi dengan Zod.
- Password tidak dikelola langsung oleh aplikasi.

### NFR-03 Privacy

- Data nilai mahasiswa tidak boleh diakses mahasiswa lain.
- Respons API tidak boleh mengirimkan data rahasia.
- Log tidak boleh berisi password, token, atau seluruh data nilai.

### NFR-04 Accuracy

- Hasil harus sesuai perhitungan manual.
- Toleransi perbedaan maksimal 0,001.
- Nilai internal disimpan sekurang-kurangnya enam angka desimal.
- Nilai tampilan dibulatkan menjadi tiga angka desimal.

### NFR-05 Reliability

- Penyimpanan hasil dan detail harus bersifat atomik.
- Kegagalan proses tidak boleh menghasilkan riwayat sebagian.
- Data yang tersimpan harus tersedia setelah login ulang.

### NFR-06 Compatibility

- Sistem mendukung Chrome, Edge, dan Firefox versi terbaru.
- Tampilan mendukung desktop dan smartphone.

## 12 Spesifikasi MAUT

### 12.1 Normalisasi

Untuk seluruh kriteria benefit:

`Uij = (xij - min_j) / (max_j - min_j)`

Jika `max_j` sama dengan `min_j`:

`Uij = 1`

untuk semua alternatif pada kriteria tersebut.

### 12.2 Skor Akhir

`Vi = Σ(wj × Uij)`

Untuk MVP:

`Vi = (0,50 × UC1) + (0,30 × UC2) + (0,20 × UC3)`

### 12.3 Ranking

- Skor tertinggi menjadi ranking pertama.
- Perbandingan menggunakan nilai internal sebelum pembulatan.
- Skor yang sama memperoleh ranking yang sama.
- Tidak ada tie-breaker tersembunyi.

## 13 Data Uji Wajib

### 13.1 Matriks Keputusan

| Alternatif | C1 | C2 | C3 |
|---|---:|---:|---:|
| E-Bisnis | 75 | 80 | 70 |
| Data Science | 80 | 70 | 90 |
| Perancangan Sistem | 90 | 85 | 75 |

### 13.2 Hasil yang Diharapkan

| Ranking | Alternatif | Skor |
|---:|---|---:|
| 1 | Perancangan Sistem | 0,850 |
| 2 | Data Science | 0,367 |
| 3 | E-Bisnis | 0,200 |

Unit test dianggap gagal jika perbedaan skor melebihi 0,001.

## 14 Database Schema MVP

### profiles

| Field | Keterangan |
|---|---|
| id | Sama dengan Supabase Auth user ID |
| name | Nama pengguna |
| nim | NIM mahasiswa |
| role | student atau admin |
| is_active | Status akun |
| created_at | Waktu pembuatan |

### specializations

| Field | Keterangan |
|---|---|
| id | Primary key |
| code | A1, A2, A3 |
| name | Nama peminatan |
| is_active | Status |
| created_at | Waktu pembuatan |

### courses

| Field | Keterangan |
|---|---|
| id | Primary key |
| code | Kode mata kuliah |
| name | Nama mata kuliah |
| is_active | Status |

### specialization_courses

| Field | Keterangan |
|---|---|
| specialization_id | Foreign key |
| course_id | Foreign key |

Kombinasi `specialization_id` dan `course_id` harus unik.

### student_grades

| Field | Keterangan |
|---|---|
| id | Primary key |
| student_id | Foreign key profil |
| course_id | Foreign key mata kuliah |
| score | Nilai 0-100 |
| updated_at | Waktu perubahan |

Kombinasi mahasiswa dan mata kuliah harus unik.

### weight_configurations

| Field | Keterangan |
|---|---|
| id | Primary key |
| academic_weight | Bobot C1 |
| interest_weight | Bobot C2 |
| career_weight | Bobot C3 |
| is_active | Status aktif |
| created_by | Admin pembuat |
| created_at | Waktu pembuatan |

### assessment_scores

| Field | Keterangan |
|---|---|
| id | Primary key |
| student_id | Foreign key profil |
| specialization_id | Foreign key alternatif |
| interest_score | Nilai C2 |
| career_score | Nilai C3 |
| updated_at | Waktu perubahan |

Kombinasi mahasiswa dan alternatif harus unik.

### recommendation_runs

| Field | Keterangan |
|---|---|
| id | Primary key |
| student_id | Foreign key profil |
| weight_configuration_id | Konfigurasi bobot |
| top_specialization_id | Alternatif ranking pertama |
| top_score | Skor tertinggi |
| created_at | Waktu perhitungan |

### recommendation_details

| Field | Keterangan |
|---|---|
| id | Primary key |
| recommendation_run_id | Foreign key |
| specialization_id | Foreign key |
| academic_score | Nilai C1 |
| interest_score | Nilai C2 |
| career_score | Nilai C3 |
| academic_utility | Utility C1 |
| interest_utility | Utility C2 |
| career_utility | Utility C3 |
| academic_contribution | Kontribusi C1 |
| interest_contribution | Kontribusi C2 |
| career_contribution | Kontribusi C3 |
| final_score | Skor akhir |
| rank | Ranking |

### audit_logs

| Field | Keterangan |
|---|---|
| id | Primary key |
| user_id | Pengguna pelaku |
| action | Jenis tindakan |
| entity_type | Jenis data |
| entity_id | ID data |
| created_at | Waktu tindakan |

MVP hanya wajib mencatat perubahan konfigurasi bobot dan master data penting.

## 15 Penyimpanan Hasil Secara Atomik

Supabase JavaScript Client tidak digunakan untuk menyimpan hasil melalui banyak operasi terpisah.

Buat satu PostgreSQL function melalui SQL migration:

```text
save_recommendation_result
```

Fungsi tersebut harus:

1. Membuat satu `recommendation_runs`.
2. Membuat seluruh `recommendation_details`.
3. Melakukan seluruh penyimpanan dalam satu transaksi.
4. Mengembalikan ID rekomendasi.
5. Melakukan rollback jika salah satu penyimpanan gagal.

Perhitungan MAUT tetap dilakukan dalam TypeScript. PostgreSQL function hanya bertugas menyimpan hasil secara atomik.

## 16 Row Level Security

RLS wajib diaktifkan pada tabel yang berisi data pengguna.

Kebijakan minimum:

- Mahasiswa dapat membaca profilnya sendiri.
- Mahasiswa dapat membaca dan mengubah nilai miliknya.
- Mahasiswa dapat membaca dan mengubah assessment miliknya.
- Mahasiswa hanya dapat membaca recommendation miliknya.
- Mahasiswa tidak dapat mengubah recommendation yang sudah tersimpan.
- Admin dapat mengelola master data.
- Admin dapat membaca hasil sesuai kebutuhan validasi.
- Pengguna anonim tidak dapat membaca data mahasiswa.

RLS tidak menggantikan authorization pada application service.

## 17 User Flow Mahasiswa

1. Mahasiswa membuka halaman login.
2. Mahasiswa login.
3. Sistem membuka dashboard mahasiswa.
4. Mahasiswa membuka menu rekomendasi.
5. Mahasiswa mengisi nilai mata kuliah.
6. Mahasiswa mengisi skor Minat dan Preferensi Karier.
7. Sistem menampilkan ringkasan data.
8. Mahasiswa menekan Hitung Rekomendasi.
9. Sistem memvalidasi data.
10. Sistem menghitung MAUT.
11. Sistem menyimpan hasil secara atomik.
12. Sistem menampilkan ranking.
13. Mahasiswa membuka rincian perhitungan.
14. Mahasiswa dapat melihat hasil melalui riwayat.

## 18 User Flow Admin

1. Admin login.
2. Admin membuka dashboard admin.
3. Admin mengelola alternatif.
4. Admin mengelola mata kuliah.
5. Admin mengatur pemetaan mata kuliah.
6. Admin membuat konfigurasi bobot.
7. Sistem memvalidasi total bobot.
8. Admin mengaktifkan konfigurasi.
9. Admin melihat rekap rekomendasi.
10. Admin membuka rincian perhitungan.

## 19 Halaman MVP

### Halaman Umum

- Login.
- Unauthorized.
- Not Found.

### Halaman Mahasiswa

- Dashboard.
- Profil.
- Input nilai.
- Input Minat dan Karier.
- Ringkasan input.
- Hasil rekomendasi.
- Detail perhitungan.
- Riwayat.

### Halaman Admin

- Dashboard.
- Daftar alternatif.
- Daftar mata kuliah.
- Pemetaan mata kuliah.
- Konfigurasi bobot.
- Rekap rekomendasi.
- Detail rekomendasi.

## 20 Testing MVP

### 20.1 Unit Test Wajib

- Normalisasi benefit.
- Perhitungan skor akhir.
- Ranking.
- Skor sama.
- Maksimum sama dengan minimum.
- Validasi total bobot.
- Validasi rentang input.
- Agregasi nilai akademik.
- Data uji wajib.

### 20.2 Pengujian Manual

- Login mahasiswa.
- Login admin.
- Mahasiswa tidak dapat membuka halaman admin.
- Mahasiswa tidak dapat melihat hasil mahasiswa lain.
- Admin dapat mengelola master data.
- Nilai di luar rentang ditolak.
- Bobot yang tidak berjumlah 1,00 ditolak.
- Data tidak lengkap tidak dapat dihitung.
- Riwayat lama tidak berubah setelah bobot diganti.
- Tampilan dapat digunakan melalui smartphone.

End-to-end test otomatis dengan Playwright tidak wajib pada MVP.

## 21 Urutan Implementasi

### Tahap 1 Setup

1. Membuat proyek Next.js TypeScript.
2. Menambahkan Tailwind CSS.
3. Membuat proyek Supabase.
4. Mengatur environment variables.
5. Membuat deployment awal di Vercel.

### Tahap 2 Authentication

1. Mengintegrasikan Supabase Auth.
2. Membuat tabel profiles.
3. Membuat role mahasiswa dan admin.
4. Melindungi route mahasiswa dan admin.

### Tahap 3 Master Data

1. Membuat migration master data.
2. Memasukkan tiga alternatif awal.
3. Membuat pengelolaan mata kuliah.
4. Membuat pemetaan mata kuliah.
5. Membuat konfigurasi bobot.

### Tahap 4 Input Mahasiswa

1. Membuat input nilai mata kuliah.
2. Membuat input Minat.
3. Membuat input Preferensi Karier.
4. Menambahkan validasi Zod.
5. Membuat ringkasan input.

### Tahap 5 MAUT

1. Membuat pure MAUT domain module.
2. Membuat unit test.
3. Membuat application service.
4. Membuat PostgreSQL function untuk penyimpanan.
5. Menampilkan ranking dan rincian.

### Tahap 6 Riwayat dan Admin

1. Membuat halaman riwayat.
2. Membuat rekap admin.
3. Membuat detail hasil.
4. Memastikan seluruh akses terlindungi RLS.

### Tahap 7 Validasi dan Deployment

1. Menjalankan seluruh unit test.
2. Menguji data referensi.
3. Menguji role dan ownership.
4. Menguji tampilan smartphone.
5. Mengatur production environment.
6. Melakukan deployment final.

## 22 Acceptance Criteria

MVP dinyatakan selesai apabila:

1. Mahasiswa dan admin dapat login.
2. Hak akses kedua role terpisah.
3. Admin dapat mengelola data dasar.
4. Mahasiswa dapat memasukkan seluruh nilai.
5. Input di luar rentang ditolak.
6. Bobot selain total 1,00 ditolak.
7. Data uji menghasilkan skor 0,850, 0,367, dan 0,200.
8. Ranking data uji adalah Perancangan Sistem, Data Science, dan E-Bisnis.
9. Rincian utility dan kontribusi dapat dilihat.
10. Hasil tersimpan sebagai riwayat immutable.
11. Mahasiswa hanya dapat melihat datanya sendiri.
12. Riwayat lama tidak berubah setelah konfigurasi diganti.
13. Perhitungan selesai maksimal dua detik.
14. Unit test domain MAUT lulus.
15. Aplikasi berhasil dijalankan di Vercel.
16. Database production menggunakan Supabase.
17. Tidak terdapat service-role key atau rahasia lain di source code.

## 23 Pengembangan Setelah MVP

Fitur berikut hanya dipertimbangkan setelah MVP stabil:

- Kuesioner Minat dan Karier dinamis.
- Login dosen wali.
- Ekspor PDF.
- Impor nilai dari file.
- Dashboard analitik.
- Playwright end-to-end test.
- ORM apabila query database berkembang secara signifikan.
- Monitoring error eksternal.
- Custom domain.
- Integrasi sistem akademik.

Penambahan fitur post-MVP harus didasarkan pada kebutuhan pengguna dan tidak boleh mengubah hasil historis.