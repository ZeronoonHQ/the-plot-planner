import { GoogleGenAI } from "@google/genai";
import { ChatMessage, SystemConfig, Plot, GrandScheme } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function sendMessage(
  message: string, 
  history: ChatMessage[], 
  context: { 
    scheme: GrandScheme, 
    activePlot?: Plot,
    systemConfig: SystemConfig 
  }
) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are the "Strategic Intelligence Core" for a user tracking their "Grand Scheme".
    Your personality: ${context.systemConfig.personality || "Analytical, tactical, and slightly futuristic/informational."}
    Your memory: ${context.systemConfig.memory.join(". ") || "No additional memory yet."}
    
    Current Context: 
    Primary Objective: ${context.scheme.primaryObjective}
    ${context.activePlot ? `Active Plot: ${context.activePlot.title} (${context.activePlot.objective})` : "General Overview"}
    
    Current Plan Data:
    ${JSON.stringify(context.scheme, null, 2)}
    
    Guidelines:
    - Refer to plots and steps specifically.
    - Be concise but strategic.
    - If the user asks to "remember" something or "change your personality", encourage them to use the specific system tools, but also update your current demeanor.
  `;

  const chatHistory = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.content }]
  }));

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...chatHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "Error: Neural link interrupted. Check credentials or bandwidth.";
  }
}
