import React, { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Works', href: '#works' },
    { label: 'About', href: '#about' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-md border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-3 text-ink hover:opacity-80 transition"
        >
          <span className="w-8 h-8 rounded-full border border-ink flex items-center justify-center font-serif text-sm font-semibold">
            {profileData.monogram}
          </span>
          <span className="font-serif text-lg tracking-tight font-medium">
            {profileData.shortName}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm text-muted">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-ink bg-ink text-white text-xs font-medium hover:bg-accent hover:border-accent transition"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume / CV
          </button>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-ink bg-ink text-white text-xs font-medium"
          >
            <FileText className="w-3.5 h-3.5" />
            CV
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-hairline text-ink hover:bg-stone transition"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-hairline bg-paper px-5 py-4 space-y-3">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm text-ink py-1.5 border-b border-hairline/60 last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
