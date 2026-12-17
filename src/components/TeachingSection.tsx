'use client';

import React from 'react';
import { BookMarked, Users } from 'lucide-react';
import type { TeachingCourse } from '@/types/portfolio';

interface TeachingSectionProps {
  courses: TeachingCourse[];
  careerObjective: string;
}

export const TeachingSection: React.FC<TeachingSectionProps> = ({
  courses,
  careerObjective,
}) => {
  return (
    <section id="teaching" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              04 · Pedagogy & Mentorship
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Teaching Readiness & Mentorship
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              {careerObjective}
            </p>

            <div className="mt-6 rounded-lg border border-hairline bg-paper p-4 shadow-hairline">
              <div className="flex items-center gap-2 font-mono text-xs text-teal-academic">
                <Users className="h-3.5 w-3.5" />
                <span>Mentorship Track Record</span>
              </div>
              <p className="mt-2 font-serif text-2xl font-medium text-ink">150+ Freshmen</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                Guided 221-batch undergraduate students across three consecutive terms as Student Mentor and Mentor Advisor (GUSMP), alongside organizing IDPC programming contests at GUCC.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between border-b border-hairline pb-2.5">
              <div className="flex items-center gap-2">
                <BookMarked className="h-4 w-4 text-teal-academic" />
                <h3 className="font-serif text-xl font-medium text-ink">
                  Courses Prepared to Teach
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-muted">
                CS Lecturer Readiness
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {courses.map((course) => (
                <article
                  key={`${course.code}-${course.title}`}
                  className="rounded-lg border border-hairline bg-paper p-5 shadow-hairline transition-colors hover:border-ink/25"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded border border-teal-academic/25 bg-teal-soft px-2 py-0.5 font-mono text-[11px] font-medium text-teal-academic">
                      {course.code}
                    </span>
                    <span className="font-mono text-[11px] text-slate-muted">{course.level}</span>
                  </div>
                  <h4 className="mt-3 font-serif text-lg font-medium text-ink">{course.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-muted">{course.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
