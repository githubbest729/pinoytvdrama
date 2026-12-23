'use client';
import { Star } from 'lucide-react';
import { Drama } from '@/types/drama';

interface DramaCardProps {
  drama: Drama;
  dataSaver: boolean;
  onSelect: (drama: Drama) => void;
}

export function DramaCard({ drama, dataSaver, onSelect }: DramaCardProps) {
  return (
    <button
      onClick={() => onSelect(drama)}
      className={`group w-full rounded-xl border border-zinc-800 p-3 text-left transition hover:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 ${
        dataSaver ? 'bg-zinc-900' : `bg-gradient-to-b ${drama.posterGradient}`
      }`}
    >
      <div className="flex aspect-[2/3] flex-col justify-between">
        <div className="flex items-center justify-between gap-1">
          <span className="rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
            {drama.status}
          </span>
          <span className="flex items-center gap-0.5 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-amber-400">
            <Star className="h-2.5 w-2.5 fill-amber-400" />
            {drama.rating}
          </span>
        </div>

        <div>
          <p className="text-sm font-bold text-white group-hover:text-amber-300">
            {drama.tagalogTitle}
          </p>
          <p className="text-[11px] text-zinc-300">
            {drama.releaseYear} · {drama.network}
          </p>
        </div>
      </div>
    </button>
  );
}