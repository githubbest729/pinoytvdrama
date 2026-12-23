import React, { useMemo, useState } from 'react';
import {
  HolidayHook,
  LibraryEntry,
  STORY_LIBRARY,
} from '../data/storyLibrary';
import { exportVeoBatchTxt } from '../lib/exporters';
import { TeleseryeProject, Trope } from '../types/teleserye';

const THEMES: Array<'All' | Trope> = [
  'All',
  'OFW Sacrifice',
  'Breadwinner Guilt',
  'Secret Heir / Ampon',
  'Rich vs. Poor Romance',
  'Barangay Gossip',
  'Utang na Loob',
  'Barkada Betrayal',
];

const HOLIDAY_HOOKS: HolidayHook[] = [
  'All',
  'Noche Buena',
  'Simbang Gabi',
  'Media Noche',
  'Fiesta',
  'Undas',
  'Holy Week',
  'None',
];

interface StoryLibrarySidebarProps {
  onLoadProject: (project: TeleseryeProject) => void;
  activeProjectId?: string;
}

export const StoryLibrarySidebar: React.FC<StoryLibrarySidebarProps> = ({
  onLoadProject,
  activeProjectId,
}) => {
  const [keyword, setKeyword] = useState('');
  const [theme, setTheme] = useState<'All' | Trope>('All');
  const [holiday, setHoliday] = useState<HolidayHook>('All');

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    return STORY_LIBRARY.filter(({ seed }) => {
      const matchTheme = theme === 'All' || seed.theme === theme;
      const matchHoliday = holiday === 'All' || seed.holidayHook === holiday;
      const matchKeyword =
        !q ||
        seed.titleTagalog.toLowerCase().includes(q) ||
        seed.titleEnglish.toLowerCase().includes(q) ||
        seed.logline.toLowerCase().includes(q) ||
        seed.setting.toLowerCase().includes(q) ||
        seed.lead.name.toLowerCase().includes(q) ||
        seed.rival.name.toLowerCase().includes(q);
      return matchTheme && matchHoliday && matchKeyword;
    });
  }, [keyword, theme, holiday]);

  const handleQuickExport = (e: React.MouseEvent, entry: LibraryEntry) => {
    e.stopPropagation();
    exportVeoBatchTxt(entry.project);
  };

  return (
    <aside className="w-full lg:w-80 shrink-0 rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-4 h-fit lg:sticky lg:top-6">
      <div className="space-y-1">
        <h2 className="text-sm font-bold text-amber-400">
          Pinoy Drama Library ({filtered.length}/{STORY_LIBRARY.length})
        </h2>
        <p className="text-[11px] text-slate-400">
          Filter 20 full 2-min arcs with locked bibles &amp; 11 Veo 3 beats each.
        </p>
      </div>

      {/* Search */}
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Search title, character, setting..."
        className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 outline-none"
      />

      {/* Theme Filter */}
      <div className="space-y-1">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Theme / Trope
        </label>
        <select
          value={theme}
          onChange={(e) => setTheme(e.target.value as 'All' | Trope)}
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-100 focus:border-amber-400 outline-none"
        >
          {THEMES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      {/* Holiday Hook Filter */}
      <div className="space-y-1">
        <label className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Holiday Hook
        </label>
        <select
          value={holiday}
          onChange={(e) => setHoliday(e.target.value as HolidayHook)}
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-slate-100 focus:border-amber-400 outline-none"
        >
          {HOLIDAY_HOOKS.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>

      {/* Story List */}
      <div className="max-h-[460px] space-y-2 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <p className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-center text-xs text-slate-400">
            No story arcs matched your filters.
          </p>
        ) : (
          filtered.map((entry) => {
            const isSelected = activeProjectId === entry.project.id;
            return (
              <div
                key={entry.seed.id}
                onClick={() => onLoadProject(entry.project)}
                className={`cursor-pointer rounded-lg border p-3 transition space-y-2 ${
                  isSelected
                    ? 'border-amber-400 bg-slate-800/90'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-bold text-amber-300">
                      {entry.seed.titleTagalog}
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      {entry.seed.titleEnglish}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleQuickExport(e, entry)}
                    className="shrink-0 rounded bg-emerald-600/20 px-2 py-1 text-[10px] font-semibold text-emerald-300 border border-emerald-700/60 hover:bg-emerald-600/40"
                    title="Export Veo 3 prompt plan (.txt)"
                  >
                    Export .txt
                  </button>
                </div>

                <div className="flex flex-wrap gap-1">
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                    {entry.seed.theme}
                  </span>
                  {entry.seed.holidayHook !== 'None' && (
                    <span className="rounded bg-red-950/80 px-1.5 py-0.5 text-[10px] text-red-300">
                      {entry.seed.holidayHook}
                    </span>
                  )}
                </div>

                <p className="text-[11px] leading-snug text-slate-400 line-clamp-2">
                  {entry.seed.logline}
                </p>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};
