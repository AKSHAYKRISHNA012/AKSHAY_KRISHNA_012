import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  Send,
  FileDown,
  FileText,
  Github,
  Linkedin,
  Phone,
  Sparkles,
  Loader2,
  QrCode,
  Calendar,
  Video,
  Clock,
  Globe,
  ChevronDown,
} from 'lucide-react';
import { PROFILE, TARGET_ROLES } from '../data/portfolioData';
import RoleFitMatcher from './RoleFitMatcher';

export default function ContactSection({
  onDownloadResume,
  onOpenResumePreview,
  onOpenQrCard,
  copied,
  onCopyEmail,
  onCopyBrief,
}) {
  const [selectedRole, setSelectedRole] = useState(TARGET_ROLES[0]);
  const [showCalendlyEmbed, setShowCalendlyEmbed] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    opportunityType: TARGET_ROLES[0],
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState('local');
  const [submitError, setSubmitError] = useState('');

  const handleRolePillClick = (role) => {
    setSelectedRole(role);
    setFormData((prev) => ({ ...prev, opportunityType: role }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setSubmitError('');

    // 1. Try custom Node + SQLite backend if configured (or running locally)
    if (PROFILE.apiBaseUrl !== null) {
      setSubmitting(true);
      try {
        const res = await fetch(`${PROFILE.apiBaseUrl}/api/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          setDeliveryMode('backend');
          setSubmitted(true);
          setSubmitting(false);
          return;
        }
      } catch {
        // Fall through gracefully to Web3Forms / mailto if backend isn't running
      }
      setSubmitting(false);
    }

    if (PROFILE.web3formsKey) {
      setSubmitting(true);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: PROFILE.web3formsKey,
            subject: `[AKSHAY.DEV] ${formData.opportunityType} — ${formData.name}`,
            from_name: formData.name,
            email: formData.email,
            opportunity_type: formData.opportunityType,
            message: formData.message,
          }),
        });
        const data = await res.json();
        if (data.success) {
          setDeliveryMode('web3forms');
          setSubmitted(true);
        } else {
          setSubmitError(
            'Could not reach mail relay right now—use "Open in Email Client" below or try again.'
          );
          setDeliveryMode('local');
          setSubmitted(true);
        }
      } catch {
        setSubmitError(
          'Network unavailable—your message is ready to send via your default email client below.'
        );
        setDeliveryMode('local');
        setSubmitted(true);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setDeliveryMode('local');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError('');
    setFormData({
      name: '',
      email: '',
      opportunityType: selectedRole,
      message: '',
    });
  };

  return (
    <section
      id="connect"
      className="relative py-20 sm:py-28 scroll-mt-16 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">
            <span>Chapter 05</span>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">The Next Chapter</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
            Let&apos;s Build What&apos;s Next
          </h2>
          <blockquote className="text-base sm:text-lg text-slate-300 leading-relaxed border-l-2 border-amber-400/70 pl-5 italic">
            &ldquo;Whether you&apos;re building an engineering team, scaling a product, or looking
            for someone who can own both code and coordination—let&apos;s build the next chapter
            together.&rdquo;
          </blockquote>
        </motion.div>

        {/* Interactive Role-Fit Matcher */}
        <RoleFitMatcher onCopyBrief={onCopyBrief} />

        {/* Target Roles Pill Cloud */}
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
            Target Roles (Click any role to pre-fill inquiry)
          </p>
          <div className="flex flex-wrap gap-2.5">
            {TARGET_ROLES.map((role) => {
              const isSelected = formData.opportunityType === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRolePillClick(role)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200 shadow-sm shadow-cyan-500/20'
                      : 'bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured 1:1 Meeting Spotlight Banner (Calendly) */}
        {PROFILE.calendlyUrl && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="mb-10 rounded-2xl border border-amber-400/35 bg-gradient-to-br from-amber-500/[0.11] via-[#0B1120] to-cyan-500/[0.08] p-6 sm:p-7 shadow-xl shadow-amber-500/5"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/35 text-amber-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Live Calendar • Calendly Sync</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2.5">
                  <Video className="w-6 h-6 text-amber-400 shrink-0" />
                  <span>Book a 1:1 Video Meeting with Akshay</span>
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Pick a time directly on my calendar for software/AI engineering interviews,
                  technical architecture walkthroughs, or startup &amp; SETORA collaborations.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10">
                    <Clock className="w-3.5 h-3.5 text-amber-300" />
                    <span>Instant Confirmation</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10">
                    <Globe className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Auto Local Timezone</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10">
                    <Video className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Calendar &amp; Meet Link</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={PROFILE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 shadow-lg shadow-amber-500/25 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book 1:1 on Calendly</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowCalendlyEmbed((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-medium text-xs sm:text-sm text-cyan-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 transition-all cursor-pointer"
                >
                  <span>{showCalendlyEmbed ? 'Hide Inline Calendar' : 'Open Calendar Inline'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showCalendlyEmbed ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>
            </div>

            {showCalendlyEmbed && (
              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="rounded-xl overflow-hidden border border-white/15 bg-[#070B14]">
                  <iframe
                    title="Book 1:1 Meeting with Akshay Krishna A on Calendly"
                    src={`${PROFILE.calendlyUrl}?hide_gdpr_banner=1&background_color=070b14&text_color=e2e8f0&primary_color=fbbf24`}
                    className="w-full h-[640px] border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Contact & Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>

              {/* Email + One-Click Copy */}
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-sm sm:text-base font-medium text-white hover:text-cyan-300 transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </div>

              {/* GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-cyan-400/35 p-4 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-white/[0.06] text-white">
                    <Github className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-400">GitHub</p>
                    <p className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                      {PROFILE.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-cyan-400/35 p-4 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-cyan-500/10 text-cyan-300">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-400">LinkedIn</p>
                    <p className="text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                      {PROFILE.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-300 transition-colors" />
              </a>

              {/* Calendly 1:1 Booking */}
              {PROFILE.calendlyUrl && (
                <a
                  href={PROFILE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-amber-500/[0.06] hover:bg-amber-500/[0.12] border border-amber-400/25 hover:border-amber-400/50 p-4 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-lg bg-amber-500/15 text-amber-300">
                      <Calendar className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-amber-300/90">Calendly • 1:1 Call</p>
                      <p className="text-sm font-medium text-white group-hover:text-amber-200 transition-colors">
                        calendly.com/akshaykrishna-a-2002
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}

              {/* Phone & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 p-3.5 transition-colors"
                >
                  <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-400">Phone</p>
                    <p className="text-sm font-medium text-white">{PROFILE.phone}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                  <span className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-400">Location</p>
                    <p className="text-sm font-medium text-white">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              {/* Direct PDF Download + Preview + QR */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <a
                  href={PROFILE.resumePdfPath}
                  download={PROFILE.resumePdfFilename}
                  onClick={() => onDownloadResume()}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-semibold text-xs sm:text-sm bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>PDF CV</span>
                </a>
                <a
                  href="#resume"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenResumePreview();
                  }}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-semibold text-xs sm:text-sm bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span>Preview</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenQrCard}
                  className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-semibold text-xs sm:text-sm bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-amber-300 transition-all cursor-pointer"
                >
                  <QrCode className="w-4 h-4" />
                  <span>QR / vCard</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8 h-full">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300 mb-5">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">
                    {deliveryMode === 'backend'
                      ? `Saved & Logged, ${formData.name}!`
                      : deliveryMode === 'web3forms'
                      ? `Delivered to Akshay, ${formData.name}!`
                      : `Message Ready, ${formData.name}!`}
                  </h3>
                  <p className="text-slate-300 text-sm sm:text-base max-w-md mb-6 leading-relaxed">
                    {submitError
                      ? submitError
                      : deliveryMode === 'backend'
                      ? `Your inquiry regarding ${formData.opportunityType} has been saved to Akshay's backend database.`
                      : deliveryMode === 'web3forms'
                      ? `Your inquiry regarding ${formData.opportunityType} has been emailed directly to ${PROFILE.email}.`
                      : `Thank you for reaching out regarding ${formData.opportunityType}. Click below to dispatch directly via your email client or copy ${PROFILE.email}.`}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `[${formData.opportunityType}] Inquiry from ${formData.name}`
                      )}&body=${encodeURIComponent(
                        `Hi Akshay,\n\n${formData.message}\n\nBest,\n${formData.name} (${formData.email})`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white text-sm font-medium transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      Start a Conversation
                    </h3>
                    <span className="font-mono text-xs text-emerald-400">
                      ● Open to opportunities
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, email: e.target.value }))
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-role"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                    >
                      Role / Opportunity Type
                    </label>
                    <select
                      id="contact-role"
                      value={formData.opportunityType}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          opportunityType: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-[#0F1624] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white transition-colors"
                    >
                      {TARGET_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                      <option value="Startup Collaboration / Advisory">
                        Startup Collaboration / Advisory
                      </option>
                      <option value="General Engineering Inquiry">
                        General Engineering Inquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell me about the team, product, or problem you're solving..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, message: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder:text-slate-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 disabled:opacity-60 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
