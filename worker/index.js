import {
  MEETING_SLOTS,
  isValidIsoDate,
  validateContactPayload,
  validateMeetingPayload,
  relayContactToWeb3Forms,
  relayToWeb3Forms,
  askGeminiWithFallback,
  resolveCorsOrigin,
} from '../shared/portfolioBackendCore.js';

function jsonResponse(data, status, corsHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders,
    },
  });
}

async function parseJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

/**
 * Constant-time token comparison using fixed-size SHA-256 digests.
 */
async function verifyToken(provided, expected) {
  const encoder = new TextEncoder();
  const [providedBuf, expectedBuf] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(String(provided || ''))),
    crypto.subtle.digest('SHA-256', encoder.encode(String(expected || ''))),
  ]);

  if (typeof crypto.subtle.timingSafeEqual === 'function') {
    return crypto.subtle.timingSafeEqual(providedBuf, expectedBuf);
  }

  const a = new Uint8Array(providedBuf);
  const b = new Uint8Array(expectedBuf);
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

const MEETINGS_DDL = `CREATE TABLE IF NOT EXISTS meetings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL,
  meeting_type TEXT NOT NULL,
  meeting_date TEXT NOT NULL,
  meeting_slot TEXT NOT NULL,
  visitor_timezone TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(meeting_date, meeting_slot)
)`;

async function queryBookedSlots(db, date) {
  try {
    return await db
      .prepare("SELECT meeting_slot FROM meetings WHERE meeting_date = ? AND status != 'cancelled'")
      .bind(date)
      .all();
  } catch (err) {
    if (!String(err?.message || '').includes('no such table')) throw err;
    await db.prepare(MEETINGS_DDL).run();
    return { results: [] };
  }
}

