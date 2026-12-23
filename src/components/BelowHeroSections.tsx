import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  EyeOff,
  FileCheck2,
  Globe,
  HardDriveDownload,
  Laptop,
  Lock,
  MonitorPlay,
  Send,
  ShieldCheck,
  Sparkles,
  Tv,
  Zap,
} from 'lucide-react';
import { CONFIG } from '../data/config';
import { PageViewsBadge } from './PageViewsBadge';

const STATS = [
  { value: '2M+', label: 'Active Users' },
  { value: '50K+', label: 'Titles Available' },
  { value: '4.9', label: 'Average Rating' },
  { value: '$0', label: 'Cost to Download' },
];

const WHY_FEATURES = [
  {
    icon: MonitorPlay,
    title: '4K Ultra Streaming',
    desc: 'Crisp HDR-ready playback up to 4K Ultra HD across movies, anime, and web series.',
    accent: 'cyan',
  },
  {
    icon: Zap,
    title: 'Zero Buffering',
    desc: 'Adaptive streaming tuned for both fast Wi-Fi and mobile data on Android 7.0+.',
    accent: 'amber',
  },
  {
    icon: HardDriveDownload,
    title: 'Offline Downloads',
    desc: 'Save supported episodes and films directly to your device for travel and commutes.',
    accent: 'cyan',
  },
  {
    icon: Laptop,
    title: 'Continue Anywhere',
    desc: 'Pick up movies, anime arcs, and playlists right where you left off inside AniVora.',
    accent: 'amber',
  },
  {
    icon: Sparkles,
    title: 'Smart Recommendations',
    desc: 'Fresh trending picks and personalized lists tailored to what you actually watch.',
    accent: 'cyan',
  },
  {
    icon: Tv,
    title: 'Live TV & Anime Hub',
    desc: 'Switch effortlessly between 24/7 live channels, classic anime, and curated music.',
    accent: 'amber',
  },
] as const;

type PreviewCategory = 'All' | 'Catalog' | 'Search' | 'Profile' | 'App & Scan';

interface PreviewShot {
  title: string;
  subtitle: string;
  src: string;
  fit: string;
  category: Exclude<PreviewCategory, 'All'>;
  spanMobile?: boolean;
}

const PREVIEW_TABS: PreviewCategory[] = ['All', 'Catalog', 'Search', 'Profile', 'App & Scan'];

const PREVIEW_SHOTS: PreviewShot[] = [
  {
    title: 'Anime Catalog Grid',
    subtitle: 'Blue Lock, Kaiju No. 8 & dual-audio picks',
    src: './assets/aistudio/Screenshot_20261223-154710_190aa577.jpg',
    fit: 'object-cover object-top',
    category: 'Catalog',
  },
  {
    title: 'Classic & Trending Anime',
    subtitle: 'Shin-chan, Apothecary Diaries & more',
    src: './assets/aistudio/Screenshot_20261223-154700_90ead6ed.jpg',
    fit: 'object-cover object-top',
    category: 'Catalog',
  },
  {
    title: 'Crunchyroll Hub',
    subtitle: 'Simulcasts, Sub & Dub, Films',
    src: './assets/aistudio/Screenshot_20261223-154636_528d6f3d.jpg',
    fit: 'object-cover object-top',
    category: 'Catalog',
  },
  {
    title: 'Smart Search & Trending',
    subtitle: 'Bollywood, Hollywood, Anime, Web Series & K-Drama',
    src: './assets/aistudio/Screenshot_20261223-154605_f26af3a7.jpg',
    fit: 'object-cover object-top',
    category: 'Search',
  },
  {
    title: 'Profile & Smooth Mode',
    subtitle: 'Guest Otaku, Downloads, List & v3.5.0',
    src: './assets/aistudio/Screenshot_20261223-154552_e6789a05.jpg',
    fit: 'object-cover object-top',
    category: 'Profile',
  },
  {
    title: 'Change Avatar & Profile',
    subtitle: '23 anime character cards & dynamic palette',
    src: './assets/aistudio/Screenshot_20261223-154534_20f04734.jpg',
    fit: 'object-cover object-top',
    category: 'Profile',
  },
  {
    title: 'Loading Screen',
    subtitle: 'Clean splash launch with AniVora v3.5.0',
    src: './assets/aistudio/Screenshot_20261223-152718_ae91ec61.jpg',
    fit: 'object-cover object-center',
    category: 'App & Scan',
  },
  {
    title: 'Main Screen',
    subtitle: 'Featured carousel, OTT shortcuts & Top 10',
    src: './assets/aistudio/Screenshot_20261223-142718_392fc6ce.jpg',
    fit: 'object-cover object-top',
    category: 'App & Scan',
  },
  {
    title: 'Google Play Scan Result',
    subtitle: 'Play Protect verified — safe to install prompt',
    src: './assets/aistudio/Screenshot_20261223-153003_44da8c64.jpg',
    fit: 'object-contain object-center bg-[#767676]',
    category: 'App & Scan',
    spanMobile: true,
  },
];

