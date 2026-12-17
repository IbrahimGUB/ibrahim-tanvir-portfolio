'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Users } from 'lucide-react';
import type { HonorAward, ServiceItem } from '@/types/portfolio';

interface AwardsAndServiceProps {
  honors: HonorAward[];
  services: ServiceItem[];
}

export const AwardsAndService: React.FC<AwardsAndServiceProps> = ({ honors, services }) => {
  return (
    <section id="awards" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
            05 · Recognition & Community
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
            Awards, Leadership & Academic Service
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-muted">
            Selected conference honors, institutional scholarships, student mentorship across 150+ freshmen, and technical community leadership.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-2 border-b border-hairline pb-2.5">
              <Award className="h-4 w-4 text-terracotta-award" />
              <h3 className="font-serif text-xl font-medium text-ink">Honors & Distinctions</h3>
            </div>

            <div className="space-y-3">
              {honors.map((honor) => (
                <motion.div
                  key={honor.id}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.15 }}
                  className={`rounded-lg border p-4 shadow-hairline transition-colors ${
                    honor.featured
                      ? 'border-terracotta-award/35 bg-paper'
                      : 'border-hairline bg-paper hover:border-ink/25'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                        honor.featured
                          ? 'bg-terracotta-soft text-terracotta-award'
                          : 'bg-alabaster text-slate-muted'
                      }`}
                    >
                      {honor.tag}
                    </span>
                    <span className="font-mono text-xs text-slate-muted">{honor.year}</span>
                  </div>

                  <p className="mt-2 font-medium text-ink">{honor.title}</p>
                  <p className="mt-0.5 text-sm text-slate-muted">{honor.organization}</p>

                  {honor.referenceUrl && (
                    <a
                      href={honor.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link mt-2 font-mono text-xs text-teal-academic"
                    >
                      <span>Official Announcement</span>
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-4 flex items-center gap-2 border-b border-hairline pb-2.5">
              <Users className="h-4 w-4 text-teal-academic" />
              <h3 className="font-serif text-xl font-medium text-ink">
                Leadership, Mentorship & Service
              </h3>
            </div>

            <div className="space-y-3">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`rounded-lg border bg-paper p-4 shadow-hairline ${
                    service.isPlaceholder ? 'border-dashed border-hairline' : 'border-hairline'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-medium text-ink">{service.role}</h4>
                    <span className="font-mono text-xs text-teal-academic">{service.period}</span>
                  </div>

                  <p className="mt-0.5 font-mono text-xs text-slate-muted">
                    {service.organization}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {service.isPlaceholder ? (
                      <span className="cv-placeholder">{service.description}</span>
                    ) : (
                      service.description
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
