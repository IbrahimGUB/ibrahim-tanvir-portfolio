import type { Metadata } from 'next';
import './globals.css';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://ibrahim-tanvir-portfolio-zeta.vercel.app');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Ibrahim Tanvir — Computer Science Researcher (CSEDU)',
  description:
    'MS (by Research) Student at the University of Dhaka (CSEDU). Researching Aerial Edge Computing, Multi-UAV Networks, Federated Learning (IoMT), Multi-Agent RL, and Differential Privacy · Best Paper Award IEEE STI 2024.',
  openGraph: {
    title: 'Ibrahim Tanvir — Computer Science Researcher (CSEDU)',
    description:
      'MS (by Research) Student at the University of Dhaka (CSEDU) · Aerial Edge Computing, Multi-UAV Networks, Federated Learning (IoMT), Multi-Agent RL & Differential Privacy · Best Paper Award IEEE STI 2024.',
    url: SITE_URL,
    siteName: 'Ibrahim Tanvir — Academic Portfolio & CV',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ibrahim Tanvir — Computer Science Researcher (CSEDU)',
    description:
      'MS (by Research) Student at the University of Dhaka (CSEDU) · Aerial Edge Computing, Multi-UAV Networks, Federated Learning (IoMT) & Differential Privacy.',
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      // Keep Warm Alabaster light mode as default editorial theme unless toggled
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-alabaster text-ink antialiased transition-colors duration-200 selection:bg-teal-academic/20 selection:text-teal-academic">
        {children}
      </body>
    </html>
  );
}
