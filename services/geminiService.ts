import { GoogleGenAI, Type } from "@google/genai";
import { PairingResult } from '../types';

const apiKey = process.env.API_KEY;

// Initialize the client (assuming API_KEY is available in the env)
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const getSommelierPairing = async (dishName: string): Promise<PairingResult> => {
  if (!ai) {
    // Fallback mock data if no API key is present (for development safety)
    return new Promise(resolve => setTimeout(() => resolve({
      wine: "Cabernet Sauvignon (Napa Valley)",
      whiskey: "Lagavulin 16yr",
      notes: "The tannins in the Cabernet cut through the richness of the meat, while the peat smoke of the Lagavulin mirrors the char."
    }), 1500));
  }

  try {
    const prompt = `
      You are a world-class master sommelier at a high-end steakhouse known for smoked meats.
      A guest has ordered the "${dishName}".
      Suggest one specific wine pairing (Varietal + Region) and one specific whiskey/bourbon pairing.
      Explain succinctly (under 50 words) why these elevate the dish.
      
      Respond ONLY with a JSON object strictly matching this schema:
      {
        "wine": "string",
        "whiskey": "string",
        "notes": "string"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            wine: { type: Type.STRING },
            whiskey: { type: Type.STRING },
            notes: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Sommelier");
    
    return JSON.parse(text) as PairingResult;

  } catch (error) {
    console.error("Sommelier is busy:", error);
    return {
      wine: "Sommelier Choice Red",
      whiskey: "Sommelier Choice Rye",
      notes: "Our sommelier is currently assisting another table, but any bold red or spicy rye will complement this dish beautifully."
    };
  }
};
