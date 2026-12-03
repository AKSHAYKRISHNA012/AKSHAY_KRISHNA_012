import { FileDown, Briefcase, Orbit } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function StandardSummaryBar({ onOpenOrbit, onDownloadResume }) {
  return (
    <div className="no-print border-b border-slate-200 bg-slate-100/90 pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 font-medium">
          <Briefcase className="w-3.5 h-3.5 text-sky-700" />
          <span>
            <strong>Standard Executive View</strong> — Clean distraction-free layout for
            recruiters &amp; hiring managers
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenOrbit}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-slate-300 text-slate-700 hover:text-sky-700 font-medium transition-colors cursor-pointer"
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>View Orbit Story</span>
          </button>
          <a
            href={PROFILE.resumePdfPath}
            download={PROFILE.resumePdfFilename}
            onClick={() => onDownloadResume()}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-sky-700 hover:bg-sky-800 text-white font-semibold transition-colors"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
