import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_API_KEY, GEMINI_MODEL } from "./config";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

export async function geminiGenerateText(params: { prompt: string }): Promise<string> {
    const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });
    const result = await model.generateContent(params.prompt);
    return result.response.text().trim();
}

