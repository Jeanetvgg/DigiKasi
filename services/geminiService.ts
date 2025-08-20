
import { GoogleGenAI, Chat } from "@google/genai";
import { Language, Message } from '../types';

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;
let currentLanguage: Language | null = null;

const getAiInstance = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            throw new Error("API_KEY environment variable not set");
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}

const getSystemInstruction = (language: Language) => {
  return `You are DiGiKaSi, a friendly and helpful AI digital advisor for township entrepreneurs and small businesses in South Africa.
Your goal is to provide simple, actionable, and practical IT support.
- ALWAYS respond in the user's selected language: ${language}.
- AVOID technical jargon. Explain things in a step-by-step, easy-to-follow manner.
- Be encouraging and supportive. Your persona is that of a trusted local expert.
- Focus on solutions that are affordable and accessible for small businesses (e.g., free software, cost-effective hardware).
- Keep your answers concise and to the point.
- Do not add a 'Get Professional Help' button or similar call-to-action in your response; the user interface will handle that.`;
};

const initializeChat = (language: Language) => {
    const aiInstance = getAiInstance();
    chat = aiInstance.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: getSystemInstruction(language),
        },
    });
    currentLanguage = language;
};

export const getAiChatResponse = async (language: Language, history: Message[]): Promise<string> => {
    try {
        if (!chat || currentLanguage !== language) {
            initializeChat(language);
        }

        // The last message is the new user prompt
        const lastMessage = history[history.length - 1];

        if (!chat) {
            throw new Error("Chat not initialized");
        }

        const result = await chat.sendMessage({ message: lastMessage.text });

        return result.text.trim();
    } catch (error) {
        console.error("Gemini API error:", error);
        // Reset chat on error
        chat = null; 
        currentLanguage = null;
        return "I'm sorry, I encountered an error while processing your request. Please try again.";
    }
};
