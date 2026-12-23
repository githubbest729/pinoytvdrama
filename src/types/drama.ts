export type Locale = 'en' | 'tl';

export type Genre = 'Romance' | 'Family Drama' | 'Revenge' | 'Action' | 'Fantasy';
export type DramaStatus = 'Airing' | 'Completed' | 'Classic';

export interface CastMember {
  id: string;
  actorName: string;
  characterName: string;
  role: 'Lead' | 'Antagonist' | 'Supporting';
  avatarColor: string;
}

export interface Episode {
  id: string;
  dramaId: string;
  number: number;
  week: number;
  title: string;
  synopsis: string;
  durationSec: number;
  airedAtPst: string; // e.g., "2026-12-23 20:00 PST"
  hasSpoilerTag?: boolean;
  subtitles: {
    tl: { time: number; text: string }[];
    en: { time: number; text: string }[];
  };
}

export interface Drama {
  id: string;
  title: string;
  tagalogTitle: string;
  network: 'Kapamilya Stream' | 'Kapuso Prime' | 'Kapatid Live' | 'Tala Originals';
  genres: Genre[];
  status: DramaStatus;
  releaseYear: number;
  rating: number;
  maturity: 'PG' | 'SPG';
  synopsis: string;
  posterGradient: string;
  accentHex: string;
  spoilerFreeTags: string[];
  cast: CastMember[];
  episodes: Episode[];
  featured?: boolean;
  trendingRank?: number;
}

export interface ScheduleSlot {
  id: string;
  day: 'Mon–Fri' | 'Sat' | 'Sun';
  timePst: string; // Asia/Manila (PST)
  dramaId: string;
  label: string;
}

export interface WatchlistItem {
  dramaId: string;
  addedAt: string;
  progressSec: number;
  lastEpisodeId: string;
}

export interface Comment {
  id: string;
  episodeId: string;
  author: string;
  location: string; // e.g., "Quezon City" or "Dubai, UAE (OFW)"
  text: string;
  isSpoiler: boolean;
  likes: number;
  createdAt: string;
}