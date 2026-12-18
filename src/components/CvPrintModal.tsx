'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import type { PortfolioBundle } from '@/types/portfolio';

interface CvPrintModalProps {
  isOpen: boolean;
  onClose: () => void;
  bundle: PortfolioBundle;
}

export const CvPrintModal: React.FC<CvPrintModalProps> = ({ isOpen, onClose, bundle }) => {
  const {
    profile,
    publications,
    timelineItems,
    honorsAwards,
    leadershipService,
    technicalArtifacts,
  } = bundle;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-2 sm:p-6 dark:bg-black/70 print:static print:overflow-visible print:bg-white print:p-0"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="print-only-container mx-auto max-w-4xl rounded-lg border border-hairline bg-paper shadow-card"
          >
            <div className="no-print sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-hairline bg-paper/95 px-6 py-3.5 backdrop-blur-sm">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal-academic">
                  Print-Ready Curriculum Vitae ·{' '}
                  {bundle.source === 'supabase'
                    ? 'Cloud Synced'
                    : bundle.source === 'local'
                      ? 'Local CMS'
                      : 'Default'}
                </p>
                <h3 id="cv-modal-title" className="font-serif text-lg font-medium text-ink">
                  {profile.name} — Academic CV
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-all hover:bg-teal-solid/90 active:scale-[0.98]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV View"
                  className="rounded-md border border-hairline bg-alabaster p-1.5 text-slate-muted hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-7 px-6 py-8 text-ink sm:px-10 sm:py-10 print:px-0 print:py-0">
              <header className="flex flex-col-reverse justify-between gap-4 border-b border-ink/20 pb-5 sm:flex-row sm:items-start">
                <div>
                  <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink">
                    {profile.name}
                  </h1>
                  <p className="mt-1 text-sm font-medium text-teal-academic">{profile.headline}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-slate-muted">
                    <span>{profile.primaryEmail}</span>
                    {profile.institutionalEmailPlaceholder && (
                      <span>{profile.institutionalEmailPlaceholder}</span>
                    )}
                    <span>{profile.phone}</span>
                    <span>{profile.location}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-teal-academic">
                    <span>{profile.links.linkedin.replace('https://', '')}</span>
                    <span>{profile.links.github.replace('https://', '')}</span>
                    <span>{profile.links.googleScholar.replace('https://', '')}</span>
                    <span>{profile.links.researchGate.replace('https://', '')}</span>
                  </div>
                </div>
                {profile.avatarUrl && (
                  <div className="w-24 shrink-0 overflow-hidden rounded border border-hairline bg-white p-0.5">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.name}
                      className="aspect-[793/1024] w-full object-contain"
                    />
                  </div>
                )}
              </header>

              <section className="print-break-avoid">
                <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                  Career Objective
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                  {profile.careerObjective}
                </p>
              </section>

              <section className="print-break-avoid">
                <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                  Academic Background
                </h2>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-hairline font-mono text-xs text-slate-muted">
                        <th className="py-2 pr-4 font-medium">Degree</th>
                        <th className="py-2 pr-4 font-medium">Institution</th>
                        <th className="py-2 pr-4 font-medium">Year</th>
                        <th className="py-2 text-right font-medium">GPA / CGPA</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-hairline">
                      {timelineItems
                        .filter((t) => t.category === 'Education')
                        .map((edu) => (
                          <tr key={edu.id}>
                            <td className="py-2 pr-4 font-medium">{edu.title}</td>
                            <td className="py-2 pr-4">{edu.institution}</td>
                            <td className="py-2 pr-4 font-mono text-xs">{edu.period}</td>
                            <td className="py-2 text-right font-mono text-xs font-medium">
                              {edu.metric || '—'}
                            </td>
                          </tr>
                        ))}
                      {profile.earlyEducation.map((edu) => (
                        <tr key={edu.degree}>
                          <td className="py-2 pr-4 font-medium">{edu.degree}</td>
                          <td className="py-2 pr-4">{edu.institution}</td>
                          <td className="py-2 pr-4 font-mono text-xs">{edu.year}</td>
                          <td className="py-2 text-right font-mono text-xs font-medium">
                            {edu.gpa}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-muted">
                  {timelineItems
                    .filter(
                      (t) =>
                        t.category === 'Education' &&
                        (t.thesisPlaceholder || t.courseworkPlaceholder)
                    )
                    .map((edu) => (
                      <div key={`${edu.id}-meta`}>
                        <span className="font-medium text-ink">{edu.institution}: </span>
                        {edu.thesisPlaceholder && (
                          <span>
                            Thesis — <span className="italic">{edu.thesisPlaceholder}</span>.{' '}
                          </span>
                        )}
                        {edu.courseworkPlaceholder && (
                          <span>Coursework — {edu.courseworkPlaceholder}.</span>
                        )}
                      </div>
                    ))}
                </div>
              </section>

              <section>
                <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                  Research Profile & Publications
                </h2>
                <ol className="mt-3 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-slate-muted">
                  {publications.map((pub) => (
                    <li key={pub.id} className="print-break-avoid">
                      <span className="text-ink">
                        {pub.authors.join(', ')}, “{pub.title},”{' '}
                      </span>
                      <span className="italic">{pub.venueFull}</span>
                      {pub.citationDetails ? `, ${pub.citationDetails}` : ''}.
                      {pub.doi && (
                        <span className="font-mono text-xs text-teal-academic">
                          {' '}
                          DOI: {pub.doi}
                        </span>
                      )}
                      {pub.award && (
                        <span className="ml-2 font-mono text-xs font-medium text-terracotta-award">
                          [{pub.award}]
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                  Research Experience, Industry & Leadership
                </h2>
                <div className="mt-3 space-y-3 text-sm">
                  {timelineItems
                    .filter((item) => item.category !== 'Education')
                    .map((item) => (
                      <div key={item.id} className="print-break-avoid">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-medium text-ink">
                            {item.title} — {item.institution}
                          </p>
                          <span className="font-mono text-xs text-slate-muted">{item.period}</span>
                        </div>
                        <p className="mt-0.5 text-slate-muted">{item.highlights.join(' ')}</p>
                      </div>
                    ))}
                  {leadershipService
                    .filter((s) => !s.isPlaceholder)
                    .map((s) => (
                      <div key={s.id} className="print-break-avoid">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-medium text-ink">
                            {s.role} — {s.organization}
                          </p>
                          <span className="font-mono text-xs text-slate-muted">{s.period}</span>
                        </div>
                        <p className="mt-0.5 text-slate-muted">{s.description}</p>
                      </div>
                    ))}
                </div>
              </section>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <section className="print-break-avoid">
                  <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                    Achievements at a Glance
                  </h2>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-muted">
                    {honorsAwards.map((h) => (
                      <li key={h.id} className="flex justify-between gap-2">
                        <span className="text-ink">{h.title}</span>
                        <span className="shrink-0 font-mono">{h.year}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="print-break-avoid">
                  <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                    Selected Projects & Skills
                  </h2>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-muted">
                    {technicalArtifacts.slice(0, 4).map((a) => (
                      <li key={a.id}>
                        <span className="font-medium text-ink">{a.title}:</span>{' '}
                        {a.stack.join(', ')}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 space-y-1 text-xs text-slate-muted">
                    {profile.skills.map((s) => (
                      <p key={s.group}>
                        <span className="font-medium text-ink">{s.group}:</span>{' '}
                        {s.items.join(', ')}
                      </p>
                    ))}
                  </div>
                </section>
              </div>

              <section className="print-break-avoid">
                <h2 className="border-b border-hairline pb-1 font-mono text-xs font-semibold uppercase tracking-widest text-teal-academic">
                  Academic References
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {profile.references.map((ref) => (
                    <div key={ref.email} className="rounded border border-hairline p-3 text-xs">
                      <p className="font-medium text-ink">{ref.name}</p>
                      <p className="text-slate-muted">{ref.title}</p>
                      <p className="text-slate-muted">{ref.institution}</p>
                      <p className="mt-1 font-mono text-teal-academic">{ref.email}</p>
                      <p className="font-mono text-slate-muted">{ref.phone}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
