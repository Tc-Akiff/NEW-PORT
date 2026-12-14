import React, { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  experienceTimeline,
  profileData,
  skillGroups,
  videoProjects,
} from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const lines = [
      profileData.fullName.toUpperCase(),
      profileData.roleTitle,
      `${profileData.location} | ${profileData.email} | ${profileData.phone}`,
      `${profileData.credentialBadge} — ${profileData.credentialField}`,
      `Portfolio Platform: ${profileData.platformUrl}`,
      '',
      'PROFILE SUMMARY',
      profileData.bio,
      '',
      'EXPERIENCE, ACCREDITATION & EDUCATION',
      ...experienceTimeline.map(
        (e) => `- [${e.period}] ${e.title} | ${e.organization}\n  ${e.description}`
      ),
      '',
      'SELECTED FILMOGRAPHY & PRODUCTIONS',
      ...videoProjects.map(
        (v) => `- ${v.title} (${v.year}) — ${v.role} | ${v.youtubeUrl}`
      ),
      '',
      'SKILLS & SOFTWARE',
      ...skillGroups.map((g) => `- ${g.category}: ${g.items.join(', ')}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Muhammad-Akiff-Azraei.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae"
    >
      <div
        id="printable-resume"
        className="w-full max-w-3xl bg-surface border border-hairline rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="no-print px-5 py-3.5 border-b border-hairline bg-paper flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-wider text-muted">
            Curriculum Vitae · {profileData.shortName}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-hairline bg-surface text-xs font-medium text-ink hover:border-ink transition"
            >
              <Download className="w-3.5 h-3.5" />
              Download .TXT
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink text-white text-xs font-medium hover:bg-accent transition"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-1.5 rounded-full border border-hairline text-ink hover:bg-stone transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable CV Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-6 text-ink">
          <div className="border-b border-hairline pb-5 space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium">
              {profileData.fullName}
            </h2>
            <p className="text-sm font-medium text-terracotta">
              {profileData.roleTitle}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-muted pt-1">
              <span>{profileData.location}</span>
              <span>·</span>
              <span>{profileData.email}</span>
              <span>·</span>
              <span>{profileData.phone}</span>
              <span>·</span>
              <span>{profileData.credentialBadge}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
              Profile
            </h3>
            <p className="text-sm leading-relaxed text-ink/90">
              {profileData.bio}
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
              Experience, Accreditation &amp; Education
            </h3>
            <div className="space-y-3">
              {experienceTimeline.map((item) => (
                <div key={item.title} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-ink">
                      {item.title}
                    </span>
                    <span className="text-xs font-mono text-muted">
                      {item.period}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-accent">
                    {item.organization}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
              Selected Filmography &amp; Productions
            </h3>
            <ul className="space-y-1.5 text-xs">
              {videoProjects.map((v) => (
                <li key={v.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong className="text-ink">{v.title}</strong> ({v.year}) —{' '}
                    <span className="text-muted">{v.role}</span>
                  </span>
                  <span className="font-mono text-muted">{v.badge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted">
              Skills &amp; Software
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {skillGroups.map((group) => (
                <div key={group.category} className="space-y-1">
                  <div className="text-xs font-semibold text-ink">
                    {group.category}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">
                    {group.items.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
