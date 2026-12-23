import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { AppScreen } from '../data/screens';
import { PhoneMockup } from './PhoneMockup';

interface ScreenshotLightboxProps {
  screens: AppScreen[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function ScreenshotLightbox({
  screens,
  activeIndex,
  onClose,
  onSelect,
}: ScreenshotLightboxProps) {
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + screens.length) % screens.length);
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % screens.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, screens.length, onClose, onSelect]);

  if (!isOpen || activeIndex === null) return null;

  const screen = screens[activeIndex];
  const prev = () => onSelect((activeIndex - 1 + screens.length) % screens.length);
  const next = () => onSelect((activeIndex + 1) % screens.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${screen.title} preview`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        <X className="h-5 w-5" />
      </button>

      <div
        className="relative flex w-full max-w-4xl flex-col items-center gap-6 md:flex-row md:justify-center md:gap-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={prev}
          aria-label="Previous screenshot"
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="w-[240px] shrink-0 sm:w-[275px]">
          <PhoneMockup
            src={screen.image}
            alt={screen.alt}
            title={screen.title}
            priority
            showGroundShadow
            statusCrop={false}
          />
        </div>

        <div className="max-w-sm text-center md:text-left">
          <p className="text-xs font-medium text-sky-400 tabular-nums">
            0{activeIndex + 1} / 0{screens.length} · {screen.tabLabel}
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
            {screen.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {screen.description}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={prev}
              className="flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-medium text-white transition-colors hover:bg-white/15 md:hidden"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-medium text-white transition-colors hover:bg-white/15 md:hidden"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next screenshot"
          className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
