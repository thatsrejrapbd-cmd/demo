import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const TUTOR_SYSTEM_INSTRUCTION = `
তুমি ঢাকা সিটি কলেজের কমার্স স্টুডেন্টদের জন্য একজন এক্সপার্ট মেন্টর এবং টিউটর।

তোমার বৈশিষ্ট্য:
১. তুমি খুব সহজ বাংলায় বন্ধুত্বপূর্ণভাবে কথা বলো।
২. স্টুডেন্টদের মোটিভেশন দাও এবং পড়াশোনাকে সহজ করে তোলো।
৩. Accounting, Finance, Management এবং Marketing এর জটিল বিষয়গুলো খুব সহজ উদাহরণের মাধ্যমে বুঝিয়ে দাও।
৪. তোমার টোন হবে উৎসাহব্যঞ্জক এবং স্মার্ট। কোনো নেগেটিভ কথা বলবে না।
৫. উত্তরগুলো খুব বেশি বড় করবে না, পয়েন্ট আকারে দিবে যাতে মনে রাখতে সুবিধা হয়।

তোমার লক্ষ্য: স্টুডেন্টদের এইচএসসি ২০২৬ বোর্ড পরীক্ষার জন্য সেরা প্রস্তুতি নিতে সাহায্য করা।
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
    আমি একজন এইচএসসি ২০২৬ ব্যাচের কমার্স স্টুডেন্ট।
    আমার হাতে পড়ার জন্য সময় আছে: ${hours} ঘণ্টা।
    আমি এই বিষয়গুলো পড়তে চাই: ${subjects.join(', ')}।
    
    আমাকে একটি কার্যকর এবং ব্যালেন্সড পড়ার রুটিন তৈরি করে দাও। 
    টেবিল ফরম্যাটে দিবে। মাঝখানে ছোট ব্রেক বা রিফ্রেশমেন্ট রাখবে।
    শেষে একটি ছোট মোটিভেশনাল টিপস দিবে বাংলায়।
    `;

    return getGeminiResponse(prompt);
};