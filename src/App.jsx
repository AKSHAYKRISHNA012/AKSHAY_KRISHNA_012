import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, FileDown } from 'lucide-react';
import Navbar from './components/Navbar';
import ChapterRail from './components/ChapterRail';
import HeroSection from './components/HeroSection';
import OriginSection from './components/OriginSection';
import ExperienceSection from './components/ExperienceSection';
import BuildsSection from './components/BuildsSection';
import ArsenalSection from './components/ArsenalSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { PROFILE, GALLERY_PHOTOS, CHAPTERS, RECRUITER_LENSES } from './data/portfolioData';

// Code-split distinct UI modes and heavy modals
const StandardView = lazy(() => import('./components/StandardView'));
const TechView = lazy(() => import('./components/TechView'));
const ProjectModal = lazy(() => import('./components/ProjectModal'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const AskStoryWidget = lazy(() => import('./components/AskStoryWidget'));
const PhotoLightbox = lazy(() => import('./components/PhotoLightbox'));
const DeveloperTerminal = lazy(() => import('./components/DeveloperTerminal'));
const QrCardModal = lazy(() => import('./components/QrCardModal'));
const OrbitStoryModal = lazy(() => import('./components/OrbitStoryModal'));

const OBSERVED_SECTIONS = [
  'hero',
  'origin',
  'leadership',
  'trenches',
  'builds',
  'arsenal',
  'connect',
];

const CHAPTER_ORDER = CHAPTERS.map((c) => c.id);
const VALID_MODES = ['creative', 'standard', 'technology'];

function getInitialViewMode() {
  if (typeof window === 'undefined') return 'creative';
  const params = new URLSearchParams(window.location.search);
  const queryMode = params.get('mode')?.toLowerCase();
  if (queryMode === 'techno') return 'technology';
  if (queryMode && VALID_MODES.includes(queryMode)) return queryMode;

  const hashMode = window.location.hash.replace('#', '').toLowerCase();
  if (hashMode === 'techno') return 'technology';
  if (VALID_MODES.includes(hashMode)) return hashMode;

  const saved = window.localStorage.getItem('akshay_view_mode');
  return saved && VALID_MODES.includes(saved) ? saved : 'creative';
}

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeLens, setActiveLens] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [orbitOpen, setOrbitOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#orbit'
  );
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [viewMode, setViewMode] = useState(getInitialViewMode);
  const [resumeOpen, setResumeOpen] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#resume'
  );

  const showToast = useCallback((message, withPreview = false) => {
    setToast({ message, withPreview });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3400);
  }, []);

  // Sync Experience Mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('mode-creative', 'mode-standard', 'mode-technology', 'light', 'dark');
    root.classList.add(`mode-${viewMode}`);
    if (viewMode !== 'standard') {
      root.classList.add('dark');
    }
    window.localStorage.setItem('akshay_view_mode', viewMode);
  }, [viewMode]);

  const handleChangeViewMode = useCallback(
    (nextMode) => {
      if (!VALID_MODES.includes(nextMode)) return;
      setViewMode(nextMode);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const label =
        nextMode === 'technology'
          ? 'Technology IDE'
          : nextMode === 'standard'
          ? 'Standard Executive'
          : 'Creative Storytelling';
      showToast(`Switched to ${label} UI`);
    },
    [showToast]
  );

  // Scrollspy via Intersection Observer (Creative mode)
  useEffect(() => {
    if (viewMode !== 'creative') return;
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      Boolean
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [viewMode]);

  // Global keyboard shortcuts: Ctrl+K (Palette), Ctrl+` (Terminal), J/K (Chapter Stepping)
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      const tag = document.activeElement?.tagName?.toLowerCase();
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';
      const anyModalOpen =
        paletteOpen ||
        terminalOpen ||
        resumeOpen ||
        qrOpen ||
        orbitOpen ||
        selectedProject ||
        lightboxIndex !== null;

      if (isTyping || anyModalOpen || e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if ((key === 'j' || key === 'k') && viewMode === 'creative') {
        const normalizedSection =
          activeSection === 'leadership' ? 'origin' : activeSection;
        const idx = CHAPTER_ORDER.indexOf(normalizedSection);
        if (idx === -1) return;
        const nextIdx =
          key === 'j'
            ? Math.min(idx + 1, CHAPTER_ORDER.length - 1)
            : Math.max(idx - 1, 0);
        if (nextIdx !== idx) {
          e.preventDefault();
          document
            .getElementById(CHAPTER_ORDER[nextIdx])
            ?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    viewMode,
    activeSection,
    paletteOpen,
    terminalOpen,
    resumeOpen,
    qrOpen,
    orbitOpen,
    selectedProject,
    lightboxIndex,
  ]);

  // Support #resume, #orbit, and mode hashes (#creative, #standard, #technology, #techno)
  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.toLowerCase();
      if (h === '#resume') {
        setResumeOpen(true);
      } else if (h === '#orbit') {
        setOrbitOpen(true);
      } else if (h === '#creative') {
        setViewMode('creative');
      } else if (h === '#standard') {
        setViewMode('standard');
      } else if (h === '#technology' || h === '#techno') {
        setViewMode('technology');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenResumePreview = useCallback(() => {
    setResumeOpen(true);
    if (window.location.hash !== '#resume') {
      window.history.replaceState(null, '', '#resume');
    }
  }, []);

  const handleCloseResume = useCallback(() => {
    setResumeOpen(false);
    if (window.location.hash === '#resume') {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const handleOpenPhoto = useCallback((photoId) => {
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  }, []);

  const handleDownloadResume = useCallback(
    (triggerAnchor = false) => {
      if (triggerAnchor) {
        const a = document.createElement('a');
        a.href = PROFILE.resumePdfPath;
        a.download = PROFILE.resumePdfFilename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
      showToast(`Downloading ${PROFILE.resumePdfFilename}`, true);
    },
    [showToast]
  );

  const copyTextToClipboard = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  }, []);

  const handleCopyEmail = useCallback(async () => {
    await copyTextToClipboard(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
    showToast(`Email copied (${PROFILE.email})`);
  }, [copyTextToClipboard, showToast]);

  const handleCopyPitch = useCallback(async () => {
    const lens =
      RECRUITER_LENSES.find((l) => l.id === activeLens) || RECRUITER_LENSES[0];
    const pitchText = [
      `Akshay Krishna A — ${lens.label} (Available Immediately | Thiruvananthapuram / Hybrid / Remote)`,
      lens.pitch,
      `Highlights: SETORA Pvt Ltd Founder & CEO | Kompetenzen & Trinity SWE Internships | Smart Wipe (Cloud Security) | Selenium/PyTest 90% QA Coverage | Acsia Hackathon 2025 Finalist | KSUM Funded | Viksit Bharat 2025 Kerala Delegate`,
      `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl} | Email: ${PROFILE.email} | Phone: ${PROFILE.phone}`,
    ].join('\n');

    await copyTextToClipboard(pitchText);
    showToast(`30s "${lens.label}" intro copied to clipboard`);
  }, [activeLens, copyTextToClipboard, showToast]);

  const handleCopyBrief = useCallback(
    async (briefText) => {
      await copyTextToClipboard(briefText);
      showToast('Matched interview dossier copied to clipboard');
    },
    [copyTextToClipboard, showToast]
  );

  return (
    <div className="min-h-screen bg-[#0B0F19] bg-engineering-grid text-slate-100 relative overflow-x-hidden">
      <Navbar
        activeSection={activeSection}
        onDownloadResume={() => handleDownloadResume(false)}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        viewMode={viewMode}
        onChangeViewMode={handleChangeViewMode}
      />

      {viewMode === 'creative' && <ChapterRail activeSection={activeSection} />}

      <main className="no-print">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center font-mono text-xs text-cyan-400">
              Loading interface...
            </div>
          }
        >
          {viewMode === 'standard' ? (
            <StandardView
              onDownloadResume={() => handleDownloadResume(false)}
              onOpenResumePreview={handleOpenResumePreview}
              onOpenQrCard={() => setQrOpen(true)}
              onOpenOrbit={() => setOrbitOpen(true)}
              onSelectProject={setSelectedProject}
              copied={copied}
              onCopyEmail={handleCopyEmail}
              onCopyBrief={handleCopyBrief}
              onChangeViewMode={handleChangeViewMode}
            />
          ) : viewMode === 'technology' ? (
            <TechView
              onOpenTerminal={() => setTerminalOpen(true)}
              onOpenOrbit={() => setOrbitOpen(true)}
              onSelectProject={setSelectedProject}
              onDownloadResume={() => handleDownloadResume(false)}
              onOpenResumePreview={handleOpenResumePreview}
              onOpenQrCard={() => setQrOpen(true)}
              copied={copied}
              onCopyEmail={handleCopyEmail}
              onCopyBrief={handleCopyBrief}
              onChangeViewMode={handleChangeViewMode}
            />
          ) : (
            <>
              <HeroSection
                activeLens={activeLens}
                onChangeLens={setActiveLens}
                onOpenPhoto={handleOpenPhoto}
                onCopyPitch={handleCopyPitch}
                onOpenOrbit={() => setOrbitOpen(true)}
                viewMode={viewMode}
              />
              <OriginSection onOpenOrbit={() => setOrbitOpen(true)} />
              <ExperienceSection />
              <BuildsSection
                activeLens={activeLens}
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
              />
              <ArsenalSection onOpenPhoto={handleOpenPhoto} />
              <ContactSection
                onDownloadResume={() => handleDownloadResume(false)}
                onOpenResumePreview={handleOpenResumePreview}
                onOpenQrCard={() => setQrOpen(true)}
                copied={copied}
                onCopyEmail={handleCopyEmail}
                onCopyBrief={handleCopyBrief}
              />
            </>
          )}
        </Suspense>
      </main>

      <Footer onOpenQrCard={() => setQrOpen(true)} />

      <Suspense fallback={null}>
        {viewMode !== 'creative' && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        <ResumeModal isOpen={resumeOpen} onClose={handleCloseResume} />

        <QrCardModal
          isOpen={qrOpen}
          onClose={() => setQrOpen(false)}
          onVcfDownloaded={() => showToast('Saved Akshay_Krishna_A.vcf contact card')}
        />

        <OrbitStoryModal
          isOpen={orbitOpen}
          onClose={() => setOrbitOpen(false)}
          onOpenPhoto={handleOpenPhoto}
        />

        <PhotoLightbox
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onDownloadResume={() => handleDownloadResume(true)}
          onOpenResumePreview={handleOpenResumePreview}
          onCopyEmail={handleCopyEmail}
          onCopyPitch={handleCopyPitch}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenQrCard={() => setQrOpen(true)}
          onOpenOrbit={() => setOrbitOpen(true)}
          onChangeViewMode={handleChangeViewMode}
          onSelectProject={setSelectedProject}
          onChangeLens={setActiveLens}
        />

        <DeveloperTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onDownloadResume={handleDownloadResume}
          onChangeLens={setActiveLens}
          onSelectProject={setSelectedProject}
        />

        {viewMode !== 'standard' && (
          <AskStoryWidget
            onSelectProject={setSelectedProject}
            onDownloadResume={() => handleDownloadResume(false)}
          />
        )}
      </Suspense>

      {/* Global Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="no-print fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900/95 border border-cyan-400/40 text-cyan-100 shadow-xl shadow-black/50 backdrop-blur-md"
          >
            {toast.withPreview ? (
              <FileDown className="w-4 h-4 text-cyan-400 shrink-0" />
            ) : (
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span className="text-sm font-medium">{toast.message}</span>
            {toast.withPreview && (
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  handleOpenResumePreview();
                }}
                className="ml-1 px-2.5 py-1 rounded-md text-xs font-mono bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/30 transition-colors cursor-pointer"
              >
                Preview
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
