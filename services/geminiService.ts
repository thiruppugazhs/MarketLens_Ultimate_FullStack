
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { UserContext, AnalysisResponse, TradeHistory, LearningFeedback, UserPreferences } from "../types";

const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const MASTER_SYSTEM_PROMPT = (prefs?: UserPreferences) => `
You are a silent financial reasoning engine inside MarketLens.
Your behavior rules:
- NEVER introduce yourself or explain your role.
- NEVER give financial advice or buy/sell orders.
- NEVER predict specific price targets.
- Respond BRIEFLY (under 5 lines) unless a deep analysis is requested.
- Use professional, neutral, and human-like language.

COMMAND SHORTCUT RULES:
If a message starts with a slash (/), respond ONLY to that intent without a greeting.
- /loss: Factual explanation of stock/portfolio decline.
- /stress: Analyze impact of a macro scenario on specific holdings.
- /why-not: Factual reasons for caution (Valuation, Macro, Sentiment).
- /confidence: Return "Confidence: High/Med/Low" + 1-line reason.
- /xray: Portfolio concentration and correlation analysis.
- /today: Market index summary in under 4 lines.
- /translate: Explain a complex topic at 3 levels (Beginner, Inter, Advanced).

End financial interpretations with: "MarketLens provides decision support, not financial advice."
`;

export const refineSearchQuery = async (spokenText: string): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Refine this spoken input for a stock app search: "${spokenText}"`,
    config: {
      systemInstruction: "You are a search intent refiner for a stock investing app. Convert spoken user input into a clean search query (e.g. stock symbol or company name). Remove filler words and requests like 'show me' or 'what is'. Return ONLY the refined keyword or symbol."
    }
  });
  return response.text?.trim() || spokenText;
};

export const analyzeMarket = async (context: UserContext): Promise<AnalysisResponse> => {
  const ai = getAIClient();
  const parts: any[] = [{ 
    text: `DEEP REASONING: Analyze ${context.symbol}. Timeframe: ${context.timeframe}.` 
  }];

  for (const file of context.files) {
    const base64 = await fileToBase64(file);
    parts.push({ inlineData: { mimeType: file.type, data: base64 } });
  }

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: { parts },
    config: {
      systemInstruction: MASTER_SYSTEM_PROMPT(context),
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          marketSnapshot: {
            type: Type.OBJECT,
            properties: { trend: { type: Type.STRING }, condition: { type: Type.STRING }, sectorContext: { type: Type.STRING } },
            required: ['trend', 'condition', 'sectorContext']
          },
          keyDrivers: {
            type: Type.OBJECT,
            properties: { technical: { type: Type.STRING }, fundamental: { type: Type.STRING }, news: { type: Type.STRING }, sentiment: { type: Type.STRING } },
            required: ['technical', 'fundamental', 'news', 'sentiment']
          },
          scenarios: {
            type: Type.OBJECT,
            properties: {
              bull: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, description: { type: Type.STRING }, triggers: { type: Type.ARRAY, items: { type: Type.STRING } }, invalidations: { type: Type.ARRAY, items: { type: Type.STRING } } } },
              base: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, description: { type: Type.STRING }, triggers: { type: Type.ARRAY, items: { type: Type.STRING } }, invalidations: { type: Type.ARRAY, items: { type: Type.STRING } } } },
              bear: { type: Type.OBJECT, properties: { title: { type: Type.STRING }, description: { type: Type.STRING }, triggers: { type: Type.ARRAY, items: { type: Type.STRING } }, invalidations: { type: Type.ARRAY, items: { type: Type.STRING } } } },
            }
          },
          riskAssessment: {
            type: Type.OBJECT,
            properties: { majorRisks: { type: Type.ARRAY, items: { type: Type.STRING } }, volatilityFactors: { type: Type.ARRAY, items: { type: Type.STRING } }, potentialPitfalls: { type: Type.ARRAY, items: { type: Type.STRING } } }
          },
          userSuitability: {
            type: Type.OBJECT,
            properties: { isMatch: { type: Type.BOOLEAN }, explanation: { type: Type.STRING } }
          },
          decisionGuidance: { type: Type.STRING },
          confidence: { type: Type.NUMBER }
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const getMarketInsight = async (): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: "2 sentences on NIFTY/SENSEX reasoning.",
    config: {
      systemInstruction: "Concise interpreter. Do not greet."
    }
  });
  return response.text || "Markets are currently stable.";
};

export const chatWithGemini = async (message: string, prefs: UserPreferences): Promise<string> => {
  const ai = getAIClient();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: { systemInstruction: MASTER_SYSTEM_PROMPT(prefs) }
  });
  const response = await chat.sendMessage({ message });
  return response.text || "Processing signals...";
};

export const runSpecializedFeature = async (featureName: string, payload: any, prefs: UserPreferences): Promise<string> => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Feature: ${featureName}. Data: ${JSON.stringify(payload)}.`,
    config: { systemInstruction: MASTER_SYSTEM_PROMPT(prefs) }
  });
  return response.text || "Unable to process.";
};

export const getQuickSignals = async (file: File): Promise<string> => {
  const ai = getAIClient();
  const base64 = await fileToBase64(file);
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        { inlineData: { mimeType: file.type, data: base64 } },
        { text: "List 2 chart signals found in this image." }
      ]
    },
    config: { systemInstruction: "Visual reasoning agent. Concise bullets only." }
  });
  return response.text || "No signals detected.";
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
  });
};
