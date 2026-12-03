import { useState } from 'react';
import {
  Terminal,
  Cpu,
  ShieldCheck,
  Sparkles,
  GitCommitHorizontal,
  Layers,
  ExternalLink,
  FileDown,
  Github,
  Orbit,
  Calendar,
} from 'lucide-react';
import {
  PROFILE,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
  CERTIFICATIONS,
} from '../data/portfolioData';
import SmartWipeSimulator from './SmartWipeSimulator';
import SeoGeoSimulator from './SeoGeoSimulator';
import CapabilityRadar from './CapabilityRadar';
import ContactSection from './ContactSection';
import BackendStatusPill from './BackendStatusPill';

const TECH_TABS = [
  { id: 'overview', label: '01_overview.tsx' },
  { id: 'labs', label: '02_interactive_labs.wasm' },
  { id: 'architecture', label: '03_systems_&_builds.json' },
  { id: 'stack', label: '04_radar_&_stack.yml' },
];

export default function TechView({
  onOpenTerminal,
  onOpenOrbit,
  onSelectProject,
  onDownloadResume,
  onOpenResumePreview,
  onOpenQrCard,
  copied,
  onCopyEmail,
  onCopyBrief,
  onChangeViewMode,
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [focusedCategory, setFocusedCategory] = useState('all');

  return (
    <div id="hero" className="min-h-screen bg-[#05080F] text-slate-100 pt-20 pb-16 font-mono">
      {/* Top IDE Workspace Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="rounded-xl bg-[#09111E] border border-cyan-500/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              IDE://AKSHAY.DEV
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-cyan-300">branch: main</span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span className="hidden md:inline text-amber-300">
              QA: 90% cov
            </span>
            <BackendStatusPill compact />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {PROFILE.calendlyUrl && (
              <a
                href={PROFILE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book 1:1</span>
              </a>
            )}
            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-300 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Open CLI (Ctrl+`)</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('creative')}
              className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 cursor-pointer"
            >
              Creative
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('standard')}
              className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 cursor-pointer"
            >
              Standard
            </button>
          </div>
        </div>
      </div>

      {/* Main IDE Window */}
      <div id="origin" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="rounded-2xl bg-[#070D18] border border-cyan-500/25 overflow-hidden shadow-2xl">
          {/* File Tabs Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0A1220] border-b border-cyan-500/20">
            <div className="flex flex-wrap gap-1.5">
              {TECH_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-cyan-400/15 border border-cyan-400/45 text-cyan-200 font-semibold'
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/[0.05] hover:bg-white/[0.1] text-slate-200"
              >
                <Github className="w-3.5 h-3.5 text-cyan-400" />
                <span>@AKSHAYKRISHNA012</span>
              </a>
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumePdfFilename}
                onClick={() => onDownloadResume()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-400 text-slate-950 font-semibold"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-5 sm:p-7 space-y-8">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* System Spec Hero */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-xs text-emerald-400">
                      $ whoami --verbose
                    </p>
                    <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                      Akshay Krishna A <span className="text-cyan-400">// SWE · AI · CEO</span>
                    </h1>
                    <p className="text-sm text-slate-300 leading-relaxed font-sans">
                      {PROFILE.subheadline}
                    </p>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setActiveTab('labs')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>Launch Live Labs</span>
                      </button>
                      <button
                        type="button"
                        onClick={onOpenOrbit}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-cyan-400/30 text-cyan-200 text-xs cursor-pointer"
                      >
                        <Orbit className="w-4 h-4" />
                        <span>Inspect Orbit Log</span>
                      </button>
                    </div>
                  </div>

                  {/* JSON System Spec */}
                  <div className="lg:col-span-5 rounded-xl bg-[#04070D] border border-cyan-500/20 p-4 text-xs text-slate-300 overflow-x-auto">
                    <pre className="leading-relaxed">
{`{
  "name": "Akshay Krishna A",
  "degree": "B.Tech CSE (2025)",
  "venture": "SETORA Pvt Ltd (Founder & CEO)",
  "internships": ["Kompetenzen", "Trinity"],
  "qa_coverage": "90% (-60% manual effort)",
  "leadership": "IEEEXtreme Kerala Co-Lead (80+)",
  "certs": ["Stanford Cryptography I", "Cisco"],
  "status": "AVAILABLE_IMMEDIATELY"
}`}
                    </pre>
                  </div>
                </div>

                {/* Git Commit Style Experience Log */}
                <div>
                  <div className="flex items-center gap-2 text-xs text-amber-300 mb-4">
                    <GitCommitHorizontal className="w-4 h-4" />
                    <span>git log --oneline --experience</span>
                  </div>
                  <div className="space-y-3">
                    {EXPERIENCES.map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="rounded-xl bg-[#050913] border border-white/10 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs text-emerald-400">
                            {idx === 0 ? 'HEAD -> ' : ''}commit 0{3 - idx}f{idx}a • {exp.period}
                          </span>
                          <span className="text-[11px] text-cyan-300">{exp.company}</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-white mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-xs text-slate-300 font-sans mb-2">{exp.tagline}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20 text-cyan-200"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'labs' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 text-xs text-cyan-300">
                    <Cpu className="w-4 h-4" />
                    <span>LIVE_SANDBOXES // Run directly in browser</span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Interactive prototypes from Smart Wipe &amp; SEO Intelligence
                  </span>
                </div>
                <SmartWipeSimulator />
                <SeoGeoSimulator />
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-xs text-cyan-300">
                  <Layers className="w-4 h-4" />
                  <span>SYSTEM_BUILDS // Click any module to inspect full architecture</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {PROJECTS.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      className="text-left rounded-xl bg-[#050913] hover:bg-[#091224] border border-white/10 hover:border-cyan-400/45 p-4 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <h3 className="text-sm font-bold text-white group-hover:text-cyan-300">
                          {proj.title}
                        </h3>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 shrink-0" />
                      </div>
                      <p className="text-[11px] text-amber-300 mb-2">{proj.badge}</p>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed mb-3">
                        {proj.story}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-cyan-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'stack' && (
              <div className="space-y-6">
                <CapabilityRadar
                  focusedCategory={focusedCategory}
                  onSelectCategory={setFocusedCategory}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {SKILL_CATEGORIES.map((cat) => {
                    const dim = focusedCategory !== 'all' && focusedCategory !== cat.id;
                    return (
                      <div
                        key={cat.id}
                        className={`rounded-xl bg-[#050913] border border-white/10 p-4 transition-opacity ${
                          dim ? 'opacity-40' : ''
                        }`}
                      >
                        <h3 className="text-xs font-bold text-cyan-300 uppercase mb-2.5">
                          {cat.title}
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.skills.map((s) => (
                            <span
                              key={s}
                              className="text-[11px] px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 text-slate-200"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="rounded-xl bg-[#050913] border border-white/10 p-4">
                  <p className="text-xs text-amber-300 uppercase mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Verified Certifications</span>
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {CERTIFICATIONS.map((c) => (
                      <div key={c.title}>
                        • <strong className="text-white">{c.title}</strong> — {c.issuer}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact & Role-Fit */}
      <div className="mt-8 font-sans">
        <ContactSection
          onDownloadResume={onDownloadResume}
          onOpenResumePreview={onOpenResumePreview}
          onOpenQrCard={onOpenQrCard}
          copied={copied}
          onCopyEmail={onCopyEmail}
          onCopyBrief={onCopyBrief}
        />
      </div>
    </div>
  );
}
