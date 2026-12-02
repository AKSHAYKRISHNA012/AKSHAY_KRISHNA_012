import { useState, useMemo } from 'react';
import { CheckSquare, Square, Copy, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CRITERIA = [
  {
    id: 'python',
    label: 'Python & Full-Stack',
    proof: 'Kompetenzen Technologies Python Full-Stack Intern (Django/Flask/JS/REST APIs) + React.js + Flutter/Firebase builds.',
    project: 'Agri Guru / Farm Direct',
  },
  {
    id: 'ai',
    label: 'AI / ML & LangChain',
    proof: 'Acsia Hackathon 2025 Finalist (FastAPI + PyTorch + LangChain + Neo4j) + Gemini API + OpenCV biometrics & forensics.',
    project: 'AI PM Assistant / SEO Intelligence',
  },
  {
    id: 'qa',
    label: 'QA & CI Automation',
    proof: 'Built Selenium + Python + PyTest + Jenkins test suite achieving 90% workflow coverage and reducing manual QA effort by 60%.',
    project: 'Automated Testing for Web App',
  },
  {
    id: 'security',
    label: 'Cloud & Security',
    proof: 'Trinity Software Technologies Intern (Smart Wipe verifiable cloud deletion via Invertible Bloom Filters) + Stanford Cryptography I.',
    project: 'Smart Wipe',
  },
  {
    id: 'leadership',
    label: 'Product & Coordination',
    proof: 'SETORA Pvt Ltd Co-Founder & Director, LMCST Placement Coordinator, IEEEXtreme Kerala Co-Lead (80+ branches), Viksit Bharat 2025 Delegate.',
    project: 'SETORA / IEEE / IEDC / GDSC',
  },
];

export default function RoleFitMatcher({ onCopyBrief }) {
  const [selected, setSelected] = useState(['python', 'ai', 'leadership']);

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const matched = useMemo(
    () => CRITERIA.filter((c) => selected.includes(c.id)),
    [selected]
  );

  const handleCopy = () => {
    const brief = [
      `Role-Fit Dossier — ${PROFILE.name} (${matched.map((m) => m.label).join(' + ')})`,
      ...matched.map((m) => `• ${m.label}: ${m.proof}`),
      `Resume PDF: ${PROFILE.githubUrl} | Contact: ${PROFILE.email} | ${PROFILE.phone}`,
    ].join('\n');
    onCopyBrief(brief);
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-7 mb-10 border border-cyan-400/25">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-400">
            Interactive Recruiter Tool
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
            Role-Fit Matcher — Select What Your Team Needs
          </h3>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-200 border border-cyan-400/35 transition-colors self-start md:self-center cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Copy Matched Interview Brief</span>
        </button>
      </div>

      {/* Criteria Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {CRITERIA.map((item) => {
          const isChecked = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                isChecked
                  ? 'bg-cyan-400/15 border-cyan-400/55 text-white'
                  : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {isChecked ? (
                <CheckSquare className="w-4 h-4 text-cyan-400" />
              ) : (
                <Square className="w-4 h-4 text-slate-500" />
              )}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Matched Dossier Output */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {matched.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-white/[0.03] border border-white/10 p-4 flex items-start gap-3"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-display text-sm font-bold text-white">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">
                  {item.project}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{item.proof}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
