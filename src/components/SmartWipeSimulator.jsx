import { useState, useMemo } from 'react';
import { ShieldCheck, ShieldAlert, Trash2, RotateCcw, Lock } from 'lucide-react';

const INITIAL_BLOCKS = [
  { id: 'B1', name: 'user_kyc_profile.json', hash: '0x7A4F', bucket: 0 },
  { id: 'B2', name: 'payroll_ledger_2025.csv', hash: '0x3C91', bucket: 1 },
  { id: 'B3', name: 'session_tokens.db', hash: '0xE208', bucket: 2 },
  { id: 'B4', name: 'biometric_template.bin', hash: '0x9B5D', bucket: 3 },
];

export default function SmartWipeSimulator() {
  const [deletedIds, setDeletedIds] = useState(['B3']);
  const [maliciousRetention, setMaliciousRetention] = useState(false);

  const toggleDelete = (id) => {
    setDeletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const reset = () => {
    setDeletedIds(['B3']);
    setMaliciousRetention(false);
  };

  const auditResult = useMemo(() => {
    const activeCount = INITIAL_BLOCKS.length - deletedIds.length;
    const tampered = maliciousRetention && deletedIds.length > 0;
    const proofDigest =
      deletedIds.length === 0
        ? '0x0000'
        : `0x${deletedIds
            .map((id) => id.charCodeAt(1) * 17)
            .reduce((a, b) => a ^ b, 0x4f2a)
            .toString(16)
            .toUpperCase()}`;

    return {
      activeCount,
      tampered,
      proofDigest,
    };
  }, [deletedIds, maliciousRetention]);

  return (
    <div className="mb-6 rounded-xl bg-slate-950/80 border border-cyan-400/30 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
            Interactive Lab • Invertible Bloom Filter Proof
          </span>
          <h4 className="font-display text-base font-bold text-white">
            Live Smart Wipe Cloud Verification Simulator
          </h4>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border border-white/10 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Cloud Storage Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
        {INITIAL_BLOCKS.map((block) => {
          const isDeleted = deletedIds.includes(block.id);
          const isRetainedSecretly =
            maliciousRetention && isDeleted && block.id === deletedIds[0];

          return (
            <div
              key={block.id}
              className={`rounded-lg p-3 border flex items-center justify-between gap-2 transition-all ${
                isRetainedSecretly
                  ? 'bg-red-500/10 border-red-400/50'
                  : isDeleted
                  ? 'bg-emerald-500/[0.06] border-emerald-400/30 opacity-80'
                  : 'bg-white/[0.04] border-white/10'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-cyan-300">
                    {block.id}
                  </span>
                  <span className="font-mono text-xs text-white truncate">
                    {block.name}
                  </span>
                </div>
                <p className="font-mono text-[10px] text-slate-400 mt-1">
                  IBF Cell #{block.bucket} • {block.hash} •{' '}
                  {isRetainedSecretly ? (
                    <span className="text-red-300">SILENT REPLICA KEPT</span>
                  ) : isDeleted ? (
                    <span className="text-emerald-300">WIPED</span>
                  ) : (
                    <span className="text-slate-300">STORED</span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleDelete(block.id)}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-mono border shrink-0 transition-colors cursor-pointer ${
                  isDeleted
                    ? 'bg-white/[0.06] border-white/15 text-slate-300 hover:text-white'
                    : 'bg-amber-500/15 border-amber-400/35 text-amber-300 hover:bg-amber-500/25'
                }`}
              >
                {isDeleted ? 'Restore' : (
                  <span className="inline-flex items-center gap-1">
                    <Trash2 className="w-3 h-3" />
                    Wipe
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Cloud Provider Behavior Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 p-3 rounded-lg bg-white/[0.03] border border-white/10">
        <span className="text-xs font-mono text-slate-300 flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5 text-cyan-400" />
          Cloud Behavior Mode:
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMaliciousRetention(false)}
            className={`px-3 py-1 rounded-md text-xs font-mono border transition-colors cursor-pointer ${
              !maliciousRetention
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                : 'bg-white/[0.04] border-white/10 text-slate-400'
            }`}
          >
            Honest Cloud
          </button>
          <button
            type="button"
            onClick={() => setMaliciousRetention(true)}
            className={`px-3 py-1 rounded-md text-xs font-mono border transition-colors cursor-pointer ${
              maliciousRetention
                ? 'bg-red-500/20 border-red-400/50 text-red-200'
                : 'bg-white/[0.04] border-white/10 text-slate-400'
            }`}
          >
            Malicious Retention
          </button>
        </div>
      </div>

      {/* Audit Proof Output */}
      <div
        className={`rounded-lg p-3.5 border flex items-start gap-3 ${
          auditResult.tampered
            ? 'bg-red-500/15 border-red-400/45 text-red-200'
            : 'bg-emerald-500/10 border-emerald-400/35 text-emerald-200'
        }`}
      >
        {auditResult.tampered ? (
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        ) : (
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
        )}
        <div className="text-xs leading-relaxed font-mono">
          {deletedIds.length === 0 ? (
            <span>No wiped blocks yet — click &ldquo;Wipe&rdquo; on any cloud block above to generate an IBF erasure proof.</span>
          ) : auditResult.tampered ? (
            <span>
              AUDIT FAILED: Invertible Bloom Filter peeling halted with non-zero residual in cell #{INITIAL_BLOCKS.find((b) => b.id === deletedIds[0])?.bucket}. Proof mismatch detected ({auditResult.proofDigest}) — cloud retained deleted block!
            </span>
          ) : (
            <span>
              AUDIT VERIFIED: {deletedIds.length} block(s) peeled cleanly to zero-state IBF (Proof Digest: {auditResult.proofDigest}). Zero confidential payload leaked.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
