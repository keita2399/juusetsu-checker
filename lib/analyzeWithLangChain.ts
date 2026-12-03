import { ai, GEMINI_MODEL } from '@/lib/gemini';

export async function analyzeWithLangChain(base64Pdf: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: [
      {
        role: 'user',
        parts: [
          { inlineData: { mimeType: 'application/pdf', data: base64Pdf } },
          { text: 'このPDFを解析してください。' },
        ],
      },
    ],
  });

  return response.text ?? '';
}
