import {
  validateContactPayload,
  relayContactToWeb3Forms,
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

        const [inquiriesRes, statsRes] = await Promise.all([
          env.DB.prepare(
            'SELECT id, name, email, opportunity_type, message, created_at FROM inquiries ORDER BY id DESC LIMIT ?'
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
