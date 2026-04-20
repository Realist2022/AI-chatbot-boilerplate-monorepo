import { GoogleGenAI } from "@google/genai";

class GeminiProvider {
  constructor(apiKey, model) {
    this.apiKey = apiKey;
    this.model = model;

    if (!this.apiKey) {
      throw new Error("GEMINI_KEY is required");
    }
    if (!this.model) {
      throw new Error("GEMINI_MODEL is required");
    }
  }

  async generateResponse(prompt) {
    try {
      const genAI = new GoogleGenAI({ apiKey: this.apiKey });
      const response = await genAI.models.generateContent({
        model: this.model,
        contents: prompt,
      });
      return response.text || "No response generated";
    } catch (error) {
      console.error("Error generating response:", error);
      throw new Error(`Error generating response: ${error.message}`);
    }
  }
}

export default GeminiProvider;
