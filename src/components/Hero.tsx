'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';

interface HeroProps {
  profile: ProfileData;
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onOpenCv }) => {
  const [copiedEmail, setCopiedEmail] = useState<'primary' | 'institutional' | null>(null);

  const handleCopyEmail = async (email: string, kind: 'primary' | 'institutional') => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(kind);
      setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="about" className="scroll-mt-20 pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-terracotta-award/25 bg-terracotta-soft px-3 py-1 font-mono text-[11px] font-medium text-terracotta-award">
                <Award className="h-3 w-3" />
                Best Paper Award · IEEE STI 2024
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-muted">
                <MapPin className="h-3.5 w-3.5 text-teal-academic" />
                Dhaka, Bangladesh
              </span>
            </div>

            <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {profile.name}
            </h1>

            <p className="mt-3 font-serif text-xl italic text-teal-academic sm:text-2xl">
              {profile.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-muted sm:text-[1.0625rem]">
              {profile.bio}
            </p>

            {/* Direct Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 rounded-md bg-teal-academic px-4 py-2.5 text-sm font-medium text-white shadow-hairline transition-all hover:bg-teal-academic/90 active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" />
                <span>Print-Ready CV (PDF)</span>
              </button>

              {profile.cvPdfUrl && (
                <a
                  href={profile.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-teal-academic/40 bg-paper px-3.5 py-2.5 text-sm font-medium text-teal-academic shadow-hairline transition-colors hover:bg-teal-soft"
                >
                  <Download className="h-4 w-4" />
                  <span>Direct CV PDF</span>
                </a>
              )}

              <a
                href={profile.links.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3.5 py-2.5 text-sm font-medium text-ink shadow-hairline transition-colors hover:border-teal-academic/50 hover:text-teal-academic"
              >
                <GraduationCap className="h-4 w-4 text-teal-academic" />
                <span>Google Scholar</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-muted" />
              </a>

              <a
                href={profile.links.researchGate}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3.5 py-2.5 text-sm font-medium text-ink shadow-hairline transition-colors hover:border-teal-academic/50 hover:text-teal-academic"
              >
                <BookOpen className="h-4 w-4 text-teal-academic" />
                <span>ResearchGate</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-muted" />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3.5 py-2.5 text-sm font-medium text-ink shadow-hairline transition-colors hover:border-teal-academic/50 hover:text-teal-academic"
              >
                <Linkedin className="h-4 w-4 text-teal-academic" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-muted" />
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3.5 py-2.5 text-sm font-medium text-ink shadow-hairline transition-colors hover:border-teal-academic/50 hover:text-teal-academic"
              >
                <Github className="h-4 w-4 text-teal-academic" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-muted" />
              </a>
            </div>

            {/* Copyable Email Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleCopyEmail(profile.primaryEmail, 'primary')}
                className="group inline-flex items-center gap-2 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-teal-academic/50"
                title="Copy primary email address"
              >
                <Mail className="h-3.5 w-3.5 text-teal-academic" />
                <span>{profile.primaryEmail}</span>
                {copiedEmail === 'primary' ? (
                  <span className="inline-flex items-center gap-1 text-teal-academic">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="h-3 w-3 text-slate-muted transition-colors group-hover:text-teal-academic" />
                )}
              </button>

              {profile.institutionalEmailPlaceholder && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopyEmail(profile.institutionalEmailPlaceholder, 'institutional')
                  }
                  className="group inline-flex items-center gap-2 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-teal-academic/50"
                  title="Copy institutional CSEDU email address"
                >
                  <Mail className="h-3.5 w-3.5 text-teal-academic" />
                  <span>{profile.institutionalEmailPlaceholder}</span>
                  {copiedEmail === 'institutional' ? (
                    <span className="inline-flex items-center gap-1 text-teal-academic">
                      <Check className="h-3.5 w-3.5" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="h-3 w-3 text-slate-muted transition-colors group-hover:text-teal-academic" />
                  )}
                </button>
              )}
            </div>
          </motion.div>

          {/* Right Swiss-Grid Academic Dossier Card */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="rounded-lg border border-hairline bg-paper p-6 shadow-hairline">
              <div className="flex items-center gap-4 border-b border-hairline pb-5">
                {profile.avatarUrl ? (
                  <div className="w-24 shrink-0 overflow-hidden rounded-md border border-hairline bg-white p-1 shadow-hairline sm:w-28">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="aspect-[793/1024] w-full rounded-sm object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md border border-hairline bg-alabaster font-serif text-lg font-semibold text-teal-academic">
                    {profile.initials}
                  </div>
                )}

                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-slate-muted">
                    Academic Dossier
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium leading-tight text-ink">
                    University of Dhaka
                  </p>
                  <p className="mt-1 font-mono text-xs text-teal-academic">
                    Dept. of CSE (CSEDU)
                  </p>
                </div>
              </div>

              <dl className="mt-4 space-y-3.5 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                    Research Lab
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    Green Networking Research Group (GNR)
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                    Supervisor
                  </dt>
                  <dd className="mt-0.5 text-ink">
                    Prof. Dr. Md. Abdur Razzaque
                    <span className="block text-xs text-slate-muted">
                      Professor & Chairman, Dept. of CSE
                    </span>
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-hairline pt-3.5">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                      M.S. (Ongoing)
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-ink">
                      3.67 <span className="text-xs text-slate-muted">/ 4.00</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                      B.Sc. (GUB)
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-ink">
                      3.83 <span className="text-xs text-slate-muted">/ 4.00</span>
                    </dd>
                  </div>
                </div>

                <div className="border-t border-hairline pt-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                    Academic Objective
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-slate-muted">
                    Prospective Computer Science Lecturer & Researcher in Aerial Edge Computing and Applied AI.
                  </dd>
                </div>
              </dl>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};
