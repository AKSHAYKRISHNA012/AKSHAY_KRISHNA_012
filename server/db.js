import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = process.env.PORTFOLIO_DB_PATH || path.join(dataDir, 'portfolio.db');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });
const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    opportunity_type TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_name TEXT NOT NULL,
    meta TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const insertInquiryStmt = db.prepare(`
  INSERT INTO inquiries (name, email, opportunity_type, message)
  VALUES (?, ?, ?, ?)
`);

const listInquiriesStmt = db.prepare(`
  SELECT id, name, email, opportunity_type, message, created_at
  FROM inquiries
  ORDER BY id DESC
  LIMIT ?
`);

const insertEventStmt = db.prepare(`
  INSERT INTO events (event_name, meta)
  VALUES (?, ?)
`);

const countStatsStmt = db.prepare(`
  SELECT event_name, COUNT(*) as count
  FROM events
  GROUP BY event_name
`);

export function saveInquiry({ name, email, opportunityType, message }) {
  const result = insertInquiryStmt.run(name, email, opportunityType, message);
  return {
    id: Number(result.lastInsertRowid),
    createdAt: new Date().toISOString(),
  };
}

export function getInquiries(limit = 50) {
  return listInquiriesStmt.all(limit);
}

export function trackEvent(eventName, meta = '') {
  insertEventStmt.run(eventName, meta);
}

export function getEventStats() {
  return countStatsStmt.all();
}
