import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileText, MapPin, ShieldCheck } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono uppercase tracking-wider text-muted">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <MapPin className="w-3.5 h-3.5 text-terracotta" />
                {profileData.location}
              </span>
              <span className="text-hairline">|</span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                {profileData.credentialBadge}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium tracking-wide uppercase text-terracotta">
                {profileData.fullName}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight font-normal text-ink">
                Visual Designer, Cinematographer &amp; Multimedia Technologist.
              </h1>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
              {profileData.bio}
            </p>

            <div className="p-4 rounded-xl bg-stone/70 border border-hairline max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-wider text-muted mb-1">
                Current Appointment
              </p>
              <p className="text-sm font-medium text-ink">
                {profileData.currentPosition}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-accent transition"
              >
                Explore Selected Works
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-ink/25 bg-surface text-ink text-sm font-medium hover:border-ink transition"
              >
                <FileText className="w-4 h-4" />
                View / Download CV
              </button>
              <a
                href={profileData.platformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-muted hover:text-ink transition"
              >
                Infinite Vizual
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Portrait & Credentials Frame */}
          <div className="lg:col-span-4">
            <div className="bg-surface border border-hairline rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-stone border border-hairline relative flex items-center justify-center">
                {!imgFailed ? (
                  <img
                    src={profileData.portraitUrl}
                    alt={profileData.fullName}
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6 space-y-2">
                    <span className="w-16 h-16 rounded-full border border-ink/20 bg-paper flex items-center justify-center font-serif text-2xl text-ink">
                      {profileData.monogram}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-muted">
                      {profileData.shortName}
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {profileData.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3 rounded-xl bg-paper border border-hairline"
                  >
                    <div className="font-serif text-lg font-medium text-ink">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
