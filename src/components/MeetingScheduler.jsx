import { useState, useEffect, useMemo } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  Globe,
  AlertCircle,
  Video,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const SESSION_TYPES = [
  { id: '15-min Intro Call', label: '15-min Intro Call', minutes: 15 },
  { id: '30-min Technical / Role Fit', label: '30-min Technical / Role Fit', minutes: 30 },
  { id: '30-min Startup / SETORA Sync', label: '30-min Startup / SETORA Sync', minutes: 30 },
];

const SLOTS_IST = [
  { id: '10:00', label: '10:00 AM IST' },
  { id: '11:30', label: '11:30 AM IST' },
  { id: '15:00', label: '03:00 PM IST' },
  { id: '17:00', label: '05:00 PM IST' },
  { id: '19:30', label: '07:30 PM IST' },
];

function getUpcomingBookableDays(count = 10) {
  const days = [];
  const cursor = new Date();
  // Start from tomorrow so every listed IST slot is cleanly bookable ahead of time
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    if (cursor.getDay() !== 0) {
      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, '0');
      const dd = String(cursor.getDate()).padStart(2, '0');
      days.push({
        iso: `${yyyy}-${mm}-${dd}`,
        weekday: cursor.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: cursor.getDate(),
        month: cursor.toLocaleDateString('en-US', { month: 'short' }),
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function formatSlotInVisitorTz(dateIso, slotIst) {
  const dt = new Date(`${dateIso}T${slotIst}:00+05:30`);
  if (Number.isNaN(dt.getTime())) return '';
  return dt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function toIcsUtcStamp(dateObj) {
  return dateObj.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function downloadIcsInvite(booking, durationMinutes) {
  const start = new Date(`${booking.meetingDate}T${booking.meetingSlot}:00+05:30`);
  const end = new Date(start.getTime() + durationMinutes * 60000);
  const uid = `akshay-1on1-${booking.id || Date.now()}@akshaykrishna.me`;

  const description = [
    `1:1 Meeting with Akshay Krishna A`,
    `Session: ${booking.meetingType}`,
    `Topic: ${booking.topic}`,
    booking.notes ? `Notes: ${booking.notes}` : null,
    `Contact: ${PROFILE.email} | ${PROFILE.phone}`,
  ]
    .filter(Boolean)
    .join('\\n');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AKSHAY.DEV//1on1 Scheduler//EN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toIcsUtcStamp(new Date())}`,
    `DTSTART:${toIcsUtcStamp(start)}`,
    `DTEND:${toIcsUtcStamp(end)}`,
    `SUMMARY:1:1 with Akshay Krishna A — ${booking.topic}`,
    `DESCRIPTION:${description}`,
    `ORGANIZER;CN=Akshay Krishna A:mailto:${PROFILE.email}`,
    `LOCATION:Google Meet / Online (link sent via email)`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Akshay_1on1_${booking.meetingDate}_${booking.meetingSlot.replace(':', '')}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function getGoogleCalendarUrl(booking, durationMinutes) {
  const start = new Date(`${booking.meetingDate}T${booking.meetingSlot}:00+05:30`);
  const end = new Date(start.getTime() + durationMinutes * 60000);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `1:1 Meeting: Akshay Krishna A — ${booking.topic}`,
    dates: `${toIcsUtcStamp(start)}/${toIcsUtcStamp(end)}`,
    details: `Session: ${booking.meetingType}\nTopic: ${booking.topic}\nHosted by Akshay Krishna A (${PROFILE.email})`,
    location: 'Google Meet / Online',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function MeetingScheduler({ defaultTopic = '' }) {
  const upcomingDays = useMemo(() => getUpcomingBookableDays(8), []);
  const visitorTz = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata',
    []
  );

  const [selectedDate, setSelectedDate] = useState(() => upcomingDays[0]?.iso || '');
  const [selectedSlot, setSelectedSlot] = useState('11:30');
  const [meetingType, setMeetingType] = useState(SESSION_TYPES[1].id);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(defaultTopic || 'Full-Stack / AI Engineering Role');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [savedToCloud, setSavedToCloud] = useState(false);

  useEffect(() => {
    if (defaultTopic) {
      setTopic(defaultTopic);
    }
  }, [defaultTopic]);

  const fetchBookedSlots = (dateIso, signal) => {
    if (!dateIso || PROFILE.apiBaseUrl === null) {
      setBookedSlots([]);
      return Promise.resolve();
    }

    setLoadingSlots(true);
    return fetch(`${PROFILE.apiBaseUrl}/api/meetings/slots?date=${encodeURIComponent(dateIso)}`, {
      signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Slots fetch failed'))))
      .then((data) => {
        const reserved = Array.isArray(data.bookedSlots) ? data.bookedSlots : [];
        setBookedSlots(reserved);
        if (reserved.includes(selectedSlot)) {
          const firstFree = SLOTS_IST.find((s) => !reserved.includes(s.id));
          if (firstFree) setSelectedSlot(firstFree.id);
        }
      })
      .catch(() => {
        setBookedSlots([]);
      })
      .finally(() => {
        setLoadingSlots(false);
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchBookedSlots(selectedDate, controller.signal);
    return () => controller.abort();
  }, [selectedDate]);

  const selectedSessionObj =
    SESSION_TYPES.find((s) => s.id === meetingType) || SESSION_TYPES[1];

  const handleBook = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !selectedDate || !selectedSlot) return;

    setErrorMsg('');
    setSubmitting(true);

    const payload = {
      name: name.trim(),
      email: email.trim(),
      topic: topic.trim() || 'General Discussion',
      meetingType,
      meetingDate: selectedDate,
      meetingSlot: selectedSlot,
      visitorTimezone: visitorTz,
      notes: notes.trim(),
    };

    if (PROFILE.apiBaseUrl !== null) {
      try {
        const res = await fetch(`${PROFILE.apiBaseUrl}/api/meetings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (res.status === 409) {
          setErrorMsg(data.error || 'That slot was just booked. Please pick another time.');
          await fetchBookedSlots(selectedDate);
          setSubmitting(false);
          return;
        }

        if (res.ok && data.ok && data.booking) {
          setConfirmedBooking(data.booking);
          setSavedToCloud(true);
          setSubmitting(false);
          return;
        }

        setErrorMsg(data.error || 'Could not confirm booking. Try another slot or send via email.');
        setSubmitting(false);
        return;
      } catch {
        // Fall through cleanly if offline
      }
    }

    setConfirmedBooking({
      id: `LOCAL-${Date.now().toString().slice(-4)}`,
      ...payload,
      timezone: 'Asia/Kolkata',
    });
    setSavedToCloud(false);
    setSubmitting(false);
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setErrorMsg('');
    setNotes('');
    fetchBookedSlots(selectedDate);
  };

  if (confirmedBooking) {
    const gcalUrl = getGoogleCalendarUrl(confirmedBooking, selectedSessionObj.minutes);
    return (
      <div className="py-4 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 mb-3">
            {savedToCloud ? `Confirmed in Cloudflare D1 • #${confirmedBooking.id}` : 'Booking Summary Ready'}
          </span>
          <h3 className="font-display text-2xl font-bold text-white mb-2">
            You&apos;re Scheduled, {confirmedBooking.name}!
          </h3>
          <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
            {confirmedBooking.meetingType} on{' '}
            <span className="text-cyan-300 font-semibold">{confirmedBooking.meetingDate}</span> at{' '}
            <span className="text-amber-300 font-semibold">{confirmedBooking.meetingSlot} IST</span>{' '}
            <span className="text-slate-400">
              ({formatSlotInVisitorTz(confirmedBooking.meetingDate, confirmedBooking.meetingSlot)}{' '}
              {visitorTz})
            </span>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => downloadIcsInvite(confirmedBooking, selectedSessionObj.minutes)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download .ics Invite</span>
          </button>

          <a
            href={gcalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-200 font-semibold text-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Book Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleBook} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
          <Video className="w-5 h-5 text-cyan-400" />
          <span>Book a 1:1 Meeting</span>
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>Your TZ: {visitorTz}</span>
          </span>
          {PROFILE.calendlyUrl && (
            <a
              href={PROFILE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 font-mono text-[11px] text-cyan-200 transition-colors"
            >
              <span>Calendly</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>

      {/* Session Type */}
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
          1. Session Type
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SESSION_TYPES.map((st) => {
            const active = meetingType === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setMeetingType(st.id)}
                className={`px-3 py-2 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                {st.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Date Selector */}
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-cyan-400" />
          <span>2. Select Date</span>
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {upcomingDays.map((day) => {
            const active = selectedDate === day.iso;
            return (
              <button
                key={day.iso}
                type="button"
                onClick={() => setSelectedDate(day.iso)}
                className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-slate-950 border-cyan-300 font-semibold shadow-sm shadow-cyan-500/25'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/25'
                }`}
              >
                <span className="block font-mono text-[10px] uppercase opacity-80">
                  {day.weekday}
                </span>
                <span className="block text-sm font-bold leading-tight">{day.dayNum}</span>
                <span className="block font-mono text-[10px] opacity-80">{day.month}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slot Selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>3. Pick Time Slot (IST / Local)</span>
          </p>
          {loadingSlots && (
            <span className="font-mono text-[10px] text-cyan-300 flex items-center gap-1">
              <Loader2 className="w-3 h-3 animate-spin" />
              Checking D1...
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {SLOTS_IST.map((slot) => {
            const isBooked = bookedSlots.includes(slot.id);
            const isSelected = selectedSlot === slot.id && !isBooked;
            const localTime = formatSlotInVisitorTz(selectedDate, slot.id);
            return (
              <button
                key={slot.id}
                type="button"
                disabled={isBooked}
                onClick={() => setSelectedSlot(slot.id)}
                className={`p-2 rounded-xl border text-center transition-all ${
                  isBooked
                    ? 'bg-white/[0.02] border-white/5 text-slate-600 line-through cursor-not-allowed'
                    : isSelected
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-semibold cursor-pointer shadow-sm shadow-amber-500/25'
                    : 'bg-white/[0.03] border-white/10 text-slate-200 hover:border-white/30 cursor-pointer'
                }`}
              >
                <span className="block font-mono text-[11px]">{slot.label}</span>
                <span className="block text-[10px] opacity-75">
                  {isBooked ? 'Booked' : `Local: ${localTime}`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Visitor Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="book-name"
            className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
          >
            Your Name
          </label>
          <input
            id="book-name"
            type="text"
            required
            placeholder="Alex Rivera"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
          />
        </div>
        <div>
          <label
            htmlFor="book-email"
            className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
          >
            Email (for invite)
          </label>
          <input
            id="book-email"
            type="email"
            required
            placeholder="alex@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="book-topic"
            className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
          >
            Topic / Role
          </label>
          <input
            id="book-topic"
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white"
          />
        </div>
        <div>
          <label
            htmlFor="book-notes"
            className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5"
          >
            Agenda Notes (Optional)
          </label>
          <input
            id="book-notes"
            type="text"
            placeholder="Link, role, or project context..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
          />
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || !selectedSlot || bookedSlots.includes(selectedSlot)}
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 disabled:opacity-60 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Confirming Slot...</span>
          </>
        ) : (
          <>
            <Calendar className="w-4 h-4" />
            <span>Confirm 1:1 Meeting ({selectedDate} • {selectedSlot} IST)</span>
          </>
        )}
      </button>

      {PROFILE.calendlyUrl && (
        <p className="text-center text-xs text-slate-400">
          Prefer Calendly with Google/Outlook sync?{' '}
          <a
            href={PROFILE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-300 hover:underline font-medium"
          >
            Schedule directly on Calendly →
          </a>
        </p>
      )}
    </form>
  );
}
