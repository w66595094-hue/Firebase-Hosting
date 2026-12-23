import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  ChevronDown,
  Download,
  Film,
  Mic,
  Music2,
  Search,
  Sparkles,
  Star,
  Trophy,
  Tv,
  User,
} from 'lucide-react';
import { CONFIG } from '../data/config';

const ICON_MAP: Record<string, typeof Film> = {
  anime: Sparkles,
  movies: Film,
  live: Tv,
  sports: Trophy,
  music: Music2,
  search: Search,
  voice: Mic,
  watchlist: Star,
  download: Download,
  profile: User,
  personal: Sparkles,
  notify: Bell,
};

const GUIDE_PILLS = ['All', 'Anime', 'Movies', 'Series', 'Live TV', 'Music', 'Tools'] as const;
type GuidePill = (typeof GUIDE_PILLS)[number];

interface AppGuideSectionProps {
  onViewScreen: (title: string) => void;
}

export function AppGuideSection({ onViewScreen }: AppGuideSectionProps) {
  const [activeCategory, setActiveCategory] = useState<GuidePill>('All');
  const [expandedTitle, setExpandedTitle] = useState<string | null>(null);

  const visibleFeatures =
    activeCategory === 'All'
      ? CONFIG.features
      : CONFIG.features.filter((feat) => feat.category === activeCategory);

  const handlePillClick = (pill: GuidePill) => {
    setActiveCategory(pill);
    setExpandedTitle(null);
  };

  const toggleCard = (title: string) => {
    setExpandedTitle((prev) => (prev === title ? null : title));
  };

  return (
    <section id="features" className="py-[70px] lg:py-[96px]">
      <div className="mx-auto max-w-[1160px] px-5">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="rv font-sora mb-3.5 text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-[1.15]">
              Everything you watch, <span className="grad-text">in one app</span>
            </h2>
            <p className="rv max-w-[560px] text-[#9aa8bd]">
              Tap any card below to open quick step-by-step tips for AniVora v{CONFIG.version} ({CONFIG.android}).
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter App Guide categories"
            className="rv flex flex-wrap gap-2"
          >
            {GUIDE_PILLS.map((pill) => {
              const active = activeCategory === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handlePillClick(pill)}
                  className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[0.82rem] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3c5] ${
                    active
                      ? 'border-transparent bg-[linear-gradient(90deg,var(--accent),var(--accent2))] text-[#04101a] font-semibold shadow-[0_8px_22px_-8px_rgba(25,211,197,0.65)]'
                      : 'border-white/10 bg-white/[0.055] text-[#9aa8bd] hover:border-[#19d3c5]/50 hover:text-white'
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {visibleFeatures.map((feat) => {
            const Icon = ICON_MAP[feat.icon] || Sparkles;
            const isExpanded = expandedTitle === feat.title;

            return (
              <div
                key={feat.title}
                className={`anivora-card overflow-hidden transition-[border-color,background-color,box-shadow,transform] duration-200 ${
                  isExpanded
                    ? '!border-[#19d3c5]/80 !bg-[rgba(25,211,197,0.06)] shadow-[0_18px_40px_-22px_var(--accent)]'
                    : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCard(feat.title)}
                  aria-expanded={isExpanded}
                  className="flex w-full cursor-pointer flex-col p-[26px] text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#19d3c5]"
                >
                  <div className="mb-3.5 flex w-full items-start justify-between gap-3">
                    <div className="anivora-ic text-[#19d3c5]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[#9aa8bd] transition-all duration-200 ${
                        isExpanded
                          ? 'rotate-180 border-[#19d3c5]/60 bg-[#19d3c5]/15 text-[#19d3c5]'
                          : 'border-white/10 bg-white/[0.04]'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mb-1.5 text-[1.05rem] font-semibold text-white">
                    {feat.title}
                  </h3>
                  <p className="text-[0.92rem] text-[#9aa8bd]">{feat.desc}</p>

                  <span className="mt-3 text-[0.76rem] font-medium text-[#19d3c5]">
                    {isExpanded ? 'Hide guide' : 'How to use'}
                  </span>
                </button>

                {/* Smooth Collapsible How-To Guide Panel */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isExpanded
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/10 px-[26px] pt-4 pb-[22px]">
                      <ol className="space-y-2 text-[0.82rem] leading-relaxed text-[#d7e0ec]">
                        {feat.steps.map((step, i) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="mt-0.5 shrink-0 font-mono text-[0.72rem] font-semibold text-[#19d3c5]">
                              0{i + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>

                      <p className="mt-3 rounded-xl border border-white/[0.08] bg-[#05080f]/60 px-3 py-2 text-[0.78rem] leading-relaxed text-[#9aa8bd]">
                        <span className="font-semibold text-[#f4f7fb]">Pro tip:</span>{' '}
                        {feat.tip}
                      </p>

                      {feat.go && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewScreen(feat.go!);
                          }}
                          className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-[0.8rem] font-semibold text-[#19d3c5] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19d3c5]"
                        >
                          View {feat.go} screen
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
