import { motion } from 'framer-motion';
import { LiquidGlass } from '../LiquidGlass';

export function Contact() {
  return (
    <section className="section-contact relative isolate flex h-full w-full items-center justify-center overflow-hidden px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center"
      >
        <span className="font-display text-sm uppercase tracking-[0.4em] text-black/60">Contact</span>
        <h2 className="mt-4 max-w-lg font-display text-3xl font-bold text-black sm:text-4xl">
          Let's build something intelligent, and beautiful, together.
        </h2>

        <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row">
          <motion.a
            href="https://www.linkedin.com/in/preetamkurella/"
            target="_blank"
            rel="noreferrer noopener"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <LiquidGlass variant="button" className="px-10 py-5 text-lg font-semibold text-black">
              Connect on LinkedIn
            </LiquidGlass>
          </motion.a>

          <a
            href="mailto:preetamkurella@gmail.com"
            className="font-display text-lg font-medium text-black underline decoration-black/30 underline-offset-4 hover:decoration-black sm:text-xl"
          >
            preetamkurella@gmail.com
          </a>
        </div>
      </motion.div>
    </section>
  );
}
