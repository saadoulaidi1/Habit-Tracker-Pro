import { GoogleGenAI } from "@google/genai";
import { Habit } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is not set in process.env");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getHabitAdvice = async (habits: Habit[]): Promise<string> => {
  const client = getClient();
  if (!client) return "Please configure your API Key to use the Intelligent Habit Coach.";

  // Prepare context
  const habitSummary = habits.map(h => {
    const last7Days = h.completedDates.filter(d => {
      const date = new Date(d);
      const now = new Date();
      const diffTime = Math.abs(now.getTime() - date.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    }).length;
    return `- ${h.name} (${h.category}): Completed ${last7Days}/7 days recently. Current streak: ${h.streak}`;
  }).join("\n");

  const prompt = `
    You are an expert Habit Coach and Behavioral Psychologist.
    Analyze the following user habit data:
    ${habitSummary}

    Provide a concise, motivating summary (max 3 sentences) and 2 specific, actionable bullet points to help them improve or maintain their streaks. 
    Be encouraging but firm about consistency.
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Keep going! Consistency is key.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the habit database right now. Remember: 1% better every day!";
  }
};
