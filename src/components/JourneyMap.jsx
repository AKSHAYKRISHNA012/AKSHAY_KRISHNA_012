import { useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/portfolioData';

const STOPS = [
  {
    id: 'lmcst',
    code: '01',
    place: 'LMCST, Kuttichal',
    years: '2021 – Present',
    role: 'B.Tech CSE • IEEE Chair • GDSC & µLearn Lead • Placement Coord.',
    summary:
      'Founded campus chapters (GDSC, µLearn Level 7), chaired IEEE SB, mentored innovators, and coordinated recruitment drives.',
    photoId: 'iedc-summit-26',
  },
  {
    id: 'technopark',
    code: '02',
    place: 'Technopark, Trivandrum',
    years: '2024 – 2026',
    role: 'Trinity • Kompetenzen • Acsia Finalist • UST • FAYA:80',
    summary:
      'Shipped production Python/React apps & Smart Wipe cloud security, pitched live at Acsia Hackathon, and earned UST stage recognition.',
    photoId: 'acsia-hackathon',
  },
  {
    id: 'mahendragiri',
    code: '03',
    place: 'ISRO IPRC, Mahendragiri',
    years: 'Aerospace & Space Week',
    role: 'ISRO Propulsion Immersion & Space Station Design Report',
    summary:
      'Authored "In Orbit: Space Station Design Challenge" for ISRO World Space Week and explored propulsion engineering at IPRC Mahendragiri.',
    photoId: 'isro-mahendragiri',
  },
  {
    id: 'rajbhavan',
    code: '04',
    place: 'Raj Bhavan & Huddle Global',
    years: '2022 – 2026',
    role: 'SETORA Pvt Ltd • KSUM Funded • Kerala Contingent Send-Off',
    summary:
      'Won KSUM IDEA FEST, pitched at Huddle Global, incorporated SETORA, and attended Kerala Raj Bhavan send-off with the Hon’ble Governor.',
    photoId: 'rajbhavan-group',
  },
  {
    id: 'delhi',
    code: '05',
    place: 'Bharat Mandapam, New Delhi',
    years: '2025',
    role: 'Viksit Bharat Young Leaders Dialogue 2025',
    summary:
      'Represented Kerala on "How to Become INDIA as Startup Capital of the World" in the presence of Hon’ble PM Shri Narendra Modi.',
    photoId: 'viksit-bharat-group',
  },
];

export default function JourneyMap({ onOpenPhoto }) {
  const [activeStopId, setActiveStopId] = useState(STOPS[0].id);
  const activeStop = STOPS.find((s) => s.id === activeStopId) || STOPS[0];
  const photo = GALLERY_PHOTOS.find((p) => p.id === activeStop.photoId);

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 mt-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
            Interactive Footprint • Kerala → New Delhi
          </span>
          <h3 className="font-display text-2xl font-bold text-white mt-1">
            Journey Route Explorer (2021 – 2026)
          </h3>
        </div>
        <p className="font-mono text-xs text-slate-400">
          Select any stop along the route
        </p>
      </div>

      {/* Connected Route Stops */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
        {STOPS.map((stop) => {
          const isActive = stop.id === activeStopId;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => setActiveStopId(stop.id)}
              className={`rounded-xl p-3 text-left border transition-all cursor-pointer ${
                isActive
                  ? 'bg-cyan-500/15 border-cyan-400/55 shadow-md shadow-cyan-500/10'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/25'
              }`}
            >
              <span className="font-mono text-[10px] text-amber-400 block mb-1">
                STOP {stop.code}
              </span>
              <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug">
                {stop.place}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Stop Spotlight */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-xl bg-white/[0.03] border border-white/10 p-4 sm:p-5">
        <div className="md:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300">
              <MapPin className="w-3.5 h-3.5" />
              {activeStop.place}
            </span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">
              {activeStop.years}
            </span>
          </div>
          <h4 className="font-display text-lg sm:text-xl font-bold text-white">
            {activeStop.role}
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {activeStop.summary}
          </p>
        </div>

        {photo && (
          <button
            type="button"
            onClick={() => onOpenPhoto(photo.id)}
            className="md:col-span-5 relative h-44 rounded-xl overflow-hidden border border-white/15 group cursor-pointer"
          >
            <img
              src={photo.src}
              alt={photo.title}
              className={`w-full h-full object-cover ${
                photo.objectPosition || 'object-center'
              } group-hover:scale-105 transition-transform duration-500`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-85" />
            <span className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-cyan-300">
              <span className="truncate">{photo.venue}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
