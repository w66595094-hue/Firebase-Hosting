import { useEffect, useState, type MouseEvent } from 'react';
import {
  Bookmark,
  Check,
  Home,
  Info,
  Play,
  Plus,
  Radio,
  Search,
  Sparkles,
  Star,
  Tv,
  X,
} from 'lucide-react';
import {
  CATALOG_ITEMS,
  LIVE_CHANNELS,
  STREAMING_PLATFORMS,
  type CatalogItem,
  type LiveChannel,
  type PlatformId,
} from '../data/catalog';

type PhoneTab = 'home' | 'search' | 'live' | 'library';

interface HeroPhoneStageProps {
  watchlist: string[];
  onToggleWatchlist: (id: string) => void;
  onOpenItem: (item: CatalogItem, mode: 'watch' | 'info') => void;
  onOpenChannel: (channel: LiveChannel) => void;
}

export function HeroPhoneStage({
  watchlist,
  onToggleWatchlist,
  onOpenItem,
  onOpenChannel,
}: HeroPhoneStageProps) {
  const featuredItems = CATALOG_ITEMS.filter((item) => item.featured);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('home');
  const [phonePlatform, setPhonePlatform] = useState<PlatformId>('all');
  const [phoneSearch, setPhoneSearch] = useState('');
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isHovered || phoneTab !== 'home') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredItems.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [isHovered, phoneTab, featuredItems.length]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setPointer({ x: 0, y: 0 });
  };

  const activeFeatured = featuredItems[featuredIndex];
  const isSaved = watchlist.includes(activeFeatured.id);

  const phoneMovies =
    phonePlatform === 'all'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.platform === phonePlatform);

  const searchResults = CATALOG_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(phoneSearch.toLowerCase()) ||
      item.genre.toLowerCase().includes(phoneSearch.toLowerCase()) ||
      item.kind.toLowerCase().includes(phoneSearch.toLowerCase()),
  );

  const savedItems = CATALOG_ITEMS.filter((item) => watchlist.includes(item.id));
  const newMovies = CATALOG_ITEMS.filter((item) => item.kind === 'movie').slice(0, 4);
  const popularAnime = CATALOG_ITEMS.filter((item) => item.kind === 'anime').slice(0, 4);

  return (
    <div
      className="hero-perspective relative mx-auto flex w-full max-w-[960px] items-center justify-center px-1 pt-5 pb-2 sm:pt-7 sm:pb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Stage Backlight Pool (Cyan Left -> Amber Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[320px] w-[92%] max-w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-500/20 via-teal-500/5 to-amber-500/20 blur-[90px]"
      />

      {/* Floating Category Pill ("Anime & Movies") positioned near upper-left of main phone */}
      <div
        className="pointer-events-none absolute top-0 left-3 z-40 transition-transform duration-300 ease-out sm:top-2 sm:left-[12%] md:left-[17%] lg:left-[21%]"
        style={{
          transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -10}px, 50px)`,
        }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-[#0b1322]/90 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-slate-100 shadow-[0_10px_30px_-8px_rgba(34,211,238,0.35)] backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-cyan-400" />
          Anime &amp; Movies
        </span>
      </div>

      {/* ==================== LEFT 3D BACKGROUND PHONE (New Movies / Popular Anime) ==================== */}
      <div
        aria-hidden="true"
        className="flank-left pointer-events-none absolute top-[53%] -left-10 z-10 w-[168px] -translate-y-1/2 opacity-65 transition-all duration-300 ease-out sm:left-0 sm:w-[205px] sm:opacity-75 md:left-[4%] lg:left-[9%] lg:w-[228px]"
        style={{
          transform: `translateY(-50%) perspective(1100px) rotateY(${25 + pointer.x * 6}deg) rotateX(${pointer.y * -4}deg) rotateZ(-2.5deg) translate3d(${pointer.x * -22}px, ${pointer.y * -12}px, -40px) scale(0.88)`,
        }}
      >
        <div className="overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-slate-600/50 via-slate-800/60 to-slate-950 p-[2px] shadow-[0_28px_70px_-12px_rgba(0,0,0,0.92)]">
          <div className="overflow-hidden rounded-[1.88rem] bg-[#080d17] p-2.5 brightness-[0.82] saturate-[0.9]">
            <div className="mx-auto mb-2 h-2.5 w-12 rounded-full bg-black/90" />

            {/* New Movies Section */}
            <p className="mb-1.5 text-[9.5px] font-bold tracking-wide text-slate-200">
              New Movies
            </p>
            <div className="mb-3 grid grid-cols-2 gap-1.5">
              {newMovies.map((item) => (
                <div
                  key={`l-m-${item.id}`}
                  className="overflow-hidden rounded-md border border-white/10 bg-[#0d1422]"
                >
                  <div className="relative aspect-[3/4]">
                    <img
                      src={item.poster}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-1 left-1 rounded bg-black/75 px-1 py-0.5 text-[6.5px] font-bold text-amber-300">
                      ★ {item.rating}
                    </span>
                  </div>
                  <p className="truncate px-1 py-0.5 text-[7.5px] font-medium text-slate-300">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>

            {/* Popular Anime Section */}
            <p className="mb-1.5 text-[9.5px] font-bold tracking-wide text-cyan-300">
              Popular Anime
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {popularAnime.map((item) => (
                <div
                  key={`l-a-${item.id}`}
                  className="overflow-hidden rounded-md border border-white/10 bg-[#0d1422]"
                >
                  <div className="relative aspect-[3/4]">
                    <img
                      src={item.poster}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-1 left-1 rounded bg-cyan-500/80 px-1 py-0.5 text-[6px] font-extrabold text-slate-950">
                      ANIME
                    </span>
                  </div>
                  <p className="truncate px-1 py-0.5 text-[7.5px] font-medium text-slate-300">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== RIGHT 3D BACKGROUND PHONE (Live TV) ==================== */}
      <div
        aria-hidden="true"
        className="flank-right pointer-events-none absolute top-[53%] -right-10 z-10 w-[168px] -translate-y-1/2 opacity-65 transition-all duration-300 ease-out sm:right-0 sm:w-[205px] sm:opacity-75 md:right-[4%] lg:right-[9%] lg:w-[228px]"
        style={{
          transform: `translateY(-50%) perspective(1100px) rotateY(${-25 + pointer.x * 6}deg) rotateX(${pointer.y * -4}deg) rotateZ(2.5deg) translate3d(${pointer.x * 22}px, ${pointer.y * -12}px, -40px) scale(0.88)`,
        }}
      >
        <div className="overflow-hidden rounded-[2rem] border border-amber-400/20 bg-gradient-to-bl from-amber-500/30 via-slate-800/60 to-slate-950 p-[2px] shadow-[0_28px_70px_-12px_rgba(0,0,0,0.92)]">
          <div className="overflow-hidden rounded-[1.88rem] bg-[#080d17] p-2.5 brightness-[0.82] saturate-[0.9]">
            <div className="mx-auto mb-2 h-2.5 w-12 rounded-full bg-black/90" />

            <div className="mb-2 flex items-center justify-between">
              <span className="text-[9.5px] font-bold tracking-wide text-slate-200">
                Live Today
              </span>
              <Tv className="h-3 w-3 text-amber-400" />
            </div>

            <div className="space-y-2">
              {LIVE_CHANNELS.slice(0, 4).map((ch) => (
                <div
                  key={`r-${ch.id}`}
                  className="overflow-hidden rounded-lg border border-white/10 bg-[#0e1524]"
                >
                  <div className="relative h-12 w-full overflow-hidden sm:h-14">
                    <img
                      src={ch.thumbnail}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <span className="absolute top-1 left-1 inline-flex items-center gap-0.5 rounded bg-red-600/95 px-1 py-0.5 text-[6px] font-extrabold tracking-wider text-white">
                      <span className="h-1 w-1 rounded-full bg-white" />
                      LIVE
                    </span>
                    <span className="absolute right-1 bottom-1 text-[6.5px] font-semibold text-slate-200">
                      {ch.quality}
                    </span>
                  </div>
                  <div className="px-1.5 py-1">
                    <p className="truncate text-[8.5px] font-bold text-white">
                      {ch.name}
                    </p>
                    <p className="truncate text-[7px] text-slate-400">{ch.show}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating "Live TV" Badge peeking over the right phone edge */}
      <div
        className="pointer-events-none absolute top-[18%] right-2 z-40 transition-transform duration-300 ease-out sm:right-[10%] md:right-[15%] lg:right-[19%]"
        style={{
          transform: `translate3d(${pointer.x * 16}px, ${pointer.y * -8}px, 55px)`,
        }}
      >
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-red-400/35 bg-[#120b12]/90 px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-[0_10px_28px_-8px_rgba(239,68,68,0.45)] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
          Live TV
        </span>
      </div>

      {/* ==================== CENTERPIECE MAIN IPHONE MOCKUP ==================== */}
      <div
        className="relative z-20 w-[236px] transition-transform duration-300 ease-out will-change-transform sm:w-[262px] lg:w-[274px]"
        style={{
          transform: `perspective(1400px) rotateX(${pointer.y * -6}deg) rotateY(${pointer.x * 8}deg) translateZ(30px)`,
        }}
      >
        {/* Titanium Outer Bezel */}
        <div className="relative rounded-[2.6rem] bg-gradient-to-br from-[#64748b] via-[#1c2433] to-[#475569] p-[2.5px] shadow-[0_44px_95px_-20px_rgba(0,0,0,0.95),0_0_55px_-18px_rgba(34,211,238,0.22)]">
          {/* Physical Side Buttons */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[15%] -left-[2.5px] h-5 w-[2.5px] rounded-l bg-gradient-to-b from-slate-400 to-slate-700"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[24%] -left-[2.5px] h-9 w-[2.5px] rounded-l bg-gradient-to-b from-slate-400 to-slate-700"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[34%] -left-[2.5px] h-9 w-[2.5px] rounded-l bg-gradient-to-b from-slate-400 to-slate-700"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[27%] -right-[2.5px] h-12 w-[2.5px] rounded-r bg-gradient-to-b from-slate-400 to-slate-700"
          />

          {/* Inner OLED Frame */}
          <div className="relative overflow-hidden rounded-[2.42rem] bg-[#04070d] p-[6px] ring-1 ring-inset ring-white/15">
            {/* Compact viewport-friendly screen height so badge + headline sit in initial viewport */}
            <div className="relative flex h-[452px] flex-col overflow-hidden rounded-[2.02rem] bg-[#070b12] ring-1 ring-black sm:h-[498px] lg:h-[512px]">
              {/* Dynamic Island */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[7px] left-1/2 z-30 flex h-[18px] w-[72px] -translate-x-1/2 items-center justify-end rounded-full bg-black px-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <span className="mr-auto h-1.5 w-1.5 rounded-full bg-slate-900" />
                <span className="flex h-2 w-2 items-center justify-center rounded-full bg-[#0d1629] ring-1 ring-slate-700">
                  <span className="h-0.5 w-0.5 rounded-full bg-cyan-400/80" />
                </span>
              </div>

              {/* Scrollable Screen Body */}
              <div className="no-scrollbar flex-1 overflow-y-auto pb-12">
                {/* -------- HOME TAB -------- */}
                {phoneTab === 'home' && (
                  <div className="flex flex-col">
                    {/* Top-Half Auto-Cycling Hero Banner Poster */}
                    <div className="relative h-[238px] w-full overflow-hidden sm:h-[262px]">
                      <img
                        key={activeFeatured.id}
                        src={activeFeatured.poster}
                        alt={activeFeatured.title}
                        className="h-full w-full object-cover object-top transition-opacity duration-500"
                      />
                      {/* Dark Bottom Gradient Fade */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070b12] via-[#070b12]/65 via-42% to-black/25" />

                      {/* Slide Progress Bars */}
                      <div className="absolute top-[30px] right-2.5 left-2.5 z-20 flex gap-1">
                        {featuredItems.map((item, i) => (
                          <button
                            key={item.id}
                            type="button"
                            aria-label={`Show featured slide ${i + 1}`}
                            onClick={() => setFeaturedIndex(i)}
                            className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/25"
                          >
                            {i === featuredIndex ? (
                              <span
                                key={`${item.id}-${isHovered ? 'p' : 'r'}`}
                                className={`block h-full w-full rounded-full bg-cyan-400 ${
                                  isHovered ? '' : 'animate-progress'
                                }`}
                              />
                            ) : i < featuredIndex ? (
                              <span className="block h-full w-full bg-white/80" />
                            ) : null}
                          </button>
                        ))}
                      </div>

                      {/* Featured Banner Metadata + Actions */}
                      <div className="absolute inset-x-2.5 bottom-2 z-20">
                        <div className="mb-1 flex flex-wrap items-center gap-1">
                          <span className="rounded bg-red-600/95 px-1.5 py-0.5 text-[7.5px] font-extrabold tracking-wider text-white">
                            FEATURED #{featuredIndex + 1}
                          </span>
                          <span className="inline-flex items-center gap-0.5 rounded bg-black/75 px-1 py-0.5 text-[7.5px] font-bold text-amber-300">
                            <Star className="h-2 w-2 fill-amber-300" />
                            {activeFeatured.rating}
                          </span>
                          <span className="text-[7.5px] font-medium text-slate-200/90">
                            {activeFeatured.year} · {activeFeatured.audio}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-extrabold leading-[0.95] tracking-wide text-white uppercase sm:text-[22px]">
                          {activeFeatured.title}
                        </h3>

                        <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-slate-200/85">
                          {activeFeatured.synopsis}
                        </p>

                        <div className="mt-2 flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onOpenItem(activeFeatured, 'watch')}
                            className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-white px-2 py-1 text-[9px] font-bold text-slate-950 transition-colors hover:bg-cyan-200"
                          >
                            <Play className="h-2.5 w-2.5 fill-slate-950" />
                            Watch Now
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenItem(activeFeatured, 'info')}
                            className="inline-flex items-center justify-center gap-0.5 rounded-md border border-white/25 bg-black/65 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur-sm hover:bg-white/15"
                          >
                            <Info className="h-2.5 w-2.5" />
                            Info
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleWatchlist(activeFeatured.id)}
                            aria-label={isSaved ? 'Remove from list' : 'Add to list'}
                            className={`inline-flex items-center justify-center gap-0.5 rounded-md border px-1.5 py-1 text-[9px] font-semibold backdrop-blur-sm transition-colors ${
                              isSaved
                                ? 'border-cyan-400/70 bg-cyan-500/25 text-cyan-200'
                                : 'border-white/25 bg-black/65 text-white hover:bg-white/15'
                            }`}
                          >
                            {isSaved ? (
                              <Check className="h-2.5 w-2.5" />
                            ) : (
                              <Plus className="h-2.5 w-2.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* OTT Platform Tiles Row */}
                    <div className="px-2.5 pt-2">
                      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                        {STREAMING_PLATFORMS.map((tile) => {
                          const active = phonePlatform === tile.id;
                          return (
                            <button
                              key={tile.id}
                              type="button"
                              onClick={() =>
                                setPhonePlatform(active ? 'all' : tile.id)
                              }
                              className={`flex w-[44px] shrink-0 flex-col items-center gap-0.5 rounded-lg border p-1 transition-all ${
                                active
                                  ? 'border-cyan-400/75 bg-cyan-500/15'
                                  : `border-white/[0.08] bg-gradient-to-b ${tile.bgClass} hover:border-white/25`
                              }`}
                            >
                              <span
                                className="flex h-6 w-6 items-center justify-center rounded-md text-[8.5px] font-extrabold"
                                style={{
                                  backgroundColor: `${tile.accentColor}26`,
                                  color: tile.accentColor,
                                }}
                              >
                                {tile.shortLabel}
                              </span>
                              <span className="w-full truncate text-center text-[7px] font-medium text-slate-300">
                                {tile.name.split(' ')[0]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Top 10 Movies Horizontal Row */}
                    <div className="px-2.5 pt-2">
                      <div className="mb-1.5 flex items-center justify-between">
                        <h4 className="text-[10px] font-bold tracking-wide text-white">
                          {phonePlatform === 'all'
                            ? 'Top 10 Movies'
                            : `${STREAMING_PLATFORMS.find((p) => p.id === phonePlatform)?.name} Picks`}
                        </h4>
                        {phonePlatform !== 'all' && (
                          <button
                            type="button"
                            onClick={() => setPhonePlatform('all')}
                            className="text-[8.5px] font-medium text-cyan-400"
                          >
                            All
                          </button>
                        )}
                      </div>

                      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
                        {phoneMovies.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onOpenItem(item, 'info')}
                            className="group relative flex w-[82px] shrink-0 items-end text-left"
                          >
                            <span
                              aria-hidden="true"
                              className="rank-stroke z-10 mr-[-9px] pb-0.5 text-[34px] font-extrabold leading-none select-none"
                            >
                              {item.rank ?? idx + 1}
                            </span>
                            <div className="relative aspect-[3/4] w-[66px] overflow-hidden rounded-md border border-white/10 bg-[#0d1422]">
                              <img
                                src={item.poster}
                                alt={item.title}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                              <span className="absolute top-0.5 right-0.5 inline-flex items-center gap-0.5 rounded bg-black/75 px-1 py-0.25 text-[6.5px] font-bold text-amber-300">
                                ★{item.rating}
                              </span>
                              <p className="absolute right-0.5 bottom-0.5 left-0.5 truncate text-[7px] font-semibold text-white">
                                {item.title}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* -------- SEARCH TAB -------- */}
                {phoneTab === 'search' && (
                  <div className="px-2.5 pt-9">
                    <div className="relative mb-2.5">
                      <Search className="absolute top-1/2 left-2 h-3 w-3 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={phoneSearch}
                        onChange={(e) => setPhoneSearch(e.target.value)}
                        placeholder="Search anime, movies..."
                        className="w-full rounded-lg border border-white/10 bg-white/[0.06] py-1.5 pr-6 pl-7 text-[10px] text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                      />
                      {phoneSearch && (
                        <button
                          type="button"
                          onClick={() => setPhoneSearch('')}
                          aria-label="Clear search"
                          className="absolute top-1/2 right-1.5 -translate-y-1/2 text-slate-400"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {searchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onOpenItem(item, 'info')}
                          className="overflow-hidden rounded-md border border-white/10 bg-[#0d1422] text-left"
                        >
                          <div className="relative aspect-[3/4]">
                            <img
                              src={item.poster}
                              alt={item.title}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute top-1 right-1 rounded bg-black/75 px-1 text-[7px] font-bold text-amber-300">
                              {item.rating}
                            </span>
                          </div>
                          <p className="truncate px-1.5 py-1 text-[8.5px] font-semibold text-white">
                            {item.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* -------- LIVE TAB -------- */}
                {phoneTab === 'live' && (
                  <div className="px-2.5 pt-9">
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="text-[10.5px] font-bold text-white">Live TV</h4>
                      <span className="rounded bg-red-500/25 px-1.5 py-0.5 text-[7.5px] font-bold text-red-300">
                        6 LIVE
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {LIVE_CHANNELS.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => onOpenChannel(ch)}
                          className="flex w-full items-center gap-2 rounded-lg border border-white/10 bg-[#0d1422] p-1.5 text-left"
                        >
                          <img
                            src={ch.thumbnail}
                            alt={ch.name}
                            className="h-9 w-12 shrink-0 rounded object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[9px] font-bold text-white">
                              {ch.name}
                            </p>
                            <p className="truncate text-[7.5px] text-slate-400">
                              {ch.show}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* -------- LIBRARY TAB -------- */}
                {phoneTab === 'library' && (
                  <div className="px-2.5 pt-9">
                    <h4 className="mb-2 text-[10.5px] font-bold text-white">
                      My List ({savedItems.length})
                    </h4>
                    {savedItems.length === 0 ? (
                      <div className="rounded-lg border border-white/10 bg-[#0d1422] px-3 py-8 text-center">
                        <Bookmark className="mx-auto mb-1.5 h-5 w-5 text-slate-500" />
                        <p className="text-[9.5px] text-slate-300">Empty watchlist</p>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {savedItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0d1422] p-1.5"
                          >
                            <img
                              src={item.poster}
                              alt={item.title}
                              className="h-11 w-8 shrink-0 rounded object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[9px] font-bold text-white">
                                {item.title}
                              </p>
                              <button
                                type="button"
                                onClick={() => onOpenItem(item, 'watch')}
                                className="text-[8px] font-semibold text-cyan-400"
                              >
                                Watch →
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => onToggleWatchlist(item.id)}
                              aria-label={`Remove ${item.title}`}
                              className="p-0.5 text-slate-400 hover:text-white"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Compact Bottom Tab Bar Inside Phone */}
              <div className="absolute inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#070b12]/95 px-2 pt-1 pb-1.5 backdrop-blur-xl">
                <div className="grid grid-cols-4 gap-0.5">
                  {(
                    [
                      { id: 'home', label: 'Home', icon: Home },
                      { id: 'search', label: 'Search', icon: Search },
                      { id: 'live', label: 'Live', icon: Radio },
                      { id: 'library', label: 'Library', icon: Bookmark },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = phoneTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPhoneTab(tab.id)}
                        className={`flex flex-col items-center gap-0.5 rounded py-0.5 transition-colors ${
                          active
                            ? 'text-cyan-400'
                            : 'text-slate-500 hover:text-slate-300'
                        }`}
                      >
                        <div className="relative">
                          <Icon className="h-3.5 w-3.5" />
                          {tab.id === 'library' && watchlist.length > 0 && (
                            <span className="absolute -top-1 -right-2 rounded-full bg-amber-500 px-1 text-[6.5px] font-bold text-slate-950">
                              {watchlist.length}
                            </span>
                          )}
                        </div>
                        <span className="text-[7.5px] font-semibold">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div
                  aria-hidden="true"
                  className="mx-auto mt-1 h-[2.5px] w-20 rounded-full bg-white/30"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
