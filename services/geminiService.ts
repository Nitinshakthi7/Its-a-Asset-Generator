import { GoogleGenAI, Type } from "@google/genai";
import { FurnitureItem, RoomType } from "../types";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const generateProductSuggestions = async (
  query: string,
  roomType: RoomType
): Promise<Partial<FurnitureItem>[]> => {
  if (!apiKey) {
    console.warn("No API Key provided. Returning mock data.");
    return [];
  }

  try {
    const model = "gemini-3-flash-preview";
    const prompt = `
      Generate a list of 4 realistic, purchasable furniture items for a ${roomType}.
      The user search query is: "${query}".
      
      Requirements:
      1. Provide specific product names (e.g., "Eames Lounge Chair", "Hemnes Daybed") not just "Chair".
      2. Estimate real-world current market prices in USD.
      3. Provide realistic metric dimensions (width x depth) for floor planning.
      4. Assign a valid hex color code.
      
      Return JSON.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              width: { type: Type.NUMBER },
              depth: { type: Type.NUMBER },
              color: { type: Type.STRING },
            },
            required: ["name", "category", "price", "width", "depth", "color"],
          },
        },
      },
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return data.map((item: any) => ({
        ...item,
        id: crypto.randomUUID(),
        rotation: 0,
        x: 0, 
        y: 0,
      }));
    }
    return [];
  } catch (error) {
    console.error("Gemini Product Search Error:", error);
    return [];
  }
};

export const analyzeRoomDesign = async (
  roomType: RoomType,
  width: number,
  length: number,
  items: FurnitureItem[]
): Promise<{
  analysis: string;
  warnings: string[];
  suggestions: string[];
}> => {
  if (!apiKey) return { analysis: "API Key missing.", warnings: [], suggestions: [] };

  try {
    const model = "gemini-3-flash-preview";
    
    // Simplify items for token efficiency
    const itemsDescription = items.map(i => 
      `${i.name} (${i.width}m x ${i.depth}m) at pos[${i.x.toFixed(1)}, ${i.y.toFixed(1)}]`
    ).join("; ");

    const prompt = `
      You are an expert interior design advisor. Analyze this floor plan:
      Room Type: ${roomType}
      Room Size: ${width}m wide x ${length}m long.
      Items Placed: ${itemsDescription || "Empty room"}

      Tasks:
      1. Analyze the layout flow. Are walkways blocked? Is it practical?
      2. Check for "Walking Clearance" issues (standard is 0.7m-0.9m).
      3. Identify missing essential items for this specific room type.
      4. Comment on the budget distribution if possible.

      Output:
      - 'analysis': 2 sentences on the overall feel and practicality.
      - 'warnings': List of specific spatial/clearance issues.
      - 'suggestions': 3 concrete actionable steps to improve the room.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING },
            warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      analysis: "Could not analyze room at this time.",
      warnings: [],
      suggestions: ["Try adding more furniture to get suggestions."],
    };
  }
};