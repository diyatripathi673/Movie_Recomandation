import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Get movie recommendations using Gemini AI
app.post("/api/recommend", async (req, res) => {
  try {
    const { userInput } = req.body;

    // Validate input
    if (!userInput || typeof userInput !== "string") {
      return res.status(400).json({
        error: "Bad Request",
        message: "userInput is required and must be a string",
      });
    }

    if (userInput.trim().length === 0) {
      return res.status(400).json({
        error: "Bad Request",
        message: "userInput cannot be empty",
      });
    }

    if (userInput.length > 500) {
      return res.status(400).json({
        error: "Bad Request",
        message: "userInput must be less than 500 characters",
      });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Configuration Error",
        message: "GEMINI_API_KEY is not configured",
      });
    }

    // Create prompt for Gemini
    const prompt = `Based on the following user preference, recommend 5 movies. For each movie, provide:
- Title
- Year
- Director
- Genre
- A brief reason why it matches their preference

User preference: "${userInput}"

Format your response as a JSON array with objects containing: title, year, director, genre, and reason fields.`;

    console.log("🤖 Sending request to Gemini AI...");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    // Extract JSON from response (remove markdown code blocks if present)
    text = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    let recommendations;
    try {
      recommendations = JSON.parse(text);
    } catch (parseError) {
      // If JSON parsing fails, return the raw text
      console.error("Failed to parse Gemini response as JSON:", parseError);
      return res.status(500).json({
        error: "Parse Error",
        message: "Failed to parse AI response",
        rawResponse: text,
      });
    }

    res.json({
      success: true,
      recommendations,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("❌ Backend Error:", error.message);
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message || "Failed to get movie recommendations",
    });
  }
});

// Legacy endpoint for compatibility (redirects to new endpoint)
app.get("/api/movies", async (req, res) => {
  const query = req.query.query;

  if (!query) {
    return res.status(400).json({
      message: "Query is required. Please use POST /api/recommend instead."
    });
  }

  // Redirect to the new recommendation endpoint
  res.status(301).json({
    message: "This endpoint is deprecated. Please use POST /api/recommend",
    newEndpoint: "/api/recommend",
    example: {
      method: "POST",
      body: { userInput: query }
    }
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🎬 Recommendations: POST http://localhost:${PORT}/api/recommend`);
});
