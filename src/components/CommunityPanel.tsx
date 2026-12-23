'use client';
import { useState } from 'react';
import { Eye, MessageSquare, Share2, ThumbsUp } from 'lucide-react';
import { Comment, Locale } from '@/types/drama';
import { UI_COPY } from '@/lib/i18n';

interface CommunityPanelProps {
  comments: Comment[];
  onAddComment: (text: string, isSpoiler: boolean) => void;
  locale: Locale;
  watchlistCount: number;
}

export function CommunityPanel({
  comments,
  onAddComment,
  locale,
  watchlistCount,
}: CommunityPanelProps) {
  const t = UI_COPY[locale];
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [isSpoiler, setIsSpoiler] = useState(false);
  const [pollVote, setPollVote] = useState<string | null>(null);

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment(text.trim(), isSpoiler);
    setText('');
    setIsSpoiler(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <form onSubmit={submit} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-amber-400">
            <MessageSquare className="h-4 w-4" />
            Episode Thread
          </h3>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            placeholder="Share your reaction (Taglish welcome)..."
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 p-2.5 text-sm text-white"
          />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-zinc-300">
              <input
                type="checkbox"
                checked={isSpoiler}
                onChange={(e) => setIsSpoiler(e.target.checked)}
              />
              Mark as Spoiler
            </label>
            <button
              type="submit"
              className="rounded-lg bg-amber-500 px-4 py-1.5 text-xs font-semibold text-black hover:bg-amber-400"
            >
              Post
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {comments.map((c) => {
            const hidden = c.isSpoiler && !revealedIds.includes(c.id);
            return (
              <div key={c.id} className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>
                    <strong className="text-zinc-200">{c.author}</strong> · {c.location}
                  </span>
                  <span>{c.createdAt}</span>
                </div>
                {hidden ? (
                  <button
                    onClick={() => toggleReveal(c.id)}
                    className="flex items-center gap-1.5 rounded-lg border border-red-800/70 bg-red-950/40 px-3 py-1.5 text-xs text-red-300"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {t.spoilerWarning}
                  </button>
                ) : (
                  <p className="text-sm text-zinc-100">{c.text}</p>
                )}
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  <ThumbsUp className="h-3.5 w-3.5" /> {c.likes}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-amber-400">Reaction Poll</h3>
          <p className="text-xs text-zinc-300">Should Marites forgive Paolo?</p>
          {['No — bawiin ang bahay!', 'Give him one last chance'].map((opt) => (
            <button
              key={opt}
              onClick={() => setPollVote(opt)}
              className={`w-full rounded-lg border px-3 py-2 text-left text-xs transition ${
                pollVote === opt
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-zinc-700 bg-zinc-950 text-zinc-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-2">
          <h3 className="text-sm font-semibold text-white">Shareable Watchlist</h3>
          <p className="text-xs text-zinc-400">{watchlistCount} drama(s) saved</p>
          <button
            onClick={() => navigator.clipboard.writeText(window.location.href)}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-950 py-2 text-xs font-medium text-amber-300 hover:border-amber-400"
          >
            <Share2 className="h-3.5 w-3.5" />
            Copy Share Link
          </button>
        </div>
      </aside>
    </div>
  );
}