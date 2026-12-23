import { useEffect, useState } from 'react';
import { Check, Copy, Download, Send, ShieldCheck, Smartphone, X } from 'lucide-react';
import { AniVoraAppIcon } from './BrandIcons';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setDownloaded(false);
      setCopied(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0b101b] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close download modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-5">
          <div className="flex items-center gap-3.5">
            <AniVoraAppIcon className="h-12 w-12 shrink-0 drop-shadow-[0_6px_16px_rgba(16,185,129,0.22)]" />
            <div>
              <p className="text-xs font-medium text-sky-400">Android Installer</p>
              <h3
                id="download-modal-title"
                className="font-display text-2xl font-bold tracking-tight text-white"
              >
                Download AniVora
              </h3>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Get the latest Android APK directly or join the Telegram channel for release notes and mirror links.
          </p>
        </div>

        <div className="mb-5 divide-y divide-white/8 border-y border-white/8 text-sm">
          <div className="flex items-center justify-between py-2.5">
            <span className="flex items-center gap-2 text-slate-400">
              <Smartphone className="h-4 w-4 text-slate-500" />
              Compatibility
            </span>
            <span className="font-medium text-slate-100">Android 8.0+</span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="flex items-center gap-2 text-slate-400">
              <ShieldCheck className="h-4 w-4 text-slate-500" />
              Package Format
            </span>
            <span className="font-medium text-slate-100">Signed APK</span>
          </div>
          <div className="flex items-center justify-between py-2.5">
            <span className="text-slate-400">Audio Languages</span>
            <span className="font-medium text-slate-100">Hindi · English</span>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => setDownloaded(true)}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4" />
                Release link prepared — connect your APK URL
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download APK
              </>
            )}
          </button>

          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Send className="h-4 w-4 text-sky-400" />
            Join Official Telegram
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-sky-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Page link copied' : 'Copy download page link'}
          </button>
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
          Connect your live GitHub Releases or hosted APK URL in this modal when publishing.
        </p>
      </div>
    </div>
  );
}
