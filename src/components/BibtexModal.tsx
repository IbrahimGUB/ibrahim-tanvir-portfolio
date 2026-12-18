'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Quote, X } from 'lucide-react';
import type { Publication } from '@/types/portfolio';

interface BibtexModalProps {
  publication: Publication | null;
  onClose: () => void;
}

export const BibtexModal: React.FC<BibtexModalProps> = ({ publication, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!publication) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [publication, onClose]);

  const handleCopy = async () => {
    if (!publication) return;
    try {
      await navigator.clipboard.writeText(publication.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <AnimatePresence>
      {publication && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm dark:bg-black/70"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="bibtex-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-lg border border-hairline bg-paper p-6 shadow-card"
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-teal-academic">
                  <Quote className="h-3.5 w-3.5" />
                  <span>Quick Cite · BibTeX</span>
                </div>
                <h3
                  id="bibtex-modal-title"
                  className="mt-1 font-serif text-xl font-medium leading-snug text-ink"
                >
                  {publication.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close BibTeX modal"
                className="rounded-md border border-hairline bg-alabaster p-1.5 text-slate-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <pre className="max-h-72 overflow-x-auto rounded-md border border-hairline bg-alabaster p-4 font-mono text-xs leading-relaxed text-ink">
                {publication.bibtex}
              </pre>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-slate-muted">
                {publication.venueShort} · {publication.year}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-slate-muted hover:text-ink"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md bg-teal-solid px-3.5 py-1.5 font-mono text-xs font-medium text-white transition-all hover:bg-teal-solid/90 active:scale-[0.98]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy BibTeX</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
