import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Users,
  Cpu,
  Globe,
  Lightbulb,
  Trophy,
  ChevronRight,
  CheckCircle2,
  Orbit,
} from 'lucide-react';
import { EDUCATION, LEADERSHIP_TIMELINE, ORBIT_MILESTONES } from '../data/portfolioData';
import JourneyMap from './JourneyMap';

const LEADERSHIP_ICONS = {
  placement: Users,
  ieee: Cpu,
  gdsc: Globe,
  iedc: Lightbulb,
  mulearn: Trophy,
};

export default function OriginSection({ onOpenPhoto, onOpenOrbit }) {
  const [selectedId, setSelectedId] = useState(LEADERSHIP_TIMELINE[0].id);

  return (
    <section
      id="origin"
      className="relative py-20 sm:py-28 scroll-mt-16 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-12"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">
            <span>Chapter 01</span>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">The Origin</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
            Where Engineering Met Leadership
          </h2>
          <blockquote className="text-base sm:text-lg text-slate-300 leading-relaxed border-l-2 border-cyan-400/70 pl-5 italic">
            &ldquo;Great software doesn&apos;t happen in isolation. My journey began at Lourdes
            Matha College of Science and Technology (LMCST), where I realized writing code is only
            half the equation—building communities and rallying builders is the other half.&rdquo;
          </blockquote>
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="glass-card rounded-2xl p-6 sm:p-8 mb-14 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-60 h-60 rounded-full bg-cyan-500/10 blur-3xl"
          />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-0.5 rounded-full">
                    Education
                  </span>
                  <span className="font-mono text-xs text-amber-400 bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 rounded-full">
                    {EDUCATION.cohort}
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base mt-1">
                  {EDUCATION.institution} •{' '}
                  <span className="text-slate-400">{EDUCATION.university}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-6 pt-5 border-t border-white/[0.08] grid sm:grid-cols-2 gap-3">
            {EDUCATION.highlights.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Interactive Orbit Line Story Launcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="glass-card rounded-2xl p-6 sm:p-7 mb-14 border border-cyan-400/30 relative overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
            <div className="flex items-start gap-3.5">
              <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-cyan-400/35 flex items-center justify-center text-cyan-300 shrink-0">
                <Orbit className="w-5 h-5" />
              </span>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                  Interactive Orbital Narrative
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  The Orbit Line: School → TVM to Kottayam → SETORA → Out of Comfort Zone
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenOrbit}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 text-slate-950 shadow-md shadow-cyan-500/20 transition-all shrink-0 self-start md:self-center cursor-pointer"
            >
              <Orbit className="w-4 h-4" />
              <span>Launch Orbit Modal</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ORBIT_MILESTONES.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                onClick={onOpenOrbit}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-[11px] font-mono text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer"
              >
                <span className={step.isEscape ? 'text-emerald-400' : 'text-amber-400'}>
                  {step.orbitNumber}
                </span>
                <span>{step.title.split('(')[0].split('→')[0].trim()}</span>
                {idx < ORBIT_MILESTONES.length - 1 && (
                  <span className="text-slate-600 pl-0.5">→</span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Interactive Campus Leadership Timeline */}
        <div id="leadership" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-amber-400">
                Interactive Campus Leadership Timeline
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                5 Roles That Shaped My Execution
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 font-mono">
              Select any milestone to inspect impact highlights
            </p>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-amber-400/50 before:to-slate-700/30">
            {LEADERSHIP_TIMELINE.map((item, idx) => {
              const Icon = LEADERSHIP_ICONS[item.id] || Users;
              const isSelected = selectedId === item.id;
              const isAmber = item.accent === 'amber';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="relative"
                >
                  {/* Timeline Node Dot */}
                  <button
                    type="button"
                    aria-label={`Select ${item.role}`}
                    onClick={() => setSelectedId(item.id)}
                    className={`absolute -left-6 sm:-left-8 top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      isSelected
                        ? isAmber
                          ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.55)] scale-110'
                          : 'bg-cyan-400 text-slate-950 border-cyan-300 shadow-[0_0_16px_rgba(6,182,212,0.55)] scale-110'
                        : 'bg-[#0B0F19] text-slate-400 border-slate-700 hover:border-cyan-400/60 hover:text-cyan-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>

                  {/* Timeline Card */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(item.id);
                      }
                    }}
                    className={`glass-card rounded-2xl p-5 sm:p-6 cursor-pointer transition-all duration-300 ${
                      isSelected
                        ? isAmber
                          ? 'border-amber-400/45 bg-amber-500/[0.04] shadow-lg shadow-amber-500/10'
                          : 'border-cyan-400/45 bg-cyan-500/[0.04] shadow-lg shadow-cyan-500/10'
                        : 'hover:border-white/20'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs text-slate-500">
                          0{idx + 1}
                        </span>
                        <h4 className="font-display text-lg sm:text-xl font-bold text-white">
                          {item.role}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-center">
                        <span
                          className={`font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                            isAmber
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                            isSelected ? 'rotate-90 text-cyan-300' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <p className="text-xs font-mono text-slate-400 mb-3">
                      {item.organization} • {item.period}
                    </p>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {item.summary}
                    </p>

                    {/* Expandable Impact Detail */}
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25 }}
                        className="mt-4 pt-4 border-t border-white/10 space-y-2"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          Key Execution & Impact
                        </p>
                        {item.impact.map((point) => (
                          <div
                            key={point}
                            className="flex items-start gap-2.5 text-sm text-slate-200"
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                                isAmber ? 'bg-amber-400' : 'bg-cyan-400'
                              }`}
                            />
                            <span>{point}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <JourneyMap onOpenPhoto={onOpenPhoto} />
        </div>
      </div>
    </section>
  );
}
