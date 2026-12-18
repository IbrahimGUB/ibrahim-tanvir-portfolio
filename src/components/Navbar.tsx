'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Lock, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';

interface NavbarProps {
  activeSection: string;
  onOpenCv: () => void;
  name: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'awards', label: 'Honors' },
  { id: 'artifacts', label: 'Artifacts' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenCv, name }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-hairline bg-[var(--bg-nav)] backdrop-blur-md">
      <div className="mx-auto flex max-w-editorial items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('about');
          }}
          className="group flex shrink-0 items-baseline gap-2 whitespace-nowrap focus:outline-none"
        >
          <span className="font-serif text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-teal-academic">
            {name}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-wider text-slate-muted xl:inline">
            CSEDU · GNR
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative px-2.5 py-1.5 text-sm transition-colors ${
                  isActive ? 'font-medium text-teal-academic' : 'text-slate-muted hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-2.5 -bottom-0.5 h-[1.5px] bg-teal-academic"
                  />
                )}
              </a>
            );
          })}

          <div className="ml-2 h-4 w-px bg-hairline" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenCv}
            className="ml-2.5 inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-3 py-1.5 font-mono text-xs font-medium text-ink shadow-hairline transition-all hover:border-teal-academic/50 hover:text-teal-academic active:scale-[0.98]"
          >
            <FileText className="h-3.5 w-3.5 text-teal-academic" />
            <span>CV</span>
          </button>

          <Link
            href="/admin"
            title="Admin CMS Dashboard"
            className="ml-1.5 inline-flex items-center gap-1 rounded-md border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs text-slate-muted shadow-hairline transition-colors hover:border-teal-academic/50 hover:text-ink"
          >
            <Lock className="h-3 w-3" />
            <span>Admin</span>
          </Link>

          <div className="ml-1.5">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 rounded-md border border-hairline bg-paper px-2.5 py-1.5 font-mono text-xs font-medium text-ink shadow-hairline"
          >
            <FileText className="h-3.5 w-3.5 text-teal-academic" />
            <span>CV</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-md border border-hairline bg-paper p-1.5 text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-hairline bg-paper lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col space-y-1 px-4 py-3">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={`rounded-md px-3 py-2 text-sm ${
                      isActive
                        ? 'bg-teal-soft font-medium text-teal-academic'
                        : 'text-slate-muted hover:bg-alabaster hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 font-mono text-xs text-slate-muted hover:bg-alabaster hover:text-ink"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>Admin Dashboard</span>
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
