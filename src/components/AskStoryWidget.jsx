import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquareCode,
  X,
  Send,
  Sparkles,
  ArrowRight,
  FileDown,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const QUICK_PROMPTS = [
  'What did Akshay build at Kompetenzen & Trinity?',
  'Tell me about Smart Wipe & cloud security',
  'What is SETORA Private Limited?',
  'What are his leadership & Viksit Bharat honors?',
  'Is he available for Full-Stack, AI, or QA roles?',
];

function resolveAnswer(rawQuery) {
  const q = rawQuery.toLowerCase();

  if (q.includes('setora') || q.includes('startup') || q.includes('founder') || q.includes('director')) {
    return {
      text: 'Akshay is Co-Founder & Director of SETORA Private Limited (Thiruvananthapuram, 2026 – Present), building smart campus technology solutions from ideation to incorporation—leading company incorporation, statutory compliance, product architecture, and Kerala startup ecosystem positioning.',
      action: { label: 'Jump to Chapter 02 (The Trenches)', sectionId: 'trenches' },
    };
  }

  if (q.includes('smart wipe') || q.includes('trinity') || q.includes('bloom') || q.includes('cryptograph') || q.includes('security')) {
    const proj = PROJECTS.find((p) => p.id === 'smart-wipe');
    return {
      text: 'At Trinity Software Technologies (Aug 2024 – Mar 2025), Akshay engineered Smart Wipe using C#, .NET Framework, SQL, and Invertible Bloom Filters—a publicly verifiable cloud data-deletion protocol allowing auditors to confirm data erasure without exposing confidential records. He also completed Stanford’s Cryptography I (Prof. Dan Boneh).',
      action: { label: 'Open Smart Wipe Case Study', project: proj },
    };
  }

  if (q.includes('kompetenzen') || q.includes('intern') || q.includes('django') || q.includes('flask')) {
    return {
      text: 'Akshay completed two software engineering internships: Python Full Stack Development Intern at Kompetenzen Technologies (May–Dec 2025, building Django/Flask/JS apps, DB models, REST APIs, auth & tests) and Software Development Intern at Trinity Software Technologies (Aug 2024–Mar 2025, Smart Wipe & client backend/UI modules).',
      action: { label: 'View Experience Timeline', sectionId: 'trenches' },
    };
  }

  if (q.includes('qa') || q.includes('test') || q.includes('selenium') || q.includes('pytest') || q.includes('jenkins')) {
    const proj = PROJECTS.find((p) => p.id === 'automated-testing-suite');
    return {
      text: 'For QA & Automation, Akshay built an end-to-end Selenium + Python + PyTest + Jenkins CI automated test suite that achieved 90% core workflow test coverage and reduced manual testing effort by 60%, alongside API testing in Postman.',
      action: { label: 'Open Automated Testing Case Study', project: proj },
    };
  }

  if (q.includes('ai') || q.includes('ml') || q.includes('langchain') || q.includes('gemini') || q.includes('acsia') || q.includes('agri') || q.includes('seo')) {
    const proj = PROJECTS.find((p) => p.id === 'ai-pm-assistant');
    return {
      text: 'Akshay’s AI/ML builds include: (1) AI Project Management Assistant (Acsia Hackathon 2025 Finalist at Technopark — Python, FastAPI, PyTorch, LangChain, Neo4j, React, AWS), (2) Agri Guru (Infosys Global Hackathon 2025 — React, Node, Gemini API), (3) SEO Intelligence (SEO/GEO/AEO analyzer), and (4) OpenCV Dorsal Hand Vein & Fake Currency Detection.',
      action: { label: 'Open AI PM Assistant Case Study', project: proj },
    };
  }

  if (q.includes('farm') || q.includes('flutter') || q.includes('ksum') || q.includes('fund')) {
    const proj = PROJECTS.find((p) => p.id === 'farm-direct');
    return {
      text: 'Farm Direct is a Flutter + Firebase + Dart marketplace connecting farmers directly to consumers (KSUM & CPCRI supported). Akshay also secured ₹60,000 startup funding from Kerala Startup Mission (KSUM) and won IDEA FEST 2022.',
      action: { label: 'Open Farm Direct Case Study', project: proj },
    };
  }

  if (q.includes('leader') || q.includes('ieee') || q.includes('gdsc') || q.includes('iedc') || q.includes('mulearn') || q.includes('viksit') || q.includes('modi')) {
    return {
      text: 'Akshay served as IEEE SB LMC Chair, IEEEXtreme 18.0 Kerala Section Co-Lead (80+ branches), Founding GDSC Lead, IEDC Finance & Student Lead, Founding µLearn Campus Lead (Level 7), and LMCST Innovation Mentor & Placement Coordinator. In 2025, he represented Kerala at Viksit Bharat Young Leaders Dialogue at Bharat Mandapam, New Delhi, in the presence of Hon’ble PM Shri Narendra Modi.',
      action: { label: 'Explore Leadership Timeline', sectionId: 'leadership' },
    };
  }

  if (q.includes('role') || q.includes('availab') || q.includes('hire') || q.includes('contact') || q.includes('location') || q.includes('resume')) {
    return {
      text: `Akshay (2025 B.Tech CSE graduate) is available immediately from Thiruvananthapuram, Kerala (open to Hybrid / Remote) for Full-Stack Developer, Python/Backend Engineer, AI/ML Engineer, QA & Automation Engineer, and Project Manager/Coordinator roles. Email: ${PROFILE.email} | Phone: ${PROFILE.phone}.`,
      action: { label: 'Jump to Connect & Roles', sectionId: 'connect', downloadPdf: true },
    };
  }

  return {
    text: 'Akshay Krishna A is a 2025 B.Tech CSE graduate, Co-Founder of SETORA Pvt Ltd, KSUM-funded builder, and full-stack/AI engineer (Python, React, FastAPI/Django, LangChain, Selenium, AWS). Ask me about SETORA, Smart Wipe, his internships, IEEE/GDSC leadership, or target roles!',
    action: { label: 'Explore Flagship Builds', sectionId: 'builds' },
  };
}

