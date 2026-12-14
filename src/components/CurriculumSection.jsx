import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Layers } from 'lucide-react';
import {
  communicationLayers,
  curriculumCenters,
  profileData,
} from '../data/portfolioData';

export default function CurriculumSection() {
  const [activeCenterId, setActiveCenterId] = useState(curriculumCenters[0].id);

  const activeCenter =
    curriculumCenters.find((c) => c.id === activeCenterId) || curriculumCenters[0];

  return (
    <section id="curriculum" className="py-16 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-terracotta">
              03 · Infinite Vizual Knowledge Architecture
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              6 Learning Centers &amp; 33 Industry Subjects
            </h2>
            <p className="text-sm sm:text-base text-muted">
              Structured curriculum and 3-layer strategic communication framework
              authored for Infinite Vizual.
            </p>
          </div>
          <a
            href={profileData.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink border border-hairline bg-surface px-4 py-2 rounded-full hover:border-ink transition self-start md:self-auto"
          >
            Open Infinite Vizual
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 3-Layer Communication Hub */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {communicationLayers.map((layer) => (
            <div
              key={layer.layer}
              className="bg-surface border border-hairline rounded-2xl p-5 space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent">
                <Layers className="w-3.5 h-3.5" />
                {layer.layer}
              </div>
              <h3 className="font-serif text-xl text-ink">{layer.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{layer.detail}</p>
            </div>
          ))}
        </div>

        {/* Interactive Center Tabs + Subject List */}
        <div className="bg-surface border border-hairline rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-hairline">
            {curriculumCenters.map((center) => {
              const isSelected = center.id === activeCenter.id;
              return (
                <button
                  key={center.id}
                  type="button"
                  onClick={() => setActiveCenterId(center.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium border text-left transition ${
                    isSelected
                      ? 'bg-ink text-white border-ink'
                      : 'bg-paper text-muted border-hairline hover:text-ink hover:border-ink/40'
                  }`}
                >
                  <span className="font-mono opacity-80 mr-1.5">{center.id}</span>
                  <span>{center.subtitle.split('·')[1]?.trim() || center.title}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-mono text-terracotta">
                  {activeCenter.id} · {activeCenter.subtitle}
                </span>
                <h3 className="font-serif text-2xl text-ink mt-0.5">
                  {activeCenter.title}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted">
                <BookOpen className="w-3.5 h-3.5" />
                {activeCenter.subjects.length} Modules
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeCenter.subjects.map((subj) => (
                <div
                  key={subj.code}
                  className="p-4 rounded-xl bg-paper border border-hairline flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-accent font-medium">{subj.code}</span>
                    <span className="text-muted">{subj.chapters}</span>
                  </div>
                  <div className="text-sm font-medium text-ink leading-snug">
                    {subj.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
