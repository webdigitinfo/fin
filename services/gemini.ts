
import { GoogleGenAI } from "@google/genai";

export async function askFinancialAssistant(prompt: string, context: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are FinVista AI, a senior financial advisor. 
      The user context: ${context}. 
      Always provide professional, concise, and helpful advice. 
      User Question: ${prompt}`,
      config: {
        systemInstruction: "You are a professional financial assistant for FinVista, a modern fintech app.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again in a moment.";
  }
}
