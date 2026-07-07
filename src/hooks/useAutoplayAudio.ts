import { useEffect } from 'react';
import type { RefObject } from 'react';

// No "click to enter" gate: the page loads directly. Browsers block
// autoplay-with-sound without a user gesture, so we attempt play()
// immediately (works in browsers/heuristics that allow it), and silently
// retry on the very first user interaction anywhere on the page — no
// visible UI, no button, nothing for the user to notice or dismiss.
export function useAutoplayAudio(audioRef: RefObject<HTMLAudioElement | null>) {
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let unlocked = false;
    const events = ['pointerdown', 'keydown', 'touchstart', 'wheel'] as const;

    const tryPlay = () => {
      if (unlocked) return;
      audio
        .play()
        .then(() => {
          unlocked = true;
          cleanup();
        })
        .catch(() => {});
    };

    const cleanup = () => {
      events.forEach((event) => window.removeEventListener(event, tryPlay));
    };

    tryPlay();
    events.forEach((event) => window.addEventListener(event, tryPlay, { passive: true }));

    return cleanup;
  }, [audioRef]);
}
