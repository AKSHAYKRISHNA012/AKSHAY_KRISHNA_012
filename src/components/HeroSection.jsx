import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Sparkles,
  Code2,
  Rocket,
  ShieldCheck,
  Award,
  Terminal,
  Compass,
  Share2,
  Orbit,
} from 'lucide-react';
import { PROFILE, PROOF_METRICS, RECRUITER_LENSES, GALLERY_PHOTOS } from '../data/portfolioData';

const METRIC_ICONS = [Code2, Rocket, ShieldCheck, Award];
const HERO_MINI_IDS = ['ai-impact-summit', 'permute-award-closeup', 'ust-recognition'];

export default function HeroSection({
  activeLens,
  onChangeLens,
  onOpenPhoto,
  onCopyPitch,
  onOpenOrbit,
  viewMode,
}) {
  const currentLens =
    RECRUITER_LENSES.find((l) => l.id === activeLens) || RECRUITER_LENSES[0];

  return (
    <section
      id="hero"
      className={`relative flex flex-col justify-center overflow-hidden ${
        viewMode === 'creative'
          ? 'min-h-screen pt-24 pb-16 sm:pt-28 sm:pb-20'
          : 'pt-12 pb-14 sm:pt-16 sm:pb-16'
      }`}
    >
      {/* Ambient radial lighting (Creative & Technology modes) */}
      {viewMode !== 'standard' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-cyan-500/12 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-0 w-[440px] h-[340px] rounded-full bg-amber-500/10 blur-[130px]"
          />
        </>
      )}

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Chapter Tag + Availability */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-3 mb-7"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-cyan-400/90 bg-cyan-500/10 border border-cyan-500/25 px-3 py-1 rounded-full">
            {viewMode === 'technology'
              ? 'SYS://CHAPTER_00 • INIT'
              : viewMode === 'standard'
              ? 'Executive Profile'
              : 'Chapter 00 • The Hook'}
          </span>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs sm:text-sm text-slate-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{PROFILE.eyebrow}</span>
          </div>
        </motion.div>

        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-white leading-[1.1] mb-6">
              Hi, I&apos;m{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-cyan-400 to-amber-300">
                Akshay Krishna A
              </span>
              . I build software that solves{' '}
              <span className="text-cyan-300">real problems</span>—and lead the teams that{' '}
              <span className="text-amber-400">ship it</span>.
            </h1>

            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-7">
              {PROFILE.subheadline}
            </p>

            {/* Recruiter Lens Switcher */}
            <div className="mb-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-cyan-400" />
                <span>View My Story As (Recruiter Lens):</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {RECRUITER_LENSES.map((lens) => {
                  const isActive = activeLens === lens.id;
                  const isAmber = lens.accent === 'amber';
                  return (
                    <button
                      key={lens.id}
                      type="button"
                      onClick={() => onChangeLens(lens.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                        isActive
                          ? isAmber
                            ? 'bg-amber-400 text-slate-950 border-amber-300 font-semibold shadow-sm shadow-amber-500/25'
                            : 'bg-cyan-400 text-slate-950 border-cyan-300 font-semibold shadow-sm shadow-cyan-500/25'
                          : 'bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {lens.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#origin"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 shadow-lg shadow-cyan-500/25 transition-all"
              >
                <span>Explore My Journey</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-cyan-400/40 transition-all"
              >
                <span>View GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <button
                type="button"
                onClick={onOpenOrbit}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-cyan-200 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/35 transition-all cursor-pointer"
              >
                <Orbit className="w-4 h-4 text-cyan-400" />
                <span>My Orbit Story</span>
              </button>

              <button
                type="button"
                onClick={onCopyPitch}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl font-mono text-xs text-amber-300 hover:text-amber-200 bg-amber-500/[0.07] hover:bg-amber-500/[0.15] border border-amber-400/25 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Copy 30s Pitch</span>
              </button>
            </div>
          </motion.div>

          {/* Right Editorial Founder / Engineer Portrait & Spotlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="lg:col-span-4"
          >
            <div className="glass-card rounded-2xl p-6 border border-white/12 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-cyan-500/15 blur-2xl"
              />
              <div className="relative flex items-center gap-4 mb-5">
                <button
                  type="button"
                  onClick={() => onOpenPhoto('huddle-solo')}
                  aria-label="View portrait of Akshay Krishna A"
                  className="relative w-18 h-18 rounded-2xl p-[2px] bg-gradient-to-br from-cyan-400 to-amber-400 shrink-0 shadow-lg shadow-cyan-500/20 group cursor-pointer"
                >
                  <img
                    src={`${import.meta.env.BASE_URL}photos/huddle-solo.jpg`}
                    alt="Akshay Krishna A at Huddle Global 2026"
                    className="w-full h-full rounded-[14px] object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </button>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                    Active Lens
                  </p>
                  <h2 className="font-display text-lg font-bold text-white">
                    {currentLens.label}
                  </h2>
                  <p className="text-xs text-slate-400">
                    Co-Founder @ SETORA • B.Tech CSE &apos;25
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {currentLens.pitch}
              </p>

              <div className="space-y-2 mb-4">
                <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  Priority Capabilities
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {currentLens.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mini Moments Strip */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    In the Field
                  </span>
                  <a
                    href="#gallery"
                    className="font-mono text-[10px] text-cyan-300 hover:underline"
                  >
                    32 Photos →
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {HERO_MINI_IDS.map((id) => {
                    const photo = GALLERY_PHOTOS.find((p) => p.id === id);
                    if (!photo) return null;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => onOpenPhoto(photo.id)}
                        className="relative h-14 rounded-lg overflow-hidden border border-white/10 hover:border-cyan-400/60 transition-all group cursor-pointer"
                      >
                        <img
                          src={photo.src}
                          alt={photo.title}
                          className={`w-full h-full object-cover ${
                            photo.objectPosition || 'object-center'
                          } group-hover:scale-110 transition-transform duration-300`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3.5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <Terminal className="w-3.5 h-3.5" />
                  Ready to Ship
                </span>
                <a href="#builds" className="text-cyan-300 hover:underline">
                  See Matching Builds →
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Proof Strip (4 Metrics) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {PROOF_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            const isAmber = metric.accent === 'amber';

            return (
              <div
                key={metric.label}
                className="glass-card-interactive rounded-2xl p-5 flex flex-col justify-between group"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className={`font-display text-2xl sm:text-3xl font-bold tracking-tight ${
                      isAmber ? 'text-amber-400' : 'text-cyan-400'
                    }`}
                  >
                    {metric.value}
                  </span>
                  <span
                    className={`p-2 rounded-lg border ${
                      isAmber
                        ? 'bg-amber-500/10 border-amber-500/25 text-amber-400'
                        : 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-white text-sm mb-1">{metric.label}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{metric.detail}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="hidden sm:flex items-center gap-2 mt-10 text-xs font-mono text-slate-500"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>SCROLL TO BEGIN CHAPTER 01 — WHERE ENGINEERING MET LEADERSHIP</span>
        </motion.div>
      </div>
    </section>
  );
}
