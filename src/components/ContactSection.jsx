import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: 'Corporate / Government Video',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${formState.projectType} — ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\nTopic: ${formState.projectType}\n\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-terracotta">
                04 · Contact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
                Let’s Collaborate
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                Open for creative direction, cinematography, corporate video
                production, live-streaming consultation, and multimedia collaborations.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-surface border border-hairline flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-stone flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-ink" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted">Email</div>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="text-sm font-medium text-ink hover:underline truncate block"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-2.5 py-1.5 rounded-lg border border-hairline bg-paper text-xs text-muted hover:text-ink inline-flex items-center gap-1 shrink-0 transition"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={profileData.phoneHref}
                className="p-4 rounded-2xl bg-surface border border-hairline flex items-center gap-3 hover:border-ink/40 transition"
              >
                <div className="w-9 h-9 rounded-full bg-stone flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-ink" />
                </div>
                <div>
                  <div className="text-xs text-muted">Phone</div>
                  <div className="text-sm font-medium text-ink">
                    {profileData.phone}
                  </div>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-surface border border-hairline flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-stone flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-ink" />
                </div>
                <div>
                  <div className="text-xs text-muted">Location</div>
                  <div className="text-sm font-medium text-ink">
                    {profileData.location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-hairline rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-4 py-6">
                  <div className="w-11 h-11 rounded-full bg-stone border border-hairline flex items-center justify-center">
                    <Check className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-serif text-2xl text-ink">
                    Inquiry Ready to Send
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    Thank you, <span className="text-ink font-medium">{formState.name}</span>.
                    Because this portfolio is a static site, click below to dispatch your
                    formatted message directly via your email client to{' '}
                    <span className="font-mono text-ink">{profileData.email}</span>.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-accent transition"
                    >
                      <Send className="w-4 h-4" />
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: '',
                          email: '',
                          projectType: 'Corporate / Government Video',
                          message: '',
                        });
                      }}
                      className="px-5 py-2.5 rounded-full border border-hairline bg-paper text-sm font-medium text-ink hover:border-ink transition"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-muted"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="e.g. Sarah Ahmad"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-hairline text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-muted"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="you@domain.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-hairline text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-medium text-muted"
                    >
                      Project / Inquiry Type
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={formState.projectType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-hairline text-sm text-ink focus:outline-none focus:border-ink"
                    >
                      <option>Corporate / Government Video</option>
                      <option>Short Film / Cinematography</option>
                      <option>Live-Streaming / PCR Production</option>
                      <option>Curriculum / Creative Collaboration</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="Share your project timeline, brief, or collaboration idea..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-paper border border-hairline text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink resize-y"
                    />
                  </div>

                  {error && (
                    <p className="text-xs text-terracotta font-medium">{error}</p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-muted">
                      Direct reply via {profileData.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-white text-sm font-medium hover:bg-accent transition"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
