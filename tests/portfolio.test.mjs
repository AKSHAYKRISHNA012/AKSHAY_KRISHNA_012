import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import QRCode from 'qrcode';
import workerHandler from '../worker/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Provide Vite-compatible import.meta.env shim for data module loading in Node
if (!import.meta.env) {
  import.meta.env = { BASE_URL: '/' };
}

// Helper to parse portfolioData cleanly via dynamic import with BASE_URL polyfill
async function loadPortfolioData() {
  const raw = fs.readFileSync(path.join(rootDir, 'src/data/portfolioData.js'), 'utf8');
  const transformed = raw
    .replaceAll('import.meta.env.BASE_URL', "'/'")
    .replaceAll('import.meta.env.VITE_WEB3FORMS_KEY', "''")
    .replaceAll('import.meta.env.VITE_API_URL', "''");
  const tmpFile = path.join(rootDir, 'tests', '.tmp_portfolioData.mjs');
  fs.writeFileSync(tmpFile, transformed, 'utf8');
  try {
    return await import(`file:///${tmpFile.replace(/\\/g, '/')}?t=${Date.now()}`);
  } finally {
    fs.unlinkSync(tmpFile);
  }
}

test('Static public assets (PDF, favicon, OG, manifest) exist and are non-empty', () => {
  const requiredFiles = [
    'public/Akshay_Krishna_A_Resume.pdf',
    'public/favicon.svg',
    'public/og-image.svg',
    'public/manifest.webmanifest',
  ];
  for (const rel of requiredFiles) {
    const full = path.join(rootDir, rel);
    assert.ok(fs.existsSync(full), `Missing required public asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 0, `Empty public asset: ${rel}`);
  }

  // Check PDF magic header %PDF-
  const pdfHead = fs
    .readFileSync(path.join(rootDir, 'public/Akshay_Krishna_A_Resume.pdf'))
    .subarray(0, 5)
    .toString('utf8');
  assert.equal(pdfHead, '%PDF-', 'Resume file must be a valid PDF');
});

test('All 32 gallery photos, orbit photoIds, and project previewImages exist with unique IDs', async () => {
  const data = await loadPortfolioData();

  assert.equal(data.GALLERY_PHOTOS.length, 32, 'Expected 32 gallery photos');
  assert.equal(data.ORBIT_MILESTONES.length, 9, 'Expected 9 orbit milestones');
  assert.equal(data.PROJECTS.length, 8, 'Expected 8 flagship projects');

  const checkUniqueIds = (arr, name) => {
    const ids = arr.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate IDs found in ${name}`);
  };
  checkUniqueIds(data.GALLERY_PHOTOS, 'GALLERY_PHOTOS');
  checkUniqueIds(data.ORBIT_MILESTONES, 'ORBIT_MILESTONES');
  checkUniqueIds(data.PROJECTS, 'PROJECTS');
  checkUniqueIds(data.LEADERSHIP_TIMELINE, 'LEADERSHIP_TIMELINE');
  checkUniqueIds(data.EXPERIENCES, 'EXPERIENCES');

  const photoIds = new Set(data.GALLERY_PHOTOS.map((p) => p.id));

  for (const photo of data.GALLERY_PHOTOS) {
    const filePath = path.join(rootDir, 'public', photo.src.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(filePath), `Missing gallery image on disk: ${photo.src}`);
  }

  for (const orbit of data.ORBIT_MILESTONES) {
    if (orbit.photoId) {
      assert.ok(
        photoIds.has(orbit.photoId),
        `Orbit milestone "${orbit.id}" references missing photoId "${orbit.photoId}"`
      );
    }
  }

  assert.equal(data.JOURNEY_STOPS.length, 6, 'Expected 6 Journey Map stops');
  checkUniqueIds(data.JOURNEY_STOPS, 'JOURNEY_STOPS');
  for (const stop of data.JOURNEY_STOPS) {
    assert.ok(
      photoIds.has(stop.photoId),
      `Journey stop "${stop.id}" references missing photoId "${stop.photoId}"`
    );
    const audioPath = path.join(rootDir, 'public', stop.audioSrc.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(audioPath), `Missing AI voice audio file: ${stop.audioSrc}`);
    assert.ok(fs.statSync(audioPath).size > 10000, `AI voice audio too small: ${stop.audioSrc}`);
  }

  for (const project of data.PROJECTS) {
    if (project.previewImage) {
      const filePath = path.join(rootDir, 'public', project.previewImage.replace(/^\/+/, ''));
      assert.ok(fs.existsSync(filePath), `Missing project previewImage: ${project.previewImage}`);
    }
    assert.ok(
      Array.isArray(project.architectureFlow) && project.architectureFlow.length === 4,
      `Project "${project.id}" should have 4 architectureFlow stages`
    );
  }
});

