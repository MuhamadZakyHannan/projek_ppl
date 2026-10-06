-- Supabase Migration: 20261006000002_add_questionnaire_snapshot.sql
-- Add questionnaire_snapshot to recommendation_runs and update atomic function

ALTER TABLE public.recommendation_runs
ADD COLUMN IF NOT EXISTS questionnaire_snapshot JSONB;

-- Update save_recommendation_result stored procedure
CREATE OR REPLACE FUNCTION public.save_recommendation_result(
    p_student_id UUID,
    p_weight_configuration_id UUID,
    p_top_specialization_id UUID,
    p_top_score NUMERIC,
    p_details JSONB,
    p_questionnaire_snapshot JSONB DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
    v_run_id UUID;
    v_item JSONB;
BEGIN
    -- 1. Insert header run with questionnaire snapshot
    INSERT INTO public.recommendation_runs (
        student_id,
        weight_configuration_id,
        top_specialization_id,
        top_score,
        questionnaire_snapshot,
        created_at
    )
    VALUES (
        p_student_id,
        p_weight_configuration_id,
        p_top_specialization_id,
        p_top_score,
        p_questionnaire_snapshot,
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
