import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const CHARS = '!<>-_\\/[]{}—=+*^?#';

function scrambleAll(text: string): string {
  return text.replace(/\S/g, () => CHARS[(Math.random() * CHARS.length) | 0]);
}

interface ScrambleOptions {
  durationMs?: number;
  stepMs?: number;
}

// All characters scramble together (on a slow, readable tick, not a 60fps
// flicker) and resolve to the final text together, at a fixed end time —
// no per-letter left-to-right lock-in.
export function useScrambleText(finalText: string, opts: ScrambleOptions = {}): string {
  const { durationMs = 3000, stepMs = 120 } = opts;
  const reducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(() => (reducedMotion ? finalText : scrambleAll(finalText)));

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(finalText);
      return;
    }

    const interval = setInterval(() => setDisplay(scrambleAll(finalText)), stepMs);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setDisplay(finalText);
    }, durationMs);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [finalText, durationMs, stepMs, reducedMotion]);

  return display;
}
