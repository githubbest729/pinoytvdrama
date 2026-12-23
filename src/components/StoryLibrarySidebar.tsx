import React, { useMemo, useState } from 'react';
import { DramaTheme, HolidayHook, TeleseryeProject } from '../types/teleserye';
import { exportVeoBatchTxt } from '../lib/exporters';

interface StoryLibrarySidebarProps {
  stories: TeleseryeProject[];
  activeStoryId: string;
  onSelectStory: (story: TeleseryeProject) => void;
}

const THEMES: Array<DramaTheme | 'All'> = [
  'All',
  'Family Inheritance',
  'OFW Homecoming',
  'Secret Heiress',
  'Forbidden Romance',
  'Corporate Revenge',
  'Barangay Rivalry',
  'Medical Drama',
  'Legal Thriller',
];

const HOLIDAYS: Array<HolidayHook | 'All'> = [
  'All',
  'Noche Buena',
  'Simbang Gabi',
  'Media Noche',
  'Fiesta',
  'Undas',
  'Holy Week',
  'None',
];

export const StoryLibrarySidebar: React.FC<StoryLibrarySidebarProps> = ({
  stories,
  activeStoryId,
  onSelectStory,
}) => {
  const [search, setSearch] = useState('');
  const [themeFilter, setThemeFilter] = useState<DramaTheme | 'All'>('All');
  const [holidayFilter, setHolidayFilter] = useState<HolidayHook | 'All'>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return stories.filter((story) => {
      if (themeFilter !== 'All' && story.metadata.theme !== themeFilter) return false;
      if (holidayFilter !== 'All' && story.metadata.holidayHook !== holidayFilter) return false;
      if (!q) return true;
      const haystack = [
        story.metadata.titleTagalog,
        story.metadata.titleEnglish,
        story.metadata.logline,
        story.metadata.theme,
        story.metadata.holidayHook,
        ...story.characters.map((c) => c.name),
        ...story.locations.map((l) => l.name),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [stories, search, themeFilter, holidayFilter]);

  return (
    <aside className="flex h-screen w-full flex-col border-r border-slate-800 bg-slate-900 lg:w-80 xl:w-96">
      <div className="border-b border-slate-800 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-amber-400">
              Pinoy Drama Library
            </h2>
            <p className="text-xs text-slate-400">2-minute arcs · 11 Veo beats each</p>
          </div>
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            {filtered.length} / {stories.length}
          </span>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, cast, setting..."
          className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
        />

        <div className="mt-2.5 grid grid-cols-2 gap-2">
          <select
            value={themeFilter}
            onChange={(e) => setThemeFilter(e.target.value as DramaTheme | 'All')}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
          >
            {THEMES.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All Themes' : t}
              </option>
            ))}
          </select>

          <select
            value={holidayFilter}
            onChange={(e) => setHolidayFilter(e.target.value as HolidayHook | 'All')}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
          >
            {HOLIDAYS.map((h) => (
              <option key={h} value={h}>
                {h === 'All' ? 'All Holidays' : h}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">
            No story arcs match your current filters.
          </div>
        ) : (
          filtered.map((story, idx) => {
            const isActive = story.id === activeStoryId;
            return (
              <div
                key={story.id}
                onClick={() => onSelectStory(story)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectStory(story);
                }}
                className={`cursor-pointer rounded-xl border p-3 transition ${
                  isActive
                    ? 'border-amber-400 bg-amber-400/10 shadow-md shadow-amber-950/30'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-mono text-amber-400/90">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="truncate text-sm font-semibold text-slate-100">
                        {story.metadata.titleTagalog}
                      </h3>
                    </div>
                    <p className="truncate text-xs text-slate-400">
                      {story.metadata.titleEnglish}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      exportVeoBatchTxt(story);
                    }}
                    className="shrink-0 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[11px] font-medium text-emerald-300 hover:bg-emerald-500/20"
                  >
                    Export .txt
                  </button>
                </div>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {story.metadata.logline}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                    {story.metadata.theme}
                  </span>
                  {story.metadata.holidayHook !== 'None' && (
                    <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                      {story.metadata.holidayHook}
                    </span>
                  )}
                  <span className="ml-auto text-[10px] text-slate-500">
                    {story.segments.length} clips · 120s
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
