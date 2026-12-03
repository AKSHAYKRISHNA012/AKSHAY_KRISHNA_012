import { useState, useEffect } from 'react';
import { Cloud, Database } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Displays live connectivity to the Cloudflare Workers + D1 (or local Express) API.
 */
export default function BackendStatusPill({ compact = false }) {
  const [status, setStatus] = useState(() =>
    PROFILE.apiBaseUrl === null ? 'static' : 'checking'
  );
  const [health, setHealth] = useState(null);

  useEffect(() => {
    if (PROFILE.apiBaseUrl === null) {
      return undefined;
    }

    const controller = new AbortController();

    fetch(`${PROFILE.apiBaseUrl}/api/health`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API offline'))))
      .then((data) => {
        setHealth(data);
        setStatus('online');
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setStatus('offline');
        }
      });

    return () => controller.abort();
  }, []);

  const isCloudflare = health?.runtime === 'cloudflare-workers';
  const isLocalSqlite = Boolean(health?.sqlite);

  let dotClass = 'bg-slate-400';
  let textClass = 'text-slate-300';
  let borderClass = 'border-white/10 bg-white/[0.03]';
  let label = 'Cloudflare Worker + D1 Ready • Client Fallback';

  if (status === 'checking') {
    dotClass = 'bg-amber-400 animate-pulse';
    textClass = 'text-amber-200';
    borderClass = 'border-amber-400/30 bg-amber-500/10';
    label = 'Checking Edge API...';
  } else if (status === 'online' && isCloudflare) {
    dotClass = 'bg-emerald-400';
    textClass = 'text-emerald-200';
    borderClass = 'border-emerald-400/35 bg-emerald-500/10';
    label = `Cloudflare Workers${health?.d1Configured ? ' + D1' : ''} Live`;
  } else if (status === 'online' && isLocalSqlite) {
    dotClass = 'bg-cyan-400';
    textClass = 'text-cyan-200';
    borderClass = 'border-cyan-400/35 bg-cyan-500/10';
    label = 'Local API: Express + SQLite (Cloudflare Worker Ready)';
  } else if (status === 'offline') {
    dotClass = 'bg-amber-400';
    textClass = 'text-slate-300';
    borderClass = 'border-white/10 bg-white/[0.03]';
    label = 'Edge API Offline • Client Fallback Active';
  }

  const geminiNote =
    status === 'online'
      ? health?.geminiConfigured
        ? 'Gemini AI active'
        : 'Gemini fallback active'
      : 'Client fallback mode';

  if (compact) {
    return (
      <span
        title={`${label} (${geminiNote})`}
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[11px] font-mono ${borderClass} ${textClass}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
        <Cloud className="w-3 h-3 text-amber-300 shrink-0" />
        <span>{isCloudflare ? 'Edge: CF Workers + D1' : label}</span>
      </span>
    );
  }

  return (
    <div
      title={`${label} • ${geminiNote}`}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-mono ${borderClass} ${textClass}`}
    >
      <span className={`w-2 h-2 rounded-full shrink-0 ${dotClass}`} />
      <Cloud className="w-3.5 h-3.5 text-amber-300 shrink-0" />
      <span>{label}</span>
      {status === 'online' && (
        <span className="hidden sm:inline-flex items-center gap-1 text-slate-400 border-l border-white/10 pl-2">
          <Database className="w-3 h-3 text-cyan-300" />
          <span>{geminiNote}</span>
        </span>
      )}
    </div>
  );
}
