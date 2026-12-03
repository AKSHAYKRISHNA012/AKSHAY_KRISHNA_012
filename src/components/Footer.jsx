import { Github, Linkedin, Mail, ArrowUp, QrCode } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import BackendStatusPill from './BackendStatusPill';

export default function Footer({ onOpenQrCard }) {
  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#070A12] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm font-semibold text-white tracking-wider">
            {PROFILE.brand}
          </p>
          <p className="text-xs text-slate-400 mt-1 mb-2.5">
            Crafted for Akshay Krishna A • Thiruvananthapuram, Kerala
          </p>
          <BackendStatusPill />
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send Email"
            className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onOpenQrCard}
            aria-label="Open Networking QR and Contact Card"
            title="Save Contact QR / vCard"
            className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
          >
            <QrCode className="w-4 h-4" />
          </button>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-300 hover:text-white transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
