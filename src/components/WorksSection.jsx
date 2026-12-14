import React, { useState } from 'react';
import { ArrowUpRight, Film, Globe, Play, Sparkles } from 'lucide-react';
import { featuredPlatform, videoProjects } from '../data/portfolioData';

const FILTERS = [
  'All',
  'Film & Drama',
  'Government & Corporate',
  'Digital Platform',
];

export default function WorksSection({ onSelectVideo }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const showPlatform =
    activeFilter === 'All' || activeFilter === 'Digital Platform';
  const filteredVideos =
    activeFilter === 'All'
      ? videoProjects
      : activeFilter === 'Digital Platform'
        ? []
        : videoProjects.filter((item) => item.category === activeFilter);

  return (
    <section id="works" className="py-16 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-terracotta">
              01 · Selected Works &amp; Filmography
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              Films, Corporate Productions &amp; Digital Platforms
            </h2>
            <p className="text-sm sm:text-base text-muted">
              A curated body of published films, official PSUKPP festive and
              documentary works, and the Infinite Vizual educational platform.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                    active
                      ? 'bg-ink text-white border-ink'
                      : 'bg-surface text-muted border-hairline hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Digital Platform Spotlight */}
        {showPlatform && (
          <article className="bg-surface border border-hairline rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone border border-hairline text-xs font-mono text-ink">
                <Globe className="w-3.5 h-3.5 text-accent" />
                Featured Digital Platform
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
                {featuredPlatform.title}
              </h3>
              <p className="text-xs font-mono uppercase tracking-wider text-muted">
                {featuredPlatform.subtitle}
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {featuredPlatform.summary}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={featuredPlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-white text-xs font-medium hover:bg-accent transition"
                >
                  Visit Live Platform
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#curriculum"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-hairline bg-paper text-ink text-xs font-medium hover:border-ink transition"
                >
                  Browse 33 Subjects
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-paper border border-hairline rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted">
                <Sparkles className="w-3.5 h-3.5 text-terracotta" />
                Platform Architecture
              </div>
              <ul className="space-y-2.5">
                {featuredPlatform.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-ink leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        )}

        {/* Video Works Grid */}
        {filteredVideos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((project, index) => (
              <article
                key={project.id}
                className="group bg-surface border border-hairline rounded-2xl overflow-hidden flex flex-col hover:border-ink/35 transition"
              >
                {/* Thumbnail */}
                <button
                  type="button"
                  onClick={() => onSelectVideo(project)}
                  className="relative aspect-video w-full overflow-hidden bg-stone text-left cursor-pointer"
                  aria-label={`Watch ${project.title}`}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/35 transition flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/95 text-ink flex items-center justify-center shadow-sm group-hover:scale-105 transition">
                      <Play className="w-4 h-4 fill-ink ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-paper/95 text-ink text-[11px] font-mono">
                      {project.year}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-ink/85 text-white text-[11px] font-medium">
                      {project.badge}
                    </span>
                  </div>
                </button>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-muted">
                      <span>{project.categoryLabel}</span>
                      <span>{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="font-serif text-xl text-ink leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-accent">
                      Role: {project.role}
                    </p>
                    <p className="text-sm text-muted leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-hairline">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md bg-paper border border-hairline text-[11px] text-muted"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectVideo(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-terracotta transition"
                      >
                        <Film className="w-3.5 h-3.5" />
                        Watch Film
                      </button>
                      <a
                        href={project.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink transition"
                      >
                        YouTube
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
