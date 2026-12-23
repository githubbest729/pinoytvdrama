import { Locale } from '@/types/drama';

export const UI_COPY: Record<
  Locale,
  {
    navHome: string;
    navBrowse: string;
    navSchedule: string;
    navCommunity: string;
    dataSaver: string;
    watchNow: string;
    addWatchlist: string;
    inWatchlist: string;
    continueWatching: string;
    trending: string;
    justAired: string;
    searchPlaceholder: string;
    emptySearch: string;
    emptyWatchlist: string;
    remindMe: string;
    reminded: string;
    revealSpoiler: string;
    spoilerWarning: string;
    skipIntro: string;
  }
> = {
  en: {
    navHome: 'Home',
    navBrowse: 'Browse',
    navSchedule: 'Schedule (PST)',
    navCommunity: 'Community',
    dataSaver: 'Data Saver',
    watchNow: 'Watch Now',
    addWatchlist: 'Add to Watchlist',
    inWatchlist: 'In Watchlist',
    continueWatching: 'Continue Watching',
    trending: 'Trending Teleseryes',
    justAired: 'Just Aired Episodes',
    searchPlaceholder: 'Search title, cast, or network...',
    emptySearch: 'No teleseryes matched your search. Try another filter.',
    emptyWatchlist: 'Your watchlist is empty. Tap + Watchlist on any drama.',
    remindMe: 'Remind Me',
    reminded: 'Reminder Set',
    revealSpoiler: 'Reveal Spoiler',
    spoilerWarning: 'Spoiler Alert — tap to reveal',
    skipIntro: 'Skip Intro',
  },
  tl: {
    navHome: 'Home',
    navBrowse: 'Mag-browse',
    navSchedule: 'Sked (PST)',
    navCommunity: 'Komunidad',
    dataSaver: 'Tipid Data',
    watchNow: 'Panoorin Na',
    addWatchlist: 'I-save',
    inWatchlist: 'Naka-save',
    continueWatching: 'Ituloy ang Panonood',
    trending: 'Trending na Teleserye',
    justAired: 'Bagong Palabas',
    searchPlaceholder: 'Hanapin ang pamagat, artista, o network...',
    emptySearch: 'Walang nahanap na teleserye. Subukan ang ibang filter.',
    emptyWatchlist: 'Wala pang naka-save sa Watchlist mo.',
    remindMe: 'Ipaalala',
    reminded: 'Naka-set Na',
    revealSpoiler: 'Ipakita ang Spoiler',
    spoilerWarning: 'May Spoiler — pindutin para makita',
    skipIntro: 'Laktawan ang Intro',
  },
};