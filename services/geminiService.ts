import { GoogleGenAI, Type } from "@google/genai";
import { MOCK_PLACES } from "../constants";

export const getSmartRecommendations = async (query: string): Promise<string[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key found");
    return [];
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Create a context string from the mock database
  const placesContext = JSON.stringify(MOCK_PLACES.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    facilities: p.facilities,
    description: p.description,
    accessibility: p.accessibilityLevel
  })));

  const prompt = `
    你是一位专业的轮椅用户无障碍向导。
    用户查询: "${query}"
    
    以下是可用地点的 JSON 列表:
    ${placesContext}

    分析用户查询并返回最符合他们需求的地点 ID 列表。
    请考虑无障碍设施（如坡道、电梯）以及请求的性质。
    如果用户询问“咖啡”，请查找“餐饮”类。
    如果用户询问“无障碍卫生间”，请优先考虑带有“无障碍卫生间”设施的地点。
    
    仅返回一个包含单个属性 "placeIds" 的 JSON 对象，该属性为字符串数组。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            placeIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    const parsed = JSON.parse(jsonText);
    return parsed.placeIds || [];

  } catch (error) {
    console.error("Gemini Search Error:", error);
    return [];
  }
};