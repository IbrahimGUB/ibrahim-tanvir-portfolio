'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, FlaskConical, GraduationCap } from 'lucide-react';
import type { EarlyEducationItem, TimelineItem } from '@/types/portfolio';

const CATEGORY_META: Record<
  TimelineItem['category'],
  { label: string; icon: React.ReactNode }
> = {
  Education: {
    label: 'Academic Degree',
    icon: <GraduationCap className="h-4 w-4 text-teal-academic" />,
  },
  Research: {
    label: 'Research Appointment',
    icon: <FlaskConical className="h-4 w-4 text-teal-academic" />,
  },
  Industry: {
    label: 'Industry Experience',
    icon: <Briefcase className="h-4 w-4 text-teal-academic" />,
  },
  Leadership: {
    label: 'Leadership',
    icon: <GraduationCap className="h-4 w-4 text-teal-academic" />,
  },
};

interface TimelineProps {
  timelineItems: TimelineItem[];
  earlyEducation: EarlyEducationItem[];
}

export const Timeline: React.FC<TimelineProps> = ({ timelineItems, earlyEducation }) => {
  return (
    <section id="experience" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              03 · Trajectory
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Education & Research Timeline
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              Academic progression from foundational Computer Science training at Green University of Bangladesh to graduate research at the University of Dhaka (CSEDU).
            </p>

            <div className="mt-6 rounded-lg border border-hairline bg-paper p-4 shadow-hairline">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                Foundational Academics
              </p>
              <div className="mt-3 space-y-3">
                {earlyEducation.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-b border-hairline pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-ink">{edu.degree}</span>
                      <span className="font-mono text-xs text-teal-academic">{edu.gpa}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-muted">
                      {edu.institution} · <span className="font-mono">{edu.year}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-px before:bg-hairline sm:before:left-[19px]">
              {timelineItems.map((item, index) => {
                const meta = CATEGORY_META[item.category] ?? CATEGORY_META.Research;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.25, delay: index * 0.04 }}
                    className="relative pl-10 sm:pl-12"
                  >
                    <div className="absolute top-5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-paper shadow-hairline sm:h-10 sm:w-10">
                      {meta.icon}
                    </div>

                    <div className="rounded-lg border border-hairline bg-paper p-5 shadow-hairline transition-colors hover:border-ink/25 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-medium text-teal-academic">
                          {item.period}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="rounded border border-hairline bg-alabaster px-2 py-0.5 font-mono text-[11px] text-slate-muted">
                            {meta.label}
                          </span>
                          {item.metric && (
                            <span className="rounded border border-teal-academic/30 bg-teal-soft px-2 py-0.5 font-mono text-xs font-medium text-teal-academic">
                              {item.metric}
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="mt-2 font-serif text-xl font-medium text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-muted">
                        {item.institution} · <span className="font-normal">{item.location}</span>
                      </p>

                      {item.supervisor && (
                        <p className="mt-2 font-mono text-xs text-slate-muted">
                          <span className="text-ink">Supervisor:</span> {item.supervisor}
                        </p>
                      )}

                      {(item.thesisPlaceholder || item.courseworkPlaceholder) && (
                        <div className="mt-3 space-y-1.5 rounded-md border border-hairline bg-alabaster p-3 text-xs leading-relaxed">
                          {item.thesisPlaceholder && (
                            <p className="text-slate-muted">
                              <span className="font-mono font-medium text-ink">Thesis: </span>
                              <span
                                className={
                                  item.thesisPlaceholder.startsWith('[Placeholder:')
                                    ? 'cv-placeholder'
                                    : 'italic text-ink'
                                }
                              >
                                {item.thesisPlaceholder}
                              </span>
                            </p>
                          )}
                          {item.courseworkPlaceholder && (
                            <p className="text-slate-muted">
                              <span className="font-mono font-medium text-ink">Coursework: </span>
                              <span
                                className={
                                  item.courseworkPlaceholder.startsWith('[Placeholder:')
                                    ? 'cv-placeholder'
                                    : 'text-slate-muted'
                                }
                              >
                                {item.courseworkPlaceholder}
                              </span>
                            </p>
                          )}
                        </div>
                      )}

                      <ul className="mt-3.5 space-y-1.5 text-sm leading-relaxed text-slate-muted">
                        {item.highlights.map((bullet, bIdx) => (
                          <li key={`${item.id}-b-${bIdx}`} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-academic" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
