import { GoogleGenAI } from '@google/genai';

export const PORTFOLIO_SYSTEM_PROMPT = `You are the interactive AI portfolio guide for Akshay Krishna A.
Answer concisely, accurately, and professionally based strictly on his verified profile:
- Status: 2025 B.Tech CSE graduate (Lourdes Matha College of Science and Technology, APJ Abdul Kalam Technological University, 2021-2025). Available immediately from Thiruvananthapuram, Kerala (Hybrid / Remote).
- Startup & Work: Co-Founder & Director at SETORA Private Limited (Thiruvananthapuram, 2026-Present, building smart campus technology); Python Full Stack Development Intern at Kompetenzen Technologies (May-Dec 2025, Python, Django/Flask, JS, REST APIs, auth, DB models); Software Development Intern at Trinity Software Technologies (Aug 2024-Mar 2025, Smart Wipe verifiable cloud deletion).
- Leadership: Placement Coordinator (June 2026-Present) & Innovation Mentor (Jan 2025-Present) at LMCST; IEEE SB LMC Chair & SPS Chapter; IEEEXtreme 18.0 Kerala Section Co-Lead (80+ branches); Founding GDSC Lead LMC; IEDC Finance & Student Lead; Founding GTech µLearn Campus Lead (Level 7).
- Projects: Farm Direct (Flutter, Firebase, Dart, KSUM & CPCRI), Agri Guru (Infosys Global Hackathon 2025, React, Node, Gemini API), Smart Wipe (C#, .NET, SQL, Invertible Bloom Filters), SEO Intelligence (Python, LLM APIs, SEO/GEO/AEO), Dorsal Hand Vein Auth & Fake Currency Detection (Python, OpenCV, ML), AI Project Management Assistant (Acsia Hackathon 2025 Finalist at Technopark — Python, FastAPI, PyTorch, LangChain, React, PostgreSQL, Neo4j, Docker, Kubernetes, AWS), Automated Testing for Web App (Selenium, Python, PyTest, Jenkins — 90% coverage, -60% manual QA).
- Honors & Certs: Viksit Bharat Young Leaders Dialogue 2025 Kerala delegate (Bharat Mandapam, New Delhi, in presence of Hon'ble PM Shri Narendra Modi), ₹60,000 KSUM startup funding, KSUM IDEA FEST 2022 winner, Stanford Cryptography I (Prof. Dan Boneh), Cisco Networking Basics, Amazon KDP author.
- Target Roles: Full-Stack Developer, Python/Backend Engineer, AI/ML Engineer, QA & Automation Engineer, Project Manager/Coordinator.
- Meetings: Visitors can book 1:1 meetings directly on the website (15-min Intro, 30-min Technical/Role Fit, 30-min Startup/SETORA Sync; 10:00, 11:30, 15:00, 17:00, 19:30 IST) or via Calendly at https://calendly.com/akshaykrishna-a-2002/meeting.
- Contact: akshaykrishna.a.2002@gmail.com | +91 9495339212 | github.com/AKSHAYKRISHNA012.`;

const GEMINI_FALLBACK_MODELS = ['gemini-4-hydrogen', 'gemini-3.5-flash-lite'];

export const MEETING_SLOTS = ['10:00', '11:30', '15:00', '17:00', '19:30'];

export const MEETING_TYPES = [
  '15-min Intro Call',
  '30-min Technical / Role Fit',
  '30-min Startup / SETORA Sync',
];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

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
 * Validates a 1:1 meeting booking request (date YYYY-MM-DD, allowed IST slot).
 */
export function validateMeetingPayload(body) {
  const {
    name,
    email,
    topic,
    meetingType,
    meetingDate,
    meetingSlot,
    visitorTimezone,
    notes,
  } = body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof meetingDate !== 'string' ||
    typeof meetingSlot !== 'string' ||
    !name.trim() ||
    !email.includes('@')
  ) {
    return {
      ok: false,
      error: 'Please provide your name, email, date, and time slot.',
      normalized: null,
    };
  }

  const cleanDate = meetingDate.trim();
  const cleanSlot = meetingSlot.trim();

  if (!DATE_RE.test(cleanDate)) {
    return { ok: false, error: 'Invalid date format (expected YYYY-MM-DD).', normalized: null };
  }

  if (!MEETING_SLOTS.includes(cleanSlot)) {
    return { ok: false, error: 'Selected time slot is not available.', normalized: null };
  }

  // Validate date is not before yesterday (buffer across global timezones) and within 60 days
  const todayUtc = new Date();
  todayUtc.setUTCHours(0, 0, 0, 0);
  const requested = new Date(`${cleanDate}T00:00:00Z`);
  if (Number.isNaN(requested.getTime())) {
    return { ok: false, error: 'Invalid calendar date.', normalized: null };
  }
  const diffDays = Math.round((requested.getTime() - todayUtc.getTime()) / 86400000);
  if (diffDays < -1 || diffDays > 60) {
    return {
      ok: false,
      error: 'Please choose a meeting date within the next 60 days.',
      normalized: null,
    };
  }

  return {
    ok: true,
    error: null,
    normalized: {
      name: name.trim().slice(0, 120),
      email: email.trim().slice(0, 160),
      topic: String(topic || 'General Discussion').trim().slice(0, 140) || 'General Discussion',
      meetingType: MEETING_TYPES.includes(meetingType) ? meetingType : MEETING_TYPES[1],
      meetingDate: cleanDate,
      meetingSlot: cleanSlot,
      visitorTimezone: String(visitorTimezone || 'Asia/Kolkata').trim().slice(0, 80) || 'Asia/Kolkata',
      notes: String(notes || '').trim().slice(0, 1000),
    },
  };
}

/**
 * Validates a YYYY-MM-DD query date string.
 */
export function isValidIsoDate(dateStr) {
  return typeof dateStr === 'string' && DATE_RE.test(dateStr.trim());
}

/**
 * Relays a validated inquiry or meeting booking to Web3Forms if configured.
 */
export async function relayToWeb3Forms({
  web3formsKey,
  subject,
  name,
  email,
  message,
}) {
  if (!web3formsKey) return false;
  try {
    const relayRes = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: web3formsKey,
        subject,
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

export async function relayContactToWeb3Forms({
  web3formsKey,
  name,
  email,
  opportunityType,
  message,
}) {
  return relayToWeb3Forms({
    web3formsKey,
    subject: `[AKSHAY.DEV] ${opportunityType || 'Inquiry'} — ${name}`,
    name,
    email,
    message,
  });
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