test('vCard QR Code generation produces valid scannable PNG data URL', async () => {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:A;Akshay;Krishna;;',
    'FN:Akshay Krishna A',
    'TEL;TYPE=CELL:+919495339212',
    'EMAIL;TYPE=INTERNET:akshaykrishna.a.2002@gmail.com',
    'END:VCARD',
  ].join('\r\n');

  const dataUrl = await QRCode.toDataURL(vcard, { width: 260, margin: 2 });
  assert.ok(dataUrl.startsWith('data:image/png;base64,'), 'QR output must be PNG base64');
  assert.ok(dataUrl.length > 1000, 'QR PNG payload appears too small');
});

test('Production dist/ output contains index.html, PDF, all 32 photos, and split JS chunks', () => {
  const distDir = path.join(rootDir, 'dist');
  assert.ok(fs.existsSync(path.join(distDir, 'index.html')), 'dist/index.html missing');
  assert.ok(
    fs.existsSync(path.join(distDir, 'Akshay_Krishna_A_Resume.pdf')),
    'dist/Akshay_Krishna_A_Resume.pdf missing'
  );
  const distPhotos = fs.readdirSync(path.join(distDir, 'photos'));
  assert.equal(distPhotos.length, 32, 'dist/photos should contain 32 photos');
  const distAudio = fs.readdirSync(path.join(distDir, 'audio'));
  assert.equal(distAudio.length, 6, 'dist/audio should contain 6 Gemini TTS clips');

  const assets = fs.readdirSync(path.join(distDir, 'assets'));
  assert.ok(
    assets.some((f) => f.startsWith('StandardView-') && f.endsWith('.js')),
    'StandardView code-split chunk missing'
  );
  assert.ok(
    assets.some((f) => f.startsWith('TechView-') && f.endsWith('.js')),
    'TechView code-split chunk missing'
  );
  assert.ok(
    assets.some((f) => f.startsWith('OrbitStoryModal-') && f.endsWith('.js')),
    'OrbitStoryModal code-split chunk missing'
  );
});

