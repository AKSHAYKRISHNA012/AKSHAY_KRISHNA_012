import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, Layers, Github, Star, Camera } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  RECRUITER_LENSES,
  GITHUB_FALLBACK_REPOS,
  PROFILE,
  GALLERY_PHOTOS,
} from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import ChapterBridge from './ChapterBridge';

const HACKATHON_PHOTO_IDS = ['acsia-hackathon', 'hackathon-sprint', 'pitch-jury-panel'];

export default function BuildsSection({
  activeLens,
  selectedProject,
  onSelectProject,
  onOpenPhoto,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [githubRepos, setGithubRepos] = useState(GITHUB_FALLBACK_REPOS);
  const [liveSynced, setLiveSynced] = useState(false);

  const lensObj =
    RECRUITER_LENSES.find((l) => l.id === activeLens) || RECRUITER_LENSES[0];

  // Live GitHub public repos fetch with graceful fallback
  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    fetch(
      'https://api.github.com/users/AKSHAYKRISHNA012/repos?sort=updated&per_page=3',
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub API'))))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) {
          setGithubRepos(
            data.map((repo) => ({
              name: repo.name,
              description:
                repo.description ||
                'Engineering build on GitHub (@AKSHAYKRISHNA012).',
              language: repo.language || 'Code',
              stars: repo.stargazers_count || 0,
              url: repo.html_url,
            }))
          );
          setLiveSynced(true);
        }
      })
      .catch(() => {
        // Keep curated fallback silently when offline or rate-limited
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  // Order lens-highlighted projects first when a specific lens is active
  const orderedProjects =
    activeLens === 'all'
      ? filteredProjects
      : [...filteredProjects].sort((a, b) => {
          const aMatch = lensObj.featuredProjects.includes(a.id) ? 0 : 1;
          const bMatch = lensObj.featuredProjects.includes(b.id) ? 0 : 1;
          return aMatch - bMatch;
        });

  return (
    <section
      id="builds"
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
            <span>Chapter 03</span>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400">The Builds</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-5">
            Flagship Projects &amp; Case Studies
          </h2>
          <blockquote className="text-base sm:text-lg text-slate-300 leading-relaxed border-l-2 border-cyan-400/70 pl-5 italic">
            &ldquo;Every project started with a specific bottleneck—whether securing cloud deletion,
            empowering farmers, or automating search intelligence.&rdquo;
          </blockquote>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white bg-white/[0.04] border border-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 -z-0"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {activeLens !== 'all' && (
            <span className="font-mono text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 px-3 py-1.5 rounded-lg self-start sm:self-center">
              Sorted for {lensObj.label}
            </span>
          )}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          <AnimatePresence mode="popLayout">
            {orderedProjects.map((project) => {
              const isAmber = project.accent === 'amber';
              const isLensMatch =
                activeLens !== 'all' && lensObj.featuredProjects.includes(project.id);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`glass-card-interactive rounded-2xl p-6 flex flex-col justify-between cursor-pointer group ${
                    isLensMatch ? 'border-cyan-400/45 shadow-lg shadow-cyan-500/10' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                            isAmber
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'
                          }`}
                        >
                          {project.badge}
                        </span>
                        {isLensMatch && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                            Lens Match
                          </span>
                        )}
                        {(project.id === 'smart-wipe' || project.id === 'seo-intelligence') && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-400/35 text-cyan-200">
                            Interactive Lab
                          </span>
                        )}
                      </div>
                      <span className="p-1.5 rounded-lg bg-white/[0.04] text-slate-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/10 transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <p className="font-mono text-xs text-slate-400 mb-1">
                      {project.subtitle}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      {project.story}
                    </p>

                    <div className="flex items-start gap-2 text-xs text-amber-300/90 bg-amber-500/[0.06] border border-amber-500/20 rounded-xl p-3 mb-5">
                      <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                      <span>{project.highlight}</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-300"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs font-mono text-cyan-400 group-hover:text-cyan-300">
                      <span className="inline-flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5" />
                        Architecture &amp; Stack
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform">
                        Open Case Study →
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Hackathons & Live Build Sprints Visual Proof */}
        <div className="mb-12">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-cyan-400">
              <Camera className="w-4 h-4" />
              <span>Hackathons &amp; Live Build Sprints</span>
            </div>
            <a
              href="#gallery"
              className="font-mono text-xs text-slate-400 hover:text-cyan-300 transition-colors"
            >
              View all 32 moments →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HACKATHON_PHOTO_IDS.map((id) => {
              const photo = GALLERY_PHOTOS.find((p) => p.id === id);
              if (!photo) return null;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenPhoto(photo.id)}
                  className="glass-card-interactive rounded-2xl overflow-hidden text-left group cursor-pointer"
                >
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        photo.objectPosition || 'object-center'
                      } group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-80" />
                    <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 border border-white/15 text-cyan-300">
                      {photo.venue}
                    </span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-display text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {photo.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live GitHub Activity Bar */}
        <div className="glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2.5">
              <Github className="w-5 h-5 text-cyan-400" />
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  GitHub Repositories (@AKSHAYKRISHNA012)
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {liveSynced
                    ? '● Live synced via GitHub REST API'
                    : '● Curated engineering highlights'}
                </p>
              </div>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-cyan-300 transition-colors"
            >
              <span>Explore All Repos</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {githubRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-cyan-400/35 p-4 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-sm font-semibold text-white group-hover:text-cyan-300 truncate">
                      {repo.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 mb-3">
                    {repo.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-cyan-300">{repo.language}</span>
                  {typeof repo.stars === 'number' && (
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400" />
                      {repo.stars}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </div>

        <ChapterBridge
          nextId="arsenal"
          nextLabel="Chapter 04"
          nextTitle="The Arsenal — Skills, Honors & Gallery"
        />
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => onSelectProject(null)}
      />
    </section>
  );
}
