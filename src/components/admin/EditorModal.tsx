'use client';

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface EditorModalProps {
  isOpen: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  submitLabel?: string;
  busy?: boolean;
  children: React.ReactNode;
}

export const EditorModal: React.FC<EditorModalProps> = ({
  isOpen,
  title,
  subtitle,
  onClose,
  onSubmit,
  submitLabel = 'Save Changes',
  busy = false,
  children,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm dark:bg-black/70"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-hairline bg-paper shadow-card"
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline bg-alabaster/60 px-6 py-4">
          <div>
            <h3 className="font-serif text-xl font-medium text-ink">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-slate-muted">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-md border border-hairline bg-paper p-1.5 text-slate-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">{children}</div>

        <div className="flex items-center justify-end gap-2.5 border-t border-hairline bg-alabaster/60 px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-hairline bg-paper px-3.5 py-2 font-mono text-xs text-slate-muted hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-teal-solid px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-teal-solid/90 disabled:opacity-60"
          >
            {busy ? 'Saving...' : submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
};
