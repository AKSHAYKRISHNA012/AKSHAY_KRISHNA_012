import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import {
  saveInquiry,
  getInquiries,
  getBookedMeetingSlots,
  saveMeeting,
  getMeetings,
  trackEvent,
  getEventStats,
} from './db.js';
import {
  MEETING_SLOTS,
  isValidIsoDate,
  validateContactPayload,
  validateMeetingPayload,
  relayContactToWeb3Forms,
  relayToWeb3Forms,
  askGeminiWithFallback,
} from '../shared/portfolioBackendCore.js';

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
    geminiConfigured: Boolean(GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/contact', async (req, res) => {
  const validation = validateContactPayload(req.body);
  if (!validation.ok) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  const saved = saveInquiry(validation.normalized);
  const emailRelayed = await relayContactToWeb3Forms({
    web3formsKey: WEB3FORMS_KEY,
    ...validation.normalized,
  });

  return res.status(201).json({
    ok: true,
    id: saved.id,
    createdAt: saved.createdAt,
    emailRelayed,
  });
});

app.get('/api/meetings/slots', (req, res) => {
  const date = String(req.query.date || '').trim();
  if (!isValidIsoDate(date)) {
    return res.status(400).json({ ok: false, error: 'Query param date=YYYY-MM-DD is required.' });
  }

  return res.json({
    ok: true,
    date,
    timezone: 'Asia/Kolkata',
    allSlots: MEETING_SLOTS,
    bookedSlots: getBookedMeetingSlots(date),
  });
});

app.post('/api/meetings', async (req, res) => {
  const validation = validateMeetingPayload(req.body);
  if (!validation.ok) {
    return res.status(400).json({ ok: false, error: validation.error });
  }

  let booking;
  try {
    booking = saveMeeting(validation.normalized);
  } catch (err) {
    if (String(err?.message || '').includes('UNIQUE constraint failed')) {
      return res.status(409).json({
        ok: false,
        error: 'That time slot is already booked. Please choose another time.',
      });
    }
    throw err;
  }

  trackEvent('meeting_booked', `${booking.meetingDate} ${booking.meetingSlot} IST`);
  const emailRelayed = await relayToWeb3Forms({
    web3formsKey: WEB3FORMS_KEY,
    subject: `[AKSHAY.DEV] 1:1 Meeting Booked (${booking.meetingDate} ${booking.meetingSlot} IST) — ${booking.name}`,
    name: booking.name,
    email: booking.email,
    message: `Type: ${booking.meetingType}\nTopic: ${booking.topic}\nDate: ${booking.meetingDate} ${booking.meetingSlot} IST\nVisitor TZ: ${booking.visitorTimezone}\nNotes: ${booking.notes || 'None'}`,
  });

  return res.status(201).json({
    ok: true,
    booking,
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
    meetings: getMeetings(50),
    stats: getEventStats(),
  });
});

app.post('/api/ask', async (req, res) => {
  const { question, previousInteractionId } = req.body || {};
  if (typeof question !== 'string' || !question.trim()) {
    return res.status(400).json({ ok: false, error: 'Question is required.' });
  }

  try {
    const result = await askGeminiWithFallback({
      apiKey: GEMINI_API_KEY,
      question,
      previousInteractionId,
    });
    return res.json(result);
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
