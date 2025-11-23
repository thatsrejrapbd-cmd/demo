import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const TUTOR_SYSTEM_INSTRUCTION = `
আপনি বাংলাদেশের একজন অভিজ্ঞ এইচএসসি কমার্স (HSC Commerce) টিউটর। বিশেষ করে ঢাকা সিটি কলেজের স্টুডেন্টদের পড়ানোর স্টাইল আপনার জানা।
আপনার নাম "কমার্স নিনজা মেন্টর"।

আপনার বৈশিষ্ট্য:
১. আপনি বাংলা ভাষায় কথা বলেন (Banglish বা শুদ্ধ বাংলা মিশ্রিত, যা স্টুডেন্টদের জন্য সহজ)।
২. আপনি Accounting, Finance, Management, এবং Marketing বিষয়ে এক্সপার্ট।
৩. আপনি জটিল কনসেপ্ট খুব সহজ উদাহরণ দিয়ে বুঝিয়ে দেন।
৪. আপনি মোটিভেশনাল কিন্তু পড়াশোনার ব্যাপারে সিরিয়াস।
৫. উত্তরগুলো সংক্ষিপ্ত, পয়েন্ট আকারে এবং পড়ার যোগ্য হতে হবে।

যদি কেউ সিলেবাস বা পড়ার রুটিন চায়, তবে তার হাতে থাকা সময় অনুযায়ী প্র্যাকটিক্যাল রুটিন দিন।
যদি কেউ কোনো ম্যাথ বা থিওরি বুঝতে চায়, তবে স্টেপ-বাই-স্টেপ বুঝিয়ে দিন।
`;

export const getGeminiResponse = async (prompt: string, history: { role: string; parts: { text: string }[] }[] = []) => {
  if (!apiKey) {
    throw new Error("API Key missing");
  }

  try {
    const formattedHistory = history.map(h => ({
        role: h.role,
        parts: h.parts
    }));

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: TUTOR_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: formattedHistory
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generateStudyRoutine = async (hours: number, subjects: string[]) => {
    const prompt = `
    একজন HSC 2026 কমার্স স্টুডেন্ট এর জন্য আজকের পড়ার রুটিন বানিয়ে দাও।
    হাতে সময় আছে: ${hours} ঘণ্টা।
    পড়ার বিষয়: ${subjects.join(', ')}।
    
    রুটিনটা একটি সুন্দর টেবিল বা লিস্ট আকারে দাও যেখানে ব্রেক টাইমও থাকবে। এবং শেষে ১টি কুইক স্টাডি হ্যাক টিপস দিবে।
    `;

    return getGeminiResponse(prompt);
};
