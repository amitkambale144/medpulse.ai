import { LLMProviderFactory, IntakeContext } from '../../../../lib/llm/provider';

export async function POST(request: Request) {
  try {
    const body: IntakeContext = await request.json();

    const provider = LLMProviderFactory.getProvider();
    const result = await provider.generateNextQuestion(body);

    return Response.json({
      success: true,
      question: result.question,
      isTakeoverEmergency: result.isTakeoverEmergency || false,
      emergencyData: result.emergencyData,
    });
  } catch (error: any) {
    return Response.json(
      { error: 'Failed to generate next symptom question', details: error.message },
      { status: 500 }
    );
  }
}
