import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Server-side Gemini API Route for Sommelier / Dish Recommender
  app.post("/api/gemini/recommend", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY is not configured.",
          fallback: true
        });
      }

      const { userQuery, menuItems } = req.body;

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are Flavoria's expert Sommelier & Executive Chef AI.
A guest at our restaurant says: "${userQuery || 'Recommend something amazing'}".

Here is our current menu:
${JSON.stringify(menuItems, null, 2)}

Provide a personalized recommendation response in JSON format matching this schema:
{
  "recommendationTitle": "Short catchy pairing title (e.g. 'Sizzling & Smoky Pair')",
  "greeting": "Warm 1-2 sentence friendly chef greeting",
  "recommendedItemIds": ["array of item IDs from the menu matching request"],
  "pairingAdvice": "1-2 sentence description on why these dishes & drink pair wonderfully together",
  "sommelierTip": "A fun food or wine tip"
}
Return ONLY valid raw JSON with no markdown formatting.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const responseText = response.text || "";
      const cleanedJson = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(cleanedJson);

      return res.json({ success: true, recommendation: parsed });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      return res.status(500).json({
        error: "Failed to generate AI recommendation",
        details: err?.message || String(err)
      });
    }
  });

  // Vite middleware for dev / Static file serving for prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Flavoria server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
