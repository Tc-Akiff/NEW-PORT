import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="w-full max-w-4xl bg-surface border border-hairline rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-hairline flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-mono text-terracotta">
              {video.year} · {video.badge}
            </p>
            <h3 className="font-serif text-xl text-ink truncate">
              {video.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-hairline text-xs font-medium text-ink hover:border-ink transition"
            >
              Open on YouTube
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="p-2 rounded-full border border-hairline text-ink hover:bg-stone transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="aspect-video w-full bg-ink">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="px-5 py-4 bg-paper space-y-1">
          <p className="text-xs font-medium text-accent">Role: {video.role}</p>
          <p className="text-sm text-muted">{video.description}</p>
        </div>
      </div>
    </div>
  );
}
