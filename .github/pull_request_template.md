## Ringkasan Perubahan
<!-- Jelaskan secara singkat apa yang ditambahkan, diubah, atau diperbaiki -->

## Peran / Area yang Dikerjakan
- [ ] PM / System Analyst (`PRD.md`, konfigurasi proyek)
- [ ] Backend (`supabase/`, `src/modules/`, `src/app/api/`, `src/shared/`)
- [ ] Frontend (`src/app/(auth)/`, `src/app/admin/`, `src/app/mahasiswa/`, `src/components/`)
- [ ] UI/UX Designer (`DESIGN.md`, `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx`)
- [ ] QA / Tester & Documentation (`README.md`, `src/modules/**/tests/`)

## Jenis Perubahan
- [ ] `feat` — Fitur baru
- [ ] `fix` — Perbaikan bug
- [ ] `style` — Perubahan tampilan / styling
- [ ] `docs` — Dokumentasi
- [ ] `test` — Pengujian
- [ ] `refactor` — Refactor kode tanpa mengubah perilaku
- [ ] `chore` — Konfigurasi / pemeliharaan

## Checklist Sebelum Merge
- [ ] Branch dibuat dari `develop` (bukan langsung ke `main`)
- [ ] Pesan commit mengikuti format Conventional Commits (`<tipe>(<scope>): <deskripsi>`)
- [ ] Tidak ada file rahasia (`.env`, password asli, token) atau `tsconfig.tsbuildinfo` yang ikut ter-commit
- [ ] Sudah diuji secara lokal (`npm test` / `npm run build` sesuai perubahan)
- [ ] Perhitungan MAUT tetap mengacu pada backend & kasus referensi (jika terkait)
- [ ] Sudah direview minimal oleh 1 anggota tim lain

## Catatan untuk Reviewer / QA
<!-- Tuliskan langkah pengujian atau hal yang perlu diperhatikan -->