test('Backend API integration: health, validation, SQLite contact persistence, auth guard, and analytics', async () => {
  const testPort = 3099;
  const adminToken = 'qa_test_token_99';
  const tempDbPath = path.join(os.tmpdir(), `akshay-qa-${Date.now()}.db`);
  const serverProc = spawn('node', ['server/index.js'], {
    cwd: rootDir,
    env: {
      ...process.env,
      PORT: String(testPort),
      ADMIN_TOKEN: adminToken,
      GEMINI_API_KEY: '', // Keep API test offline-safe and deterministic
      PORTFOLIO_DB_PATH: tempDbPath,
    },
    stdio: 'ignore',
  });

  const baseUrl = `http://127.0.0.1:${testPort}`;

  // Wait for server readiness
  let ready = false;
  for (let i = 0; i < 20; i++) {
    try {
      const r = await fetch(`${baseUrl}/api/health`);
      if (r.ok) {
        ready = true;
        break;
      }
    } catch {
      await new Promise((res) => setTimeout(res, 150));
    }
  }
  assert.ok(ready, 'Backend test server failed to start in time');

  try {
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.ok, true);
    assert.equal(healthJson.sqlite, true);

    // 2. Invalid contact payload rejected with 400
    const badContactRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', email: 'invalid', message: '' }),
    });
    assert.equal(badContactRes.status, 400);

    // 3. Valid contact payload persisted in SQLite
    const marker = `QA-Check-${Date.now()}`;
    const goodContactRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'QA Tester',
        email: 'qa@example.com',
        opportunityType: 'QA & Automation Engineer',
        message: marker,
      }),
    });
    assert.equal(goodContactRes.status, 201);
    const goodJson = await goodContactRes.json();
    assert.equal(goodJson.ok, true);
    assert.ok(goodJson.id > 0);

    // 4. Inquiries endpoint rejects missing/wrong token
    const unauthRes = await fetch(`${baseUrl}/api/inquiries`);
    assert.equal(unauthRes.status, 401);

    // 5. Inquiries endpoint returns persisted inquiry with valid token
    const authRes = await fetch(`${baseUrl}/api/inquiries`, {
      headers: { 'x-admin-token': adminToken },
    });
    assert.equal(authRes.status, 200);
    const authJson = await authRes.json();
    assert.ok(
      authJson.inquiries.some((row) => row.message === marker),
      'Saved contact inquiry should be present in SQLite'
    );

    // 6. Ask endpoint fallback works cleanly
    const askRes = await fetch(`${baseUrl}/api/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: 'Tell me about Smart Wipe' }),
    });
    assert.equal(askRes.status, 200);
    const askJson = await askRes.json();
    assert.equal(askJson.source, 'fallback');

    // 7. Analytics event logging
    const evRes = await fetch(`${baseUrl}/api/analytics/event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventName: 'qa_suite_run', meta: 'automated' }),
    });
    assert.equal(evRes.status, 202);

    // 8. 1:1 Meeting scheduling + double-booking conflict prevention
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    const meetSlot = '15:00';
    const slotsBefore = await fetch(`${baseUrl}/api/meetings/slots?date=${tomorrow}`);
    assert.equal(slotsBefore.status, 200);

    const bookRes = await fetch(`${baseUrl}/api/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Recruiter QA',
        email: 'recruiter@example.com',
        topic: 'Software Engineer',
        meetingType: '30-min Technical / Role Fit',
        meetingDate: tomorrow,
        meetingSlot: meetSlot,
        visitorTimezone: 'Asia/Kolkata',
        notes: 'API QA meeting check',
      }),
    });
    assert.equal(bookRes.status, 201);
    const bookJson = await bookRes.json();
    assert.equal(bookJson.ok, true);
    assert.equal(bookJson.booking.meetingSlot, meetSlot);

    // Double booking same slot must fail with 409 Conflict
    const dupRes = await fetch(`${baseUrl}/api/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Second Visitor',
        email: 'second@example.com',
        topic: 'Sync',
        meetingType: '15-min Intro Call',
        meetingDate: tomorrow,
        meetingSlot: meetSlot,
      }),
    });
    assert.equal(dupRes.status, 409);

    const slotsAfter = await fetch(`${baseUrl}/api/meetings/slots?date=${tomorrow}`);
    const slotsAfterJson = await slotsAfter.json();
    assert.ok(slotsAfterJson.bookedSlots.includes(meetSlot));
  } finally {
    serverProc.kill();
    setTimeout(() => fs.rmSync(tempDbPath, { force: true }), 100);
  }
});

// Minimal Cloudflare D1 adapter backed by in-memory SQLite for Worker contract verification
function createMockD1(sqliteDb) {
  return {
    prepare(sql) {
      const stmt = sqliteDb.prepare(sql);
      let boundArgs = [];
      const boundApi = {
        bind(...args) {
          boundArgs = args;
          return boundApi;
        },
        async run() {
          const res = stmt.run(...boundArgs);
          return {
            success: true,
            meta: { last_row_id: Number(res.lastInsertRowid || 0) },
          };
        },
        async all() {
          return {
            success: true,
            results: stmt.all(...boundArgs),
          };
        },
      };
      return boundApi;
    },
  };
}

