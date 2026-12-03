import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  FileDown,
  FileText,
  QrCode,
  Orbit,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Award,
  BadgeCheck,
  Copy,
  Check,
  Calendar,
} from 'lucide-react';
import {
  PROFILE,
  EDUCATION,
  EXPERIENCES,
  LEADERSHIP_TIMELINE,
  PROJECTS,
  SKILL_CATEGORIES,
  CERTIFICATIONS,
  RECOGNITIONS,
  TARGET_ROLES,
} from '../data/portfolioData';
import ContactSection from './ContactSection';

export default function StandardView({
  onDownloadResume,
  onOpenResumePreview,
  onOpenQrCard,
  onOpenOrbit,
  onSelectProject,
  copied,
  onCopyEmail,
  onCopyBrief,
  onChangeViewMode,
}) {
  return (
    <div id="hero" className="min-h-screen bg-[#F8FAFC] text-slate-900 pt-20 pb-16">
      {/* Top Executive Mode Strip */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
            <Briefcase className="w-4 h-4 text-sky-700 shrink-0" />
            <span>
              <strong>Standard Executive Layout</strong> — Structured two-column dossier for fast
              hiring &amp; HR review.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeViewMode('creative')}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            >
              Creative Story
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('technology')}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white cursor-pointer"
            >
              Tech IDE View
            </button>
          </div>
        </div>
      </div>

      {/* Two-Column Executive Dossier */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Candidate Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-22 space-y-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={`${import.meta.env.BASE_URL}photos/huddle-solo.jpg`}
                alt={PROFILE.name}
                className="w-16 h-16 rounded-xl object-cover object-top border border-slate-200 shrink-0"
              />
              <div>
                <h1 className="font-display text-xl font-bold text-slate-900">
                  {PROFILE.name}
                </h1>
                <p className="text-xs font-medium text-sky-700">
                  Founder &amp; CEO @ SETORA • Full-Stack &amp; AI
                </p>
                <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
                  ● Available Immediately (Hybrid / Remote)
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
              {PROFILE.subheadline}
            </p>

            {/* Primary Download & Actions */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              <a
                href={PROFILE.resumePdfPath}
                download={PROFILE.resumePdfFilename}
                onClick={() => onDownloadResume()}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-sky-700 hover:bg-sky-800 text-white text-xs font-semibold transition-colors"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Preview CV</span>
              </button>
              <button
                type="button"
                onClick={onOpenQrCard}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-sky-700" />
                <span>QR / vCard</span>
              </button>
              <button
                type="button"
                onClick={onOpenOrbit}
                className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
              >
                <Orbit className="w-3.5 h-3.5 text-amber-600" />
                <span>Orbit Story</span>
              </button>
              {PROFILE.calendlyUrl && (
                <a
                  href={PROFILE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold shadow-xs transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book 1:1 Call on Calendly</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Direct Info */}
            <div className="space-y-2.5 pt-4 border-t border-slate-100 text-xs text-slate-700">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 hover:text-sky-700 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  aria-label="Copy email"
                  className="p-1 rounded hover:bg-slate-100 text-slate-500 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-sky-700"
              >
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-700 hover:underline font-medium"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sky-700 hover:underline font-medium"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Target Roles */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
            <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              Target Roles
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {TARGET_ROLES.map((role) => (
                <span
                  key={role}
                  className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-medium"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-4 h-4 text-sky-700" />
              <h2 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
                Education
              </h2>
            </div>
            <p className="font-semibold text-sm text-slate-900">{EDUCATION.degree}</p>
            <p className="text-xs text-slate-600 mt-0.5">{EDUCATION.institution}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              {EDUCATION.university} ({EDUCATION.cohort})
            </p>
          </div>
        </aside>

        {/* Right Main Executive Content */}
        <div id="origin" className="lg:col-span-8 space-y-6 scroll-mt-24">
          {/* Experience */}
          <section
            id="trenches"
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs scroll-mt-24"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Work Experience &amp; Startup Founding
            </h2>
            <div className="space-y-5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      <p className="text-xs font-medium text-sky-700">
                        {exp.company} • {exp.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded self-start">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700 list-disc list-inside">
                    {exp.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Flagship Projects Table/Grid */}
          <section
            id="builds"
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs scroll-mt-24"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Key Engineering Builds
              </h2>
              <span className="text-xs text-slate-500">Click any project for case study</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left rounded-xl border border-slate-200 hover:border-sky-600 p-4 transition-colors cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-display text-sm font-bold text-slate-900 group-hover:text-sky-700">
                      {project.title}
                    </h3>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-700 shrink-0" />
                  </div>
                  <p className="text-[11px] font-mono text-amber-700 mb-1.5">
                    {project.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {project.story}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-mono text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Leadership & Recognitions */}
          <section
            id="leadership"
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs scroll-mt-24"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Leadership &amp; National Recognitions
            </h2>
            <div className="space-y-3 mb-6">
              {LEADERSHIP_TIMELINE.map((l) => (
                <div key={l.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{l.role}</p>
                    <p className="text-xs text-slate-600">{l.summary}</p>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 shrink-0">
                    {l.badge}
                  </span>
                </div>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
              {RECOGNITIONS.map((rec) => (
                <div key={rec.title} className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
                    <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{rec.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">{rec.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills & Certifications */}
          <section
            id="arsenal"
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs scroll-mt-24"
          >
            <h2 className="font-display text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4">
              Technical Skills &amp; Certifications
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm mb-5">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="flex flex-col sm:flex-row sm:gap-3">
                  <span className="font-semibold text-slate-900 sm:w-48 shrink-0">
                    {cat.title}:
                  </span>
                  <span className="text-slate-700">{cat.skills.join(', ')}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-100 grid sm:grid-cols-2 gap-2.5">
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="flex items-start gap-2 text-xs">
                  <BadgeCheck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-900">{c.title}</p>
                    <p className="text-slate-600">
                      {c.issuer} ({c.date})
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Clean Contact & Role-Fit Matcher */}
      <div className="mt-8">
        <ContactSection
          onDownloadResume={onDownloadResume}
          onOpenResumePreview={onOpenResumePreview}
          onOpenQrCard={onOpenQrCard}
          copied={copied}
          onCopyEmail={onCopyEmail}
          onCopyBrief={onCopyBrief}
        />
      </div>
    </div>
  );
}
