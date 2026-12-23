import { useEffect, useState } from 'react';
import {
  Check,
  Play,
  Plus,
  Share2,
  Star,
  Tv,
  Volume2,
  X,
} from 'lucide-react';
import type { CatalogItem, LiveChannel } from '../data/catalog';

interface DetailModalProps {
  item: CatalogItem | null;
  channel: LiveChannel | null;
  mode: 'watch' | 'info';
  saved: boolean;
  onToggleWatchlist: (id: string) => void;
  onClose: () => void;
}

export function DetailModal({
  item,
  channel,
  mode,
  saved,
  onToggleWatchlist,
  onClose,
}: DetailModalProps) {
  const [playing, setPlaying] = useState(mode === 'watch');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPlaying(mode === 'watch' || Boolean(channel));
    setCopied(false);
  }, [item, channel, mode]);

  useEffect(() => {
    if (!item && !channel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, channel, onClose]);

  if (!item && !channel) return null;

  const title = item ? item.title : channel!.name;
  const image = item ? item.banner : channel!.thumbnail;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/12 bg-[#0b101b] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-sm transition-colors hover:bg-black/90"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Preview Stage */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b101b] via-black/25 to-black/30" />

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause preview' : 'Play preview'}
            className="absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-[0_0_40px_rgba(34,211,238,0.45)] transition-transform hover:scale-105">
              <Play className={`h-7 w-7 fill-slate-950 ${playing ? '' : 'ml-0.5'}`} />
            </span>
          </button>

          {/* Simulated player bar */}
          <div className="absolute inset-x-4 bottom-3 z-10 space-y-1.5">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-cyan-400 to-amber-400 transition-all duration-700 ${
                  playing ? 'w-2/5' : 'w-1/5'
                }`}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                {channel ? (
                  <>
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    LIVE · {channel.quality}
                  </>
                ) : (
                  <>
                    <Tv className="h-3 w-3 text-cyan-400" />
                    {playing ? 'Preview Playing' : 'Preview Paused'} · HD
                  </>
                )}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Volume2 className="h-3.5 w-3.5 text-slate-300" />
                {item ? item.duration : `${channel!.viewers} watching`}
              </span>
            </div>
          </div>
        </div>

        {/* Details Footer */}
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            {item ? (
              <>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                  <Star className="h-3.5 w-3.5 fill-amber-300" />
                  {item.rating}
                </span>
                <span>·</span>
                <span>{item.year}</span>
                <span>·</span>
                <span>{item.audio}</span>
                <span>·</span>
                <span className="text-cyan-400">{item.platformLabel}</span>
              </>
            ) : (
              <>
                <span className="font-semibold text-red-400">LIVE</span>
                <span>·</span>
                <span>{channel!.category}</span>
                <span>·</span>
                <span className="text-cyan-400">{channel!.quality}</span>
              </>
            )}
          </div>

          <h3 className="mt-2 font-display text-3xl font-bold tracking-wide text-white uppercase">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {item
              ? item.synopsis
              : `Now streaming: ${channel!.show}. Watch uninterrupted 24/7 broadcast coverage in ${channel!.quality}.`}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {item && (
              <button
                type="button"
                onClick={() => onToggleWatchlist(item.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  saved
                    ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200'
                    : 'border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.1]'
                }`}
              >
                {saved ? (
                  <>
                    <Check className="h-4 w-4" />
                    In My List
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Add to List
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.1]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-cyan-400" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-slate-300" />
                  Share
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
