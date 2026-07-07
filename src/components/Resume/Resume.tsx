import { motion } from 'framer-motion';
import { LiquidGlass } from '../LiquidGlass';

export function Resume() {
  return (
    <section className="section-resume relative isolate flex h-full w-full items-center justify-center overflow-hidden px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center"
      >
        <span className="font-display text-sm uppercase tracking-[0.4em] text-white/70">Resume</span>
        <h2 className="mt-4 max-w-lg font-display text-3xl font-bold text-white sm:text-4xl">
          Want the full story on paper?
        </h2>

        <div className="relative mt-10 inline-block">
          <motion.div
            aria-hidden
            className="absolute -inset-8 -z-10 rounded-[48px] bg-purple/70 blur-3xl"
            animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.a
            href="/assets/Preetam_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <LiquidGlass variant="button" className="px-14 py-8 text-2xl font-bold text-white sm:text-3xl">
              Download Résumé
            </LiquidGlass>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
