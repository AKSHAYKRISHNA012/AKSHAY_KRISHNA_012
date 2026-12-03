import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
  RECOGNITIONS,
} from '../data/portfolioData';

export default function DeveloperTerminal({
  isOpen,
  onClose,
  onDownloadResume,
  onSelectProject,
}) {
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [lines, setLines] = useState([
    {
      type: 'info',
      text: 'AKSHAY.DEV Interactive Shell v2.0 — Type "help" to list commands.',
    },
  ]);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const appendOutput = (cmd, outputLines) => {
    setLines((prev) => [
      ...prev,
      { type: 'cmd', text: `akshay@dev:~$ ${cmd}` },
      ...outputLines.map((text) => ({ type: 'out', text })),
    ]);
  };

  const handleRun = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);
    setInput('');

    const parts = trimmed.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const flag = parts[1] || '';

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    if (cmd === 'help') {
      appendOutput(trimmed, [
        'Available commands:',
        '  whoami              Profile summary & availability',
        '  experience          SETORA + Kompetenzen + Trinity',
        '  projects [--ksum]   List flagship builds (filter KSUM)',
        '  skills [--ai]       List technical capabilities',
        '  awards              Key recognitions & Viksit Bharat 2025',
        '  download-pdf        Download Akshay_Krishna_A_Resume.pdf',
        '  contact             Email, Phone, GitHub & LinkedIn',
        '  clear | exit        Clear output or close shell',
      ]);
      return;
    }

    if (cmd === 'whoami') {
      appendOutput(trimmed, [
        `${PROFILE.name} — 2025 B.Tech CSE Graduate (LMCST)`,
        `Role: Co-Founder & Director @ SETORA Pvt Ltd | Full-Stack & AI Engineer`,
        `Location: ${PROFILE.location}`,
        `Status: Available Immediately (Hybrid / Remote)`,
      ]);
      return;
    }

    if (cmd === 'experience') {
      appendOutput(
        trimmed,
        EXPERIENCES.map((e) => `• ${e.role} @ ${e.company} (${e.period})`)
      );
      return;
    }

    if (cmd === 'projects') {
      const list =
        flag === '--ksum'
          ? PROJECTS.filter((p) => p.id === 'farm-direct')
          : PROJECTS;
      appendOutput(
        trimmed,
        list.map((p) => `• ${p.title} [${p.tech.join(', ')}] — ${p.badge}`)
      );
      if (flag === '--open' && PROJECTS[0]) {
        onSelectProject(PROJECTS[0]);
      }
      return;
    }

    if (cmd === 'skills') {
      const cats =
        flag === '--ai'
          ? SKILL_CATEGORIES.filter((c) => c.id === 'ai')
          : SKILL_CATEGORIES;
      appendOutput(
        trimmed,
        cats.map((c) => `${c.title}: ${c.skills.join(', ')}`)
      );
      return;
    }

    if (cmd === 'awards') {
      appendOutput(
        trimmed,
        RECOGNITIONS.map((r) => `★ ${r.title} — ${r.detail}`)
      );
      return;
    }

    if (cmd === 'download-pdf') {
      onDownloadResume(true);
      appendOutput(trimmed, [`Downloading ${PROFILE.resumePdfFilename}...`]);
      return;
    }

    if (cmd === 'contact') {
      appendOutput(trimmed, [
        `Email:    ${PROFILE.email}`,
        `Phone:    ${PROFILE.phone}`,
        `GitHub:   ${PROFILE.githubUrl}`,
        `LinkedIn: ${PROFILE.linkedinUrl}`,
      ]);
      return;
    }

    appendOutput(trimmed, [
      `Command not found: "${trimmed}". Type "help" for valid commands.`,
    ]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#070B14] border border-cyan-400/35 shadow-2xl overflow-hidden font-mono"
          >
            {/* Title Bar */}
            <div className="px-4 py-3 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-cyan-300">
                <Terminal className="w-4 h-4" />
                <span>akshay@dev: ~/portfolio</span>
              </div>
              <button
                type="button"
                aria-label="Close developer terminal"
                onClick={onClose}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Output */}
            <div className="p-4 h-72 overflow-y-auto space-y-1.5 text-xs leading-relaxed">
              {lines.map((line, i) => (
                <div
                  key={`${i}-${line.text.slice(0, 10)}`}
                  className={
                    line.type === 'cmd'
                      ? 'text-amber-300 pt-1'
                      : line.type === 'info'
                      ? 'text-cyan-300'
                      : 'text-slate-300 whitespace-pre-wrap'
                  }
                >
                  {line.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Prompt Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRun(input);
              }}
              className="px-4 py-3 border-t border-white/10 bg-slate-950/90 flex items-center gap-2 text-xs"
            >
              <span className="text-emerald-400 shrink-0">akshay@dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='type "help", "whoami", "skills --ai", "awards"...'
                className="flex-1 bg-transparent text-white placeholder:text-slate-600 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
