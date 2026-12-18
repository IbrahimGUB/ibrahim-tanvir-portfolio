'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch {
      // Storage unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light Mode (Warm Alabaster)' : 'Dark Mode (Editorial Charcoal)'}
      className="inline-flex items-center justify-center rounded-md border border-hairline bg-paper p-1.5 text-slate-muted shadow-hairline transition-colors hover:border-teal-academic/50 hover:text-teal-academic active:scale-[0.97]"
    >
      {mounted && dark ? (
        <Sun className="h-3.5 w-3.5 text-terracotta-award" />
      ) : (
        <Moon className="h-3.5 w-3.5" />
      )}
    </button>
  );
};
