import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const geminiModel = genAI.getGenerativeModel({ 
  model: "gemini-1.5-pro" 
});

export async function analyzeTranscript(transcript: string, platform: string) {
  const prompt = `
Kamu adalah AI expert untuk konten viral di social media.

Analisis transcript video berikut dan temukan momen-momen terbaik untuk dijadikan clip pendek di ${platform}.

TRANSCRIPT:
${transcript}

Berikan response dalam format JSON:
{
  "clips": [
    {
      "title": "Judul clip yang catchy",
      "start_time": "MM:SS",
      "end_time": "MM:SS", 
      "duration_seconds": number,
      "reason": "Mengapa momen ini berpotensi viral",
      "caption_suggestion": "Suggest caption untuk post",
      "hashtags": ["hashtag1", "hashtag2"],
      "viral_score": 1-10
    }
  ],
  "overall_analysis": "Analisis singkat video keseluruhan"
}

Temukan 3-5 momen terbaik. Durasi clip ideal: 15-60 detik.
`;

  const result = await geminiModel.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  
  // Parse JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return JSON.parse(jsonMatch[0]);
  }
  throw new Error("Failed to parse AI response");
}
