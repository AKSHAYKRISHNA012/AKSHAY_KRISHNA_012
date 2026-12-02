import { useState, useMemo } from 'react';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

const PRESETS = [
  {
    id: 'legacy',
    label: 'Legacy Marketing Page',
    content: `<h1>Welcome to Our Platform</h1>
<p>We provide the best cloud software solutions for teams around the world. Contact us today to learn more about our innovative offerings.</p>`,
  },
  {
    id: 'optimized',
    label: 'AI & Answer-Ready Page',
    content: `<h1>Verifiable Cloud Deletion with Smart Wipe</h1>
<p>What is Smart Wipe? Smart Wipe is a cryptographic data erasure protocol using Invertible Bloom Filters to verify 100% deletion in multi-tenant clouds.</p>
<ul>
  <li>Latency: Low-complexity O(k) verification</li>
  <li>Zero plaintext leakage during third-party audits</li>
</ul>`,
  },
];

export default function SeoGeoSimulator() {
  const [sampleText, setSampleText] = useState(PRESETS[1].content);

  const scores = useMemo(() => {
    const text = sampleText.trim();
    const hasHeading = /<h1|#\s/i.test(text);
    const hasQuestionAnswer = /\?/.test(text) && text.length > 80;
    const hasStatsOrNumbers = /\d+%|\d+x|O\(/i.test(text);
    const hasStructuredList = /<li>|- |\* /i.test(text);
    const wordCount = text ? text.split(/\s+/).length : 0;

    const seo = Math.min(
      100,
      (hasHeading ? 45 : 15) + (wordCount >= 20 ? 35 : 15) + (hasStructuredList ? 20 : 5)
    );
    const aeo = Math.min(
      100,
      (hasQuestionAnswer ? 50 : 15) + (hasStructuredList ? 30 : 10) + (hasHeading ? 20 : 5)
    );
    const geo = Math.min(
      100,
      (hasStatsOrNumbers ? 45 : 10) + (hasStructuredList ? 30 : 10) + (wordCount >= 25 ? 25 : 10)
    );

    const tips = [];
    if (!hasHeading) tips.push('Add a clear <h1> / primary topic heading.');
    if (!hasQuestionAnswer) tips.push('Include a direct question-and-concise-answer block for AEO.');
    if (!hasStatsOrNumbers) tips.push('Add verifiable metrics or quantitative benchmarks for LLM GEO citations.');
    if (!hasStructuredList) tips.push('Structure key takeaways as bullet lists for answer-engine extraction.');

    return { seo, aeo, geo, tips };
  }, [sampleText]);

  return (
    <div className="mb-6 rounded-xl bg-slate-950/80 border border-amber-400/30 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
            Interactive Lab • SEO + GEO + AEO Audit
          </span>
          <h4 className="font-display text-base font-bold text-white">
            Live Search &amp; AI Answer Readiness Checker
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => setSampleText(preset.content)}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.06] hover:bg-cyan-500/20 text-slate-200 border border-white/10 transition-colors cursor-pointer"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        rows={4}
        value={sampleText}
        onChange={(e) => setSampleText(e.target.value)}
        aria-label="Sample page snippet for SEO GEO AEO audit"
        className="w-full rounded-lg bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none p-3 font-mono text-xs text-slate-200 mb-4 resize-none"
      />

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Classic SEO', value: scores.seo, color: 'bg-cyan-400' },
          { label: 'Answer (AEO)', value: scores.aeo, color: 'bg-amber-400' },
          { label: 'Gen AI (GEO)', value: scores.geo, color: 'bg-emerald-400' },
        ].map((metric) => (
          <div key={metric.label} className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
            <div className="flex items-center justify-between font-mono text-xs mb-1.5">
              <span className="text-slate-300">{metric.label}</span>
              <span className="font-bold text-white">{metric.value}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full ${metric.color} transition-all duration-300`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3 text-xs space-y-1">
        {scores.tips.length === 0 ? (
          <div className="flex items-center gap-2 text-emerald-300 font-mono">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Optimal structure: ready for search crawlers, answer snippets, and LLM citations.</span>
          </div>
        ) : (
          scores.tips.map((tip) => (
            <div key={tip} className="flex items-start gap-2 text-amber-200">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))
        )}
        <p className="font-mono text-[10px] text-slate-500 pt-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          Edit the snippet above to test live scoring updates.
        </p>
      </div>
    </div>
  );
}
