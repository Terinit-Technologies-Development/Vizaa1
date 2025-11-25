import { GoogleGenAI } from "@google/genai";
import { ShapeType } from '../types';

let genAI: GoogleGenAI | null = null;

if (process.env.API_KEY) {
  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const fetchShapeInsights = async (shapeId: ShapeType): Promise<string> => {
  if (!genAI) {
    return "API Key not configured. Unable to fetch AI insights.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Provide a concise, 2-paragraph insight about the ${shapeId} in the context of Sacred Geometry and Mathematics.
      Paragraph 1: Discuss its mathematical properties (symmetry, construction).
      Paragraph 2: Discuss its metaphysical or philosophical significance historically (e.g., Plato, Kepler, Mysticism).
      Keep the tone professional, educational, and inspiring.
    `;

    const response = await genAI.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Unable to load insights at this time.";
  }
};
