import { RiskAnalyzer } from '../../../lib/engine/RiskAnalyzer';

const riskAnalyzer = new RiskAnalyzer();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { primarySymptom, answers, patientName, patientAge, patientGender } = body;

    const reportData = riskAnalyzer.analyzeAssessment(
      primarySymptom || 'Chest Discomfort',
      answers || [],
      patientAge || 34,
      patientGender || 'female',
      patientName || 'Sarah'
    );

    const fullReport = {
      id: `rep_${Date.now()}`,
      sessionId: `sess_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...reportData,
    };

    return Response.json({ success: true, report: fullReport });
  } catch (error: any) {
    return Response.json({ error: 'Report compilation failed', details: error.message }, { status: 500 });
  }
}