const SAFETY_CHECKS = [
  'No Malware Detected',
  'Safe to Install',
  'No Spyware or Trackers',
  'Permission Safe',
];

const SECURITY_CARDS = [
  {
    icon: Lock,
    title: 'End-to-End Encrypted',
    desc: 'Protected HTTPS transport keeps app updates and browsing traffic secure.',
  },
  {
    icon: EyeOff,
    title: 'No Data Collection',
    desc: 'Minimal permissions with zero invasive tracking or hidden background harvesting.',
  },
  {
    icon: ShieldCheck,
    title: 'Regular Security Audits',
    desc: 'Every AniVora APK release is scanned and verified before sharing.',
  },
  {
    icon: FileCheck2,
    title: 'Open APK Verification',
    desc: 'Match package com.anivora.app and official Telegram links before installing.',
  },
];

interface BelowHeroSectionsProps {
  onDownload: () => void;
  onOpenLightbox: (shot: { title: string; src: string }) => void;
  onOpenDoc: (doc: 'privacy' | 'terms') => void;
}

export function BelowHeroSections({
  onDownload,
  onOpenLightbox,
  onOpenDoc,
}: BelowHeroSectionsProps) {
  const [activeTab, setActiveTab] = useState<PreviewCategory>('All');
  const visibleShots =
    activeTab === 'All'
      ? PREVIEW_SHOTS
      : PREVIEW_SHOTS.filter((shot) => shot.category === activeTab);

  return (
    <>
      {/* ==================== 1. STATS STRIP ==================== */}
      <section id="download" className="relative overflow-hidden border-y border-white/[0.14] bg-[#080d17]/90 py-9 sm:py-12">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-5">
          {/* 2x2 / 4-column Stats Grid */}
          <div className="grid w-full grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="min-w-0 rounded-2xl border border-white/[0.14] bg-[#0b1220]/95 px-3 py-5 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-[#19d3c5]/50 sm:px-4 sm:py-6"
              >
                <p
                  className={`font-sora text-2xl font-extrabold tabular-nums sm:text-4xl ${
                    idx % 2 === 0 ? 'text-shimmer-soft' : 'text-shimmer'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[#9aa8bd] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2. FEATURE GRID (WHY ANIVORA) ==================== */}
      <section id="features" className="relative overflow-hidden py-[64px] lg:py-[96px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[-140px] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(25,211,197,0.08)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 right-[-140px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.08)_0%,transparent_70%)]"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-5">
          <div className="mb-12 text-center">
            <p className="text-shimmer-soft text-xs font-semibold tracking-[0.22em] uppercase">
              Why AniVora
            </p>
            <h2 className="font-sora text-shimmer mt-2.5 text-[clamp(1.9rem,4.2vw,3rem)] font-extrabold leading-[1.1] uppercase">
              Built Different.{' '}
              <span className="text-shimmer-soft">
                Built For You.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_FEATURES.map((feat) => {
              const Icon = feat.icon;
              const isAmber = feat.accent === 'amber';
              return (
                <div
                  key={feat.title}
                  className="group rounded-2xl border border-white/[0.14] bg-[#0b1220]/90 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[transform,border-color] duration-250 hover:-translate-y-1 hover:border-[#19d3c5]/50"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${
                      isAmber
                        ? 'border-[#f59e0b]/35 bg-[#f59e0b]/12 text-[#fbbf24] shadow-[0_0_24px_-6px_rgba(245,158,11,0.55)]'
                        : 'border-[#19d3c5]/35 bg-[#19d3c5]/12 text-[#19d3c5] shadow-[0_0_24px_-6px_rgba(25,211,197,0.55)]'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-sora text-lg font-bold text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#9aa8bd]">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 3. APP PREVIEW (UNIFIED COMPACT BOX) ==================== */}
      <section
        id="screenshots"
        className="overflow-hidden border-y border-white/[0.14] bg-[#080d17]/80 py-[64px] lg:py-[88px]"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-5">
          <div className="mb-9 text-center">
            <p className="text-shimmer-soft text-xs font-semibold tracking-[0.22em] uppercase">
              App Preview
            </p>
            <h2 className="font-sora text-shimmer mt-2.5 text-[clamp(1.9rem,4.2vw,3rem)] font-extrabold leading-[1.1] uppercase">
              See It In{' '}
              <span className="text-shimmer-soft">
                Action
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[500px] text-sm text-[#9aa8bd]">
              Real captures straight from AniVora v{CONFIG.version}. Tap any screen to inspect full size.
            </p>
          </div>

          <div className="relative mx-auto overflow-hidden rounded-3xl border border-white/[0.15] bg-[#0b1220]/95 p-4 shadow-[0_24px_60px_-28px_rgba(25,211,197,0.32),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(25,211,197,0.12)_0%,transparent_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.12)_0%,transparent_70%)]"
            />

            {/* Compact Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter app previews"
              className="relative mb-5 flex flex-wrap items-center justify-center gap-2"
            >
              {PREVIEW_TABS.map((tab, idx) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`btn-shimmer-soft sh-d${(idx % 5) + 1} cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-[transform,border-color,background-color,color] duration-200 ${
                      isActive
                        ? 'border-[#19d3c5]/70 bg-gradient-to-r from-[#19d3c5]/20 to-[#f59e0b]/20 text-white shadow-[0_0_18px_-6px_rgba(25,211,197,0.65)]'
                        : 'border-white/10 bg-white/[0.03] text-[#9aa8bd] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div
              className={`relative grid gap-3.5 sm:gap-5 ${
                visibleShots.length === 1
                  ? 'mx-auto max-w-[240px] grid-cols-1'
                  : 'grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {visibleShots.map((shot) => (
                <figure
                  key={shot.title}
                  className={`group flex flex-col items-center text-center ${
                    activeTab === 'All' && shot.spanMobile ? 'col-span-2 lg:col-span-1' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox({ title: shot.title, src: shot.src })}
                    className={`relative h-[220px] max-h-[240px] w-full cursor-pointer overflow-hidden rounded-[20px] border-[3px] border-[#23262d] bg-[#070b12] ring-1 ring-white/[0.15] shadow-[0_14px_32px_-16px_rgba(0,0,0,0.85)] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#19d3c5]/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3c5] sm:h-[240px] ${
                      activeTab === 'All' && shot.spanMobile
                        ? 'max-w-[220px] lg:max-w-[210px]'
                        : 'max-w-[210px]'
                    }`}
                    aria-label={`View ${shot.title} screenshot`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1.5 left-1/2 z-[2] h-2 w-9 -translate-x-1/2 rounded-full bg-black/90"
                    />
                    <img
                      src={shot.src}
                      alt={`${shot.title} - AniVora`}
                      loading="lazy"
                      decoding="async"
                      className={`hd-img h-full w-full ${shot.fit}`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[17px] bg-gradient-to-br from-white/[0.1] via-transparent to-transparent"
                    />
                  </button>
                  <figcaption className="mt-2 px-1">
                    <h3 className="font-sora text-xs font-bold leading-tight text-white sm:text-sm">
                      {shot.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[0.68rem] text-[#9aa8bd] sm:text-xs">
                      {shot.subtitle}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. VERIFICATION & SAFETY SECTION ==================== */}
      <section id="explore" className="relative overflow-hidden py-[64px] lg:py-[96px]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-5">
          <div className="mb-12 text-center">
            <p className="text-shimmer-soft text-xs font-semibold tracking-[0.22em] uppercase">
              Verified &amp; Certified
            </p>
            <h2 className="font-sora text-shimmer mt-2.5 text-[clamp(1.9rem,4.2vw,3rem)] font-extrabold leading-[1.1] uppercase">
              Google Play Protect
            </h2>
            <p className="font-sora mt-2 text-lg font-extrabold tracking-wide uppercase">
              <span className="text-emerald-400">100% Safe.</span>{' '}
              <span className="text-shimmer-soft">
                100% Clean.
              </span>
            </p>
          </div>

          {/* Highlighted Play Protect Card */}
          <div className="mx-auto max-w-[820px] overflow-hidden rounded-3xl border border-emerald-500/35 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.14),transparent_65%),#0b1220] p-7 shadow-[0_24px_60px_-24px_rgba(16,185,129,0.35)] sm:p-9">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_28px_-4px_rgba(16,185,129,0.55)]">
                <ShieldCheck className="h-9 w-9" />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-sora text-xl font-bold text-white sm:text-2xl">
                  AniVora APK Passed Play Protect Inspection
                </h3>
                <p className="mt-1.5 text-sm text-[#9aa8bd]">
                  Verified package <span className="font-mono text-[#d7e0ec]">{CONFIG.packageName}</span> • Clean Android install prompt shown above.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SAFETY_CHECKS.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-white/[0.14] bg-white/[0.04] px-4 py-3 text-sm font-medium text-[#f4f7fb]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-5 py-2 text-xs font-bold tracking-[0.12em] text-emerald-300 uppercase">
                <ShieldCheck className="h-4 w-4" />
                Play Protect Scan: All Clear
              </span>
            </div>
          </div>

          {/* 4 Compact Security Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/[0.14] bg-[#0b1220]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-emerald-400/40"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/10 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-sora text-sm font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9aa8bd]">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 5. FINAL BOTTOM DOWNLOAD CTA & FOOTER ==================== */}
      <section
        id="about"
        className="relative overflow-hidden border-t border-white/[0.14] bg-[#070b12] py-20 lg:py-24"
      >

        <div className="relative mx-auto max-w-[760px] px-5 text-center">
          <img
            src={CONFIG.logo}
            alt={`${CONFIG.name} logo`}
            loading="lazy"
            decoding="async"
            className="hd-img mx-auto mb-5 h-16 w-16 rounded-2xl border border-white/[0.18] object-cover shadow-[0_12px_32px_-8px_rgba(0,0,0,0.85)]"
          />
          <p className="text-shimmer-soft text-xs font-semibold tracking-[0.22em] uppercase">
            Get Started Today
          </p>
          <h2 className="font-sora text-shimmer mt-2.5 text-[clamp(2rem,4.8vw,3.4rem)] font-extrabold leading-[1.06] uppercase">
            Download{' '}
            <span className="text-shimmer-soft">
              AniVora
            </span>{' '}
            Now
          </h2>

          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-4 py-1.5 text-[0.72rem] font-bold tracking-[0.06em] text-emerald-300 uppercase sm:text-xs">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              Google Play Protect Verified – Safe to Install
            </span>
          </div>

          <div className="mx-auto mt-8 flex max-w-[520px] flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href={CONFIG.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-flex min-h-[54px] flex-1 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#19d3c5] via-[#22d3ee] to-[#f59e0b] px-7 py-3.5 text-[0.95rem] font-bold tracking-wide text-[#04101a] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <Download className="relative z-[2] h-5 w-5" />
              <span className="relative z-[2]">DOWNLOAD APK</span>
            </a>
            <a
              href={CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-telegram-shine inline-flex min-h-[54px] flex-1 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#19d3c5]/45 bg-white/[0.08] px-7 py-3.5 text-[0.95rem] font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#f59e0b]/70 hover:bg-white/[0.12]"
            >
              <Send className="relative z-[2] h-4 w-4 text-[#19d3c5]" />
              <span className="relative z-[2]">JOIN TELEGRAM</span>
            </a>
          </div>

          <p className="mt-6 text-xs font-medium text-[#9aa8bd] sm:text-sm">
            Version {CONFIG.version} <span className="mx-1.5 text-white/25">•</span> Android 7.0+{' '}
            <span className="mx-1.5 text-white/25">•</span> ~30 MB
          </p>
        </div>
      </section>

      <footer
        id="contact"
        className="overflow-hidden border-t border-white/10 bg-[#070b12] py-10 text-xs text-[#9aa8bd] sm:text-sm"
      >
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-5 px-5 md:flex-row">
          <div className="flex items-center gap-2.5">
            <span className="font-sora text-shimmer text-base font-extrabold tracking-[0.08em] uppercase">
              ANIVORA
            </span>
            <PageViewsBadge />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#19d3c5]"
            >
              Telegram
            </a>
            <button
              type="button"
              onClick={() => onOpenDoc('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenDoc('terms')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Terms
            </button>
            <a
              href={CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#fbbf24]"
            >
              <Globe className="h-3.5 w-3.5" />
              Support
            </a>
          </div>

          <p className="text-center md:text-right">
            © 2026 AniVora. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
