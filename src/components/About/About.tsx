import { motion } from 'framer-motion';
import { LiquidGlass } from '../LiquidGlass';

export function About() {
  return (
    <section className="section-about relative isolate flex h-full w-full items-center justify-center overflow-hidden px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="w-full max-w-2xl"
      >
        <LiquidGlass variant="heading" className="inline-block px-5 py-2">
          <span className="font-display text-sm uppercase tracking-[0.4em] text-white">About Me</span>
        </LiquidGlass>

        <p className="mt-8 font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
          I'm Preetam Kurella — an AI Developer and Web / UI-UX Designer who builds
          intelligent products with an obsessive eye for interface craft.
        </p>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          {/* Placeholder bio copy — replace with real background/story. */}
          I sit at the intersection of machine learning and interface design: shipping
          AI-driven applications end-to-end while sweating every pixel of the
          experience wrapped around them. I care about interfaces that feel alive —
          fluid, tactile, and a little bit magical — without losing sight of
          usability and performance.
        </p>
      </motion.div>
    </section>
  );
}
