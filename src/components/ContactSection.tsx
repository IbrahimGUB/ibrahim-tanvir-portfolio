'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';

interface ContactSectionProps {
  primaryEmail: string;
  location: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  primaryEmail,
  location,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    text: string;
    needsSetup?: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, affiliation, subject, message, website }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: 'error',
          text: data.error || 'Could not send message. Please email directly.',
          needsSetup: Boolean(data.needsSetup),
        });
        return;
      }

      setStatus({
        type: 'success',
        text: 'Thank you — your inquiry has been delivered.',
      });
      setName('');
      setEmail('');
      setAffiliation('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while sending inquiry. Please use the direct email link.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              07 · Correspondence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Academic & Research Inquiries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              Open to research collaborations in Aerial Edge Computing and Multi-UAV systems, university lecturer opportunities, and graduate mentorship inquiries.
            </p>

            <div className="mt-6 space-y-3 rounded-lg border border-hairline bg-paper p-4 text-xs shadow-hairline">
              <div>
                <p className="font-mono uppercase tracking-wider text-slate-muted">Direct Email</p>
                <a
                  href={`mailto:${primaryEmail}`}
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-teal-academic hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{primaryEmail}</span>
                </a>
              </div>
              <div className="border-t border-hairline pt-3">
                <p className="font-mono uppercase tracking-wider text-slate-muted">Office / Base</p>
                <p className="mt-1 text-slate-muted">{location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-hairline bg-paper p-6 shadow-hairline sm:p-8"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs font-medium text-ink"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Jane Doe"
                    className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink placeholder:text-slate-muted/60 focus:border-teal-academic focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium text-ink"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane.doe@university.edu"
                    className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink placeholder:text-slate-muted/60 focus:border-teal-academic focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-affiliation"
                    className="block font-mono text-xs font-medium text-ink"
                  >
                    Affiliation / Institution
                  </label>
                  <input
                    id="contact-affiliation"
                    type="text"
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    placeholder="University / Research Lab"
                    className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink placeholder:text-slate-muted/60 focus:border-teal-academic focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs font-medium text-ink"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Research Collaboration / Faculty Position"
                    className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink placeholder:text-slate-muted/60 focus:border-teal-academic focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium text-ink"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding collaboration, speaking invitation, or academic opportunities..."
                  className="mt-1.5 w-full rounded-md border border-hairline bg-alabaster px-3 py-2 text-sm text-ink placeholder:text-slate-muted/60 focus:border-teal-academic focus:outline-none"
                />
              </div>

              {status && (
                <div
                  className={`mt-4 rounded-md border px-4 py-3 text-xs ${
                    status.type === 'success'
                      ? 'border-teal-academic/30 bg-teal-soft text-teal-academic'
                      : 'border-terracotta-award/30 bg-terracotta-soft text-terracotta-award'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {status.type === 'success' && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div>
                      <p className="font-medium">{status.text}</p>
                      {status.needsSetup && (
                        <p className="mt-1 text-slate-muted">
                          Until environment variables are added on Vercel, visitors can reach you directly at{' '}
                          <a href={`mailto:${primaryEmail}`} className="underline">
                            {primaryEmail}
                          </a>
                          .
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-slate-muted">
                  Backed by Next.js API · Supabase & Resend
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-md bg-teal-academic px-4 py-2.5 text-sm font-medium text-white shadow-hairline transition-all hover:bg-teal-academic/90 disabled:opacity-60 active:scale-[0.98]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
