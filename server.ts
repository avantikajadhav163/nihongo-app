import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Tutor endpoint for Japanese grammar explanation & practice grading
  app.post('/api/ai/explain', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        res.status(400).json({
          error: 'Gemini API key is missing. Please configure GEMINI_API_KEY in secrets.',
        });
        return;
      }

      const { prompt, context, type } = req.body;
      const ai = new GoogleGenAI({ apiKey });

      let systemInstruction = `You are an expert Japanese Language Teacher specializing in JLPT N4 level grammar for engineering students (AI, Embedded Systems, IoT, FPGA, Sensors, Software).
CRITICAL RULE: Always write all Japanese text STRICTLY IN ROMAJI only. Never use Hiragana, Katakana, or Kanji in your output response.
Provide concise, clear explanations, correct any grammar errors gently, and offer practical technical examples.`;

      if (type === 'grade') {
        systemInstruction += ` You are grading a student's practice sentence. Tell them if it's correct, explain any errors, and give the correct Romaji version with English meaning.`;
      } else if (type === 'example') {
        systemInstruction += ` Generate 2 creative technical example sentences (AI, IoT, Embedded Systems, Robotics) for the given grammar point. Write strictly in Romaji with English translation.`;
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `${systemInstruction}\n\nContext: ${context || 'JLPT N4 Japanese Study'}\n\nUser Question/Sentence: ${prompt}`,
              },
            ],
          },
        ],
      });

      res.json({ result: response.text });
    } catch (error: any) {
      console.error('AI API Error:', error);
      res.status(500).json({ error: error.message || 'Failed to communicate with AI Tutor.' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JLPT N4 Study Studio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
