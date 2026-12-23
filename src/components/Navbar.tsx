'use client';
import { Tv, WifiOff, Globe } from 'lucide-react';
import { Locale } from '@/types/drama';
import { UI_COPY } from '@/lib/i18n';

type View = 'home' | 'browse' | 'schedule' | 'community';

interface NavbarProps {
  view: View;
  setView: (v: View) => void;
  locale: Locale;
  setLocale: (l: Locale) => void;
  dataSaver: boolean;
  setDataSaver: (b: boolean) => void;
}

export function Navbar({
  view,
  setView,
  locale,
  setLocale,
  dataSaver,
  setDataSaver,
}: NavbarProps) {
  const t = UI_COPY[locale];
  const links: { id: View; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'browse', label: t.navBrowse },
    { id: 'schedule', label: t.navSchedule },
    { id: 'community', label: t.navCommunity },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button
          onClick={() => setView('home')}
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 rounded"
        >
          <Tv className="h-5 w-5 text-red-500" />
          <span>Tala<span className="text-white">PH</span></span>
        </button>

        <nav className="flex items-center gap-1 overflow-x-auto" aria-label="Main navigation">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => setView(l.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                view === l.id
                  ? 'bg-red-700 text-white'
                  : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDataSaver(!dataSaver)}
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
              dataSaver
                ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-zinc-500'
            }`}
            aria-pressed={dataSaver}
          >
            <WifiOff className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.dataSaver}</span>
          </button>

          <button
            onClick={() => setLocale(locale === 'en' ? 'tl' : 'en')}
            className="flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-1 text-xs font-medium text-amber-300 hover:border-amber-400"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale === 'en' ? 'Taglish' : 'English'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}