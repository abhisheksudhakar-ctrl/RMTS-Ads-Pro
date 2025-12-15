import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateKeywords = async (url: string, productDescription: string): Promise<string[]> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data.");
    return ["cheap flights", "book flights", "airline tickets", "vacation packages", "last minute deals"];
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a list of 10-15 high-relevance search keywords for a Google Ads campaign. 
      Website URL: ${url}
      Product/Service Description: ${productDescription}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const jsonStr = response.text || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Error generating keywords:", error);
    return [];
  }
};

export const generateAdCopy = async (keywords: string[], finalUrl: string): Promise<{ headlines: string[], descriptions: string[] }> => {
  if (!apiKey) {
    console.warn("API Key is missing. Returning mock data.");
    return {
      headlines: ["Buy Now", "Best Quality", "Free Shipping"],
      descriptions: ["Shop our latest collection today.", "Limited time offer."]
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Create high-converting ad copy for a Responsive Search Ad based on these keywords: ${keywords.join(', ')} and this URL: ${finalUrl}.
      I need 5-7 headlines (max 30 chars each) and 2-4 descriptions (max 90 chars each).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlines: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            descriptions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["headlines", "descriptions"]
        }
      }
    });

    const jsonStr = response.text || "{}";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Error generating ad copy:", error);
    return { headlines: [], descriptions: [] };
  }
};