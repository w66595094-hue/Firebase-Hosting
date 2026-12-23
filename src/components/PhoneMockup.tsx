import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface PhoneMockupProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  onClick?: () => void;
  priority?: boolean;
  showNotch?: boolean;
  showGroundShadow?: boolean;
  statusCrop?: boolean;
}

export function PhoneMockup({
  src,
  alt,
  title,
  className = '',
  onClick,
  priority = false,
  showNotch = true,
  showGroundShadow = false,
  statusCrop = true,
}: PhoneMockupProps) {
  const [failed, setFailed] = useState(false);

  const Tag = onClick ? 'button' : 'div';

  return (
    <div className={`relative ${className}`}>
      {/* Realistic studio floor contact shadow */}
      {showGroundShadow && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-1/2 h-8 w-[84%] -translate-x-1/2 rounded-full bg-black/85 blur-xl"
        />
      )}

      <Tag
        type={onClick ? 'button' : undefined}
        onClick={onClick}
        aria-label={onClick ? `Preview ${title || alt} screenshot` : undefined}
        className={`group relative block w-full rounded-[2.6rem] bg-gradient-to-br from-[#4b5563] via-[#1c2331] to-[#2f3949] p-[2.5px] shadow-[0_38px_90px_-24px_rgba(0,0,0,0.92),0_12px_28px_-10px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
          onClick ? 'cursor-pointer hover:-translate-y-1.5' : ''
        }`}
      >
        {/* Physical left-side iPhone titanium buttons: Action + Volume Up + Volume Down */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[14%] -left-[3px] h-[6%] w-[3px] rounded-l-sm bg-gradient-to-b from-[#64748b] via-[#334155] to-[#1e293b]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[23.5%] -left-[3px] h-[9.5%] w-[3px] rounded-l-sm bg-gradient-to-b from-[#64748b] via-[#334155] to-[#1e293b]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[35%] -left-[3px] h-[9.5%] w-[3px] rounded-l-sm bg-gradient-to-b from-[#64748b] via-[#334155] to-[#1e293b]"
        />

        {/* Physical right-side Power / Side button + Camera Control bar */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[26%] -right-[3px] h-[14%] w-[3px] rounded-r-sm bg-gradient-to-b from-[#64748b] via-[#334155] to-[#1e293b]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[62%] -right-[2.5px] h-[9%] w-[2.5px] rounded-r-sm bg-[#1f2937]/90 ring-1 ring-inset ring-white/10"
        />

        {/* Inner brushed titanium chamfer frame */}
        <div className="relative rounded-[2.45rem] bg-[#07090e] p-[5.5px] ring-1 ring-inset ring-white/12">
          {/* Subtle top receiver speaker slit */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[2.5px] left-1/2 z-30 h-[2.5px] w-11 -translate-x-1/2 rounded-full bg-[#1e2430]"
          />

          {/* Subtle titanium corner glint highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[2.45rem] bg-gradient-to-tr from-transparent via-white/[0.015] to-white/[0.09]"
          />

          {/* Antenna band ticks on rail */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-[22%] h-[2px] w-1.5 bg-white/15"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-[22%] bottom-0 h-[2px] w-1.5 bg-white/15"
          />

          {/* OLED Display Window */}
          <div className="relative aspect-[9/19.3] w-full overflow-hidden rounded-[2.05rem] bg-[#05070d] ring-1 ring-black">
            {/* Soft top fade so the Dynamic Island blends cleanly above raw status bar icons */}
            {showNotch && statusCrop && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[34px] bg-gradient-to-b from-[#04060b] via-[#04060b]/80 to-transparent"
              />
            )}

            {/* Authentic iPhone 16 Pro Dynamic Island with optical lens glint */}
            {showNotch && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[9px] left-1/2 z-20 flex h-[19px] w-[74px] -translate-x-1/2 items-center justify-end rounded-full bg-[#020204] px-[6px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <span className="mr-auto ml-1.5 h-[5px] w-[5px] rounded-full bg-[#121622]" />
                <span className="relative flex h-[9px] w-[9px] items-center justify-center rounded-full bg-[#0d1324] ring-1 ring-[#27314a]/80">
                  <span className="h-[3px] w-[3px] rounded-full bg-sky-400/60 blur-[0.4px]" />
                </span>
              </div>
            )}

            {/* App Screenshot */}
            {!failed ? (
              <img
                src={src}
                alt={alt}
                loading={priority ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="h-full w-full object-cover object-top [image-rendering:auto] brightness-[1.02] contrast-[1.05] saturate-[1.07] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-center">
                <Smartphone className="mb-3 h-10 w-10 text-sky-400/70" />
                <p className="font-display text-sm font-semibold text-slate-200">
                  {title || 'AniVora App Screen'}
                </p>
                <p className="mt-1 text-xs text-slate-400">Preview unavailable</p>
              </div>
            )}

            {/* Diagonal sapphire-glass specular reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_18%,transparent_40%,transparent_80%,rgba(56,189,248,0.04)_100%)]"
            />

            {/* Subtle bottom OLED edge vignette + Home indicator bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-8 items-end justify-center bg-gradient-to-t from-black/55 to-transparent pb-1.5"
            >
              <span className="h-[3.5px] w-[34%] rounded-full bg-white/55" />
            </div>
          </div>
        </div>
      </Tag>
    </div>
  );
}
