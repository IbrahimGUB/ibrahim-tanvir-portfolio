'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, FileText, Lock, Mail } from 'lucide-react';
import type { ProfileData } from '@/types/portfolio';

interface FooterProps {
  profile: ProfileData;
  onOpenCv: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenCv }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print swiss-divider mt-8 bg-paper py-10">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-serif text-lg font-medium text-ink">{profile.name}</p>
            <p className="mt-1 font-mono text-xs text-slate-muted">{profile.affiliation}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-slate-muted">
              <a
                href={`mailto:${profile.primaryEmail}`}
                className="inline-flex items-center gap-1.5 text-teal-academic hover:underline"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{profile.primaryEmail}</span>
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-1.5 text-ink hover:text-teal-academic"
              >
                <FileText className="h-3.5 w-3.5 text-teal-academic" />
                <span>Print-Ready CV</span>
              </button>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-slate-muted hover:text-ink"
              >
                <Lock className="h-3 w-3" />
                <span>Admin CMS</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-alabaster px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-teal-academic/50 hover:text-teal-academic"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to top</span>
            </button>
            <p className="font-mono text-[11px] text-slate-muted">
              © {new Date().getFullYear()} {profile.name} · University of Dhaka (CSEDU)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
