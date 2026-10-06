import { NextResponse } from "next/server";
import { getCurrentUser } from "@/shared/lib/auth-session";
import { db } from "@/shared/lib/storage";
import {
  QUESTIONNAIRE_QUESTIONS,
  LIKERT_OPTIONS,
  calculateScoresFromQuestionnaire,
  SpecializationCode,
} from "@/modules/assessments/domain/questionnaire";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const existingAnswers = await db.getStudentQuestionnaire(user.id);

  // Return questions with neutral information only (no specialization targets exposed)
  const neutralQuestions = QUESTIONNAIRE_QUESTIONS.map((q) => ({
    id: q.id,
    order: q.order,
    statement: q.statement,
  }));

  return NextResponse.json({
    data: {
      questions: neutralQuestions,
      options: LIKERT_OPTIONS,
      answers: existingAnswers || {},
    },
  });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { answers } = await req.json();
    if (!answers || typeof answers !== "object") {
      return NextResponse.json(
        { error: "Format jawaban kuesioner tidak valid." },
        { status: 400 }
      );
    }

    const converted = calculateScoresFromQuestionnaire(answers);
    await db.saveStudentQuestionnaire(user.id, answers);

    // Save corresponding assessment scores per specialization
    const specializations = await db.getSpecializations(true);
    const assessmentPayload = specializations.map((spec) => {
      const code = spec.code as SpecializationCode;
      const conv = converted[code] || { interestScore: 0, careerScore: 0 };
      return {
        specializationId: spec.id,
        interestScore: conv.interestScore,
        careerScore: conv.careerScore,
      };
    });

    await db.saveAssessmentScores(user.id, assessmentPayload);

    return NextResponse.json({
      success: true,
      data: {
        converted,
        answers,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Gagal memproses jawaban kuesioner." },
      { status: 400 }
    );
  }
}
