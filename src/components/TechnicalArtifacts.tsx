'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Cpu, Terminal } from 'lucide-react';
import type { TechnicalArtifact } from '@/types/portfolio';

interface TechnicalArtifactsProps {
  artifacts: TechnicalArtifact[];
  githubUrl: string;
}

export const TechnicalArtifacts: React.FC<TechnicalArtifactsProps> = ({
  artifacts,
  githubUrl,
}) => {
  return (
    <section id="artifacts" className="swiss-divider scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-editorial px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-teal-academic">
              06 · Engineering & Simulation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink">
              Selected Technical Projects & Research Artifacts
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-muted">
              Simulation environments, multi-agent RL implementations, and applied machine learning systems supporting published research and open-source work.
            </p>
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link shrink-0 font-mono text-xs text-teal-academic"
          >
            <span>github.com/IbrahimTanvir</span>
            <ArrowUpRight className="ml-1 h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {artifacts.map((artifact) => {
            const isWide = artifact.span === 'wide';

            return (
              <motion.article
                key={artifact.id}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16 }}
                className={`flex flex-col justify-between rounded-lg border border-hairline bg-paper p-6 shadow-hairline transition-colors hover:border-ink/25 ${
                  isWide ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded border border-teal-academic/25 bg-teal-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-teal-academic">
                      {artifact.category === 'Research Artifact' ? (
                        <Cpu className="h-3 w-3" />
                      ) : artifact.category === 'Applied ML' ? (
                        <Terminal className="h-3 w-3" />
                      ) : (
                        <Code2 className="h-3 w-3" />
                      )}
                      {artifact.category}
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      {artifact.repoUrl ? (
                        <a
                          href={artifact.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-mono text-xs text-teal-academic"
                        >
                          <span>{artifact.repoStatus || 'Repository'}</span>
                          <ArrowUpRight className="ml-1 h-3 w-3" />
                        </a>
                      ) : (
                        artifact.repoStatus && (
                          <span className="font-mono text-[11px] text-slate-muted">
                            {artifact.repoStatus}
                          </span>
                        )
                      )}

                      {artifact.secondaryUrl && (
                        <a
                          href={artifact.secondaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-mono text-xs text-teal-academic"
                        >
                          <span>{artifact.secondaryLabel || 'Preprint'}</span>
                          <ArrowUpRight className="ml-1 h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-medium text-ink">
                    {artifact.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {artifact.summary}
                  </p>

                  {artifact.methodology && (
                    <p className="mt-2.5 font-mono text-xs text-slate-muted">
                      <span className="text-ink">Approach:</span> {artifact.methodology}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-hairline pt-4">
                  {artifact.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-hairline bg-alabaster px-2 py-0.5 font-mono text-[11px] text-slate-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
