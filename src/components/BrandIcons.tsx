interface IconProps {
  className?: string;
}

export function AniVoraAppIcon({ className = 'h-10 w-10' }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="anivora-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#162133" />
          <stop offset="100%" stopColor="#080d17" />
        </linearGradient>
        <linearGradient id="anivora-a" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="52%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="anivora-peak" x1="22" y1="22" x2="44" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#anivora-bg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="rgba(94,234,212,0.35)"
        strokeWidth="1.5"
      />
      <path
        d="M32 13L50 49H40.5L32 31.5L23.5 49H14L32 13Z"
        fill="url(#anivora-a)"
      />
      <path
        d="M25 49L32 34.5L39 49H32.6L32 45L31.4 49H25Z"
        fill="url(#anivora-peak)"
      />
      <path
        d="M19 42.5C26 37 36 34.5 47 36"
        stroke="#0b101b"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export interface OttPlatformItem {
  id: string;
  name: string;
  renderIcon: () => React.ReactNode;
}

export const OTT_PLATFORMS: OttPlatformItem[] = [
  {
    id: 'netflix',
    name: 'Netflix',
    renderIcon: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0d0d10" />
        <path d="M18 14h9.5v36H18z" fill="#b91c1c" />
        <path d="M36.5 14H46v36h-9.5z" fill="#b91c1c" />
        <path d="M18 14h9.5l18.5 36h-9.5z" fill="#ef4444" />
      </svg>
    ),
  },
  {
    id: 'prime',
    name: 'Prime Video',
    renderIcon: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="prime-grad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#0369a1" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#prime-grad)" />
        <text
          x="32"
          y="27"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="12"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
          letterSpacing="-0.02em"
        >
          prime
        </text>
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#e0f2fe"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
        >
          video
        </text>
        <path
          d="M17 44c9 6.2 21 6.2 30 0"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M42.5 42.5l4.8 1.2-1.8 4.4"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    ),
  },
  {
    id: 'jiohotstar',
    name: 'JioHotstar',
    renderIcon: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="hotstar-grad" x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="52%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#hotstar-grad)" />
        <path
          d="M32 14l4.1 13.6L50 24.5 39.2 33.4 45.8 46 32 37.8 18.2 46l6.6-12.6L14 24.5l13.9 3.1L32 14z"
          fill="#f8fafc"
        />
      </svg>
    ),
  },
  {
    id: 'sonyliv',
    name: 'SonyLIV',
    renderIcon: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="sonyliv-grad" x1="0" y1="64" x2="64" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="55%" stopColor="#4c1d95" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#sonyliv-grad)" />
        <text
          x="32"
          y="26"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="11.5"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
          letterSpacing="0.08em"
        >
          SONY
        </text>
        <rect x="13" y="34" width="38" height="17" rx="8.5" fill="rgba(255,255,255,0.12)" />
        <text
          x="32"
          y="47"
          textAnchor="middle"
          fill="#facc15"
          fontSize="13.5"
          fontWeight="900"
          fontFamily="Outfit, sans-serif"
        >
          liv
        </text>
      </svg>
    ),
  },
  {
    id: 'zee5',
    name: 'ZEE5',
    renderIcon: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0f0f15" />
        <circle
          cx="32"
          cy="32"
          r="20"
          fill="none"
          stroke="url(#zee-ring)"
          strokeWidth="3.5"
        />
        <defs>
          <linearGradient id="zee-ring" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="22"
          fontWeight="900"
          fontFamily="Outfit, sans-serif"
        >
          Z5
        </text>
      </svg>
    ),
  },
  {
    id: 'spotify',
    name: 'Spotify',
    renderIcon: () => (
      <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#0c1510" />
        <circle cx="32" cy="32" r="20" fill="#22c55e" />
        <path
          d="M21 26.5c7.2-2 15.8-1.6 22.2 1.8"
          stroke="#07110b"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M22.5 33.2c6-1.6 13.4-1.2 18.8 1.6"
          stroke="#07110b"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M24 39.4c4.8-1.1 10.6-.8 15 1.3"
          stroke="#07110b"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    ),
  },
];
