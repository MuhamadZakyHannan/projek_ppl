-- Supabase Seed Data
-- SPK Rekomendasi Peminatan Mahasiswa (MAUT)

-- 1. Insert Specializations (Alternatif MVP)
INSERT INTO public.specializations (id, code, name, is_active)
VALUES
    ('a1111111-1111-1111-1111-111111111111', 'A1', 'E-Bisnis', true),
    ('a2222222-2222-2222-2222-222222222222', 'A2', 'Data Science', true),
    ('a3333333-3333-3333-3333-333333333333', 'A3', 'Perancangan Sistem', true)
ON CONFLICT (code) DO NOTHING;

-- 2. Insert Core Relevant Courses
INSERT INTO public.courses (id, code, name, is_active)
VALUES
    ('c1010101-0001-0000-0000-000000000001', 'SI101', 'Pengantar Manajemen & Bisnis Digital', true),
    ('c1010101-0002-0000-0000-000000000002', 'SI102', 'Sistem Informasi Perusahaan (ERP)', true),
    ('c1010101-0003-0000-0000-000000000003', 'SI103', 'Strategi & Model Bisnis Digital', true),
    ('c2020202-0001-0000-0000-000000000001', 'SI201', 'Statistika & Probabilitas untuk Sains Data', true),
    ('c2020202-0002-0000-0000-000000000002', 'SI202', 'Basis Data & Tata Kelola Data Lanjut', true),
    ('c2020202-0003-0000-0000-000000000003', 'SI203', 'Penambangan Data & Analitika Bisnis', true),
    ('c3030303-0001-0000-0000-000000000001', 'SI301', 'Analisis & Perancangan Sistem Informasi', true),
    ('c3030303-0002-0000-0000-000000000002', 'SI302', 'Pemrograman Berorientasi Objek Lanjut', true),
    ('c3030303-0003-0000-0000-000000000003', 'SI303', 'Rekayasa Perangkat Lunak & Arsitektur Sistem', true)
ON CONFLICT (code) DO NOTHING;

-- 3. Map Courses to Specializations
-- E-Bisnis (A1)
INSERT INTO public.specialization_courses (specialization_id, course_id)
VALUES
    ('a1111111-1111-1111-1111-111111111111', 'c1010101-0001-0000-0000-000000000001'),
    ('a1111111-1111-1111-1111-111111111111', 'c1010101-0002-0000-0000-000000000002'),
    ('a1111111-1111-1111-1111-111111111111', 'c1010101-0003-0000-0000-000000000003')
ON CONFLICT DO NOTHING;

-- Data Science (A2)
INSERT INTO public.specialization_courses (specialization_id, course_id)
VALUES
    ('a2222222-2222-2222-2222-222222222222', 'c2020202-0001-0000-0000-000000000001'),
    ('a2222222-2222-2222-2222-222222222222', 'c2020202-0002-0000-0000-000000000002'),
    ('a2222222-2222-2222-2222-222222222222', 'c2020202-0003-0000-0000-000000000003')
ON CONFLICT DO NOTHING;

-- Perancangan Sistem (A3)
INSERT INTO public.specialization_courses (specialization_id, course_id)
VALUES
    ('a3333333-3333-3333-3333-333333333333', 'c3030303-0001-0000-0000-000000000001'),
    ('a3333333-3333-3333-3333-333333333333', 'c3030303-0002-0000-0000-000000000002'),
    ('a3333333-3333-3333-3333-333333333333', 'c3030303-0003-0000-0000-000000000003')
ON CONFLICT DO NOTHING;

-- 4. Initial Active Weight Configuration (C1: 0.50, C2: 0.30, C3: 0.20)
INSERT INTO public.weight_configurations (id, academic_weight, interest_weight, career_weight, is_active, created_at)
VALUES
    ('w0000000-0000-0000-0000-000000000001', 0.50, 0.30, 0.20, true, now())
ON CONFLICT DO NOTHING;

-- 5. Seed Users & Profiles (Tabel Database Pengguna)
-- 1. Muhamad Zaky Hannan Alim (NIM: A12.2023.06974) [Akun Uji Coba Demo Mahasiswa]
-- 2. Valentino Arizona Putra (NIM: A12.2023.06995)
-- 3. Edifto Putra Leksmana (NIM: A12.2023.07009)
-- 4. Muhamad Ghifar Itqilah (NIM: A12.2023.07014)
-- 5. Rizky Hanggoro (NIM: A12.2023.07020)
-- 6. Koordinator Program Studi (Admin)
INSERT INTO auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
VALUES
    ('11111111-0001-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'zaky@kampus.ac.id', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"name":"Muhamad Zaky Hannan Alim"}', now(), now()),
    ('11111111-0002-0000-0000-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'valentino@kampus.ac.id', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"name":"Valentino Arizona Putra"}', now(), now()),
    ('11111111-0003-0000-0000-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'edifto@kampus.ac.id', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"name":"Edifto Putra Leksmana"}', now(), now()),
    ('11111111-0004-0000-0000-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'ghifar@kampus.ac.id', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"name":"Muhamad Ghifar Itqilah"}', now(), now()),
    ('11111111-0005-0000-0000-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'rizky@kampus.ac.id', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"name":"Rizky Hanggoro"}', now(), now()),
    ('99999999-0001-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'admin@kampus.ac.id', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"name":"Koordinator Program Studi (Admin)"}', now(), now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.profiles (id, name, nim, role, is_active)
VALUES
    ('11111111-0001-0000-0000-000000000001', 'Muhamad Zaky Hannan Alim', 'A12.2023.06974', 'student', true),
    ('11111111-0002-0000-0000-000000000002', 'Valentino Arizona Putra', 'A12.2023.06995', 'student', true),
    ('11111111-0003-0000-0000-000000000003', 'Edifto Putra Leksmana', 'A12.2023.07009', 'student', true),
    ('11111111-0004-0000-0000-000000000004', 'Muhamad Ghifar Itqilah', 'A12.2023.07014', 'student', true),
    ('11111111-0005-0000-0000-000000000005', 'Rizky Hanggoro', 'A12.2023.07020', 'student', true),
    ('99999999-0001-0000-0000-000000000001', 'Koordinator Program Studi (Admin)', NULL, 'admin', true)
ON CONFLICT (id) DO NOTHING;

