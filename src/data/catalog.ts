export type MediaCategory = 'trending' | 'movies' | 'anime' | 'series';

export type PlatformId =
  | 'all'
  | 'netflix'
  | 'prime'
  | 'jiohotstar'
  | 'sonyliv'
  | 'zee5'
  | 'crunchyroll'
  | 'spotify';

export interface CatalogItem {
  id: string;
  title: string;
  kind: 'movie' | 'anime' | 'series';
  trending?: boolean;
  rank?: number;
  featured?: boolean;
  rating: number;
  year: number;
  duration: string;
  audio: string;
  genre: string;
  platform: Exclude<PlatformId, 'all'>;
  platformLabel: string;
  synopsis: string;
  poster: string;
  banner: string;
}

export interface LiveChannel {
  id: string;
  name: string;
  category: 'News' | 'Entertainment' | 'Sports' | 'Music' | 'Anime';
  quality: string;
  viewers: string;
  show: string;
  accent: string;
  thumbnail: string;
}

export interface PlatformTile {
  id: Exclude<PlatformId, 'all'>;
  name: string;
  shortLabel: string;
  bgClass: string;
  accentColor: string;
  tag: string;
}

const POSTER_CELESTIAL = '/src/assets/images/poster_celestial_blade_1798017976764.jpg';
const POSTER_ABYSSAL = '/src/assets/images/poster_abyssal_drift_1798017977720.jpg';
const POSTER_EMBER = '/src/assets/images/poster_ember_kingdom_1798017979527.jpg';
const POSTER_NEON = '/src/assets/images/poster_neon_circuit_1798017979560.jpg';
const BANNER_AURORA = '/src/assets/images/banner_aurora_odyssey_1798017979462.jpg';
const BANNER_SOLAR = '/src/assets/images/banner_solar_heist_1798017979045.jpg';

