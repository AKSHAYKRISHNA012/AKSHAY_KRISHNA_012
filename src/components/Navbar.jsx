import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { FileDown, Menu, X, Terminal, Search, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'The Story', href: '#hero', id: 'hero' },
  { label: 'Chapters', href: '#origin', id: 'origin' },
  { label: 'Builds', href: '#builds', id: 'builds' },
  { label: 'Leadership', href: '#leadership', id: 'leadership' },
  { label: 'Connect', href: '#connect', id: 'connect' },
];

const VIEW_MODES = [
  { id: 'creative', label: 'Creative' },
  { id: 'standard', label: 'Standard' },
  { id: 'technology', label: 'Techno' },
];

export default function Navbar({
  activeSection,
  onDownloadResume,
  onOpenPalette,
  onOpenTerminal,
  theme,
  onToggleTheme,
  viewMode,
  onChangeViewMode,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0F19]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        className="h-[2px] bg-gradient-to-r from-cyan-400 via-cyan-300 to-amber-400 origin-left"
        style={{ scaleX }}
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2"
      >
        {/* Brand Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-2 text-white font-display font-bold tracking-tight text-lg shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/25 group-hover:border-cyan-400/60 transition-colors">
            <Terminal className="w-4 h-4" />
          </span>
          <span className="font-mono tracking-wider text-sm sm:text-base">
            {PROFILE.brand}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'origin' &&
                ['origin', 'trenches', 'arsenal'].includes(activeSection));

            return (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-cyan-300 bg-cyan-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* 3-Mode Experience Switcher (Creative | Standard | Techno) */}
        <div
          role="group"
          aria-label="Portfolio Experience Mode"
          className="hidden md:flex items-center p-0.5 rounded-xl bg-white/[0.04] border border-white/10 shrink-0"
        >
          {VIEW_MODES.map((m) => {
            const isSelected = viewMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChangeViewMode(m.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                  isSelected
                    ? m.id === 'standard'
                      ? 'bg-slate-900 text-white font-semibold shadow-sm'
                      : m.id === 'technology'
                      ? 'bg-emerald-400 text-slate-950 font-semibold shadow-sm'
                      : 'bg-cyan-400 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Actions & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <kbd className="text-[10px] text-slate-300">Ctrl K</kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open developer terminal"
            title="Interactive CLI Shell (Ctrl+`)"
            className="hidden sm:inline-flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-cyan-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-cyan-400" />
          </button>

          {viewMode !== 'standard' && (
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Daylight Recruiter Mode' : 'Dark Engineering Mode'}
              className="p-2 rounded-lg text-slate-300 hover:text-cyan-300 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-cyan-400" />
              )}
            </button>
          )}

          <a
            href={PROFILE.resumePdfPath}
            download={PROFILE.resumePdfFilename}
            onClick={() => onDownloadResume()}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-cyan-400 text-slate-950 hover:from-cyan-400 hover:to-cyan-300 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0B0F19]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2">
              {/* Mobile 3-Mode Switcher */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 mb-2">
                {VIEW_MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onChangeViewMode(m.id);
                      setMobileOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      viewMode === m.id
                        ? 'bg-cyan-400 text-slate-950 font-semibold'
                        : 'text-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPalette();
                }}
                className="flex items-center gap-2 w-full px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:text-cyan-300 hover:bg-white/5 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4 text-cyan-400" />
                <span>Quick Jump (Ctrl+K)</span>
              </button>
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumePdfFilename}
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
                className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
