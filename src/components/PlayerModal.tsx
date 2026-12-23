'use client';
import { useEffect, useState } from 'react';
import { X, Play, Pause, Subtitles, PictureInPicture2, FastForward } from 'lucide-react';
import { Episode, Locale } from '@/types/drama';
import { UI_COPY } from '@/lib/i18n';

interface PlayerModalProps {
  episode: Episode;
  dramaTitle: string;
  locale: Locale;
  nextEpisode?: Episode;
  onSelectEpisode: (ep: Episode) => void;
  onClose: () => void;
}

export function PlayerModal({
  episode,
  dramaTitle,
  locale,
  nextEpisode,
  onSelectEpisode,
  onClose,
}: PlayerModalProps) {
  const t = UI_COPY[locale];
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const [subLang, setSubLang] = useState<'tl' | 'en' | 'off'>(locale);
  const [speed, setSpeed] = useState(1);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setTime((prev) => (prev < 18 ? prev + 1 : 18));
    }, 1000 / speed);
    return () => clearInterval(id);
  }, [playing, speed]);

  useEffect(() => {
    if (time < 16 || !nextEpisode) return;
    const id = setInterval(() => setCountdown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [time, nextEpisode]);

  const activeSub =
    subLang === 'off'
      ? null
      : [...episode.subtitles[subLang]].reverse().find((s) => time >= s.time);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${dramaTitle}`}
    >
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
          <div>
            <p className="text-xs text-amber-400">{dramaTitle}</p>
            <h2 className="text-sm font-semibold text-white">
              Ep {episode.number}: {episode.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close player"
            className="rounded-full p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Simulated Viewport */}
        <div className="relative aspect-video bg-gradient-to-br from-zinc-900 via-red-950/40 to-black flex flex-col items-center justify-center p-6">
          <p className="text-xs uppercase tracking-widest text-zinc-400">
            Mock HTML5/HLS Stream (No Copyrighted Media)
          </p>
          <p className="mt-2 font-mono text-2xl text-amber-400">00:{String(time).padStart(2, '0')} / 00:18</p>

          {time < 6 && (
            <button
              onClick={() => setTime(6)}
              className="absolute bottom-20 right-6 flex items-center gap-1.5 rounded-lg border border-amber-400/70 bg-black/70 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-amber-500 hover:text-black"
            >
              <FastForward className="h-3.5 w-3.5" />
              {t.skipIntro}
            </button>
          )}

          {activeSub && (
            <div className="absolute bottom-6 max-w-xl rounded bg-black/80 px-4 py-2 text-center text-sm text-white">
              {activeSub.text}
            </div>
          )}

          {time >= 16 && nextEpisode && (
            <div className="absolute right-6 top-6 rounded-xl border border-zinc-700 bg-zinc-900/95 p-3 text-xs">
              <p className="text-zinc-300">Next episode in {countdown}s</p>
              <button
                onClick={() => {
                  setTime(0);
                  setCountdown(10);
                  onSelectEpisode(nextEpisode);
                }}
                className="mt-2 rounded bg-amber-500 px-3 py-1 font-semibold text-black"
              >
                Play Ep {nextEpisode.number}
              </button>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 px-4 py-3 text-xs">
          <button
            onClick={() => setPlaying(!playing)}
            className="flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 font-semibold text-white hover:bg-red-600"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playing ? 'Pause' : 'Play'}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSubLang((s) => (s === 'tl' ? 'en' : s === 'en' ? 'off' : 'tl'))}
              className="flex items-center gap-1 rounded border border-zinc-700 px-2.5 py-1 text-zinc-200 hover:border-amber-400"
            >
              <Subtitles className="h-3.5 w-3.5" />
              Subs: {subLang.toUpperCase()}
            </button>

            <button
              onClick={() => setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))}
              className="rounded border border-zinc-700 px-2.5 py-1 text-zinc-200 hover:border-amber-400"
            >
              {speed}x
            </button>

            <button
              onClick={() => alert('Picture-in-Picture simulated for mock player.')}
              className="flex items-center gap-1 rounded border border-zinc-700 px-2.5 py-1 text-zinc-200 hover:border-amber-400"
            >
              <PictureInPicture2 className="h-3.5 w-3.5" />
              PiP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}