import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        alabaster: 'var(--bg-primary)',
        paper: 'var(--bg-surface)',
        ink: 'var(--text-primary)',
        slate: {
          muted: 'var(--text-secondary)',
        },
        hairline: 'var(--border-hairline)',
        teal: {
          academic: 'var(--accent-primary)',
          soft: 'var(--accent-primary-soft)',
          solid: 'var(--accent-solid)',
        },
        terracotta: {
          award: 'var(--accent-secondary)',
          soft: 'var(--accent-secondary-soft)',
          solid: 'var(--accent-secondary-solid)',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      maxWidth: {
        editorial: '74rem',
      },
      boxShadow: {
        hairline: '0 1px 2px 0 rgba(24, 24, 27, 0.03)',
        card: '0 4px 20px -4px rgba(24, 24, 27, 0.05)',
      },
    },
  },
  plugins: [],
};

export default config;
