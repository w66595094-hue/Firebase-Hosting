export interface AppScreen {
  id: string;
  tabLabel: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
}

export const APP_SCREENS: AppScreen[] = [
  {
    id: 'home',
    tabLabel: 'Home',
    title: 'One Home Screen for Every Platform',
    kicker: '01. Unified Home',
    description:
      'Browse featured releases, jump straight into Netflix, Prime Video, JioHotstar, SonyLIV, and Zee5 shortcuts, and track Top 10 trending titles without switching apps.',
    image: '/assets/aistudio/Screenshot_20261223-142718_392fc6ce.jpg',
    alt: 'AniVora app home screen showing featured Harry Potter banner, OTT platform shortcuts, and Top 10 movies row',
    highlights: [
      'Featured carousel with ratings, release year, and language labels',
      'Direct OTT hub shortcuts for Netflix, Prime Video, JioHotstar, and SonyLIV',
      'Quick filters for Movies, Series, Anime, and Bollywood',
    ],
  },
  {
    id: 'anime-search',
    tabLabel: 'Search',
    title: 'Fast Discovery for Movies & Anime',
    kicker: '02. Catalog Search',
    description:
      'Search across classic anime, new releases, and cinema favorites with ratings, year tags, and Hindi / English audio availability visible at a glance.',
    image: '/assets/aistudio/Screenshot_20261223-142807_452fa252.jpg',
    alt: 'AniVora app search grid displaying movies and anime posters with ratings and Hindi/EN labels',
    highlights: [
      'Three-column poster grid built for fast thumb scrolling',
      'Visible IMDb-style scores and release years on every card',
      'Dual-audio Hindi and English tags on supported titles',
    ],
  },
  {
    id: 'live-tv',
    tabLabel: 'Live TV',
    title: '24/7 Live TV Channels Built In',
    kicker: '03. Live Broadcast',
    description:
      'Watch live Hindi news, regional entertainment, spiritual networks, and serial streams directly from the Live TV tab with resolution labels from 576p to 1080p HD.',
    image: '/assets/aistudio/Screenshot_20261223-142815_a565e419.jpg',
    alt: 'AniVora Live TV screen featuring Aaj Ki Khabar, Aastha, ABC News, CNBC Awaaz, Aakaash Aath, and StarPlus channels',
    highlights: [
      'Dedicated Live TV tab with clear broadcast resolution labels',
      'News, business, spiritual, Hindi serials, and regional Bangla streams',
      'One-tap watch flow from channel card to playback',
    ],
  },
  {
    id: 'music',
    tabLabel: 'Music',
    title: 'Curated Playlists & Built-In Music',
    kicker: '04. Audio Hub',
    description:
      'Switch from video to audio inside the same app. Search Punjabi and Hindi catalogs, save Liked Songs, and launch curated artist mixes with Play Now or Shuffle.',
    image: '/assets/aistudio/Screenshot_20261223-142832_57d500db.jpg',
    alt: 'AniVora built-in music interface with Spotify integration, Liked Songs, Sidhu Moose Wala mixes, and Punjabi playlists',
    highlights: [
      'Instant artist and genre filters for Punjabi, Hindi, and trending tracks',
      'Featured mixes with one-tap Play Now and Shuffle controls',
      'Personal Liked Songs library saved right inside the hub',
    ],
  },
  {
    id: 'anime-library',
    tabLabel: 'Anime',
    title: 'Deep Anime & Classic Archives',
    kicker: '05. Extended Library',
    description:
      'Explore both upcoming anime adaptations and nostalgic classics in a clean vertical catalog organized by release year and audio track.',
    image: '/assets/aistudio/Screenshot_20261223-142809_266665c8.jpg',
    alt: 'AniVora extended anime catalog grid featuring Suikoden, Anime Sanctuaries, and classic anime series',
    highlights: [
      'Blends modern anime releases with retro favorites',
      'Consistent poster framing with clear title truncation',
      'Seamless bottom navigation between Home, Search, Live TV, and History',
    ],
  },
];

export const KEY_SPECS = [
  { value: '6+', label: 'Streaming hubs unified' },
  { value: '100+', label: 'Live TV channels' },
  { value: 'HI / EN', label: 'Dual-audio catalog' },
  { value: '1080p', label: 'Full HD playback' },
];

export const OTT_LIST = [
  'Netflix',
  'Prime Video',
  'JioHotstar',
  'SonyLIV',
  'Zee5',
  'Spotify',
];

export const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download the APK',
    description: 'Tap Download APK on this page to save the latest signed AniVora installer directly to your Android phone.',
  },
  {
    step: '02',
    title: 'Allow Unknown Apps',
    description: 'Open the downloaded file and toggle Allow from this source in your browser or file manager prompt.',
  },
  {
    step: '03',
    title: 'Launch & Start Watching',
    description: 'Open AniVora from your home screen to browse movies, anime, Live TV channels, and music playlists.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is AniVora free to download and use?',
    answer: 'Yes. The AniVora Android app is free to download and gives you access to movie browsing, anime catalogs, Live TV channels, and built-in music playlists without separate subscriptions.',
  },
  {
    question: 'Which Android devices are supported?',
    answer: 'AniVora runs smoothly on Android 8.0 and newer smartphones, tablets, and Android TV boxes with at least 2 GB of RAM and an active internet connection.',
  },
  {
    question: 'Does the app include Hindi and English audio?',
    answer: 'Yes. Supported movies, web series, and anime listings clearly display HI and EN audio availability directly on the poster metadata and featured banner.',
  },
  {
    question: 'How do I receive updates when a new build drops?',
    answer: 'Join the official AniVora Telegram channel linked in the download modal and footer for release notes, update notices, and direct APK links.',
  },
  {
    question: 'Why does Android show a warning when installing an APK?',
    answer: 'Android shows a standard prompt for any app installed outside the Play Store. Confirm the file came from the official AniVora page or Telegram channel before proceeding.',
  },
];
