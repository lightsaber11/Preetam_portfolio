import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { About } from './About/About';
import { Experience } from './Experience/Experience';
import { Resume } from './Resume/Resume';
import { Contact } from './Contact/Contact';

const PANELS = [About, Experience, Resume, Contact];

// Standard scroll-jack pattern: a tall wrapper (PANELS.length * 100vh) holds
// a sticky, viewport-height window. As the user scrolls down through that
// wrapper's height, scrollYProgress goes 0 -> 1, which we map to a
// horizontal translateX that slides the flex row of full-viewport panels
// left instead of the page scrolling down through them.
export function HorizontalSections() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${(PANELS.length - 1) * 100}%`]);

  return (
    <section ref={targetRef} className="relative" style={{ height: `${PANELS.length * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div className="flex h-full" style={{ x }}>
          {PANELS.map((Panel, i) => (
            <div key={i} className="h-full w-screen shrink-0">
              <Panel />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
