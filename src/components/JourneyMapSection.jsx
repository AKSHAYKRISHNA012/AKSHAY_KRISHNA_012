import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Volume2,
  Play,
  Pause,
  SkipForward,
  Sparkles,
  Camera,
  Navigation,
  Radio,
} from 'lucide-react';
import { JOURNEY_STOPS, GALLERY_PHOTOS } from '../data/portfolioData';

// Clean geometric silhouette of India highlighting the Kerala -> New Delhi corridor
const INDIA_OUTLINE_PATH =
  'M184 36 L220 48 L236 74 L224 102 L252 128 L286 154 L334 176 L372 170 L398 152 L426 172 L404 214 L374 226 L354 206 L332 232 L322 268 L286 306 L252 346 L218 394 L196 446 L176 482 L152 456 L138 408 L124 342 L106 278 L72 246 L68 208 L104 186 L124 148 L152 104 L164 62 Z';

const CORRIDOR_ROUTE_PATH =
  'M158 446 L186 468 L172 424 L132 428 L146 392 Q132 276 192 128';

function formatClock(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function JourneyMapSection({ onOpenPhoto }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoTour, setAutoTour] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [usingSpeechFallback, setUsingSpeechFallback] = useState(false);

  const audioRef = useRef(null);
  const autoTourRef = useRef(false);
  const activeIdxRef = useRef(0);
  autoTourRef.current = autoTour;
  activeIdxRef.current = activeIdx;

  const activeStop = JOURNEY_STOPS[activeIdx];
  const linkedPhoto = GALLERY_PHOTOS.find((p) => p.id === activeStop.photoId);

  const stopSpeechFallback = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setUsingSpeechFallback(false);
  };

  const advanceNextStopOrFinish = () => {
    setIsPlaying(false);
    if (!autoTourRef.current) return;
    if (activeIdxRef.current < JOURNEY_STOPS.length - 1) {
      setActiveIdx((prev) => prev + 1);
    } else {
      setAutoTour(false);
    }
  };

  const speakWithBrowserFallback = (stop) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setIsPlaying(false);
      setAutoTour(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(stop.transcript);
    utter.rate = 1.02;
    utter.pitch = 1.0;
    utter.onend = () => {
      setUsingSpeechFallback(false);
      advanceNextStopOrFinish();
    };
    utter.onerror = () => {
      setUsingSpeechFallback(false);
      setIsPlaying(false);
      setAutoTour(false);
    };
    setUsingSpeechFallback(true);
    setIsPlaying(true);
    window.speechSynthesis.speak(utter);
  };

  // Load new WAV track when activeIdx changes
  useEffect(() => {
    stopSpeechFallback();
    setCurrentTime(0);
    setDuration(0);

    const audio = audioRef.current;
    if (!audio) return undefined;

    audio.pause();
    audio.src = activeStop.audioSrc;
    audio.load();

    if (autoTour) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => speakWithBrowserFallback(activeStop));
    } else {
      setIsPlaying(false);
    }

    return () => {
      audio.pause();
      stopSpeechFallback();
    };
  }, [activeIdx]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      audioRef.current?.pause();
      stopSpeechFallback();
      setIsPlaying(false);
      setAutoTour(false);
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      speakWithBrowserFallback(activeStop);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      speakWithBrowserFallback(activeStop);
    }
  };

  const handleStartAutoTour = async () => {
    if (autoTour && isPlaying) {
      audioRef.current?.pause();
      stopSpeechFallback();
      setIsPlaying(false);
      setAutoTour(false);
      return;
    }

    setAutoTour(true);
    if (activeIdx !== 0) {
      setActiveIdx(0);
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      speakWithBrowserFallback(activeStop);
      return;
    }
    try {
      audio.currentTime = 0;
      await audio.play();
      setIsPlaying(true);
    } catch {
      speakWithBrowserFallback(activeStop);
    }
  };

  const handleSelectStop = (idx, shouldPlay = false) => {
    if (idx === activeIdx && shouldPlay) {
      handleTogglePlay();
      return;
    }
    setAutoTour(shouldPlay);
    setActiveIdx(idx);
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      id="journey-map"
      className="relative py-20 sm:py-24 scroll-mt-16 border-t border-white/[0.06]"
    >
      <audio
        ref={audioRef}
        preload="none"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
        onEnded={() => advanceNextStopOrFinish()}
        onError={() => {
          if (isPlaying) speakWithBrowserFallback(activeStop);
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">
              <Navigation className="w-3.5 h-3.5" />
              <span>Interactive Geo-Story • Kerala → New Delhi</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
              Impact Map With AI Voice Guide
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Click any pin along the 2,800+ km route from Thiruvananthapuram campuses to Bharat
              Mandapam, or start the guided tour narrated by{' '}
              <span className="text-cyan-300 font-medium">Gemini 3.8 TTS</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={handleStartAutoTour}
            className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer shrink-0 ${
              autoTour && isPlaying
                ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/25'
                : 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-500/20'
            }`}
          >
            {autoTour && isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pause Guided Voice Tour</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Play AI Voice Tour (1 → 6)</span>
              </>
            )}
          </button>
        </motion.div>

        {/* Quick Stop Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {JOURNEY_STOPS.map((stop, idx) => {
            const active = idx === activeIdx;
            const isAmber = stop.accent === 'amber';
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleSelectStop(idx, false)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                  active
                    ? isAmber
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-semibold shadow-sm shadow-amber-500/25'
                      : 'bg-cyan-400 text-slate-950 border-cyan-300 font-semibold shadow-sm shadow-cyan-500/25'
                    : 'bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <span>{stop.step}</span>
                <span>{stop.city.split(',')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Main Interactive Map + AI Voice Story Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left: Stylized Interactive SVG Map */}
          <div className="lg:col-span-5 glass-card rounded-2xl p-4 sm:p-5 border border-white/10 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
              <span className="inline-flex items-center gap-1.5 text-cyan-300">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>CORRIDOR: 8.52°N → 28.61°N</span>
              </span>
              <span>INDIA ROUTE MAP</span>
            </div>

            <div className="relative w-full aspect-[460/510] max-h-[460px] mx-auto">
              <svg
                viewBox="0 0 460 520"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive Journey Map from Kerala to New Delhi"
              >
                <defs>
                  <linearGradient id="routeGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                  <radialGradient id="mapGlow" cx="50%" cy="55%" r="50%">
                    <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="220" cy="285" r="200" fill="url(#mapGlow)" />

                {/* Latitude / Longitude subtle engineering grid */}
                {[120, 220, 320, 420].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="20"
                    y1={y}
                    x2="440"
                    y2={y}
                    stroke="rgba(148,163,184,0.08)"
                    strokeDasharray="3 5"
                  />
                ))}

                {/* Geometric India silhouette */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="rgba(15, 23, 42, 0.72)"
                  stroke="rgba(56, 189, 248, 0.25)"
                  strokeWidth="1.5"
                />

                {/* Southern Kerala cluster highlight circle */}
                <circle
                  cx="160"
                  cy="432"
                  r="48"
                  fill="rgba(34, 211, 238, 0.06)"
                  stroke="rgba(34, 211, 238, 0.28)"
                  strokeDasharray="3 4"
                />

                {/* Animated route line from Kerala pins -> Bharat Mandapam */}
                <motion.path
                  d={CORRIDOR_ROUTE_PATH}
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="2.4"
                  strokeDasharray="6 4"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: 'easeInOut' }}
                />

                {/* Map Pins + Labels */}
                {JOURNEY_STOPS.map((stop, idx) => {
                  const active = idx === activeIdx;
                  const fill = stop.accent === 'amber' ? '#fbbf24' : '#22d3ee';
                  const { x, y } = stop.mapPoint;
                  const { x: lx, y: ly } = stop.calloutPos;

                  return (
                    <g
                      key={stop.id}
                      onClick={() => handleSelectStop(idx, true)}
                      className="cursor-pointer group"
                    >
                      <line
                        x1={x}
                        y1={y}
                        x2={lx}
                        y2={ly}
                        stroke={active ? fill : 'rgba(148,163,184,0.35)'}
                        strokeWidth={active ? 1.5 : 1}
                      />

                      {active && (
                        <circle
                          cx={x}
                          cy={y}
                          r="14"
                          fill={fill}
                          fillOpacity="0.22"
                          className="animate-ping"
                        />
                      )}

                      <circle
                        cx={x}
                        cy={y}
                        r={active ? 8 : 5.5}
                        fill={active ? fill : '#0f172a'}
                        stroke={fill}
                        strokeWidth="2"
                      />

                      <text
                        x={lx}
                        y={ly - 4}
                        textAnchor={lx < x ? 'end' : 'start'}
                        fill={active ? '#ffffff' : '#94a3b8'}
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight={active ? '700' : '500'}
                      >
                        {stop.step} • {stop.city.split(',')[0].split(' (')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="text-[11px] font-mono text-slate-400 text-center mt-2">
              Tap any pin to jump &amp; hear AI voice narration
            </p>
          </div>

          {/* Right: Active Stop Story Card + Live AI Voice Studio Player */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-7 border border-white/10 flex flex-col justify-between space-y-5">
            <div>
              {/* Stop Badge + Photo Preview */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    Stop {activeStop.step} of 06 • {activeStop.city}
                  </span>
                </span>
                <span className="font-mono text-xs text-amber-300">{activeStop.period}</span>
              </div>

              {linkedPhoto && (
                <button
                  type="button"
                  onClick={() => onOpenPhoto(linkedPhoto.id)}
                  className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden border border-white/10 hover:border-cyan-400/50 transition-all group mb-5 cursor-pointer block text-left"
                >
                  <img
                    src={linkedPhoto.src}
                    alt={linkedPhoto.title}
                    className={`w-full h-full object-cover ${
                      linkedPhoto.objectPosition || 'object-center'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060911]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
                        {activeStop.venue}
                      </p>
                      <p className="text-sm font-semibold text-white line-clamp-1">
                        {linkedPhoto.title}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/60 border border-white/15 text-[11px] font-mono text-cyan-200 shrink-0">
                      <Camera className="w-3 h-3" />
                      <span>Expand</span>
                    </span>
                  </div>
                </button>
              )}

              <h3 className="font-display text-2xl font-bold text-white mb-1.5">
                {activeStop.title}
              </h3>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300 mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{activeStop.metric}</span>
              </p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeStop.transcript}
              </p>
            </div>

            {/* Gemini 3.8 TTS Audio Player Bar */}
            <div className="rounded-xl bg-[#070B14] border border-cyan-500/25 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause narration' : 'Play narration'}
                    className="w-11 h-11 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 text-slate-950 flex items-center justify-center shadow-md shadow-cyan-500/25 transition-all cursor-pointer shrink-0"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>

                  <div>
                    <p className="font-mono text-xs text-white font-semibold flex items-center gap-2">
                      <span>AI Voice Narrator • Gemini 3.8 TTS</span>
                      {usingSpeechFallback && (
                        <span className="text-[10px] text-amber-300">(Browser Speech)</span>
                      )}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {isPlaying ? 'Narrating live...' : 'Ready to play'} •{' '}
                      {formatClock(currentTime)} / {duration > 0 ? formatClock(duration) : 'Studio WAV'}
                    </p>
                  </div>
                </div>

                {/* Live Animated Waveform Bars */}
                <div className="flex items-center gap-2">
                  <div className="flex items-end gap-1 h-6" aria-hidden="true">
                    {[12, 20, 14, 24, 16, 22, 10, 18].map((h, i) => (
                      <span
                        key={i}
                        style={{
                          height: isPlaying ? `${h}px` : '6px',
                          transitionDelay: `${i * 45}ms`,
                        }}
                        className={`w-1 rounded-full transition-all duration-300 ${
                          isPlaying
                            ? i % 2 === 0
                              ? 'bg-cyan-400 animate-pulse'
                              : 'bg-amber-400 animate-pulse'
                            : 'bg-slate-600'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleSelectStop((activeIdx + 1) % JOURNEY_STOPS.length, isPlaying)
                    }
                    title="Next Journey Stop"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-slate-200 cursor-pointer"
                  >
                    <span>Next</span>
                    <SkipForward className="w-3.5 h-3.5 text-cyan-300" />
                  </button>
                </div>
              </div>

              {/* Scrubber */}
              <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  style={{ width: `${isPlaying && progressPct === 0 ? 35 : progressPct}%` }}
                  className="h-full bg-gradient-to-r from-cyan-400 to-amber-400 transition-all duration-200"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
