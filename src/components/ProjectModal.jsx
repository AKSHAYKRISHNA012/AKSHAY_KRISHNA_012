import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  AlertTriangle,
  Wrench,
  Layers,
  Sparkles,
  CheckCircle2,
  GitBranch,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import SmartWipeSimulator from './SmartWipeSimulator';
import SeoGeoSimulator from './SeoGeoSimulator';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                      project.accent === 'amber'
                        ? 'bg-amber-500/15 border-amber-400/35 text-amber-300'
                        : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300'
                    }`}
                  >
                    {project.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {project.subtitle}
                  </span>
                </div>
                <h3
                  id="case-study-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close case study modal"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-slate-200 text-base leading-relaxed mb-6 pb-5 border-b border-white/10">
              {project.story}
            </p>

            {project.previewImage && (
              <div className="mb-6 rounded-xl overflow-hidden border border-white/15 bg-slate-950 max-h-60">
                <img
                  src={project.previewImage}
                  alt={project.title}
                  className="w-full h-56 object-cover object-center"
                />
              </div>
            )}

            {project.id === 'smart-wipe' && <SmartWipeSimulator />}
            {project.id === 'seo-intelligence' && <SeoGeoSimulator />}

            {/* Visual Architecture Flow Diagram */}
            {project.architectureFlow && (
              <div className="mb-6 rounded-xl bg-slate-950/70 border border-white/10 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase tracking-wider mb-3.5">
                  <GitBranch className="w-4 h-4" />
                  <span>System Architecture Pipeline</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {project.architectureFlow.map((node, idx) => (
                    <div key={node.stage} className="relative flex items-stretch">
                      <div className="w-full rounded-lg bg-white/[0.04] border border-white/10 p-3 flex flex-col justify-between">
                        <span className="font-mono text-[10px] text-amber-400 mb-1">
                          STAGE 0{idx + 1}
                        </span>
                        <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug mb-1">
                          {node.stage}
                        </p>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                      {idx < project.architectureFlow.length - 1 && (
                        <ArrowRight className="hidden sm:block w-3.5 h-3.5 text-cyan-400/70 shrink-0 self-center -mr-2.5 ml-0.5 z-10" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Case Study Breakdown */}
            <div className="space-y-4">
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
                <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>01. The Bottleneck / Problem</span>
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.caseStudy.problem}
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">
                  <Wrench className="w-4 h-4" />
                  <span>02. Engineering Solution</span>
                </div>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.caseStudy.solution}
                </p>
              </div>

              <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
                <div className="flex items-center gap-2 text-slate-300 font-mono text-xs uppercase tracking-wider mb-2">
                  <Layers className="w-4 h-4 text-cyan-400" />
                  <span>03. Tech Stack &amp; Implementation</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-3">
                  {project.caseStudy.architecture}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/25 text-cyan-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-r from-cyan-500/10 to-amber-500/10 border border-cyan-400/25 p-4">
                <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs uppercase tracking-wider mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>04. Outcome &amp; Recognition</span>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {project.caseStudy.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {project.highlight}
              </span>
              <div className="flex items-center gap-2">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-200 font-sans font-medium transition-colors"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-sans font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
