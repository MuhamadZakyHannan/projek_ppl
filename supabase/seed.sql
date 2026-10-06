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
