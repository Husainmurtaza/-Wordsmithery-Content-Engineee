import { GoogleGenAI } from "@google/genai";

export interface GenerateContentParams {
  toneName: string;
  toneDescription: string;
  region: string;
  promotion: string;
  details: string;
}

/**
 * Generates world-class brand content using the Gemini 3 Pro model.
 * Adheres to strict Senior Brand Strategist persona for premium output.
 */
export const generateContent = async (params: GenerateContentParams): Promise<string> => {
  const { toneName, toneDescription, region, promotion, details } = params;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Draft a premium marketing copy for ${toneName} in the ${region} market. Context: ${promotion}. Details: ${details}`,
      config: {
        systemInstruction: `You are a World-Class Senior Brand Strategist. 
        Identity Context: ${toneDescription}
        Regional Context: ${region}
        Output only the copy draft, perfectly tailored to the requested identity.`,
        temperature: 0.8,
        topP: 0.9,
      },
    });

    const result = response.text;
    if (!result) throw new Error("Empty response from AI engine.");
    
    return result;

  } catch (error) {
    console.error("Gemini Content Generation Error:", error);
    throw new Error("The creative engine failed to initialize. Please retry.");
  }
};