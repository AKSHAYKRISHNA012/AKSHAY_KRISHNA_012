import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Terminal,
  FileDown,
  FileText,
  Copy,
  Github,
  Linkedin,
  Layers,
  Sparkles,
  CornerDownLeft,
  X,
  Camera,
  QrCode,
  Orbit,
  Calendar,
} from 'lucide-react';
import { CHAPTERS, PROJECTS, PROFILE } from '../data/portfolioData';

export default function CommandPalette({
  isOpen,
  onClose,
  onDownloadResume,
  onOpenResumePreview,
  onCopyEmail,
  onCopyPitch,
  onOpenTerminal,
  onOpenQrCard,
  onOpenOrbit,
  onChangeViewMode,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = useMemo(() => {
    const actions = [
      {
        id: 'act-download-pdf',
        group: 'Quick Actions',
        label: 'Download Resume PDF (Akshay_Krishna_A_Resume.pdf)',
        hint: 'PDF File',
        icon: FileDown,
        run: () => onDownloadResume(),
      },
      {
        id: 'act-preview-resume',
        group: 'Quick Actions',
        label: 'Preview Interactive ATS Resume',
        hint: '#resume',
        icon: FileText,
        run: () => onOpenResumePreview(),
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: () => onCopyEmail(),
      },
      {
        id: 'mode-creative',
        group: 'Experience Mode',
        label: 'Switch View: Creative (Storytelling & Visual)',
        hint: 'Creative',
        icon: Sparkles,
        run: () => onChangeViewMode('creative'),
      },
      {
        id: 'mode-standard',
        group: 'Experience Mode',
        label: 'Switch View: Standard (Executive / Clean)',
        hint: 'Standard',
        icon: FileText,
        run: () => onChangeViewMode('standard'),
      },
      {
        id: 'mode-technology',
        group: 'Experience Mode',
        label: 'Switch View: Technology (Developer HUD)',
        hint: 'Techno',
        icon: Terminal,
        run: () => onChangeViewMode('technology'),
      },
      {
        id: 'act-book-meeting',
        group: 'Quick Actions',
        label: 'Book a 1:1 Meeting with Akshay (Live Slots + .ics)',
        hint: '#book',
        icon: Calendar,
        run: () => {
          window.dispatchEvent(new CustomEvent('akshay:open-booking'));
          document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'act-calendly',
        group: 'Quick Actions',
        label: 'Open Calendly 1:1 Meeting Link',
        hint: 'External',
        icon: Calendar,
        run: () => window.open(PROFILE.calendlyUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-orbit',
        group: 'Quick Actions',
        label: 'Open The Orbit Line (School → SJCET → SETORA → New Journey)',
        hint: '#orbit',
        icon: Orbit,
        run: () => onOpenOrbit(),
      },
      {
        id: 'act-qr',
        group: 'Quick Actions',
        label: 'Open Networking QR Code & vCard (.vcf)',
        hint: 'Contact',
        icon: QrCode,
        run: () => onOpenQrCard(),
      },
      {
        id: 'act-terminal',
        group: 'Quick Actions',
        label: 'Open Interactive Developer Terminal (akshay@dev:~$)',
        hint: 'Ctrl+`',
        icon: Terminal,
        run: () => onOpenTerminal(),
      },
      {
        id: 'act-pitch',
        group: 'Quick Actions',
        label: 'Copy 30-Second Recruiter Summary Pitch',
        hint: 'Clipboard',
        icon: Sparkles,
        run: () => onCopyPitch(),
      },
      {
        id: 'act-gallery',
        group: 'Quick Actions',
        label: 'Jump to Photo Gallery (Summits, Awards & Press)',
        hint: '#gallery',
        icon: Camera,
        run: () => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }),
      },
      {
        id: 'act-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile (@AKSHAYKRISHNA012)',
        hint: 'External',
        icon: Github,
        run: () => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: Linkedin,
        run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer'),
      },
    ];

    const chapterItems = CHAPTERS.map((ch) => ({
      id: `ch-${ch.id}`,
      group: 'Chapters',
      label: `Chapter ${ch.code}: ${ch.title}`,
      hint: `#${ch.id}`,
      icon: Terminal,
      run: () => {
        document.getElementById(ch.id)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Case Studies',
      label: `${p.title} — ${p.subtitle}`,
      hint: p.tech.slice(0, 3).join(', '),
      icon: Layers,
      run: () => {
        document.getElementById('builds')?.scrollIntoView({ behavior: 'smooth' });
        onSelectProject(p);
      },
    }));

    const all = [...actions, ...chapterItems, ...projectItems];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [query, onDownloadResume, onOpenResumePreview, onCopyEmail, onCopyPitch, onOpenTerminal, onOpenQrCard, onOpenOrbit, onChangeViewMode, onSelectProject]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          items.length ? (prev - 1 + items.length) % items.length : 0
        );
      } else if (e.key === 'Enter' && items[selectedIndex]) {
        e.preventDefault();
        items[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, items, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-xl rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to chapter, project, recruiter lens, or download resume..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {items.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400 font-mono">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                items.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === selectedIndex;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-cyan-500/15 border border-cyan-400/35 text-white'
                          : 'border border-transparent text-slate-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-cyan-300' : 'text-slate-400'
                          }`}
                        />
                        <div className="truncate">
                          <span className="text-sm font-medium">{item.label}</span>
                          <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            {item.group}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>↑↓ Navigate • ↵ Execute</span>
              <span className="inline-flex items-center gap-1">
                <CornerDownLeft className="w-3 h-3" />
                Esc to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
