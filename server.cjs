require("dotenv").config();
const express = require("express");
const path = require("path");

function createApp() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));
  app.use(express.static(path.join(__dirname, "public")));

  app.get("/api/status", (_req, res) => {
    res.json({ ok: true, provider: "Gemini", configured: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post("/api/translate", async (req, res) => {
    try {
      const key = process.env.GEMINI_API_KEY;
      if (!key) return res.status(503).json({ error: "Gemini API Key မထည့်ရသေးပါ။ .env ဖိုင်ထဲမှာ GEMINI_API_KEY ထည့်ပါ။" });

      const { text, mode = "recap", style = "spoken" } = req.body || {};
      if (typeof text !== "string" || !text.trim()) {
        return res.status(400).json({ error: "ဘာသာပြန်ရန် စာသားအရင်ထည့်ပါ။" });
      }
      if (text.length > 45000) {
        return res.status(413).json({ error: "စာသားရှည်လွန်းနေပါတယ်။ အပိုင်းငယ်များခွဲပြီး ထည့်ပါ။" });
      }

      const modeText = mode === "dialogue"
        ? "Translate as natural spoken character dialogue. Preserve each numbered [Part] separately. Do not merge dialogue turns."
        : "Translate as engaging spoken Myanmar movie-recap voiceover narration.";
      const styleText = style === "dramatic"
        ? "Use cinematic, dramatic, smooth spoken Burmese."
        : style === "natural"
          ? "Use natural everyday conversational Burmese."
          : "Use clear, fluent, conversational Burmese suitable for voiceover.";

      const prompt = [
        "You are an expert English-to-Myanmar movie recap translator.",
        "Translate the provided text into Myanmar language.",
        "Use Myanmar script. Avoid leaving English phrases untranslated unless they are proper names that should remain unchanged.",
        modeText,
        styleText,
        "Preserve the original meaning, sequence, names, and important details. Do not add events or invent information.",
        "Return only the translated text, with no preface, explanation, or quotation marks.",
        "SOURCE TEXT:",
        text
      ].join("\n\n");

      const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 8192 }
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const message = data?.error?.message || `Gemini API error (${response.status})`;
        return res.status(response.status).json({ error: message });
      }
      const output = (data.candidates?.[0]?.content?.parts || [])
        .map(part => part.text || "").join("").trim();
      if (!output) return res.status(502).json({ error: "Gemini မှ စာသားအဖြေ မရရှိပါ။ ထပ်စမ်းကြည့်ပါ။" });
      res.json({ result: output, model });
    } catch (err) {
      console.error("Translation error:", err);
      res.status(500).json({ error: "Server ချိတ်ဆက်မှုမှာ ပြဿနာရှိနေပါတယ်။" });
    }
  });

  return app;
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3210);
  createApp().listen(port, "0.0.0.0", () => {
    console.log(`Thet Paing Recap Studio running at http://localhost:${port}`);
  });
}

module.exports = { createApp };
