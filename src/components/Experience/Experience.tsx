import { motion } from 'framer-motion';
import { LiquidGlass } from '../LiquidGlass';
import { CompanyExperience } from './CompanyExperience';
import { experience } from '../../data/experience';

export function Experience() {
  return (
    <section className="section-experience relative isolate flex h-full w-full flex-col items-center justify-center overflow-hidden px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
      >
        <LiquidGlass variant="heading" className="inline-block px-5 py-2">
          <span className="font-display text-sm uppercase tracking-[0.4em] text-white">Experience</span>
        </LiquidGlass>
      </motion.div>

      <div className="mt-12 flex w-full max-w-2xl flex-col gap-10">
        {experience.map((group, i) => (
          <motion.div
            key={group.company}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
          >
            <CompanyExperience group={group} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
