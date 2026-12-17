'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Filter, RotateCcw } from 'lucide-react';
import type { ResearchInterest } from '@/types/portfolio';

interface ResearchPillarsProps {
  interests: ResearchInterest[];
  selectedInterest: string | null;
  onSelectInterest: (id: string | null) => void;
}

export const ResearchPillars: React.FC<ResearchPillarsProps> = ({
  interests,
  selectedInterest,
  onSelectInterest,
}) => {
  const handleTagClick = (id: string) => {
    const next = selectedInterest === id ? null : id;
    onSelectInterest(next);
  };

  const activeTopic = interests.find((item) => item.id === selectedInterest);

  return (
    <section id="research" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              01 · Research Pillars
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Research Interests
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              Select any research pillar below to inspect its technical focus and filter matching publications.
            </p>

            {selectedInterest && (
              <button
                type="button"
                onClick={() => onSelectInterest(null)}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-teal-academic hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Clear active filter</span>
              </button>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by research interest">
              <button
                type="button"
                onClick={() => onSelectInterest(null)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs transition-all ${
                  selectedInterest === null
                    ? 'border-teal-academic bg-teal-academic text-white'
                    : 'border-hairline bg-paper text-slate-muted hover:border-ink/30 hover:text-ink'
                }`}
              >
                <Filter className="h-3 w-3" />
                <span>All Focus Areas</span>
              </button>

              {interests.map((interest) => {
                const isSelected = selectedInterest === interest.id;
                return (
                  <button
                    key={interest.id}
                    type="button"
                    onClick={() => handleTagClick(interest.id)}
                    className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-all active:scale-[0.98] ${
                      isSelected
                        ? 'border-teal-academic bg-teal-academic text-white shadow-hairline'
                        : 'border-hairline bg-paper text-ink hover:border-teal-academic/50 hover:text-teal-academic'
                    }`}
                  >
                    {interest.label}
                  </button>
                );
              })}
            </div>

            {activeTopic && (
              <motion.div
                key={activeTopic.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 rounded-md border border-teal-academic/30 bg-teal-soft px-4 py-3 text-xs text-ink"
              >
                <span className="font-mono font-medium text-teal-academic">
                  Filtering publications by:{' '}
                </span>
                <span>{activeTopic.label}</span>
              </motion.div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {interests.map((pillar) => {
                const isSelected = selectedInterest === pillar.id;
                const isDimmed = selectedInterest !== null && !isSelected;

                return (
                  <motion.button
                    key={pillar.id}
                    type="button"
                    onClick={() => handleTagClick(pillar.id)}
                    whileHover={{ y: -1 }}
                    transition={{ duration: 0.15 }}
                    className={`group rounded-lg border p-5 text-left transition-all ${
                      isSelected
                        ? 'border-teal-academic bg-paper shadow-card'
                        : 'border-hairline bg-paper hover:border-ink/25'
                    } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg font-medium text-ink group-hover:text-teal-academic">
                        {pillar.label}
                      </h3>
                      <span
                        className={`mt-1 h-2 w-2 shrink-0 rounded-full transition-colors ${
                          isSelected ? 'bg-teal-academic' : 'bg-hairline group-hover:bg-teal-academic/50'
                        }`}
                      />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                      {pillar.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {pillar.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded border border-hairline bg-alabaster px-2 py-0.5 font-mono text-[11px] text-slate-muted"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
