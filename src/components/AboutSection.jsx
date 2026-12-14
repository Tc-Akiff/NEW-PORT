import React from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { experienceTimeline, skillGroups } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-terracotta">
            02 · Background &amp; Capabilities
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
            Experience, Credentials &amp; Craft
          </h2>
          <p className="text-sm sm:text-base text-muted">
            Combining public-sector corporate media production with formal film
            training, MBOT technical accreditation, and digital curriculum design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Timeline */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted pb-2 border-b border-hairline">
              Experience, Accreditation &amp; Education
            </h3>

            <div className="space-y-4">
              {experienceTimeline.map((item) => {
                const Icon =
                  item.period === 'Education'
                    ? GraduationCap
                    : item.period === 'Accreditation'
                      ? Award
                      : Briefcase;

                return (
                  <div
                    key={item.title}
                    className="bg-surface border border-hairline rounded-2xl p-5 flex gap-4"
                  >
                    <div className="w-9 h-9 rounded-full bg-stone border border-hairline flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-ink" />
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <div className="text-xs font-mono text-terracotta">
                        {item.period}
                      </div>
                      <h4 className="font-serif text-xl text-ink leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs font-medium text-muted">
                        {item.organization}
                      </p>
                      <p className="text-sm text-muted leading-relaxed pt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Skills Matrix */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted pb-2 border-b border-hairline">
              Core Disciplines &amp; Toolset
            </h3>

            <div className="space-y-4">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="bg-surface border border-hairline rounded-2xl p-5 space-y-3"
                >
                  <h4 className="text-sm font-semibold text-ink">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg bg-paper border border-hairline text-xs text-ink"
                      >
                        {skill}
                      </span>
                    ))}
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
