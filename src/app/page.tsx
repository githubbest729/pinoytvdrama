'use client';
import { useMemo, useState } from 'react';
import { Bell, Bookmark, BookmarkCheck, Play, Search, Star } from 'lucide-react';
import { DRAMAS, INITIAL_COMMENTS, SCHEDULE_SLOTS } from '@/data/seed';
import { Comment, Drama, DramaStatus, Episode, Genre, Locale } from '@/types/drama';
import { UI_COPY } from '@/lib/i18n';
import { Navbar } from '@/components/Navbar';
import { PlayerModal } from '@/components/PlayerModal';
import { CommunityPanel } from '@/components/CommunityPanel';

type View = 'home' | 'browse' | 'schedule' | 'community';

export default function HomePage() {
  const [view, setView] = useState<View>('home');
  const [locale, setLocale] = useState<Locale>('en');
  const [dataSaver, setDataSaver] = useState(false);

  const [query, setQuery] = useState('');
  const [genreFilter, setGenreFilter] = useState<Genre | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<DramaStatus | 'All'>('All');

  const [selectedDrama, setSelectedDrama] = useState<Drama | null>(null);
  const [playingEp, setPlayingEp] = useState<{ ep: Episode; drama: Drama } | null>(null);

  const [watchlist, setWatchlist] = useState<string[]>(['huling-padala']);
  const [reminders, setReminders] = useState<string[]>([]);
  const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);

  const t = UI_COPY[locale];
  const hero = DRAMAS.find((d) => d.featured) ?? DRAMAS[0];

  const filteredDramas = useMemo(() => {
    return DRAMAS.filter((d) => {
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        d.title.toLowerCase().includes(q) ||
        d.tagalogTitle.toLowerCase().includes(q) ||
        d.network.toLowerCase().includes(q) ||
        d.cast.some((c) => c.actorName.toLowerCase().includes(q) || c.characterName.toLowerCase().includes(q));
      const matchG = genreFilter === 'All' || d.genres.includes(genreFilter);
      const matchS = statusFilter === 'All' || d.status === statusFilter;
      return matchQ && matchG && matchS;
    });
  }, [query, genreFilter, statusFilter]);

  const toggleWatchlist = (id: string) =>
    setWatchlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const toggleReminder = (id: string) =>
    setReminders((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Navbar
        view={view}
        setView={(v) => {
          setSelectedDrama(null);
          setView(v);
        }}
        locale={locale}
        setLocale={setLocale}
        dataSaver={dataSaver}
        setDataSaver={setDataSaver}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 space-y-8">
        {/* Drama Detail View */}
        {selectedDrama ? (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedDrama(null)}
              className="text-xs text-amber-400 hover:underline"
            >
              ← Back
            </button>
            <div className={`rounded-2xl border border-zinc-800 p-6 ${dataSaver ? 'bg-zinc-900' : `bg-gradient-to-br ${selectedDrama.posterGradient}`}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl space-y-3">
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded bg-red-700 px-2 py-0.5 font-semibold text-white">
                      {selectedDrama.network}
                    </span>
                    <span className="rounded bg-zinc-900/80 px-2 py-0.5 text-amber-300">
                      {selectedDrama.status} · {selectedDrama.releaseYear}
                    </span>
                    <span className="flex items-center gap-1 rounded bg-zinc-900/80 px-2 py-0.5 text-amber-400">
                      <Star className="h-3 w-3 fill-amber-400" /> {selectedDrama.rating}
                    </span>
                  </div>
                  <h1 className="text-3xl font-bold text-white">{selectedDrama.tagalogTitle}</h1>
                  <p className="text-sm text-zinc-300">{selectedDrama.synopsis}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedDrama.spoilerFreeTags.map((tag) => (
                      <span key={tag} className="rounded-full border border-zinc-700 bg-black/40 px-2.5 py-0.5 text-xs text-zinc-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPlayingEp({ ep: selectedDrama.episodes[0], drama: selectedDrama })}
                    className="flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black hover:bg-amber-400"
                  >
                    <Play className="h-4 w-4 fill-black" /> {t.watchNow}
                  </button>
                  <button
                    onClick={() => toggleWatchlist(selectedDrama.id)}
                    className="flex items-center gap-1.5 rounded-lg border border-zinc-600 bg-zinc-900/80 px-4 py-2 text-sm font-medium text-white"
                  >
                    {watchlist.includes(selectedDrama.id) ? (
                      <><BookmarkCheck className="h-4 w-4 text-amber-400" /> {t.inWatchlist}</>
                    ) : (
                      <><Bookmark className="h-4 w-4" /> {t.addWatchlist}</>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Cast */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-amber-400">Cast & Characters</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {selectedDrama.cast.map((c) => (
                  <div key={c.id} className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-3">
                    <div className={`h-10 w-10 rounded-full ${c.avatarColor} flex items-center justify-center font-bold text-white`}>
                      {c.characterName[0]}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{c.characterName}</p>
                      <p className="text-xs text-zinc-400">{c.actorName} · {c.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Episodes */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-amber-400">Episodes</h2>
              <div className="space-y-2">
                {selectedDrama.episodes.map((ep) => (
                  <div key={ep.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
                    <div>
                      <p className="text-xs text-zinc-400">Week {ep.week} · {ep.airedAtPst}</p>
                      <h3 className="text-sm font-semibold text-white">Ep {ep.number}: {ep.title}</h3>
                      <p className="text-xs text-zinc-400">{ep.synopsis}</p>
                    </div>
                    <button
                      onClick={() => setPlayingEp({ ep, drama: selectedDrama })}
                      className="rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-600"
                    >
                      Play
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : view === 'home' ? (
          <>
            {/* Hero */}
            <section className={`rounded-2xl border border-zinc-800 p-6 sm:p-10 ${dataSaver ? 'bg-zinc-900' : `bg-gradient-to-br ${hero.posterGradient}`}`}>
              <span className="rounded bg-red-700 px-2.5 py-0.5 text-xs font-semibold text-white">
                #1 Primetime · {hero.network}
              </span>
              <h1 className="mt-3 text-3xl sm:text-5xl font-bold text-white">{hero.tagalogTitle}</h1>
              <p className="mt-2 max-w-xl text-sm text-zinc-200">{hero.synopsis}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => setPlayingEp({ ep: hero.episodes[0], drama: hero })}
                  className="flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black hover:bg-amber-400"
                >
                  <Play className="h-4 w-4 fill-black" /> {t.watchNow}
                </button>
                <button
                  onClick={() => setSelectedDrama(hero)}
                  className="rounded-lg border border-zinc-600 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-white hover:border-amber-400"
                >
                  Details & Cast
                </button>
              </div>
            </section>

            {/* Trending Grid */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-amber-400">{t.trending}</h2>
              <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
                {DRAMAS.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDrama(d)}
                    className={`group rounded-xl border border-zinc-800 p-3 text-left transition hover:border-amber-400 ${
                      dataSaver ? 'bg-zinc-900' : `bg-gradient-to-b ${d.posterGradient}`
                    }`}
                  >
                    <div className="aspect-[2/3] flex flex-col justify-between">
                      <span className="self-start rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                        {d.status}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white group-hover:text-amber-300">
                          {d.tagalogTitle}
                        </p>
                        <p className="text-[11px] text-zinc-300">{d.releaseYear} · {d.network}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : view === 'browse' ? (
          <section className="space-y-5">
            <div className="flex flex-wrap gap-3">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-900 py-2 pl-9 pr-3 text-sm text-white"
                />
              </div>
              <select
                value={genreFilter}
                onChange={(e) => setGenreFilter(e.target.value as Genre | 'All')}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              >
                {['All', 'Romance', 'Family Drama', 'Revenge', 'Action', 'Fantasy'].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as DramaStatus | 'All')}
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white"
              >
                {['All', 'Airing', 'Completed', 'Classic'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {filteredDramas.length === 0 ? (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center text-sm text-zinc-400">
                {t.emptySearch}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDramas.map((d) => (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDrama(d)}
                    className="cursor-pointer rounded-xl border border-zinc-800 bg-zinc-900 p-4 hover:border-amber-400 space-y-2"
                  >
                    <div className="flex justify-between text-xs text-amber-400">
                      <span>{d.network}</span>
                      <span>{d.status}</span>
                    </div>
                    <h3 className="font-bold text-white">{d.tagalogTitle}</h3>
                    <p className="text-xs text-zinc-400 line-clamp-2">{d.synopsis}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ) : view === 'schedule' ? (
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-amber-400">Primetime Schedule — Asia/Manila (PST)</h2>
            <div className="space-y-3">
              {SCHEDULE_SLOTS.map((slot) => {
                const drama = DRAMAS.find((d) => d.id === slot.dramaId);
                if (!drama) return null;
                const isSet = reminders.includes(slot.id);
                return (
                  <div key={slot.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
                    <div>
                      <p className="text-xs font-mono text-amber-400">{slot.day} · {slot.timePst}</p>
                      <h3 className="text-sm font-semibold text-white">{drama.tagalogTitle}</h3>
                      <p className="text-xs text-zinc-400">{slot.label} · {drama.network}</p>
                    </div>
                    <button
                      onClick={() => toggleReminder(slot.id)}
                      className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        isSet
                          ? 'border-amber-400 bg-amber-500/20 text-amber-300'
                          : 'border-zinc-700 bg-zinc-950 text-zinc-300 hover:border-amber-400'
                      }`}
                    >
                      <Bell className="h-3.5 w-3.5" />
                      {isSet ? t.reminded : t.remindMe}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          <CommunityPanel
            comments={comments}
            locale={locale}
            watchlistCount={watchlist.length}
            onAddComment={(text, isSpoiler) =>
              setComments((prev) => [
                {
                  id: `cm-${Date.now()}`,
                  episodeId: 'hp-e1',
                  author: 'You',
                  location: 'Philippines / Global',
                  text,
                  isSpoiler,
                  likes: 0,
                  createdAt: 'Just now',
                },
                ...prev,
              ])
            }
          />
        )}
      </main>

      {playingEp && (
        <PlayerModal
          episode={playingEp.ep}
          dramaTitle={playingEp.drama.tagalogTitle}
          locale={locale}
          nextEpisode={playingEp.drama.episodes.find((e) => e.number === playingEp.ep.number + 1)}
          onSelectEpisode={(ep) => setPlayingEp({ ep, drama: playingEp.drama })}
          onClose={() => setPlayingEp(null)}
        />
      )}
    </div>
  );
}