export default {
  async fetch(request, env, _ctx) {
    const url = new URL(request.url);
    const corsOrigin = resolveCorsOrigin(
      env.ALLOWED_ORIGIN,
      request.headers.get('Origin')
    );

    const corsHeaders = {
      'Access-Control-Allow-Origin': corsOrigin,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-token',
      Vary: 'Origin',
    };

    try {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
      }

      if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/api/health')) {
        return jsonResponse(
          {
            ok: true,
            service: 'akshay-portfolio-worker',
            runtime: 'cloudflare-workers',
            d1Configured: Boolean(env.DB),
            geminiConfigured: Boolean(env.GEMINI_API_KEY),
            timestamp: new Date().toISOString(),
          },
          200,
          corsHeaders
        );
      }

      if (request.method === 'POST' && url.pathname === '/api/contact') {
        const body = await parseJsonBody(request);
        const validation = validateContactPayload(body);
        if (!validation.ok) {
          return jsonResponse({ ok: false, error: validation.error }, 400, corsHeaders);
        }

        if (!env.DB) {
          return jsonResponse(
            { ok: false, error: 'D1 database binding (DB) is not configured.' },
            500,
            corsHeaders
          );
        }

        const { name, email, opportunityType, message } = validation.normalized;
        const insertRes = await env.DB.prepare(
          'INSERT INTO inquiries (name, email, opportunity_type, message) VALUES (?, ?, ?, ?)'
        )
          .bind(name, email, opportunityType, message)
          .run();

        const emailRelayed = await relayContactToWeb3Forms({
          web3formsKey: env.WEB3FORMS_KEY || '',
          name,
          email,
          opportunityType,
          message,
        });

        return jsonResponse(
          {
            ok: true,
            id: Number(insertRes?.meta?.last_row_id || 0),
            createdAt: new Date().toISOString(),
            emailRelayed,
          },
          201,
          corsHeaders
        );
      }

      if (request.method === 'GET' && url.pathname === '/api/meetings/slots') {
        const date = String(url.searchParams.get('date') || '').trim();
        if (!isValidIsoDate(date)) {
          return jsonResponse(
            { ok: false, error: 'Query param date=YYYY-MM-DD is required.' },
            400,
            corsHeaders
          );
        }

        if (!env.DB) {
          return jsonResponse(
            { ok: false, error: 'D1 database binding (DB) is not configured.' },
            500,
            corsHeaders
          );
        }

        const bookedRes = await queryBookedSlots(env.DB, date);

        return jsonResponse(
          {
            ok: true,
            date,
            timezone: 'Asia/Kolkata',
            allSlots: MEETING_SLOTS,
            bookedSlots: (bookedRes?.results || []).map((row) => row.meeting_slot),
          },
          200,
          corsHeaders
        );
      }

      if (request.method === 'POST' && url.pathname === '/api/meetings') {
        const body = await parseJsonBody(request);
        const validation = validateMeetingPayload(body);
        if (!validation.ok) {
          return jsonResponse({ ok: false, error: validation.error }, 400, corsHeaders);
        }

        if (!env.DB) {
          return jsonResponse(
            { ok: false, error: 'D1 database binding (DB) is not configured.' },
            500,
            corsHeaders
          );
        }

        const {
          name,
          email,
          topic,
          meetingType,
          meetingDate,
          meetingSlot,
          visitorTimezone,
          notes,
        } = validation.normalized;

        const insertSql =
          'INSERT INTO meetings (name, email, topic, meeting_type, meeting_date, meeting_slot, visitor_timezone, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        let insertRes;
        try {
          insertRes = await env.DB.prepare(insertSql)
            .bind(
              name,
              email,
              topic,
              meetingType,
              meetingDate,
              meetingSlot,
              visitorTimezone,
              notes
            )
            .run();
        } catch (err) {
          const msg = String(err?.message || '');
          if (msg.includes('UNIQUE constraint failed')) {
            return jsonResponse(
              { ok: false, error: 'That time slot is already booked. Please choose another time.' },
              409,
              corsHeaders
            );
          }
          if (msg.includes('no such table')) {
            await env.DB.prepare(MEETINGS_DDL).run();
            insertRes = await env.DB.prepare(insertSql)
              .bind(
                name,
                email,
                topic,
                meetingType,
                meetingDate,
                meetingSlot,
                visitorTimezone,
                notes
              )
              .run();
          } else {
            throw err;
          }
        }

        await env.DB.prepare('INSERT INTO events (event_name, meta) VALUES (?, ?)')
          .bind('meeting_booked', `${meetingDate} ${meetingSlot} IST`)
          .run();

        const emailRelayed = await relayToWeb3Forms({
          web3formsKey: env.WEB3FORMS_KEY || '',
          subject: `[AKSHAY.DEV] 1:1 Meeting Booked (${meetingDate} ${meetingSlot} IST) — ${name}`,
          name,
          email,
          message: `Type: ${meetingType}\nTopic: ${topic}\nDate: ${meetingDate} ${meetingSlot} IST\nVisitor TZ: ${visitorTimezone}\nNotes: ${notes || 'None'}`,
        });

        return jsonResponse(
          {
            ok: true,
            booking: {
              id: Number(insertRes?.meta?.last_row_id || 0),
              name,
              email,
              topic,
              meetingType,
              meetingDate,
              meetingSlot,
              timezone: 'Asia/Kolkata',
              visitorTimezone,
              createdAt: new Date().toISOString(),
            },
            emailRelayed,
          },
          201,
          corsHeaders
        );
      }

      if (request.method === 'GET' && url.pathname === '/api/inquiries') {
        if (!env.ADMIN_TOKEN) {
          return jsonResponse(
            { ok: false, error: 'ADMIN_TOKEN is not configured on the worker.' },
            403,
            corsHeaders
          );
        }

        const provided = request.headers.get('x-admin-token') || '';
        const valid = await verifyToken(provided, env.ADMIN_TOKEN);
        if (!valid) {
          return jsonResponse({ ok: false, error: 'Unauthorized' }, 401, corsHeaders);
        }

        if (!env.DB) {
          return jsonResponse(
            { ok: false, error: 'D1 database binding (DB) is not configured.' },
            500,
            corsHeaders
          );
        }

        const [inquiriesRes, meetingsRes, statsRes] = await Promise.all([
          env.DB.prepare(
            'SELECT id, name, email, opportunity_type, message, created_at FROM inquiries ORDER BY id DESC LIMIT ?'
          )
            .bind(50)
            .all(),
          env.DB.prepare(
            'SELECT id, name, email, topic, meeting_type, meeting_date, meeting_slot, visitor_timezone, notes, status, created_at FROM meetings ORDER BY meeting_date ASC, meeting_slot ASC LIMIT ?'
          )
            .bind(50)
            .all(),
          env.DB.prepare(
            'SELECT event_name, COUNT(*) as count FROM events GROUP BY event_name'
          ).all(),
        ]);

        return jsonResponse(
          {
            ok: true,
            inquiries: inquiriesRes?.results || [],
            meetings: meetingsRes?.results || [],
            stats: statsRes?.results || [],
          },
          200,
          corsHeaders
        );
      }

      if (request.method === 'POST' && url.pathname === '/api/ask') {
        const body = await parseJsonBody(request);
        const { question, previousInteractionId } = body || {};
        if (typeof question !== 'string' || !question.trim()) {
          return jsonResponse({ ok: false, error: 'Question is required.' }, 400, corsHeaders);
        }

        try {
          const result = await askGeminiWithFallback({
            apiKey: env.GEMINI_API_KEY || '',
            question,
            previousInteractionId,
          });
          return jsonResponse(result, 200, corsHeaders);
        } catch (err) {
          console.error(
            JSON.stringify({
              message: 'gemini request failed',
              path: url.pathname,
              error: err instanceof Error ? err.message : String(err),
            })
          );
          return jsonResponse(
            {
              ok: false,
              source: 'fallback',
              error: err?.message || 'Gemini request failed',
            },
            502,
            corsHeaders
          );
        }
      }

      if (request.method === 'POST' && url.pathname === '/api/analytics/event') {
        const body = await parseJsonBody(request);
        const { eventName, meta } = body || {};
        if (typeof eventName !== 'string' || !eventName.trim()) {
          return jsonResponse({ ok: false, error: 'eventName required' }, 400, corsHeaders);
        }

        if (env.DB) {
          await env.DB.prepare('INSERT INTO events (event_name, meta) VALUES (?, ?)')
            .bind(eventName.trim().slice(0, 80), String(meta || '').slice(0, 200))
            .run();
        }

        return jsonResponse({ ok: true }, 202, corsHeaders);
      }

      return jsonResponse({ ok: false, error: 'Not Found' }, 404, corsHeaders);
    } catch (err) {
      console.error(
        JSON.stringify({
          message: 'unhandled worker error',
          method: request.method,
          path: url.pathname,
          error: err instanceof Error ? err.message : String(err),
        })
      );
      return jsonResponse({ ok: false, error: 'Internal server error' }, 500, corsHeaders);
    }
  },
};
