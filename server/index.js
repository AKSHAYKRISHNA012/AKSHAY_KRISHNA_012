import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import { saveInquiry, getInquiries, trackEvent, getEventStats } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootEnvPath = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(rootEnvPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(rootEnvPath);
}

const PORT = Number(process.env.PORT) || 3001;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const WEB3FORMS_KEY = process.env.WEB3FORMS_KEY || '';

const aiClient = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

const PORTFOLIO_SYSTEM_PROMPT = `You are the interactive AI portfolio guide for Akshay Krishna A.
Answer concisely, accurately, and professionally based strictly on his verified profile:
- Status: 2025 B.Tech CSE graduate (Lourdes Matha College of Science and Technology, APJ Abdul Kalam Technological University, 2021-2025). Available immediately from Thiruvananthapuram, Kerala (Hybrid / Remote).
- Startup & Work: Co-Founder & Director at SETORA Private Limited (Thiruvananthapuram, 2026-Present, building smart campus technology); Python Full Stack Development Intern at Kompetenzen Technologies (May-Dec 2025, Python, Django/Flask, JS, REST APIs, auth, DB models); Software Development Intern at Trinity Software Technologies (Aug 2024-Mar 2025, Smart Wipe verifiable cloud deletion).
- Leadership: Placement Coordinator (June 2026-Present) & Innovation Mentor (Jan 2025-Present) at LMCST; IEEE SB LMC Chair & SPS Chapter; IEEEXtreme 18.0 Kerala Section Co-Lead (80+ branches); Founding GDSC Lead LMC; IEDC Finance & Student Lead; Founding GTech µLearn Campus Lead (Level 7).
- Projects: Farm Direct (Flutter, Firebase, Dart, KSUM & CPCRI), Agri Guru (Infosys Global Hackathon 2025, React, Node, Gemini API), Smart Wipe (C#, .NET, SQL, Invertible Bloom Filters), SEO Intelligence (Python, LLM APIs, SEO/GEO/AEO), Dorsal Hand Vein Auth & Fake Currency Detection (Python, OpenCV, ML), AI Project Management Assistant (Acsia Hackathon 2025 Finalist at Technopark — Python, FastAPI, PyTorch, LangChain, React, PostgreSQL, Neo4j, Docker, Kubernetes, AWS), Automated Testing for Web App (Selenium, Python, PyTest, Jenkins — 90% coverage, -60% manual QA).
- Honors & Certs: Viksit Bharat Young Leaders Dialogue 2025 Kerala delegate (Bharat Mandapam, New Delhi, in presence of Hon'ble PM Shri Narendra Modi), ₹60,000 KSUM startup funding, KSUM IDEA FEST 2022 winner, Stanford Cryptography I (Prof. Dan Boneh), Cisco Networking Basics, Amazon KDP author.
- Target Roles: Full-Stack Developer, Python/Backend Engineer, AI/ML Engineer, QA & Automation Engineer, Project Manager/Coordinator.
- Contact: akshaykrishna.a.2002@gmail.com | +91 9495339212 | github.com/AKSHAYKRISHNA012.`;

const app = express();

app.use(
  cors({
    origin: ALLOWED_ORIGIN === '*' ? true : ALLOWED_ORIGIN.split(',').map((s) => s.trim()),
  })
);
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'akshay-portfolio-api',
    sqlite: true,
    geminiConfigured: Boolean(aiClient),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, opportunityType, message } = req.body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.includes('@') ||
    !message.trim()
  ) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid name, email, and message.',
    });
  }

  const saved = saveInquiry({
    name: name.trim().slice(0, 120),
    email: email.trim().slice(0, 160),
    opportunityType: String(opportunityType || 'General Inquiry').slice(0, 120),
    message: message.trim().slice(0, 4000),
  });

  // Optional Web3Forms email relay if configured
  let emailRelayed = false;
  if (WEB3FORMS_KEY) {
    try {
      const relayRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[AKSHAY.DEV] ${opportunityType || 'Inquiry'} — ${name.trim()}`,
          from_name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const relayJson = await relayRes.json();
      emailRelayed = Boolean(relayJson.success);
    } catch {
      emailRelayed = false;
    }
  }

  return res.status(201).json({
    ok: true,
    id: saved.id,
    createdAt: saved.createdAt,
    emailRelayed,
  });
});

app.get('/api/inquiries', (req, res) => {
  if (!ADMIN_TOKEN) {
    return res.status(403).json({
      ok: false,
      error: 'ADMIN_TOKEN is not configured on the server.',
    });
  }

  const provided = req.headers['x-admin-token'] || '';
  if (provided !== ADMIN_TOKEN) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  return res.json({
    ok: true,
    inquiries: getInquiries(50),
    stats: getEventStats(),
  });
});

app.post('/api/ask', async (req, res) => {
  const { question, previousInteractionId } = req.body || {};
  if (typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ ok: false, error: 'Question is required.' });
  }

  if (!aiClient) {
    return res.json({
      ok: true,
      source: 'fallback',
      answer: null,
    });
  }

  try {
    const models = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];
    let interaction = null;
    let usedModel = models[0];
    let lastErr = null;

    for (const modelName of models) {
      try {
        interaction = await aiClient.interactions.create({
          model: modelName,
          input: question.trim().slice(0, 800),
          system_instruction: PORTFOLIO_SYSTEM_PROMPT,
          ...(previousInteractionId && modelName === models[0]
            ? { previous_interaction_id: String(previousInteractionId) }
            : {}),
        });
        usedModel = modelName;
        break;
      } catch (err) {
        lastErr = err;
        const msg = String(err?.message || '');
        if (!msg.includes('503') && !msg.includes('429')) {
          throw err;
        }
      }
    }

    if (!interaction) throw lastErr;

    return res.json({
      ok: true,
      source: usedModel,
      answer: interaction.output_text || null,
      interactionId: interaction.id,
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      source: 'fallback',
      error: err?.message || 'Gemini request failed',
    });
  }
});

app.post('/api/analytics/event', (req, res) => {
  const { eventName, meta } = req.body || {};
  if (typeof eventName !== 'string' || !eventName.trim()) {
    return res.status(400).json({ ok: false, error: 'eventName required' });
  }
  trackEvent(eventName.trim().slice(0, 80), String(meta || '').slice(0, 200));
  return res.status(202).json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`AKSHAY.DEV backend running on http://localhost:${PORT}`);
});
