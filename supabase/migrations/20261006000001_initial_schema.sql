-- Supabase Migration: 20261006000001_initial_schema.sql
-- SPK Rekomendasi Peminatan Mahasiswa (MAUT)
-- Conforms to PRD Section 14, 15, and 16

-- 1. Profiles Table (Extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    nim TEXT,
    role TEXT NOT NULL CHECK (role IN ('student', 'admin')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Specializations (Alternatif)
CREATE TABLE IF NOT EXISTS public.specializations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Courses (Mata Kuliah)
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true
);

-- 4. Specialization Courses Mapping
CREATE TABLE IF NOT EXISTS public.specialization_courses (
    specialization_id UUID NOT NULL REFERENCES public.specializations(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    PRIMARY KEY (specialization_id, course_id)
);

-- 5. Student Grades (Nilai Akademik)
CREATE TABLE IF NOT EXISTS public.student_grades (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
    score NUMERIC(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_student_course UNIQUE (student_id, course_id)
);

-- 6. Weight Configurations (Konfigurasi Bobot)
CREATE TABLE IF NOT EXISTS public.weight_configurations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    academic_weight NUMERIC(5,4) NOT NULL CHECK (academic_weight >= 0 AND academic_weight <= 1),
    interest_weight NUMERIC(5,4) NOT NULL CHECK (interest_weight >= 0 AND interest_weight <= 1),
    career_weight NUMERIC(5,4) NOT NULL CHECK (career_weight >= 0 AND career_weight <= 1),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT chk_weight_sum CHECK (abs((academic_weight + interest_weight + career_weight) - 1.0) < 0.0001)
);

-- Partial index to enforce only one active weight configuration
CREATE UNIQUE INDEX IF NOT EXISTS uq_single_active_weight ON public.weight_configurations(is_active) WHERE is_active = true;

-- 7. Assessment Scores (Minat & Preferensi Karier per Alternatif)
CREATE TABLE IF NOT EXISTS public.assessment_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    specialization_id UUID NOT NULL REFERENCES public.specializations(id) ON DELETE CASCADE,
    interest_score NUMERIC(5,2) NOT NULL CHECK (interest_score >= 0 AND interest_score <= 100),
    career_score NUMERIC(5,2) NOT NULL CHECK (career_score >= 0 AND career_score <= 100),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_student_specialization UNIQUE (student_id, specialization_id)
);

-- 8. Recommendation Runs (Riwayat Eksekusi Rekomendasi)
CREATE TABLE IF NOT EXISTS public.recommendation_runs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    weight_configuration_id UUID NOT NULL REFERENCES public.weight_configurations(id),
    top_specialization_id UUID NOT NULL REFERENCES public.specializations(id),
    top_score NUMERIC(10,6) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Recommendation Details (Rincian Hasil & Breakdown MAUT)
CREATE TABLE IF NOT EXISTS public.recommendation_details (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recommendation_run_id UUID NOT NULL REFERENCES public.recommendation_runs(id) ON DELETE CASCADE,
    specialization_id UUID NOT NULL REFERENCES public.specializations(id),
    academic_score NUMERIC(10,6) NOT NULL,
    interest_score NUMERIC(10,6) NOT NULL,
    career_score NUMERIC(10,6) NOT NULL,
    academic_utility NUMERIC(10,6) NOT NULL,
    interest_utility NUMERIC(10,6) NOT NULL,
    career_utility NUMERIC(10,6) NOT NULL,
    academic_contribution NUMERIC(10,6) NOT NULL,
    interest_contribution NUMERIC(10,6) NOT NULL,
    career_contribution NUMERIC(10,6) NOT NULL,
    final_score NUMERIC(10,6) NOT NULL,
    rank INTEGER NOT NULL
);

-- 10. Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.profiles(id),
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indices for performance
CREATE INDEX IF NOT EXISTS idx_student_grades_student_id ON public.student_grades(student_id);
CREATE INDEX IF NOT EXISTS idx_assessment_scores_student_id ON public.assessment_scores(student_id);
CREATE INDEX IF NOT EXISTS idx_recommendation_runs_student_id ON public.recommendation_runs(student_id);
CREATE INDEX IF NOT EXISTS idx_recommendation_runs_created_at ON public.recommendation_runs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_recommendation_details_run_id ON public.recommendation_details(recommendation_run_id);

-- 11. Atomic Stored Procedure: save_recommendation_result
CREATE OR REPLACE FUNCTION public.save_recommendation_result(
    p_student_id UUID,
    p_weight_configuration_id UUID,
    p_top_specialization_id UUID,
    p_top_score NUMERIC,
    p_details JSONB
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_run_id UUID;
    v_item JSONB;
BEGIN
    -- 1. Insert header run
    INSERT INTO public.recommendation_runs (
        student_id,
        weight_configuration_id,
        top_specialization_id,
        top_score,
        created_at
    )
    VALUES (
        p_student_id,
        p_weight_configuration_id,
        p_top_specialization_id,
        p_top_score,
        now()
    )
    RETURNING id INTO v_run_id;

    -- 2. Insert all details atomically
    FOR v_item IN SELECT * FROM jsonb_array_elements(p_details)
    LOOP
        INSERT INTO public.recommendation_details (
            recommendation_run_id,
            specialization_id,
            academic_score,
            interest_score,
            career_score,
            academic_utility,
            interest_utility,
            career_utility,
            academic_contribution,
            interest_contribution,
            career_contribution,
            final_score,
            rank
        )
        VALUES (
            v_run_id,
            (v_item->>'specialization_id')::UUID,
            (v_item->>'academic_score')::NUMERIC,
            (v_item->>'interest_score')::NUMERIC,
            (v_item->>'career_score')::NUMERIC,
            (v_item->>'academic_utility')::NUMERIC,
            (v_item->>'interest_utility')::NUMERIC,
            (v_item->>'career_utility')::NUMERIC,
            (v_item->>'academic_contribution')::NUMERIC,
            (v_item->>'interest_contribution')::NUMERIC,
            (v_item->>'career_contribution')::NUMERIC,
            (v_item->>'final_score')::NUMERIC,
            (v_item->>'rank')::INTEGER
        );
    END LOOP;

    RETURN v_run_id;
END;
$$;

-- 12. Row Level Security (RLS) Setup
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.specializations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.specialization_courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weight_configurations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recommendation_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recommendation_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.profiles
        WHERE id = auth.uid() AND role = 'admin' AND is_active = true
    );
$$;

-- Policies for profiles
CREATE POLICY "Users can read own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Policies for master data: public read, admin write
CREATE POLICY "Anyone authenticated can view active specializations" ON public.specializations
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage specializations" ON public.specializations
    FOR ALL USING (public.is_admin());

CREATE POLICY "Anyone authenticated can view courses" ON public.courses
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage courses" ON public.courses
    FOR ALL USING (public.is_admin());

CREATE POLICY "Anyone authenticated can view mappings" ON public.specialization_courses
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage mappings" ON public.specialization_courses
    FOR ALL USING (public.is_admin());

CREATE POLICY "Anyone authenticated can view active weights" ON public.weight_configurations
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admin can manage weights" ON public.weight_configurations
    FOR ALL USING (public.is_admin());

-- Policies for student grades
CREATE POLICY "Students manage own grades" ON public.student_grades
    FOR ALL USING (auth.uid() = student_id OR public.is_admin());

-- Policies for assessment scores
CREATE POLICY "Students manage own assessments" ON public.assessment_scores
    FOR ALL USING (auth.uid() = student_id OR public.is_admin());

-- Policies for recommendations (immutable: insert and select only)
CREATE POLICY "Students read own recommendations" ON public.recommendation_runs
    FOR SELECT USING (auth.uid() = student_id OR public.is_admin());

CREATE POLICY "Students insert own recommendations" ON public.recommendation_runs
    FOR INSERT WITH CHECK (auth.uid() = student_id);

CREATE POLICY "Read recommendation details" ON public.recommendation_details
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.recommendation_runs r
            WHERE r.id = recommendation_details.recommendation_run_id
              AND (r.student_id = auth.uid() OR public.is_admin())
        )
    );

CREATE POLICY "Admin view audit logs" ON public.audit_logs
    FOR SELECT USING (public.is_admin());