test('Cloudflare Worker + D1 API handles CORS, contact persistence, auth guard, ask fallback, and analytics', async () => {
  const sqliteDb = new DatabaseSync(':memory:');
  const schemaSql = fs.readFileSync(path.join(rootDir, 'worker', 'schema.sql'), 'utf8');
  sqliteDb.exec(schemaSql);

  const env = {
    DB: createMockD1(sqliteDb),
    ADMIN_TOKEN: 'cf_qa_secret',
    ALLOWED_ORIGIN: 'https://akshaykrishna012.github.io,http://localhost:5173',
    GEMINI_API_KEY: '',
  };

  const invoke = (pathname, { method = 'GET', headers = {}, body } = {}) =>
    workerHandler.fetch(
      new Request(`https://akshay-portfolio-api.workers.dev${pathname}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      }),
      env
    );

  // 1. CORS preflight
  const preflight = await invoke('/api/contact', {
    method: 'OPTIONS',
    headers: { Origin: 'https://akshaykrishna012.github.io' },
  });
  assert.equal(preflight.status, 204);
  assert.equal(
    preflight.headers.get('Access-Control-Allow-Origin'),
    'https://akshaykrishna012.github.io'
  );

  // 2. Worker health check
  const healthRes = await invoke('/api/health');
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.runtime, 'cloudflare-workers');
  assert.equal(healthJson.d1Configured, true);

  // 3. Reject invalid payload cleanly
  const badRes = await invoke('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: { name: '', email: 'not-an-email', message: '' },
  });
  assert.equal(badRes.status, 400);

  // 4. Persist valid inquiry in D1 & verify auth-protected readback
  const marker = `CF-D1-Check-${Date.now()}`;
  const saveRes = await invoke('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: {
      name: 'Cloudflare QA',
      email: 'cf@example.com',
      opportunityType: 'Full-Stack Developer',
      message: marker,
    },
  });
  assert.equal(saveRes.status, 201);
  const saveJson = await saveRes.json();
  assert.equal(saveJson.ok, true);
  assert.ok(saveJson.id > 0);

  const unauthRes = await invoke('/api/inquiries');
  assert.equal(unauthRes.status, 401);

  // 5. Log analytics event & verify readback with admin token
  const evRes = await invoke('/api/analytics/event', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: { eventName: 'worker_qa', meta: 'd1' },
  });
  assert.equal(evRes.status, 202);

  const authRes = await invoke('/api/inquiries', {
    headers: { 'x-admin-token': 'cf_qa_secret' },
  });
  assert.equal(authRes.status, 200);
  const authJson = await authRes.json();
  assert.ok(authJson.inquiries.some((row) => row.message === marker));
  assert.ok(authJson.stats.some((s) => s.event_name === 'worker_qa' && s.count === 1));

  // 6. Ask endpoint fallback without API key
  const askRes = await invoke('/api/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: { question: 'What is SETORA?' },
  });
  assert.equal(askRes.status, 200);
  const askJson = await askRes.json();
  assert.equal(askJson.source, 'fallback');

  // 7. 1:1 Meeting booking + conflict check + admin list readback
  const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
  const meetRes = await invoke('/api/meetings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: {
      name: 'Cloudflare Visitor',
      email: 'visitor@example.com',
      topic: 'AI Engineering',
      meetingType: '15-min Intro Call',
      meetingDate: tomorrow,
      meetingSlot: '11:30',
      visitorTimezone: 'UTC',
    },
  });
  assert.equal(meetRes.status, 201);

  const conflictRes = await invoke('/api/meetings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: {
      name: 'Other Visitor',
      email: 'other@example.com',
      topic: 'Chat',
      meetingType: '15-min Intro Call',
      meetingDate: tomorrow,
      meetingSlot: '11:30',
    },
  });
  assert.equal(conflictRes.status, 409);

  const slotsRes = await invoke(`/api/meetings/slots?date=${tomorrow}`);
  const slotsJson = await slotsRes.json();
  assert.ok(slotsJson.bookedSlots.includes('11:30'));

  const adminCheck = await invoke('/api/inquiries', {
    headers: { 'x-admin-token': 'cf_qa_secret' },
  });
  const adminJson = await adminCheck.json();
  assert.ok(adminJson.meetings.some((m) => m.email === 'visitor@example.com'));
});
