// backend/routes/chatbot.js
import express from "express";
import fetch from "node-fetch";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required and must be a string" });
    }

    if (!process.env.OPENAI_API_KEY) {
      console.error("OpenAI API key missing in .env");
      return res.status(500).json({ error: "Server misconfigured. Missing API key." });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant for pig and poultry farmers." },
          { role: "user", content: message }
        ],
      }),
    });

    const data = await response.json();
    console.log("OpenAI response:", data); // 🔹 log for debugging

    if (data.error) {
      console.error("OpenAI API error:", data.error);
      return res.status(500).json({ error: "OpenAI API error. Check server logs." });
    }

    const reply = data.choices?.[0]?.message?.content?.trim() || "Sorry, I couldn’t understand.";
    res.json({ reply });

  } catch (err) {
    console.error("Chatbot error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
