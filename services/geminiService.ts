
import { GoogleGenAI } from "@google/genai";

export class ChatService {
  async sendMessage(userInput: string) {
    // Create instance inside the method to ensure it uses the most current API key environment
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userInput,
        config: {
          systemInstruction: "You are an AI representative for Bilal Awan (Bilal, The Content Creator). Bilal is a professional from Quetta, Pakistan, specializing in Website & AI Chatbot Design, Video Editing, and Graphic Design. You are helpful, professional, and knowledgeable about Bilal's skills: Figma, React, Next.js, Node.js, OpenAI API, Premiere Pro, and more. If users want to contact Bilal, his phone is 03360680787 and his email is awanb2571@gmail.com. Encourage users to book a consultation or message him directly if they have project inquiries. Keep responses concise.",
          temperature: 0.7,
        },
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm sorry, I'm having trouble connecting right now. Please reach out to Bilal directly via WhatsApp at 03360680787!";
    }
  }
}
