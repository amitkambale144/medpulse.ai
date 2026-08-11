import { MedicalRuleEngine, FeedbackRecord } from '../../../../lib/engine/MedicalRuleEngine';

const ruleEngineInstance = new MedicalRuleEngine();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const feedback: FeedbackRecord = {
      assessmentId: body.assessmentId || `assess_${Date.now()}`,
      conditionId: body.conditionId,
      userRating: body.userRating || 5,
      actualDoctorDiagnosis: body.actualDoctorDiagnosis,
      wasCorrect: Boolean(body.wasCorrect),
      timestamp: new Date().toISOString(),
    };

    ruleEngineInstance.applyFeedback(feedback);

    return Response.json({
      success: true,
      message: 'Clinical feedback recorded. Medical rule engine accuracy weights updated successfully.',
      feedbackRecorded: feedback,
    });
  } catch (error: any) {
    return Response.json(
      { error: 'Failed to process feedback', details: error.message },
      { status: 500 }
    );
  }
}
