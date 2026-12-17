import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ibrahim Tanvir — Computer Science Researcher | University of Dhaka (CSEDU)',
  description:
    'Academic portfolio and dynamic CV of Ibrahim Tanvir, MS (by Research) Candidate in Computer Science & Engineering at the University of Dhaka (CSEDU). Researching Aerial Edge Computing, Multi-UAV Networks, Intelligent Task Offloading, and Machine Learning.',
  openGraph: {
    title: 'Ibrahim Tanvir — Computer Science Researcher (CSEDU)',
    description:
      'Aerial Edge Computing (AEC), Multi-UAV Networks, Intelligent Task Offloading, and Machine Learning · Best Paper Award IEEE STI 2024.',
    type: 'profile',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-alabaster text-ink antialiased selection:bg-teal-academic/15 selection:text-teal-academic">
        {children}
      </body>
    </html>
  );
}
