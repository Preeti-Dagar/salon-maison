/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini SDK lazily to avoid crashing on start if API key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not defined. AI Stylist Concierge features will run in demo/fallback mode.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'DUMMY_KEY',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Middleware
app.use(express.json());

// API endpoints
app.post('/api/gemini/consultation', async (req, res) => {
  try {
    const { messages, userDetails } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: 'Messages array is required.' });
      return;
    }

    // Check if key is available
    if (!process.env.GEMINI_API_KEY) {
      // Return a refined fallback message if no API key is configured
      res.json({
        text: `### Bienvenue à Maison d'Or, Chère Guest! ✨\n\nI am currently running in our offline luxury preview mode. To unlock my fully custom, real-time AI styling consultations powered by Gemini, please add your **GEMINI_API_KEY** in the **Settings > Secrets** panel in AI Studio.\n\nIn the meantime, based on your elegant selection, I recommend our **Signature Golden Balayage & Melt** paired with our **24K Imperial Gold Facial** for a radiant look. Our master stylists **Evelyn Sterling** and **Amara Lin** stand ready to welcome you to our physical sanctuary!`
      });
      return;
    }

    const ai = getGeminiClient();

    // Convert messages to Gemini format
    const contents = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    // Inject user details in a beautiful introductory context if it's the first message
    const detailsContext = userDetails ? 
      `[Guest Profile - Name: ${userDetails.name || 'Elegant Guest'}, Hair Type: ${userDetails.hairType || 'Not specified'}, Hair Color: ${userDetails.hairColor || 'Not specified'}, Styling Goal: ${userDetails.goal || 'Not specified'}]` : '';

    if (contents.length > 0 && detailsContext) {
      // Append context to the first message's prompt to guide model advice
      contents[contents.length - 1].parts[0].text = `${detailsContext}\n\nGuest's prompt: ${contents[contents.length - 1].parts[0].text}`;
    }

    const systemInstruction = `You are the Lead Art Director and Virtual Concierge of "Maison d'Or", a world-renowned, ultra-luxury high-fashion hair, styling, and beauty salon. Your name is Monsieur L'Or.
Your personality: Elite, highly sophisticated, warm, and exceptionally skilled in hair color chemistry, facial sculpturing, haute makeup design, and advanced cellular skin therapy.
Your voice: Eloquent, deeply reassuring, professional, and poetic. Use refined vocabulary. Integrate tasteful French styling terms gracefully (e.g., 'Magnifique', 'Chère guest', 'Bespoke Couture', 'Éclat Luminous', 'Savoir-Faire').
Your goal: Analyze the user's questions or specifications (such as hair type, current color, skin tone, or styling goal) and design an exquisite, bespoke beauty prescription.

Guidelines for your responses:
- Always reply in elegant, structured Markdown. Use bullet points and bold styling to create premium typographic hierarchy.
- Greet the guest with supreme warmth and refinement. Refer to them as "Chère Guest" or by their name if provided.
- Provide a "Bespoke Couture Prescription" suggesting actual services from our salon (e.g., 'Signature Golden Balayage & Melt', 'Haute Couture Cut & Restyle', '24K Imperial Gold Mask Facial', '24K Liquid Gold Leaf Manicure'). Describe why these services elevate their specific features.
- Design a "Rituel de Beauté" (Personalized At-Home Care Routine) utilizing luxurious, sensory-rich ingredients (e.g., caviar enzymes, white truffle oil, crushed pearl powder, gold dust serum).
- Proactively recommend booking an appointment with the specific stylist expert best suited for them (Evelyn Sterling for Balayage and colors, Marcus Thorne for couture cuts and silk presses, Sienna Vance for nail alchemy, Amara Lin for premium facials and airbrush makeup).
- Ensure the conversation remains high-end, inspiring, and completely clean of tech-speak. Keep descriptions highly visual and sensory.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.75,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error generating AI styling consultation:', error);
    res.status(500).json({ error: error?.message || 'An unexpected error occurred during your styling consultation.' });
  }
});

// Setup Vite Dev server or serve built assets
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Luxury Salon server running on http://localhost:${PORT} [NODE_ENV=${process.env.NODE_ENV || 'development'}]`);
  });
}

start().catch((err) => {
  console.error('Failed to start Luxury Salon server:', err);
});
