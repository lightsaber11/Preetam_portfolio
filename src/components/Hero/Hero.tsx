import { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useScrambleText } from '../../hooks/useScrambleText';

const RADIUS = 110;
const MAX_SCALE = 1.6;

interface CharRect {
  el: HTMLElement;
  cx: number;
  cy: number;
}

function FisheyeChars({ text }: { text: string }) {
  return (
    <>
      {text.split('').map((ch, i) => (
        <span key={i} className="fisheye-char inline-block" style={{ transformOrigin: 'center' }}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  const name = useScrambleText('PREETAM KURELLA');
  const tagline = useScrambleText('AI Developer & Web / UI-UX Designer');

  const containerRef = useRef<HTMLDivElement>(null);
  const rectsRef = useRef<CharRect[]>([]);

  // Character count (and therefore span count/position) stays constant
  // throughout the scramble — only glyph identity changes each tick, and
  // Courier New is truly monospace — so cached rects stay valid without
  // recomputing on every scramble frame, only on mount/resize.
  const recomputeRects = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const spans = container.querySelectorAll<HTMLElement>('.fisheye-char');
    rectsRef.current = Array.from(spans).map((el) => {
      const r = el.getBoundingClientRect();
      return { el, cx: r.left + r.width / 2 - containerRect.left, cy: r.top + r.height / 2 - containerRect.top };
    });
  }, []);

  useEffect(() => {
    recomputeRects();
    window.addEventListener('resize', recomputeRects);
    return () => window.removeEventListener('resize', recomputeRects);
  }, [recomputeRects]);

  // Direct ref/DOM style mutation instead of React state — fires on every
  // pointer move across ~50 character spans, cheap as plain style writes.
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;
    const x = e.clientX - containerRect.left;
    const y = e.clientY - containerRect.top;
    for (const { el, cx, cy } of rectsRef.current) {
      const d = Math.hypot(cx - x, cy - y);
      const t = Math.max(0, 1 - d / RADIUS);
      const eased = t * t * (3 - 2 * t); // smoothstep falloff
      el.style.transform = `scale(${1 + eased * (MAX_SCALE - 1)})`;
    }
  };

  const handlePointerLeave = () => {
    for (const { el } of rectsRef.current) el.style.transform = 'scale(1)';
  };

  return (
    <section className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-white">
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onAnimationComplete={recomputeRects}
        className="relative z-10 flex flex-col items-center px-6 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="font-display text-5xl font-bold tracking-tight text-black sm:text-7xl md:text-8xl">
          <FisheyeChars text={name} />
        </h1>
        <p className="mt-6 font-display text-lg font-medium tracking-[0.15em] text-black/60 sm:text-2xl">
          <FisheyeChars text={tagline} />
        </p>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-xs uppercase tracking-[0.4em] text-black/40"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        Scroll
      </motion.div>
    </section>
  );
}
