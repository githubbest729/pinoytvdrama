'use client';
import { useState } from 'react';
import { Check, Copy, Sparkles, Volume2 } from 'lucide-react';
import {
  VEO_CHARACTER_BIBLES,
  VEO_LIBRARY_SEGMENTS,
  VEO_LOCATION_BIBLES,
} from '@/data/veoLibrary';

export function VeoPromptExporter() {
  const [filter, setFilter] = useState<'all' | 'noche_buena'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const segments =
    filter === 'noche_buena'
      ? VEO_LIBRARY_SEGMENTS.filter((s) => s.isNocheBuena)
      : VEO_LIBRARY_SEGMENTS;

  const copyPrompt = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-amber-400">
            <Sparkles className="h-5 w-5" />
            Offline Veo 3 / 3.1 Prompt Library
          </h2>
          <p className="text-xs text-zinc-400">
            Copy-ready 10–12s Pinoy drama scene beats with locked Character & Location anchors.
          </p>
        </div>

        <div className="flex gap-2 text-xs">
          <button
            onClick={() => setFilter('all')}
            className={`rounded-full border px-3 py-1.5 font-medium transition ${
              filter === 'all'
                ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                : 'border-zinc-700 bg-zinc-900 text-zinc-300'
            }`}
          >
            All Arcs ({VEO_LIBRARY_SEGMENTS.length})
          </button>
          <button
            onClick={() => setFilter('noche_buena')}
            className={`rounded-full border px-3 py-1.5 font-medium transition ${
              filter === 'noche_buena'
                ? 'border-red-500 bg-red-900/40 text-red-200'
                : 'border-zinc-700 bg-zinc-900 text-zinc-300'
            }`}
          >
            Noche Buena Hooks
          </button>
        </div>
      </div>

      {/* Segment Cards */}
      <div className="grid gap-4 lg:grid-cols-2">
        {segments.map((seg) => (
          <article
            key={seg.id}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-bold text-amber-400">
                  {seg.id} · {seg.timecode} ({seg.durationSec}s)
                </span>
                <span className="rounded bg-red-950/70 px-2 py-0.5 text-red-300">
                  {seg.beatLabel}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white">{seg.arcTitle}</h3>
              <p className="text-xs text-zinc-300">
                <strong>Camera:</strong> {seg.cameraMovement}
              </p>
              <p className="text-xs text-amber-200/90">
                <strong>{seg.dialogueSpeaker}</strong> <em>({seg.dialogueCue})</em>: “
                {seg.dialogueLine}”
              </p>

              <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-2.5 text-[11px] text-zinc-300 space-y-1">
                <p className="flex items-center gap-1 font-semibold text-zinc-400">
                  <Volume2 className="h-3 w-3 text-amber-400" /> Audio Layers
                </p>
                <p>Ambient: {seg.audioTags.ambient}</p>
                <p>SFX: {seg.audioTags.sfx}</p>
                <p className="text-emerald-300">Music: {seg.audioTags.musicCue}</p>
              </div>

              <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap rounded-lg border border-emerald-900/60 bg-black/60 p-2.5 font-mono text-[11px] leading-relaxed text-emerald-300">
                {seg.veoPrompt}
              </pre>
            </div>

            <button
              onClick={() => copyPrompt(seg.veoPrompt, seg.id)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 py-2 text-xs font-semibold text-black transition hover:bg-amber-400"
            >
              {copiedId === seg.id ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied Prompt
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Veo 3.1 Prompt
                </>
              )}
            </button>
          </article>
        ))}
      </div>

      {/* Locked Bibles Reference */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-amber-400">Character Anchors</h3>
          {VEO_CHARACTER_BIBLES.map((c) => (
            <div key={c.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs space-y-1">
              <p className="font-semibold text-white">
                {c.name} ({c.age}) · <span className="text-zinc-400">{c.role}</span>
              </p>
              <p className="font-mono text-[11px] text-emerald-300">{c.veoVisualAnchor}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-amber-400">Location Anchors</h3>
          {VEO_LOCATION_BIBLES.map((l) => (
            <div key={l.id} className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs space-y-1">
              <p className="font-semibold text-white">
                {l.name} · <span className="text-zinc-400">{l.timeAndWeather}</span>
              </p>
              <p className="font-mono text-[11px] text-emerald-300">{l.veoEnvironmentAnchor}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}