export const STREAMING_PLATFORMS: PlatformTile[] = [
  {
    id: 'netflix',
    name: 'Netflix',
    shortLabel: 'NF',
    bgClass: 'from-[#220a0d] to-[#0f090b]',
    accentColor: '#ef4444',
    tag: 'Originals',
  },
  {
    id: 'prime',
    name: 'Prime Video',
    shortLabel: 'PV',
    bgClass: 'from-[#082f49] to-[#081523]',
    accentColor: '#38bdf8',
    tag: 'Cinema',
  },
  {
    id: 'jiohotstar',
    name: 'JioHotstar',
    shortLabel: 'JH',
    bgClass: 'from-[#1e1b4b] via-[#4c1d95] to-[#1e1135]',
    accentColor: '#c084fc',
    tag: 'Sports & TV',
  },
  {
    id: 'sonyliv',
    name: 'Sony LIV',
    shortLabel: 'SL',
    bgClass: 'from-[#172554] to-[#0d142c]',
    accentColor: '#facc15',
    tag: 'Drama',
  },
  {
    id: 'zee5',
    name: 'ZEE5',
    shortLabel: 'Z5',
    bgClass: 'from-[#3b0764] to-[#160726]',
    accentColor: '#f472b6',
    tag: 'Regional',
  },
  {
    id: 'crunchyroll',
    name: 'Crunchyroll',
    shortLabel: 'CR',
    bgClass: 'from-[#431407] to-[#1c0b05]',
    accentColor: '#fb923c',
    tag: 'Anime',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    shortLabel: 'SP',
    bgClass: 'from-[#052e16] to-[#07160f]',
    accentColor: '#4ade80',
    tag: 'Audio',
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'aurora-odyssey',
    title: 'Aurora Odyssey',
    kind: 'anime',
    featured: true,
    trending: true,
    rank: 1,
    rating: 9.1,
    year: 2026,
    duration: '2h 14m',
    audio: 'HI · EN · JA',
    genre: 'Fantasy · Adventure',
    platform: 'crunchyroll',
    platformLabel: 'Crunchyroll',
    synopsis:
      'A young cartographer scales a cloud-bound citadel under shifting teal auroras to recover the last lantern chart before winter seals the sky.',
    poster: POSTER_CELESTIAL,
    banner: BANNER_AURORA,
  },
  {
    id: 'solar-drift',
    title: 'Solar Drift',
    kind: 'movie',
    featured: true,
    trending: true,
    rank: 2,
    rating: 8.6,
    year: 2025,
    duration: '2h 06m',
    audio: 'HI · EN',
    genre: 'Action · Thriller',
    platform: 'netflix',
    platformLabel: 'Netflix',
    synopsis:
      'Two rival drivers forge an uneasy truce across sunlit salt flats when a high-stakes courier run turns into an international chase.',
    poster: POSTER_NEON,
    banner: BANNER_SOLAR,
  },
  {
    id: 'abyssal-horizon',
    title: 'Abyssal Horizon',
    kind: 'movie',
    featured: true,
    trending: true,
    rank: 3,
    rating: 8.9,
    year: 2026,
    duration: '2h 28m',
    audio: 'HI · EN · TA',
    genre: 'Sci-Fi · Mystery',
    platform: 'prime',
    platformLabel: 'Prime Video',
    synopsis:
      'Orbiting an ocean world ringed in sapphire ice, a deep-space crew intercepts a distress beacon broadcast from a ship that never launched.',
    poster: POSTER_ABYSSAL,
    banner: BANNER_AURORA,
  },
  {
    id: 'celestial-blade',
    title: 'Celestial Blade',
    kind: 'anime',
    trending: true,
    rank: 4,
    rating: 8.8,
    year: 2025,
    duration: '12 Episodes',
    audio: 'HI · EN · JA',
    genre: 'Action · Samurai',
    platform: 'crunchyroll',
    platformLabel: 'Crunchyroll',
    synopsis:
      'Under a fractured crescent moon, a wandering blade master guards the last stone bridge linking two warring spirit realms.',
    poster: POSTER_CELESTIAL,
    banner: BANNER_AURORA,
  },
  {
    id: 'ember-kingdom',
    title: 'Ember Kingdom',
    kind: 'series',
    trending: true,
    rank: 5,
    rating: 8.4,
    year: 2025,
    duration: '8 Episodes',
    audio: 'HI · EN',
    genre: 'Dark Fantasy',
    platform: 'jiohotstar',
    platformLabel: 'JioHotstar',
    synopsis:
      'Armed only with an heirloom lantern, a relic hunter descends into a mist-choked valley where forgotten dynasties stir back to life.',
    poster: POSTER_EMBER,
    banner: BANNER_AURORA,
  },
  {
    id: 'neon-circuit',
    title: 'Neon Circuit',
    kind: 'series',
    trending: true,
    rank: 6,
    rating: 8.2,
    year: 2026,
    duration: '10 Episodes',
    audio: 'HI · EN',
    genre: 'Noir · Cyberpunk',
    platform: 'sonyliv',
    platformLabel: 'Sony LIV',
    synopsis:
      'In a rain-drenched vertical city, a disgraced investigator tracks rogue memory brokers across rooftops lit by cyan haze and amber streetlamps.',
    poster: POSTER_NEON,
    banner: BANNER_SOLAR,
  },
  {
    id: 'iron-meridian',
    title: 'Iron Meridian',
    kind: 'movie',
    rank: 7,
    rating: 7.9,
    year: 2024,
    duration: '1h 58m',
    audio: 'HI · EN',
    genre: 'Heist · Action',
    platform: 'zee5',
    platformLabel: 'ZEE5',
    synopsis:
      'A retired navigator returns for one last midnight convoy crossing through the high desert before the border closes for good.',
    poster: POSTER_ABYSSAL,
    banner: BANNER_SOLAR,
  },
  {
    id: 'lantern-echoes',
    title: 'Lantern Echoes',
    kind: 'anime',
    rank: 8,
    rating: 8.5,
    year: 2025,
    duration: '24 Episodes',
    audio: 'HI · JA',
    genre: 'Slice of Life · Fantasy',
    platform: 'netflix',
    platformLabel: 'Netflix',
    synopsis:
      'Each autumn festival, floating paper lanterns carry unfinished memories across a mountain valley connecting two generations.',
    poster: POSTER_EMBER,
    banner: BANNER_AURORA,
  },
  {
    id: 'velvet-frequency',
    title: 'Velvet Frequency',
    kind: 'series',
    rank: 9,
    rating: 8.1,
    year: 2026,
    duration: '6 Episodes',
    audio: 'HI · EN · PA',
    genre: 'Music · Drama',
    platform: 'spotify',
    platformLabel: 'Spotify',
    synopsis:
      'Late-night studio sessions and underground vinyl mixes turn a quiet coastal radio station into an unexpected cultural voice.',
    poster: POSTER_NEON,
    banner: BANNER_SOLAR,
  },
  {
    id: 'starlight-protocol',
    title: 'Starlight Protocol',
    kind: 'movie',
    rank: 10,
    rating: 8.3,
    year: 2025,
    duration: '2h 11m',
    audio: 'HI · EN',
    genre: 'Sci-Fi · Adventure',
    platform: 'prime',
    platformLabel: 'Prime Video',
    synopsis:
      'When a solar storm blacks out orbital relays, a junior pilot must guide a civilian shuttle home using analog star maps.',
    poster: POSTER_ABYSSAL,
    banner: BANNER_AURORA,
  },
];

