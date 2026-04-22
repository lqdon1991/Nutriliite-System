import { GoogleGenAI } from '@google/genai';

const API_KEY = process.env.GEMINI_API_KEY;

let client: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!API_KEY) {
    throw new Error('GEMINI_API_KEY chưa được cấu hình. Vui lòng thêm API key vào file .env.local');
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey: API_KEY });
  }
  return client;
}

export async function generateNutritionConsultation(prompt: string): Promise<string> {
  const genAI = getClient();

  const response = await genAI.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt,
    config: {
      temperature: 0.7,
      maxOutputTokens: 1200,
      systemInstruction:
        'Bạn là chuyên gia dinh dưỡng cấp cao của Amway Việt Nam. Hãy tư vấn bằng tiếng Việt, chuyên nghiệp và ấm áp. Chỉ đề xuất sản phẩm Nutrilite chính hãng từ Amway Việt Nam. Luôn khuyến khích khách hàng tham khảo bác sĩ cho các tình trạng sức khỏe nghiêm trọng.',
    },
  });

  return response.text ?? '';
}

export async function streamNutritionConsultation(
  prompt: string,
  onChunk: (text: string) => void
): Promise<void> {
  const genAI = getClient();

  const stream = await genAI.models.generateContentStream({
    model: 'gemini-2.0-flash',
    contents: prompt,
    config: {
      temperature: 0.7,
      maxOutputTokens: 1200,
      systemInstruction:
        'Bạn là chuyên gia dinh dưỡng cấp cao của Amway Việt Nam. Hãy tư vấn bằng tiếng Việt, chuyên nghiệp và ấm áp. Chỉ đề xuất sản phẩm Nutrilite chính hãng từ Amway Việt Nam. Luôn khuyến khích khách hàng tham khảo bác sĩ cho các tình trạng sức khỏe nghiêm trọng.',
    },
  });

  for await (const chunk of stream) {
    const text = chunk.text;
    if (text) {
      onChunk(text);
    }
  }
}

export function isGeminiAvailable(): boolean {
  return Boolean(API_KEY);
}
