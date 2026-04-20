import express from "express";
import GeminiProvider from "../services/geminiProvider.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const gemini = new GeminiProvider(
      process.env.GEMINI_KEY,
      process.env.GEMINI_MODEL,
    );

    const response = await gemini.generateResponse(message);
    console.log("Generated response:", response);
    res.json({ reply: response });
  } catch (error) {
    console.error("Error handling chat request:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
