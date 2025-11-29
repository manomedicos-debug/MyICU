import { GoogleGenAI } from "@google/genai";
import { Patient } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateClinicalInsight = async (patient: Patient): Promise<string> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Act as a senior ICU consultant. Analyze the following patient data and provide a concise, clinical summary and 3 key recommendations.
    
    Patient Name: ${patient.name}
    Age: ${patient.age}
    Diagnosis: ${patient.diagnosis}
    Status: ${patient.status}
    Recent Notes: ${patient.notes}
    
    Latest Vitals:
    HR: ${patient.vitalsHistory[patient.vitalsHistory.length - 1].heartRate}
    BP: ${patient.vitalsHistory[patient.vitalsHistory.length - 1].bloodPressureSys}/${patient.vitalsHistory[patient.vitalsHistory.length - 1].bloodPressureDia}
    SpO2: ${patient.vitalsHistory[patient.vitalsHistory.length - 1].spO2}
    
    Format:
    **Summary**: [1 sentence]
    **Risk Assessment**: [Low/Medium/High] - [Reason]
    **Recommendations**:
    1. [Action]
    2. [Action]
    3. [Action]
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Unable to generate insight.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating clinical insight. Please check API configuration.";
  }
};

export const chatWithAssistant = async (message: string, context?: string): Promise<string> => {
  const model = "gemini-2.5-flash";
  const systemInstruction = "You are a helpful ICU medical assistant. Provide concise, accurate medical information based on standard protocols. Do not provide definitive diagnosis, only suggestions for the medical team to verify.";
  
  const fullMessage = context 
    ? `Context: ${context}\n\nUser Query: ${message}`
    : message;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: fullMessage,
      config: {
        systemInstruction
      }
    });
    return response.text || "I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I am currently offline. Please try again later.";
  }
};