export const LIVE_CHANNELS: LiveChannel[] = [
  {
    id: 'pulse-24',
    name: 'Pulse News 24',
    category: 'News',
    quality: '1080p HD',
    viewers: '142K',
    show: 'Evening World Desk',
    accent: '#22d3ee',
    thumbnail: BANNER_SOLAR,
  },
  {
    id: 'aurora-cine',
    name: 'Aurora Cinema',
    category: 'Entertainment',
    quality: '1080p HD',
    viewers: '96K',
    show: 'Midnight Director Cut',
    accent: '#f59e0b',
    thumbnail: BANNER_AURORA,
  },
  {
    id: 'kuro-anime',
    name: 'Kuro Anime TV',
    category: 'Anime',
    quality: '1080p HD',
    viewers: '118K',
    show: 'Shonen Prime Marathon',
    accent: '#38bdf8',
    thumbnail: POSTER_CELESTIAL,
  },
  {
    id: 'arena-edge',
    name: 'Arena Sports Edge',
    category: 'Sports',
    quality: '4K HDR',
    viewers: '204K',
    show: 'Grand Prix Night Highlights',
    accent: '#fb923c',
    thumbnail: BANNER_SOLAR,
  },
  {
    id: 'lumen-hits',
    name: 'Lumen Sound Live',
    category: 'Music',
    quality: 'Stereo HD',
    viewers: '64K',
    show: 'Late Night Lo-Fi & Punjabi Mix',
    accent: '#4ade80',
    thumbnail: POSTER_NEON,
  },
  {
    id: 'realm-prime',
    name: 'Realm Classics',
    category: 'Entertainment',
    quality: '720p HD',
    viewers: '53K',
    show: 'Fantasy Trilogy Showcase',
    accent: '#c084fc',
    thumbnail: POSTER_EMBER,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'What can I discover inside the hub?',
    a: 'Browse movies, anime, web series, live TV streams, and curated audio playlists inside a unified dark-mode interface with instant search and watchlist support.',
  },
  {
    q: 'Does it support filtering by streaming platform?',
    a: 'Yes. Tap any streaming hub tile in the phone mockup or the platform filter strip below to narrow the catalog to titles from that hub.',
  },
  {
    q: 'How does the Watchlist work?',
    a: 'Click "+ Add to List" on the featured hero banner or inside any title preview to save items to your personal Library tab inside the smartphone mockup.',
  },
  {
    q: 'Are the Live TV channels interactive?',
    a: 'Select any channel in the Live tab inside the phone or the Live TV Preview section below to open the live stream preview player.',
  },
  {
    q: 'Is the landing page optimized for mobile devices?',
    a: 'Yes. The sticky glassmorphic navbar collapses into a clean mobile drawer, the 3D phone centerpiece scales cleanly on small screens, and all horizontal rows support smooth touch scrolling.',
  },
];
