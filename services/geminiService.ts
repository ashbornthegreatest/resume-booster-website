import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// In a real production app, API calls should go through a backend proxy to hide the key.
// For this demo, we use the key directly as requested.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-3-flash-preview';

/**
 * Converts messy user input into a clean, structured string.
 */
export const structureProfileData = async (messyInput: string): Promise<string> => {
  try {
    const prompt = `
      You are a professional resume data extractor. 
      Convert the following messy user description into clean, structured resume data 
      with headings like Name, Summary, Skills, Experience, Projects, Education, Achievements.
      
      Return ONLY the text content formatted clearly. Do not add markdown code blocks (like \`\`\`).
      
      User Input:
      "${messyInput}"
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Failed to generate structured data.";
  } catch (error) {
    console.error("Gemini API Error (Structure):", error);
    throw error;
  }
};

/**
 * Generates a full ATS-friendly resume from the structured profile string.
 */
export const generateResume = async (profileString: string): Promise<string> => {
  try {
    const prompt = `
      You are a professional resume writer. 
      Using the following profile data, generate a clean, professional, ATS-friendly resume.
      Structure it with clear sections. Use professional tone.
      
      Profile Data:
      ${profileString}
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Failed to generate resume.";
  } catch (error) {
    console.error("Gemini API Error (Generate):", error);
    throw error;
  }
};

/**
 * Improves an existing resume text.
 */
export const improveResume = async (currentResume: string): Promise<string> => {
  try {
    const prompt = `
      Rewrite and improve this resume to be more impactful, concise, and professional.
      Focus on using action verbs and quantifying achievements where possible.
      
      Original Resume:
      ${currentResume}
    `;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });

    return response.text || "Failed to improve resume.";
  } catch (error) {
    console.error("Gemini API Error (Improve):", error);
    throw error;
  }
};
