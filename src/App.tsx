import React, { useState } from 'react';
import { STORY_LIBRARY } from './data/storyLibrary';
import { DEFAULT_EPISODE } from './lib/sampleEpisode';
import { buildVeoPrompt } from './lib/prompts';
import { exportProjectJson, exportVeoBatchTxt } from './lib/exporters';
import { TeleseryeProject } from './types/teleserye';
import { StoryLibrarySidebar } from './components/StoryLibrarySidebar';

type StudioTab = 'overview' | 'bibles' | 'segments';

export function App() {
  const [activeStory, setActiveStory] = useState<TeleseryeProject>(DEFAULT_EPISODE);
  const [activeTab, setActiveTab] = useState<StudioTab>('segments');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPrompt = (segId: string, promptText: string) => {
    navigator.clipboard.writeText(promptText);
    setCopiedId(segId);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100 lg:flex-row">
      <StoryLibrarySidebar
        stories={STORY_LIBRARY}
        activeStoryId={activeStory.id}
        onSelectStory={(story) => {
          setActiveStory(story);
        }}
      />

      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        <header className="flex flex-col gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-amber-400/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-amber-300">
                Teleserye Studio PH
              </span>
              <span className="rounded bg-slate-800 px-2.5 py-0.5 text-xs text-slate-300">
                {activeStory.metadata.theme}
              </span>
              {activeStory.metadata.holidayHook !== 'None' && (
                <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 text-xs text-emerald-300">
                  {activeStory.metadata.holidayHook}
                </span>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
              {activeStory.metadata.titleTagalog}
            </h1>
            <p className="text-sm font-medium text-amber-300/90">
              {activeStory.metadata.titleEnglish} · {activeStory.segments.length} segments ·{' '}
              {activeStory.metadata.targetRuntimeSeconds}s
            </p>
            <p className="mt-2 max-w-3xl text-sm text-slate-300">
              {activeStory.metadata.logline}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => exportVeoBatchTxt(activeStory)}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Export Veo .txt
            </button>
            <button
              type="button"
              onClick={() => exportProjectJson(activeStory)}
              className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500"
            >
              Export JSON
            </button>
          </div>
        </header>

        <nav className="mt-6 flex gap-2 border-b border-slate-800 pb-3">
          {(
            [
              { id: 'overview', label: 'Overview & Cultural Hooks' },
              { id: 'bibles', label: 'Locked Bibles' },
              { id: 'segments', label: `Veo 3.1 Prompts (${activeStory.segments.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeTab === tab.id
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'overview' && (
          <section className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                Cultural & Story Hooks
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div>
                  <dt className="text-slate-400">Primary Theme</dt>
                  <dd className="font-medium text-slate-100">{activeStory.metadata.theme}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Holiday Hook</dt>
                  <dd className="font-medium text-slate-100">
                    {activeStory.metadata.holidayHook}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-400">Secondary Tropes</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {activeStory.metadata.secondaryTropes.map((trope) => (
                      <span
                        key={trope}
                        className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200"
                      >
                        {trope}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                2-Minute Structure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Split into <strong className="text-white">11 sequential Veo 3 / 3.1 clips</strong>{' '}
                running 10–12 seconds each (total 120 seconds), progressing from Cold Open Hook
                through Midpoint Evidence Reveal and Climax to the classic{' '}
                <span className="text-amber-300">Abangan</span> cliffhanger freeze.
              </p>
            </div>
          </section>
        )}

        {activeTab === 'bibles' && (
          <section className="mt-6 space-y-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                Locked Character Bibles
              </h2>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {activeStory.characters.map((char) => (
                  <div
                    key={char.id}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-white">{char.name}</h3>
                      <span className="rounded bg-amber-400/15 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                        {char.role} · {char.age}yo
                      </span>
                    </div>
                    <dl className="mt-3 space-y-2 text-xs text-slate-300">
                      <div>
                        <dt className="font-semibold text-slate-400">Appearance</dt>
                        <dd>{char.silhouetteAndFace}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-400">Wardrobe Lock</dt>
                        <dd>{char.wardrobeLock}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-400">Emotional Arc</dt>
                        <dd>{char.emotionalArc}</dd>
                      </div>
                      <div className="rounded-lg border border-slate-700 bg-slate-950 p-2.5 font-mono text-[11px] text-emerald-300">
                        {char.veoVisualAnchor}
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-amber-400">
                Locked Location Bibles
              </h2>
              <div className="mt-3 grid gap-4">
                {activeStory.locations.map((loc) => (
                  <div
                    key={loc.id}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                  >
                    <h3 className="text-lg font-bold text-white">{loc.name}</h3>
                    <p className="text-xs text-slate-400">
                      {loc.settingType} · {loc.timeAndWeather}
                    </p>
                    <dl className="mt-3 grid gap-2 text-xs text-slate-300 md:grid-cols-2">
                      <div>
                        <dt className="font-semibold text-slate-400">Lighting & Palette</dt>
                        <dd>{loc.lightingAndPalette}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-400">Props & Extras</dt>
                        <dd>{loc.propsAndExtras}</dd>
                      </div>
                    </dl>
                    <div className="mt-3 rounded-lg border border-slate-700 bg-slate-950 p-2.5 font-mono text-[11px] text-emerald-300">
                      {loc.veoEnvironmentAnchor}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'segments' && (
          <section className="mt-6 space-y-4">
            {activeStory.segments.map((seg) => {
              const promptText = buildVeoPrompt(activeStory, seg);
              const isCopied = copiedId === seg.id;
              return (
                <article
                  key={seg.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-amber-400 px-2 py-0.5 font-mono text-xs font-bold text-slate-950">
                        {seg.id}
                      </span>
                      <span className="text-xs font-semibold text-slate-200">
                        {seg.timecode} ({seg.durationSeconds}s)
                      </span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-xs text-amber-300">
                        {seg.arcBeat}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyPrompt(seg.id, promptText)}
                      className="rounded-md border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-amber-400 hover:text-amber-300"
                    >
                      {isCopied ? 'Copied!' : 'Copy Veo Prompt'}
                    </button>
                  </div>

                  <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300">
                    {promptText}
                  </pre>
                </article>
              );
            })}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
