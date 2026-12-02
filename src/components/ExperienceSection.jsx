import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Briefcase,
  MapPin,
  Calendar,
  Rocket,
  Code,
  ChevronDown,
  ShieldCheck,
  Cpu,
  Network,
} from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import AnimatedCounter from './AnimatedCounter';

export default function ExperienceSection() {
  const [founderBriefOpen, setFounderBriefOpen] = useState(true);

  return (
    <section
      id="trenches"
      className="relative py-20 sm:py-28 scroll-mt-16 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">
            <span>Chapter 02</span>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">The Trenches</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
            Industry Experience &amp; Startup Founding
          </h2>
          <blockquote className="text-base sm:text-lg text-slate-300 leading-relaxed border-l-2 border-amber-400/70 pl-5 italic">
            &ldquo;Stepping out of the classroom meant shipping production code under real
            deadlines—and eventually co-founding a company to build smart campus technology from the
            ground up.&rdquo;
          </blockquote>
        </motion.div>

        {/* Scroll-Triggered Impact Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <div className="glass-card rounded-xl p-4">
            <p className="font-display text-2xl sm:text-3xl font-bold text-cyan-400">
              <AnimatedCounter target={80} suffix="+" />
            </p>
            <p className="text-xs text-slate-300 mt-1">
              IEEE Student Branches Co-Led (IEEEXtreme Kerala)
            </p>
          </div>
          <div className="glass-card rounded-xl p-4">
            <p className="font-display text-2xl sm:text-3xl font-bold text-amber-400">
              <AnimatedCounter target={60000} prefix="₹" />
            </p>
            <p className="text-xs text-slate-300 mt-1">
              KSUM Startup Funding Secured
            </p>
          </div>
          <div className="glass-card rounded-xl p-4">
            <p className="font-display text-2xl sm:text-3xl font-bold text-cyan-400">
              <AnimatedCounter target={90} suffix="%" />
            </p>
            <p className="text-xs text-slate-300 mt-1">
              Automated Test Coverage (Selenium / PyTest)
            </p>
          </div>
          <div className="glass-card rounded-xl p-4">
            <p className="font-display text-2xl sm:text-3xl font-bold text-amber-400">
              <AnimatedCounter target={60} suffix="%" />
            </p>
            <p className="text-xs text-slate-300 mt-1">
              Manual QA Effort Reduced via CI Suites
            </p>
          </div>
        </div>

        {/* Chronological Story Cards */}
        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => {
            const isFounder = exp.accent === 'amber';
            const Icon = isFounder ? Rocket : idx === 1 ? Code : Briefcase;

            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`glass-card-interactive rounded-2xl p-6 sm:p-8 relative overflow-hidden ${
                  isFounder ? 'border-amber-400/35' : ''
                }`}
              >
                {isFounder && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl"
                  />
                )}

                <div className="relative flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-5">
                  <div className="flex items-start gap-4">
                    <div
                      className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border ${
                        isFounder
                          ? 'bg-amber-500/15 border-amber-400/35 text-amber-300'
                          : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-1">
                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            isFounder
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300 mt-1">
                        <span className="inline-flex items-center gap-1.5 font-medium text-white">
                          <Building2 className="w-4 h-4 text-slate-400" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-slate-400">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start font-mono text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="relative text-sm sm:text-base font-medium text-slate-200 mb-4">
                  {exp.tagline}
                </p>

                <ul className="relative space-y-2.5 mb-6">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${
                          isFounder ? 'bg-amber-400' : 'bg-cyan-400'
                        }`}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* SETORA Founder Spotlight Drawer */}
                {isFounder && (
                  <div className="relative mb-6 rounded-xl bg-amber-500/[0.05] border border-amber-400/25 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setFounderBriefOpen((prev) => !prev)}
                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-amber-500/[0.05] transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-xs uppercase tracking-wider text-amber-300 font-semibold">
                        SETORA Founder Spotlight — Mission &amp; Scope
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-amber-300 transition-transform ${
                          founderBriefOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {founderBriefOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-4 pb-4 pt-1 grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-amber-400/15"
                        >
                          <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
                            <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[11px] mb-1">
                              <Cpu className="w-3.5 h-3.5" />
                              <span>Smart Campus Product</span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              Translating real campus bottlenecks observed as Placement Coordinator,
                              IEDC Lead &amp; Innovation Mentor into connected smart campus software.
                            </p>
                          </div>
                          <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
                            <div className="flex items-center gap-1.5 text-cyan-300 font-mono text-[11px] mb-1">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              <span>Incorporation &amp; Ops</span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              Drove Private Limited incorporation, statutory compliance, governance,
                              and technical architecture from zero to launch.
                            </p>
                          </div>
                          <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
                            <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[11px] mb-1">
                              <Network className="w-3.5 h-3.5" />
                              <span>Kerala Startup Network</span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              Positioned SETORA within Kerala&apos;s KSUM &amp; institutional
                              innovation ecosystem for pilots and partnerships.
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <div className="relative flex flex-wrap gap-2 pt-4 border-t border-white/[0.07]">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
