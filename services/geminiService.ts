
import { GoogleGenAI } from "@google/genai";
import { User } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const model = "gemini-2.5-flash";

export const generateBio = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `You are a witty and charming dating profile assistant. Write a short, engaging, and unique bio for a user who provides these keywords: "${prompt}". Make it fun, appealing, and under 200 characters.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating bio:", error);
    return "Couldn't generate a bio right now. Please try again.";
  }
};

export const generateIcebreaker = async (userName1: string, userName2: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Generate a fun, non-generic icebreaker question for a dating app chat between ${userName1} and ${userName2}. The question should be lighthearted, creative, and easy to answer. Don't use quotes.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating icebreaker:", error);
    return "What's the most interesting thing you've done this week?";
  }
};

export const generateMatchDescription = async (user1: User, user2: User): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Based on these two dating profiles, write a short, fun, and slightly humorous paragraph (2-3 sentences) about why they might be a great match.
      User 1: Name: ${user1.name}, Bio: "${user1.bio}"
      User 2: Name: ${user2.name}, Bio: "${user2.bio}"`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error generating match description:", error);
    return "You two seem like you'd have a great time together. Why not start a conversation and see where it goes?";
  }
};
