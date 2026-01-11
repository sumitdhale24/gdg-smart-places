import { GoogleGenerativeAI } from "@google/generative-ai";

// Configure Gemini AI
const genAI = new GoogleGenerativeAI("AIzaSyBrJVN_ukrL9zAqtdXr8Q_a6B5vsh6sQJI"); // Free tier key

// Predefined recommendations (fallback if AI fails)
const FALLBACK_RECOMMENDATIONS = {
  relax: [
    { name: "Central Park Café", type: "cafe", rating: 4.8, distance: 200, why: "Peaceful lakeside seating with great coffee" },
    { name: "Serenity Spa", type: "spa", rating: 4.9, distance: 500, why: "Top-rated relaxation treatments" }
  ],
  study: [
    { name: "NY Public Library", type: "library", rating: 4.9, distance: 300, why: "Quiet study spaces with free WiFi" },
    { name: "Focus Café", type: "cafe", rating: 4.7, distance: 150, why: "Known for its study-friendly environment" }
  ],
  // Add more moods...
};

export const getAIPoweredRecommendations = async (mood, location) => {
  try {
    // Use Gemini AI to generate recommendations
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
      Act as a smart local guide. I'm feeling ${mood} and located near ${location}.
      Recommend 3 perfect places with:
      1. Name
      2. Type (cafe, park, etc.)
      3. Why it's perfect for my mood
      4. Estimated distance
      5. Rating (1-5)

      Format as JSON array: [{"name": "...", "type": "...", "why": "...", "distance": "...", "rating": "..."}]
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse AI response (simple fallback if parsing fails)
    try {
      return JSON.parse(text.replace(/```json|```/g, ''));
    } catch (e) {
      console.error("AI response parsing failed, using fallback:", e);
      return FALLBACK_RECOMMENDATIONS[mood] || FALLBACK_RECOMMENDATIONS.relax;
    }
  } catch (error) {
    console.error("AI Error:", error);
    return FALLBACK_RECOMMENDATIONS[mood] || FALLBACK_RECOMMENDATIONS.relax;
  }
};