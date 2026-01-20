
import { GoogleGenAI, Type } from "@google/genai";
import { TripPlan, SearchResult } from "../types";

export class GeminiService {
  private getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateItinerary(destination: string, days: number, style: string): Promise<TripPlan> {
    const ai = this.getClient();
    const prompt = `Create a detailed ${days}-day travel itinerary for ${destination} with a focus on ${style} travel. 
    Include specific locations and a short summary. 
    Provide the response in JSON format.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            summary: { type: Type.STRING },
            duration: { type: Type.STRING },
            style: { type: Type.STRING },
            itinerary: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.NUMBER },
                  tips: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        description: { type: Type.STRING },
                        location: { type: Type.STRING }
                      },
                      required: ['time', 'description', 'location']
                    }
                  }
                },
                required: ['day', 'activities']
              }
            }
          },
          required: ['destination', 'summary', 'itinerary']
        }
      }
    });

    return JSON.parse(response.text || '{}');
  }

  async searchTravelInfo(query: string): Promise<SearchResult> {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No information found.";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = chunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        title: chunk.web.title || "Reference Source",
        uri: chunk.web.uri
      }));

    return { text, sources };
  }

  async generateDestinationImage(description: string): Promise<string> {
    const ai = this.getClient();
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A high-quality, professional travel photography shot of ${description}. Cinematic lighting, vibrant colors, 4k.` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return 'https://picsum.photos/1600/900';
  }
}

export const geminiService = new GeminiService();
