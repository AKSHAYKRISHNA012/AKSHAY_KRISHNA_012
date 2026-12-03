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

  CREATE TABLE IF NOT EXISTS meetings (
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

const bookedSlotsByDateStmt = db.prepare(`
  SELECT meeting_slot
  FROM meetings
  WHERE meeting_date = ? AND status != 'cancelled'
`);

const insertMeetingStmt = db.prepare(`
  INSERT INTO meetings (name, email, topic, meeting_type, meeting_date, meeting_slot, visitor_timezone, notes)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

const listMeetingsStmt = db.prepare(`
  SELECT id, name, email, topic, meeting_type, meeting_date, meeting_slot, visitor_timezone, notes, status, created_at
  FROM meetings
  ORDER BY meeting_date ASC, meeting_slot ASC
  LIMIT ?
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

export function getBookedMeetingSlots(meetingDate) {
  return bookedSlotsByDateStmt.all(meetingDate).map((row) => row.meeting_slot);
}

export function saveMeeting({
  name,
  email,
  topic,
  meetingType,
  meetingDate,
  meetingSlot,
  visitorTimezone,
  notes,
}) {
  const result = insertMeetingStmt.run(
    name,
    email,
    topic,
    meetingType,
    meetingDate,
    meetingSlot,
    visitorTimezone,
    notes
  );
  return {
    id: Number(result.lastInsertRowid),
    name,
    email,
    topic,
    meetingType,
    meetingDate,
    meetingSlot,
    timezone: 'Asia/Kolkata',
    visitorTimezone,
    createdAt: new Date().toISOString(),
  };
}

export function getMeetings(limit = 50) {
  return listMeetingsStmt.all(limit);
}

export function trackEvent(eventName, meta = '') {
  insertEventStmt.run(eventName, meta);
}

export function getEventStats() {
  return countStatsStmt.all();
}
