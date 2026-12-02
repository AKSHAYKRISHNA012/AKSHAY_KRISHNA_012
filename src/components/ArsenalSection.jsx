import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Smartphone,
  Server,
  BrainCircuit,
  CloudCog,
  Database,
  Compass,
  Award,
  BookOpen,
  Trophy,
  BadgeCheck,
  ShieldCheck,
  Mic,
  Camera,
  Maximize2,
  ChevronDown,
  Tv,
  ArrowUpRight,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  RECOGNITIONS,
  CERTIFICATIONS,
  CONFERENCES_AND_WRITING,
  GALLERY_PHOTOS,
  GALLERY_CATEGORIES,
  FEATURED_VIDEO,
} from '../data/portfolioData';
import CapabilityRadar from './CapabilityRadar';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Smartphone,
  backend: Server,
  ai: BrainCircuit,
  cloud: CloudCog,
  databases: Database,
  product: Compass,
};

const RECOGNITION_ICONS = [Award, Trophy, ShieldCheck, BookOpen];

export default function ArsenalSection({ onOpenPhoto }) {
  const [focusedCategory, setFocusedCategory] = useState('all');
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const filteredPhotos =
    galleryCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === galleryCategory);

  const visiblePhotos = showAllPhotos ? filteredPhotos : filteredPhotos.slice(0, 6);

  return (
    <section
      id="arsenal"
      className="relative py-20 sm:py-28 scroll-mt-16 border-t border-white/[0.06]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-3">
              <span>Chapter 04</span>
              <span className="text-slate-600">/</span>
              <span className="text-amber-400">The Arsenal</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
              Technical &amp; Product Capabilities
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Full-stack engineering depth paired with AI systems, cloud/QA automation, and
              product coordination.
            </p>
          </div>

          {/* Interactive Constellation Selector */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFocusedCategory('all')}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                focusedCategory === 'all'
                  ? 'bg-cyan-400 text-slate-950 font-semibold'
                  : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white'
              }`}
            >
              All Domains ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  setFocusedCategory((prev) => (prev === cat.id ? 'all' : cat.id))
                }
                className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-all cursor-pointer ${
                  focusedCategory === cat.id
                    ? cat.accent === 'amber'
                      ? 'bg-amber-400 text-slate-950 font-semibold'
                      : 'bg-cyan-400 text-slate-950 font-semibold'
                    : 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 5-Axis Engineering Capability Radar */}
        <CapabilityRadar
          focusedCategory={focusedCategory}
          onSelectCategory={setFocusedCategory}
        />

        {/* Categorized Matrix / Interactive Skill Constellation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const isAmber = category.accent === 'amber';
            const isHighlighted =
              focusedCategory === 'all' || focusedCategory === category.id;
            const isLastOdd = idx === SKILL_CATEGORIES.length - 1;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() =>
                  setFocusedCategory((prev) =>
                    prev === category.id ? 'all' : category.id
                  )
                }
                className={`glass-card rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                  isLastOdd ? 'md:col-span-2 lg:col-span-3' : ''
                } ${
                  isHighlighted
                    ? focusedCategory === category.id
                      ? isAmber
                        ? 'border-amber-400/50 bg-amber-500/[0.05] shadow-lg shadow-amber-500/10'
                        : 'border-cyan-400/50 bg-cyan-500/[0.05] shadow-lg shadow-cyan-500/10'
                      : 'hover:border-white/20'
                    : 'opacity-40 scale-[0.99]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center border ${
                        isAmber
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                          : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    {category.skills.length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`font-mono text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                        isAmber
                          ? 'bg-amber-500/[0.06] border-amber-500/20 text-slate-200 hover:border-amber-400/50 hover:text-amber-200'
                          : 'bg-cyan-500/[0.06] border-cyan-500/20 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Recognition Strip */}
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400 mb-5">
            <Award className="w-4 h-4" />
            <span>Recognition &amp; Creative Milestones</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RECOGNITIONS.map((rec, idx) => {
              const RecIcon = RECOGNITION_ICONS[idx % RECOGNITION_ICONS.length];
              const isAmber = rec.accent === 'amber';

              return (
                <motion.div
                  key={rec.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-card-interactive rounded-2xl p-5 flex items-start gap-4"
                >
                  <div
                    className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border ${
                      isAmber
                        ? 'bg-amber-500/15 border-amber-400/35 text-amber-300'
                        : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300'
                    }`}
                  >
                    <RecIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-white mb-1">
                      {rec.title}
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {rec.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certifications Strip */}
        <div className="mb-12">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-5">
            <BadgeCheck className="w-4 h-4" />
            <span>Certifications &amp; Specialized Training</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="glass-card rounded-xl p-4 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-sm font-bold text-white mb-1">
                    {cert.title}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">{cert.issuer}</p>
                </div>
                <span className="mt-3 inline-block font-mono text-[11px] text-cyan-300">
                  {cert.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Conferences, Summits & Publications */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400 mb-5">
            <Mic className="w-4 h-4" />
            <span>Talks, Summits &amp; Publications</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONFERENCES_AND_WRITING.map((item) => {
              const isAmber = item.accent === 'amber';
              return (
                <div
                  key={item.title}
                  className="glass-card rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                          isAmber
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                            : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">
                        {item.venue}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-bold text-white mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual Proof Gallery — Summits, Awards & Press */}
        <div id="gallery" className="scroll-mt-24 pt-10 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">
                <Camera className="w-4 h-4" />
                <span>Visual Proof • 32 Captured Moments</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                In the Field — Summits, Awards &amp; Press
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                From IndiaAI Summit, ISRO Mahendragiri, UST, Raj Bhavan &amp; Bharat Mandapam to
                Acsia Hackathon, PERµTE, KSUM IDEA FEST, Huddle Global, TinkerHub &amp; IEDC. Click any photo to expand.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = galleryCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setGalleryCategory(cat);
                      setShowAllPhotos(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-cyan-400 text-slate-950 border-cyan-300 font-semibold'
                        : 'bg-white/[0.04] border-white/10 text-slate-300 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePhotos.map((photo) => (
              <motion.button
                key={photo.id}
                layout
                type="button"
                onClick={() => onOpenPhoto(photo.id)}
                className="glass-card-interactive rounded-2xl overflow-hidden text-left group cursor-pointer flex flex-col"
              >
                <div className="relative h-52 w-full overflow-hidden bg-slate-950">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      photo.objectPosition || 'object-center'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-black/15 to-transparent opacity-85" />
                  <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 border border-white/15 text-amber-300">
                    {photo.category}
                  </span>
                  <span className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-950/75 border border-white/15 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />
                  </span>
                  <span className="absolute bottom-3 left-3 right-3 font-mono text-[11px] text-cyan-300 truncate">
                    {photo.venue}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                      {photo.title}
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {filteredPhotos.length > 6 && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllPhotos((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs bg-white/[0.05] hover:bg-cyan-500/15 border border-white/15 hover:border-cyan-400/40 text-white transition-all cursor-pointer"
              >
                <span>
                  {showAllPhotos
                    ? 'Show Fewer Photos'
                    : `Show All ${filteredPhotos.length} Moments (${filteredPhotos.length - 6} more)`}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-cyan-400 transition-transform ${
                    showAllPhotos ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* Featured Media & Broadcast Video (After Photo Section) */}
        <div id="media-feature" className="mt-14 pt-10 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                <Tv className="w-4 h-4" />
                <span>{FEATURED_VIDEO.badge} • {FEATURED_VIDEO.source}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {FEATURED_VIDEO.title}
              </h3>
              <p className="text-sm text-slate-300 mt-1.5 max-w-2xl">
                {FEATURED_VIDEO.description}
              </p>
            </div>
            <a
              href={FEATURED_VIDEO.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-white/[0.05] hover:bg-amber-500/15 border border-white/15 hover:border-amber-400/40 text-amber-300 transition-colors self-start sm:self-center shrink-0"
            >
              <span>Watch on YouTube</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="glass-card rounded-2xl p-3 sm:p-4 border border-white/15 overflow-hidden">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950">
              <iframe
                src={FEATURED_VIDEO.embedUrl}
                title={FEATURED_VIDEO.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <div className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span className="truncate">{FEATURED_VIDEO.originalTitle}</span>
              <span className="font-mono text-[11px] text-cyan-300 shrink-0">
                Broadcast: {FEATURED_VIDEO.source}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
