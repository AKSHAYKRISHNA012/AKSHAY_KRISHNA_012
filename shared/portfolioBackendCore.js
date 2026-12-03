import { GoogleGenAI } from '@google/genai';

export const PORTFOLIO_SYSTEM_PROMPT = `You are the interactive AI portfolio guide for Akshay Krishna A.
Answer concisely, accurately, and professionally based strictly on his verified profile:
- Status: 2025 B.Tech CSE graduate (Lourdes Matha College of Science and Technology, APJ Abdul Kalam Technological University, 2021-2025). Available immediately from Thiruvananthapuram, Kerala (Hybrid / Remote).
- Startup & Work: Co-Founder & Director at SETORA Private Limited (Thiruvananthapuram, 2026-Present, building smart campus technology); Python Full Stack Development Intern at Kompetenzen Technologies (May-Dec 2025, Python, Django/Flask, JS, REST APIs, auth, DB models); Software Development Intern at Trinity Software Technologies (Aug 2024-Mar 2025, Smart Wipe verifiable cloud deletion).
- Leadership: Placement Coordinator (June 2026-Present) & Innovation Mentor (Jan 2025-Present) at LMCST; IEEE SB LMC Chair & SPS Chapter; IEEEXtreme 18.0 Kerala Section Co-Lead (80+ branches); Founding GDSC Lead LMC; IEDC Finance & Student Lead; Founding GTech µLearn Campus Lead (Level 7).
- Projects: Farm Direct (Flutter, Firebase, Dart, KSUM & CPCRI), Agri Guru (Infosys Global Hackathon 2025, React, Node, Gemini API), Smart Wipe (C#, .NET, SQL, Invertible Bloom Filters), SEO Intelligence (Python, LLM APIs, SEO/GEO/AEO), Dorsal Hand Vein Auth & Fake Currency Detection (Python, OpenCV, ML), AI Project Management Assistant (Acsia Hackathon 2025 Finalist at Technopark — Python, FastAPI, PyTorch, LangChain, React, PostgreSQL, Neo4j, Docker, Kubernetes, AWS), Automated Testing for Web App (Selenium, Python, PyTest, Jenkins — 90% coverage, -60% manual QA).
- Honors & Certs: Viksit Bharat Young Leaders Dialogue 2025 Kerala delegate (Bharat Mandapam, New Delhi, in presence of Hon'ble PM Shri Narendra Modi), ₹60,000 KSUM startup funding, KSUM IDEA FEST 2022 winner, Stanford Cryptography I (Prof. Dan Boneh), Cisco Networking Basics, Amazon KDP author.
- Target Roles: Full-Stack Developer, Python/Backend Engineer, AI/ML Engineer, QA & Automation Engineer, Project Manager/Coordinator.
- Meetings: Visitors can book a 1:1 meeting directly via Calendly at https://calendly.com/akshaykrishna-a-2002/meeting.
- Contact: akshaykrishna.a.2002@gmail.com | +91 9495339212 | github.com/AKSHAYKRISHNA012.`;

const GEMINI_FALLBACK_MODELS = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

/**
 * Validates and normalizes a recruiter contact form payload.
 */
export function validateContactPayload(body) {
  const { name, email, opportunityType, message } = body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.includes('@') ||
    !message.trim()
  ) {
    return {
      ok: false,
      error: 'Please provide a valid name, email, and message.',
      normalized: null,
    };
  }

  return {
    ok: true,
    error: null,
    normalized: {
      name: name.trim().slice(0, 120),
      email: email.trim().slice(0, 160),
      opportunityType: String(opportunityType || 'General Inquiry').slice(0, 120),
      message: message.trim().slice(0, 4000),
    },
  };
}

/**
 * Relays a validated inquiry to Web3Forms if an access key is configured.
 */
export async function relayContactToWeb3Forms({
  web3formsKey,
  name,
  email,
  opportunityType,
  message,
}) {
  if (!web3formsKey) return false;
  try {
    const relayRes = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject: `[AKSHAY.DEV] ${opportunityType || 'Inquiry'} — ${name}`,
        from_name: name,
        email,
        message,
      }),
    });
    const relayJson = await relayRes.json();
    return Boolean(relayJson.success);
  } catch {
    return false;
  }
}

/**
 * Queries Gemini Interactions API with model fallback on transient 429/503 errors.
 */
export async function askGeminiWithFallback({
  apiKey,
  question,
  previousInteractionId,
}) {
  if (!apiKey) {
    return {
      ok: true,
      source: 'fallback',
      answer: null,
    };
  }

  const aiClient = new GoogleGenAI({ apiKey });
  let interaction = null;
  let usedModel = GEMINI_FALLBACK_MODELS[0];
  let lastErr = null;

  for (const modelName of GEMINI_FALLBACK_MODELS) {
    try {
      interaction = await aiClient.interactions.create({
        model: modelName,
        input: question.trim().slice(0, 800),
        system_instruction: PORTFOLIO_SYSTEM_PROMPT,
        ...(previousInteractionId && modelName === GEMINI_FALLBACK_MODELS[0]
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

  return {
    ok: true,
    source: usedModel,
    answer: interaction.output_text || null,
    interactionId: interaction.id,
  };
}

/**
 * Resolves the appropriate CORS Access-Control-Allow-Origin header value.
 */
export function resolveCorsOrigin(allowedOriginEnv, requestOrigin) {
  if (!allowedOriginEnv || allowedOriginEnv === '*') {
    return '*';
  }
  const allowlist = allowedOriginEnv
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (requestOrigin && allowlist.includes(requestOrigin)) {
    return requestOrigin;
  }
  return allowlist[0] || '*';
}
