import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Orbit,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Rocket,
  ArrowUpRight,
} from 'lucide-react';
import { ORBIT_MILESTONES, GALLERY_PHOTOS } from '../data/portfolioData';

const CX = 190;
const CY = 190;
const MAX_R = 148;

function getNodePos(milestone) {
  const rad = (milestone.angleDeg * Math.PI) / 180;
  const r = MAX_R * milestone.radiusRatio;
  return {
    x: CX + r * Math.cos(rad),
    y: CY + r * Math.sin(rad),
    r,
  };
}

export default function OrbitStoryModal({ isOpen, onClose, onOpenPhoto }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const active = ORBIT_MILESTONES[activeIndex] || ORBIT_MILESTONES[0];
  const photo = active.photoId
    ? GALLERY_PHOTOS.find((p) => p.id === active.photoId)
    : null;

  const nodePositions = useMemo(
    () => ORBIT_MILESTONES.map((m) => ({ ...m, pos: getNodePos(m) })),
    []
  );

  // Spiral trajectory polyline connecting 01 -> 09
  const trajectoryPath = useMemo(() => {
    return nodePositions
      .map((item, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${item.pos.x.toFixed(1)} ${item.pos.y.toFixed(1)}`
      )
      .join(' ');
  }, [nodePositions]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setAutoPlay(false);
        setActiveIndex((prev) => (prev + 1) % ORBIT_MILESTONES.length);
      } else if (e.key === 'ArrowLeft') {
        setAutoPlay(false);
        setActiveIndex(
          (prev) => (prev - 1 + ORBIT_MILESTONES.length) % ORBIT_MILESTONES.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  // Auto-Orbit tour timer
  useEffect(() => {
    if (!isOpen || !autoPlay) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= ORBIT_MILESTONES.length - 1) {
          setAutoPlay(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3600);
    return () => clearInterval(id);
  }, [isOpen, autoPlay]);

  const handleJumpConnect = () => {
    onClose();
    setTimeout(() => {
      document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="The Orbit Line — Interactive Journey Modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-cyan-400/25 p-5 sm:p-8 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-cyan-400/35 flex items-center justify-center text-cyan-300">
                  <Orbit className="w-5 h-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
                    The Orbit Line • 2019 → Next Journey
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    From School Roots to Escape Velocity
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                    autoPlay
                      ? 'bg-amber-400 text-slate-950 border-amber-300 font-semibold'
                      : 'bg-white/[0.06] hover:bg-white/[0.12] border-white/15 text-slate-200'
                  }`}
                >
                  {autoPlay ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Tour</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Auto-Orbit</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Close orbit story modal"
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Split: Orbital Diagram + Active Milestone Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Left SVG Orbit Map */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center rounded-2xl bg-slate-950/75 border border-white/10 p-4 relative overflow-hidden">
                <svg
                  viewBox="0 0 380 380"
                  className="w-full max-w-[350px] h-auto overflow-visible"
                  role="img"
                  aria-label="Interactive Orbital Trajectory of Akshay Krishna A"
                >
                  <defs>
                    <radialGradient id="orbitCore" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#0B0F19" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="trajGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#06B6D4" />
                      <stop offset="55%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#34D399" />
                    </linearGradient>
                  </defs>

                  <circle cx={CX} cy={CY} r={115} fill="url(#orbitCore)" />

                  {/* Concentric Orbit Rings */}
                  {nodePositions.map((item) => {
                    const isActive = item.id === active.id;
                    return (
                      <circle
                        key={`ring-${item.id}`}
                        cx={CX}
                        cy={CY}
                        r={item.pos.r}
                        fill="none"
                        stroke={
                          isActive
                            ? item.accent === 'amber'
                              ? 'rgba(245, 158, 11, 0.55)'
                              : 'rgba(6, 182, 212, 0.55)'
                            : 'rgba(148, 163, 184, 0.14)'
                        }
                        strokeWidth={isActive ? 1.5 : 1}
                        strokeDasharray={item.isEscape ? '5 4' : undefined}
                      />
                    );
                  })}

                  {/* Trajectory Spiral Line */}
                  <path
                    d={trajectoryPath}
                    fill="none"
                    stroke="url(#trajGrad)"
                    strokeWidth="2"
                    strokeOpacity="0.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Escape Velocity Vector out of Node 09 */}
                  {nodePositions[8] && (
                    <line
                      x1={nodePositions[8].pos.x}
                      y1={nodePositions[8].pos.y}
                      x2={nodePositions[8].pos.x - 36}
                      y2={nodePositions[8].pos.y - 26}
                      stroke="#34D399"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Center Core */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={24}
                    fill="#0B0F19"
                    stroke="#06B6D4"
                    strokeWidth="1.5"
                  />
                  <text
                    x={CX}
                    y={CY - 2}
                    textAnchor="middle"
                    className="fill-white font-display text-[11px] font-bold"
                  >
                    AKSHAY
                  </text>
                  <text
                    x={CX}
                    y={CY + 10}
                    textAnchor="middle"
                    className="fill-cyan-400 font-mono text-[7px]"
                  >
                    ORBIT LINE
                  </text>

                  {/* Clickable Orbital Nodes */}
                  {nodePositions.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    const isAmber = item.accent === 'amber';
                    const fillColor = item.isEscape
                      ? '#34D399'
                      : isAmber
                      ? '#F59E0B'
                      : '#06B6D4';

                    return (
                      <g
                        key={item.id}
                        className="cursor-pointer"
                        onClick={() => {
                          setAutoPlay(false);
                          setActiveIndex(idx);
                        }}
                      >
                        {isActive && (
                          <circle
                            cx={item.pos.x}
                            cy={item.pos.y}
                            r={18}
                            fill={fillColor}
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={item.pos.x}
                          cy={item.pos.y}
                          r={isActive ? 12 : 9}
                          fill={isActive ? fillColor : '#0F172A'}
                          stroke={fillColor}
                          strokeWidth="2"
                        />
                        <text
                          x={item.pos.x}
                          y={item.pos.y + 0.5}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className={`font-mono text-[8px] font-bold ${
                            isActive ? 'fill-slate-950' : 'fill-slate-200'
                          }`}
                        >
                          {item.orbitNumber}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <p className="font-mono text-[11px] text-slate-400 text-center mt-1">
                  Click any orbit node (01 → 09) or use ← / → arrow keys
                </p>
              </div>

              {/* Right Active Orbit Story Card */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          active.isEscape
                            ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                            : active.accent === 'amber'
                            ? 'bg-amber-500/15 border-amber-400/35 text-amber-300'
                            : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300'
                        }`}
                      >
                        Orbit {active.orbitNumber} • {active.phase}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {active.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                        {active.title}
                      </h3>
                      <p className="text-sm font-medium text-cyan-300 mt-1">
                        {active.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {active.story}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {active.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {photo && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenPhoto(photo.id);
                        }}
                        className="w-full relative h-36 rounded-xl overflow-hidden border border-white/15 group cursor-pointer text-left"
                      >
                        <img
                          src={photo.src}
                          alt={photo.title}
                          className={`w-full h-full object-cover ${
                            photo.objectPosition || 'object-center'
                          } group-hover:scale-105 transition-transform duration-500`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-85" />
                        <span className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs font-mono text-cyan-300">
                          <span className="truncate">{photo.title}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </span>
                      </button>
                    )}

                    {active.isEscape && (
                      <button
                        type="button"
                        onClick={handleJumpConnect}
                        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 transition-all cursor-pointer"
                      >
                        <Rocket className="w-4 h-4" />
                        <span>Launch the Next Journey Together →</span>
                      </button>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Step Selector & Prev/Next Controls */}
                <div className="space-y-3">
                  <div className="grid grid-cols-9 gap-1.5">
                    {ORBIT_MILESTONES.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setAutoPlay(false);
                          setActiveIndex(idx);
                        }}
                        className={`py-1.5 rounded-lg font-mono text-xs border transition-all cursor-pointer ${
                          idx === activeIndex
                            ? 'bg-cyan-400 text-slate-950 border-cyan-300 font-bold'
                            : idx < activeIndex
                            ? 'bg-cyan-500/15 border-cyan-400/30 text-cyan-200'
                            : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white'
                        }`}
                      >
                        {item.orbitNumber}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIndex(
                          (prev) =>
                            (prev - 1 + ORBIT_MILESTONES.length) % ORBIT_MILESTONES.length
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Prev Orbit</span>
                    </button>

                    <span className="font-mono text-xs text-slate-400">
                      {activeIndex + 1} of {ORBIT_MILESTONES.length}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        setAutoPlay(false);
                        setActiveIndex((prev) => (prev + 1) % ORBIT_MILESTONES.length);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-cyan-200 transition-colors cursor-pointer"
                    >
                      <span>Next Orbit</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
