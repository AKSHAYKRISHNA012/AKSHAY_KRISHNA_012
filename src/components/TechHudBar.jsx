import { Terminal, Cpu, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export default function TechHudBar({
  onOpenTerminal,
  onOpenSmartWipe,
  onOpenSeoLab,
  onSwitchMode,
}) {
  return (
    <div className="no-print border-b border-cyan-500/25 bg-[#050A14]/95 pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-3 text-cyan-300">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            TECHNO_HUD // ONLINE
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="text-slate-300">STACK: Python • React • FastAPI • C#/.NET • AWS</span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline text-amber-300">QA_COV: 90% • IEEE_BRANCHES: 80+</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenSmartWipe}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-cyan-200 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Smart Wipe Lab</span>
          </button>
          <button
            type="button"
            onClick={onOpenSeoLab}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-200 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>SEO/GEO Lab</span>
          </button>
          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/35 text-emerald-300 transition-colors cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>CLI Shell</span>
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode('creative')}
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Return to Creative Mode"
          >
            <Cpu className="w-3 h-3" />
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