export default function AskStoryWidget({
  onSelectProject,
  onDownloadResume,
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [interactionId, setInteractionId] = useState(null);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Akshay's interactive portfolio guide. Ask anything about his internships, Smart Wipe, SETORA, AI builds, leadership, or role availability.",
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  const sendQuestion = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: trimmed }]);
    setInput('');

    // Try live Gemini backend proxy when available
    if (PROFILE.apiBaseUrl !== null) {
      setLoading(true);
      try {
        const res = await fetch(`${PROFILE.apiBaseUrl}/api/ask`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: trimmed,
            previousInteractionId: interactionId,
          }),
        });
        const data = await res.json();
        if (res.ok && data.source && data.source !== 'fallback' && data.answer) {
          if (data.interactionId) setInteractionId(data.interactionId);
          setMessages((prev) => [
            ...prev,
            { id: `a-${Date.now() + 1}`, role: 'assistant', text: data.answer },
          ]);
          setLoading(false);
          return;
        }
      } catch {
        // Fall back silently to grounded offline responder
      }
      setLoading(false);
    }

    const reply = resolveAnswer(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `a-${Date.now() + 1}`, role: 'assistant', ...reply },
    ]);
  };

  const handleAction = (action) => {
    if (action.project) {
      onSelectProject(action.project);
      setOpen(false);
      return;
    }
    if (action.sectionId) {
      document.getElementById(action.sectionId)?.scrollIntoView({ behavior: 'smooth' });
      setOpen(false);
    }
  };

  return (
    <div className="no-print fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass-card mb-3 w-[calc(100vw-2.5rem)] sm:w-96 rounded-2xl border border-white/15 shadow-2xl overflow-hidden flex flex-col max-h-[70vh]"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-white/10 bg-slate-900/80 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center text-cyan-300">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white leading-tight">
                    Ask My Story
                  </p>
                  <p className="font-mono text-[10px] text-emerald-400">
                    ● Grounded in Resume &amp; Builds
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close Ask My Story assistant"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 space-y-3 overflow-y-auto flex-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-cyan-500 text-slate-950 font-medium'
                        : 'bg-white/[0.06] border border-white/10 text-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.action && (
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => handleAction(msg.action)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-cyan-300 transition-colors cursor-pointer"
                      >
                        <span>{msg.action.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                      {msg.action.downloadPdf && (
                        <a
                          href={PROFILE.resumePdfPath}
                          download={PROFILE.resumePdfFilename}
                          onClick={() => onDownloadResume()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/30 text-amber-300 transition-colors"
                        >
                          <FileDown className="w-3 h-3" />
                          <span>PDF</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-xl px-3.5 py-2 text-xs font-mono bg-white/[0.06] border border-white/10 text-cyan-300">
                    Thinking...
                  </div>
                </div>
              )}
              <div ref={endRef} />

              {/* Preset Prompts */}
              <div className="pt-2 border-t border-white/10">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mb-2">
                  Quick Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendQuestion(prompt)}
                      className="text-left text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="p-3 border-t border-white/10 bg-slate-950/60 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about stack, SETORA, availability..."
                className="flex-1 bg-white/[0.04] border border-white/10 focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="p-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full font-medium text-xs sm:text-sm bg-slate-900/95 hover:bg-slate-800 text-white border border-cyan-400/40 shadow-lg shadow-cyan-500/15 backdrop-blur-md transition-all cursor-pointer"
      >
        <MessageSquareCode className="w-4 h-4 text-cyan-400" />
        <span>{open ? 'Close Guide' : 'Ask My Story'}</span>
      </button>
    </div>
  );
}
