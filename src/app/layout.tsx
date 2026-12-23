import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TalaPH — Pinoy TV Drama & Teleserye Streaming',
  description:
    'Discover and stream original Pinoy teleseryes with Taglish UI, Asia/Manila (PST) primetime schedules, Data Saver mode, and offline Veo 3 prompt library.',
  openGraph: {
    title: 'TalaPH — Pinoy TV Drama & Teleserye Streaming',
    description:
      'Mobile-first Pinoy teleserye discovery, PST schedules, spoiler-tagged community threads, and Veo 3 prompt exporter.',
    type: 'website',
    locale: 'en_PH',
    siteName: 'TalaPH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TalaPH — Pinoy TV Drama & Teleserye Streaming',
    description:
      'Watch original Pinoy dramas and export 10–12s Veo 3.1 teleserye prompts offline.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}