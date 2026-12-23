import { useEffect, useRef } from 'react';

const TRACK_SRC =
  './assets/aistudio/Imagine_Dragons_-_Natural__8D_AUDIO__DW7fV3aY27A_4ae7c5a1_49abcc3e.m4a';

export function BackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.5;
    audio.loop = true;

    let listenersArmed = false;

    const cleanupUnlockListeners = () => {
      if (!listenersArmed) return;
      listenersArmed = false;
      window.removeEventListener('pointerdown', handleUnlock, true);
      window.removeEventListener('keydown', handleUnlock, true);
      window.removeEventListener('touchstart', handleUnlock, true);
      window.removeEventListener('scroll', handleUnlock, true);
    };

    const armUnlockListeners = () => {
      if (listenersArmed) return;
      listenersArmed = true;
      window.addEventListener('pointerdown', handleUnlock, true);
      window.addEventListener('keydown', handleUnlock, true);
      window.addEventListener('touchstart', handleUnlock, true);
      window.addEventListener('scroll', handleUnlock, { capture: true, passive: true });
    };

    const tryPlay = async () => {
      if (document.hidden) return false;
      try {
        await audio.play();
        cleanupUnlockListeners();
        return true;
      } catch {
        armUnlockListeners();
        return false;
      }
    };

    const stopNow = () => {
      cleanupUnlockListeners();
      audio.pause();
    };

    function handleUnlock() {
      void tryPlay();
    }

    // Resume immediately when returning to the tab/page; pause immediately when leaving/backing out
    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopNow();
      } else {
        void tryPlay();
      }
    };

    const handlePageHide = () => {
      stopNow();
    };

    const handlePageShow = () => {
      void tryPlay();
    };

    const handlePopState = () => {
      // Restart/resume cleanly on browser back navigation inside the page
      audio.currentTime = 0;
      void tryPlay();
    };

    void tryPlay();

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('pageshow', handlePageShow);
    window.addEventListener('popstate', handlePopState);

    return () => {
      cleanupUnlockListeners();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('popstate', handlePopState);
      audio.pause();
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src={TRACK_SRC}
      autoPlay
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      className="hidden"
    />
  );
}
