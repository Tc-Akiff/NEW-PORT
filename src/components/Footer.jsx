import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-paper py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
        <div className="space-y-1">
          <div className="font-serif text-base text-ink">
            {profileData.fullName}
          </div>
          <div>
            {profileData.credentialBadge} · {profileData.location}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={profileData.platformUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink transition"
          >
            Infinite Vizual
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${profileData.email}`}
            className="hover:text-ink transition"
          >
            {profileData.email}
          </a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
