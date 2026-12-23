import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bell,
  Bookmark,
  Compass,
  Download,
  Film,
  Globe,
  Menu,
  Mic,
  Moon,
  Music2,
  Play,
  Plus,
  Search,
  Send,
  Smartphone,
  Sparkles,
  Star,
  Trophy,
  Tv,
  User,
  X,
} from 'lucide-react';
import { CONFIG, type UserComment } from './data/config';
import { BelowHeroSections } from './components/BelowHeroSections';
import { BackgroundAudio } from './components/BackgroundAudio';
import { ErrorBoundary } from './components/ErrorBoundary';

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
  globe: Globe,
  dark: Moon,
  compass: Compass,
  bookmark: Bookmark,
  play: Play,
  phone: Smartphone,
};

const MARQUEE_ITEMS = ['ANIME', 'MOVIES', 'SERIES', 'LIVE TV', 'SPORTS', 'MUSIC'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const [lightboxShot, setLightboxShot] = useState<{ title: string; src: string } | null>(null);
  const [docModal, setDocModal] = useState<'privacy' | 'terms' | null>(null);
  const [pulsedShot, setPulsedShot] = useState<number | null>(null);

  // Comments persisted in localStorage just like index_63c2465f.html
  const [comments, setComments] = useState<UserComment[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('anivora_comments') || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });
  const [cmName, setCmName] = useState('');
  const [cmText, setCmText] = useState('');
  const [cmRate, setCmRate] = useState(5);
  const [cmHp, setCmHp] = useState('');

  const shotsRef = useRef<HTMLDivElement | null>(null);
  const shotEls = useRef<(HTMLElement | null)[]>([]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 3200);
  };

  // Scroll reveal matching index_63c2465f.html IntersectionObserver
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll('.rv').forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Keyboard Escape for modals
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxShot(null);
        setDocModal(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleDownload = () => {
    if (CONFIG.apkUrl) {
      const a = document.createElement('a');
      a.href = CONFIG.apkUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.append(a);
      a.click();
      a.remove();
      showToast(`Downloading ${CONFIG.name} v${CONFIG.version}...`);
    } else {
      showToast('APK link is not set yet. Join our Telegram channel for the latest build.');
    }
  };

  const goShot = (title: string) => {
    const idx = CONFIG.screenshots.findIndex((s) => s.title === title);
    if (idx < 0) return;
    document.getElementById('screenshots')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      const el = shotEls.current[idx];
      const box = shotsRef.current;
      if (el && box) {
        box.scrollTo({
          left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2,
          behavior: 'smooth',
        });
      }
      setPulsedShot(idx);
      window.setTimeout(() => setPulsedShot(null), 2000);
    }, 450);
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (cmHp) return;
    const last = Number(localStorage.getItem('cm_last') || 0);
    if (Date.now() - last < 30000) {
      showToast('Please wait a little before posting again.');
      return;
    }
    const name = cmName.trim().slice(0, 40);
    const text = cmText.trim().slice(0, 400);
    if (!name || !text) return;

    const next: UserComment[] = [
      ...comments,
      { name, text, rating: cmRate, time: Date.now() },
    ];
    setComments(next);
    try {
      localStorage.setItem('anivora_comments', JSON.stringify(next));
      localStorage.setItem('cm_last', String(Date.now()));
    } catch {
      // ignore storage quota errors
    }
    setCmName('');
    setCmText('');
    setCmRate(5);
    showToast('Thanks! Your comment is posted.');
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#070b12] text-[#f4f7fb]">
      {/* ==================== FLOATING GLASSMORPHIC PILL NAV ==================== */}
      <nav className="fixed inset-x-3 top-3 z-50 mx-auto max-w-[min(896px,calc(100vw-24px))]">
        <div
          className="nav-pill-shimmer flex h-[46px] w-full min-w-0 items-center justify-between gap-2 rounded-full border border-[rgba(255,255,255,0.22)] bg-[rgba(12,18,28,0.76)] px-2.5 py-1.5 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.8),0_0_22px_-10px_rgba(25,211,197,0.42),0_0_16px_-10px_rgba(245,158,11,0.26),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-[18px] backdrop-saturate-[160%] sm:h-[48px] sm:gap-2.5 sm:px-3.5"
        >
          {/* Left: Brand Mark */}
          <a
            href="#home"
            className="font-sora relative z-[2] flex shrink-0 items-center gap-2 pl-0.5 text-[0.98rem] font-extrabold text-white sm:text-[1.04rem]"
          >
            <img
              src={CONFIG.logo}
              alt={`${CONFIG.name} logo`}
              decoding="async"
              fetchPriority="high"
              className="hd-img h-7 w-7 shrink-0 rounded-full border border-white/20 object-cover sm:h-[30px] sm:w-[30px]"
            />
            <span className="text-shimmer">{CONFIG.name}</span>
          </a>

          {/* Center: Desktop Links */}
          <div className="relative z-[2] hidden items-center gap-5 lg:flex">
            {[
              ['Home', '#home'],
              ['Features', '#features'],
              ['Preview', '#screenshots'],
              ['Safety', '#explore'],
              ['Download', '#about'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="group relative whitespace-nowrap text-[0.84rem] font-medium text-[#cbd5e1] transition-colors hover:text-white"
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-0 rounded-full bg-[#19d3c5] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          {/* Right: Pill Action Buttons */}
          <div className="relative z-[2] flex shrink-0 items-center gap-1.5">
            <a
              href={CONFIG.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join AniVora on Telegram"
              className="btn-shimmer-soft inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.09] px-2.5 text-[0.72rem] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-[transform,border-color,background-color] duration-200 hover:border-[#19d3c5]/55 hover:bg-white/[0.15] sm:px-3"
            >
              <Send className="h-3.5 w-3.5 text-[#19d3c5]" />
              <span className="hidden sm:inline">Telegram</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="btn-shimmer-soft sh-d2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/[0.09] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-[transform,border-color,background-color] duration-200 hover:border-[#19d3c5]/55 hover:bg-white/[0.15]"
            >
              {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Frosted Pill Dropdown Menu */}
        {menuOpen && (
          <div className="mt-2.5 flex flex-col items-center gap-1.5 rounded-[28px] border border-white/15 bg-[rgba(12,18,28,0.92)] p-4 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-[18px] backdrop-saturate-[160%]">
            {[
              ['Home', '#home'],
              ['Features', '#features'],
              ['App Preview', '#screenshots'],
              ['Safety & Verify', '#explore'],
              ['Download', '#about'],
              ['Support', '#contact'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="w-full rounded-full px-4 py-2 text-center text-sm font-medium text-[#cbd5e1] transition-colors hover:bg-white/[0.08] hover:text-white active:bg-white/[0.12]"
              >
                {label}
              </a>
            ))}
            <a
              href={CONFIG.apkUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMenuOpen(false);
                showToast(`Downloading ${CONFIG.name} v${CONFIG.version}...`);
              }}
              className="btn-shimmer mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#19d3c5] via-[#22d3ee] to-[#f59e0b] px-5 py-2.5 text-sm font-bold text-[#04101a]"
            >
              <Download className="h-4 w-4" />
              Download Free APK
            </a>
          </div>
        )}
      </nav>

      {/* ==================== HERO ==================== */}
      <header
        id="home"
        className="relative flex min-h-[100svh] items-center overflow-x-clip overflow-y-visible pt-24 pb-6 lg:min-h-screen lg:pt-[124px] lg:pb-[74px]"
      >
        {/* Faint angled poster wall behind hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="hero-posters-bg"
            style={{
              backgroundImage: `url(${CONFIG.heroBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 70% 45%, transparent 20%, #070b12 85%)',
            }}
          />
        </div>
        {/* Ambient Orbs removed to keep #070b12 backdrop clean */}

        <div className="relative z-[2] mx-auto grid w-full min-w-0 max-w-[1160px] items-center gap-2 px-4 sm:px-5 lg:grid-cols-2 lg:gap-10">
          {/* Left Hero Copy (order-2 on mobile so phone fan sits on top; dedicated 2-col layout on PC) */}
          <div className="order-2 min-w-0 text-center lg:order-1 lg:text-left">
            <span className="hero-pill-shimmer sh-d1 inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.055] px-2.5 py-1 text-[0.72rem] text-[#9aa8bd] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[0.85rem]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#19d3c5]" />
              <span className="truncate">{CONFIG.tagline}</span>
            </span>

            <h1 className="font-sora text-shimmer my-1.5 text-[clamp(1.5rem,5.8vw,2.2rem)] font-extrabold leading-[1.06] sm:text-[clamp(2rem,4.4vw,3.5rem)] lg:my-[18px]">
              ENTER A WORLD <span className="text-shimmer-soft">BEYOND ENTERTAINMENT</span>
            </h1>

            <p className="mx-auto mb-3 max-w-[520px] text-[0.82rem] leading-snug text-[#9aa8bd] sm:text-[0.96rem] lg:mx-0 lg:mb-[24px] lg:text-[1.08rem] lg:leading-relaxed">
              Discover your ultimate entertainment destination with AniVora. Explore anime, movies, live entertainment, music and more — all in one powerful platform.
            </p>

            <div className="mx-auto flex w-full max-w-[520px] flex-col gap-2 sm:flex-row sm:gap-2.5 sm:justify-center lg:mx-0 lg:justify-start">
              <a
                href={CONFIG.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => showToast(`Downloading ${CONFIG.name} v${CONFIG.version}...`)}
                className="btn-shimmer inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#19d3c5] via-[#22d3ee] to-[#f59e0b] px-5 py-2 text-[0.86rem] font-bold tracking-wide text-[#04101a] shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] transition-transform duration-200 hover:-translate-y-0.5 sm:min-h-[54px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-[0.95rem]"
              >
                <Download className="relative z-[2] h-4 w-4 sm:h-5 sm:w-5" />
                <span className="relative z-[2]">DOWNLOAD FREE APK</span>
              </a>

              <a
                href={CONFIG.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-telegram-shine inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#19d3c5]/45 bg-white/[0.08] px-5 py-2 text-[0.86rem] font-semibold tracking-wide text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[#f59e0b]/70 hover:bg-white/[0.12] sm:min-h-[54px] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-[0.95rem]"
              >
                <Send className="relative z-[2] h-4 w-4 text-[#19d3c5]" />
                <span className="relative z-[2]">JOIN TELEGRAM</span>
              </a>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5 text-[0.72rem] font-medium text-[#cbd5e1] sm:mt-4 sm:gap-2 sm:text-sm lg:justify-start">
              <span className="inline-flex items-center gap-0.5 text-[#fbbf24]" aria-hidden="true">
                <Star className="h-3.5 w-3.5 fill-[#fbbf24]" />
                <Star className="h-3.5 w-3.5 fill-[#fbbf24]" />
                <Star className="h-3.5 w-3.5 fill-[#fbbf24]" />
                <Star className="h-3.5 w-3.5 fill-[#fbbf24]" />
                <Star className="h-3.5 w-3.5 fill-[#fbbf24]" />
              </span>
              <span>4.9 Rating</span>
              <span className="text-white/30">•</span>
              <span>2M+ Downloads</span>
              <span className="text-white/30">•</span>
              <span className="text-[#19d3c5]">Free Forever</span>
            </div>
          </div>

          {/* Right 3-Phone Fan Showcase */}
          <div className="stage relative order-1 flex w-full min-w-0 items-center justify-center overflow-visible pt-2 pb-1 lg:order-2">
            <div className="anivora-fan">
              <button
                type="button"
                onClick={() => goShot('Anime')}
                aria-label="Open Anime & Series screenshot"
                className="anivora-phone p-l cursor-pointer"
              >
                <img
                  src="./assets/aistudio/Screenshot_20261223-170905_bfad409a.jpg"
                  alt="AniVora Series & Movies catalog"
                  decoding="async"
                  className="hd-img h-full w-full object-cover object-top"
                />
              </button>

              <button
                type="button"
                onClick={() => goShot('Movies & Series')}
                aria-label="Open Movies & Anime screenshot"
                className="anivora-phone p-r cursor-pointer"
              >
                <img
                  src="./assets/aistudio/Screenshot_20261223-170837_4ef73a78.jpg"
                  alt="AniVora Anime & Shows catalog"
                  decoding="async"
                  className="hd-img h-full w-full object-cover object-top"
                />
              </button>

              <div className="anivora-phone p-c">
                <img
                  src={CONFIG.screenshots[0].src}
                  alt="AniVora Home screen"
                  decoding="async"
                  fetchPriority="high"
                  className="hd-img h-full w-full object-cover object-top"
                />
                {/* Bottom Live TV Hotspot matching original */}
                <button
                  type="button"
                  onClick={() => goShot('Live TV')}
                  aria-label="Open Live TV screen"
                  className="absolute bottom-[3%] left-[37%] z-[5] h-[7%] w-[26%] cursor-pointer rounded-2xl transition-colors hover:bg-white/15"
                />
              </div>
            </div>

            {/* Floating Clickable Chips */}
            <button
              type="button"
              onClick={() => goShot('Anime')}
              className="float-chip hero-pill-shimmer sh-d1 absolute top-[14%] left-0 z-[6] inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] px-2.5 py-1.5 text-[0.7rem] font-medium text-white sm:top-[12%] sm:left-[1%] sm:rounded-[14px] sm:px-4 sm:py-2.5 sm:text-[0.85rem]"
            >
              <Film className="h-3 w-3 text-[#19d3c5] sm:h-3.5 sm:w-3.5" />
              Anime &amp; Movies
            </button>

            <button
              type="button"
              onClick={() => goShot('Live TV')}
              className="float-chip hero-pill-shimmer sh-d3 absolute top-[40%] right-0 z-[6] inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] px-2.5 py-1.5 text-[0.7rem] font-medium text-white sm:top-[44%] sm:right-0 sm:rounded-[14px] sm:px-4 sm:py-2.5 sm:text-[0.85rem]"
              style={{ animationDelay: '-2s' }}
            >
              <Tv className="h-3 w-3 text-[#3b82f6] sm:h-3.5 sm:w-3.5" />
              Live TV
            </button>

            <button
              type="button"
              onClick={() => goShot('Music')}
              className="float-chip hero-pill-shimmer sh-d5 absolute bottom-2 left-[4%] z-[6] hidden cursor-pointer items-center gap-1.5 rounded-[14px] px-4 py-2.5 text-[0.85rem] font-medium text-white sm:inline-flex"
              style={{ animationDelay: '-4s' }}
            >
              <Music2 className="h-3.5 w-3.5 text-[#19d3c5]" />
              Music
            </button>
          </div>
        </div>
      </header>

      {/* ==================== SECTIONS BELOW HERO ==================== */}
      <ErrorBoundary>
        <BelowHeroSections
          onDownload={handleDownload}
          onOpenLightbox={setLightboxShot}
          onOpenDoc={setDocModal}
        />
      </ErrorBoundary>

      {/* ==================== LIGHTBOX MODAL ==================== */}
      {lightboxShot && (
        <ErrorBoundary>
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxShot.title}
            onClick={() => setLightboxShot(null)}
            className="fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <img
              src={lightboxShot.src}
              alt={lightboxShot.title}
              decoding="async"
              className="hd-img max-h-[90vh] w-auto max-w-[min(92vw,420px)] rounded-[26px] border border-white/15 shadow-[0_28px_72px_-16px_rgba(0,0,0,0.9)]"
            />
          </div>
        </ErrorBoundary>
      )}

      {/* ==================== PRIVACY / TERMS MODAL ==================== */}
      {docModal && (
        <ErrorBoundary>
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setDocModal(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-[calc(100%-20px)] max-w-[560px] rounded-[20px] border border-white/10 bg-[#0b1220] p-7 text-[#f4f7fb] shadow-2xl"
            >
              <h3 className="font-sora text-shimmer mb-2.5 text-xl font-bold">
                {docModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <p className="mb-5 whitespace-pre-line text-sm leading-relaxed text-[#9aa8bd]">
                {docModal === 'privacy' ? CONFIG.privacyText : CONFIG.termsText}
              </p>
              <button
                type="button"
                onClick={() => setDocModal(null)}
                className="btn-primary btn-shimmer cursor-pointer rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </ErrorBoundary>
      )}

      {/* ==================== TOAST ==================== */}
      <div
        role="status"
        className={`fixed bottom-6 left-1/2 z-[99] max-w-[90%] -translate-x-1/2 rounded-[14px] border border-[#19d3c5] bg-[#0b1220] px-5 py-3 text-sm text-white transition-[transform,opacity] duration-300 ${
          toastMsg ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-10 opacity-0'
        }`}
      >
        {toastMsg}
      </div>

      {/* ==================== BACKGROUND AUDIO ==================== */}
      <BackgroundAudio />
    </div>
  );
}
