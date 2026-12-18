'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  ChevronDown,
  Code2,
  ExternalLink,
  FileText,
  Newspaper,
  Quote,
  RotateCcw,
} from 'lucide-react';
import type { Publication, ResearchInterest } from '@/types/portfolio';

interface PublicationListProps {
  publications: Publication[];
  interests: ResearchInterest[];
  selectedInterest: string | null;
  onClearInterest: () => void;
  onOpenBibtex: (pub: Publication) => void;
}

const VENUE_FILTERS: Array<'All' | 'Journal' | 'Conference' | 'Preprint'> = [
  'All',
  'Journal',
  'Conference',
  'Preprint',
];

export const PublicationList: React.FC<PublicationListProps> = ({
  publications,
  interests,
  selectedInterest,
  onClearInterest,
  onOpenBibtex,
}) => {
  const [selectedYear, setSelectedYear] = useState<'All' | number>('All');
  const [selectedVenue, setSelectedVenue] = useState<
    'All' | 'Journal' | 'Conference' | 'Preprint'
  >('All');
  const [expandedAbstracts, setExpandedAbstracts] = useState<Record<string, boolean>>({});

  const years = useMemo(() => {
    const unique = Array.from(new Set(publications.map((p) => p.year)));
    return unique.sort((a, b) => b - a);
  }, [publications]);

  const filteredPublications = useMemo(() => {
    return publications.filter((pub) => {
      if (selectedYear !== 'All' && pub.year !== selectedYear) return false;
      if (selectedVenue !== 'All' && pub.venueCategory !== selectedVenue) return false;
      if (selectedInterest && !pub.interestIds.includes(selectedInterest)) return false;
      return true;
    });
  }, [publications, selectedYear, selectedVenue, selectedInterest]);

  const toggleAbstract = (id: string) => {
    setExpandedAbstracts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetAllFilters = () => {
    setSelectedYear('All');
    setSelectedVenue('All');
    onClearInterest();
  };

  const activeInterestLabel = interests.find((i) => i.id === selectedInterest)?.label;

  return (
    <section id="publications" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              02 · Scholarly Output
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Publications & Preprints
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-muted">
              Peer-reviewed journal articles, IEEE conference proceedings, and preprints across Aerial Edge Computing, smart contract security, and applied machine learning.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-md border border-hairline bg-paper p-1">
              <button
                type="button"
                onClick={() => setSelectedYear('All')}
                className={`whitespace-nowrap rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                  selectedYear === 'All'
                    ? 'bg-ink text-alabaster'
                    : 'text-slate-muted hover:text-ink'
                }`}
              >
                All Years
              </button>
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`whitespace-nowrap rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                    selectedYear === yr
                      ? 'bg-ink text-alabaster'
                      : 'text-slate-muted hover:text-ink'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>

            <div className="flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-md border border-hairline bg-paper p-1">
              {VENUE_FILTERS.map((venue) => (
                <button
                  key={venue}
                  type="button"
                  onClick={() => setSelectedVenue(venue)}
                  className={`whitespace-nowrap rounded px-2.5 py-1 font-mono text-xs transition-colors ${
                    selectedVenue === venue
                      ? 'bg-teal-solid text-white'
                      : 'text-slate-muted hover:text-ink'
                  }`}
                >
                  {venue}
                </button>
              ))}
            </div>
          </div>
        </div>

        {(selectedInterest || selectedYear !== 'All' || selectedVenue !== 'All') && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline bg-paper px-4 py-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2 text-slate-muted">
              <span className="font-mono text-ink">
                Showing {filteredPublications.length} of {publications.length} works
              </span>
              {activeInterestLabel && (
                <span className="rounded bg-teal-soft px-2 py-0.5 font-mono text-teal-academic">
                  Topic: {activeInterestLabel}
                </span>
              )}
              {selectedYear !== 'All' && (
                <span className="rounded bg-alabaster px-2 py-0.5 font-mono text-ink">
                  Year: {selectedYear}
                </span>
              )}
              {selectedVenue !== 'All' && (
                <span className="rounded bg-alabaster px-2 py-0.5 font-mono text-ink">
                  Type: {selectedVenue}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 font-mono text-xs text-teal-academic hover:underline"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          </div>
        )}

        <div className="mt-6 space-y-4">
          {filteredPublications.length === 0 ? (
            <div className="rounded-lg border border-hairline bg-paper p-8 text-center">
              <p className="font-serif text-lg text-ink">
                No publications match the current filter combination.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-teal-academic hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Show all publications</span>
              </button>
            </div>
          ) : (
            filteredPublications.map((pub) => {
              const isExpanded = !!expandedAbstracts[pub.id];

              return (
                <motion.article
                  key={pub.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-lg border border-hairline bg-paper p-6 shadow-hairline transition-colors hover:border-ink/25"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-hairline bg-alabaster px-2 py-0.5 font-mono text-xs font-medium text-ink">
                        {pub.year}
                      </span>
                      <span className="rounded border border-teal-academic/25 bg-teal-soft px-2.5 py-0.5 font-mono text-xs font-medium text-teal-academic">
                        {pub.venueShort}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                        {pub.venueCategory}
                      </span>
                      {pub.statusNote && (
                        <span className="rounded border border-hairline bg-alabaster px-2 py-0.5 font-mono text-[11px] text-slate-muted">
                          {pub.statusNote}
                        </span>
                      )}
                    </div>

                    {pub.award && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-terracotta-award/30 bg-terracotta-soft px-3 py-0.5 font-mono text-xs font-medium text-terracotta-award">
                        <Award className="h-3.5 w-3.5" />
                        {pub.award}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink sm:text-[1.35rem]">
                    {pub.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                    {pub.authors.map((author, idx) => {
                      const isSelf = author === 'Ibrahim Tanvir' || author === 'I. Tanvir';
                      const isKeyCollaborator =
                        !isSelf && pub.highlightedAuthors.includes(author);

                      return (
                        <React.Fragment key={`${pub.id}-${author}-${idx}`}>
                          <span
                            className={
                              isSelf
                                ? 'font-semibold text-ink underline decoration-teal-academic/50 underline-offset-4'
                                : isKeyCollaborator
                                  ? 'font-medium text-ink'
                                  : ''
                            }
                          >
                            {author}
                          </span>
                          {idx < pub.authors.length - 1 && ', '}
                        </React.Fragment>
                      );
                    })}
                  </p>

                  <p className="mt-1.5 font-mono text-xs text-slate-muted">{pub.venueFull}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-hairline pt-3.5">
                    <button
                      type="button"
                      onClick={() => toggleAbstract(pub.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 rounded border border-hairline bg-alabaster px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-teal-academic/50 hover:text-teal-academic"
                    >
                      <span>{isExpanded ? 'Hide Abstract' : 'Abstract'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenBibtex(pub)}
                      className="inline-flex items-center gap-1.5 rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-teal-academic/50 hover:text-teal-academic active:scale-[0.98]"
                    >
                      <Quote className="h-3 w-3 text-teal-academic" />
                      <span>Copy BibTeX</span>
                    </button>

                    {pub.pdfUrl && (
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink hover:border-teal-academic/50 hover:text-teal-academic"
                      >
                        <FileText className="h-3 w-3 text-teal-academic" />
                        <span>{pub.pdfUrl.includes('ssrn.com') ? 'SSRN Preprint' : 'PDF'}</span>
                      </a>
                    )}

                    {pub.codeUrl && (
                      <a
                        href={pub.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink hover:border-teal-academic/50 hover:text-teal-academic"
                      >
                        <Code2 className="h-3 w-3 text-teal-academic" />
                        <span>Code</span>
                      </a>
                    )}

                    {pub.mediaUrl && (
                      <a
                        href={pub.mediaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 font-mono text-xs hover:opacity-90 ${
                          pub.mediaUrl.includes('researchgate.net')
                            ? 'border-hairline bg-paper text-ink hover:border-teal-academic/50 hover:text-teal-academic'
                            : 'border-terracotta-award/30 bg-terracotta-soft text-terracotta-award'
                        }`}
                      >
                        <Newspaper className="h-3 w-3" />
                        <span>
                          {pub.mediaUrl.includes('researchgate.net')
                            ? 'ResearchGate'
                            : 'Press Note'}
                        </span>
                      </a>
                    )}

                    {pub.doi && pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link ml-auto font-mono text-xs text-teal-academic"
                      >
                        <span>DOI: {pub.doi}</span>
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 rounded-md border border-hairline bg-alabaster p-4">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                            Abstract / Research Summary
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">
                            {pub.abstract}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
