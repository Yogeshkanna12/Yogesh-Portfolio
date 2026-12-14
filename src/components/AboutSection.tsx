import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="lg:sticky lg:top-28">
              <p className="font-mono-tech text-xs tracking-[0.22em] text-[#60A5FA] uppercase">
                01 // About Me
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#F4F6FA] sm:text-5xl lg:text-6xl">
                {ABOUT_CONTENT.heading}
              </h2>
              <p className="mt-6 max-w-sm font-serif-accent text-2xl leading-snug text-[#9CA3B4] italic">
                Turning curiosity into practical, human-centered software systems.
              </p>
            </div>
          </motion.div>

          {/* Right Narrative + Structured Pillars */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 border-b border-white/[0.08] pb-12"
            >
              {ABOUT_CONTENT.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'text-xl leading-relaxed font-normal text-[#F4F6FA] sm:text-2xl'
                      : 'text-base leading-relaxed text-[#9CA3B4] sm:text-lg'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Editorial Index Pillars */}
            <div className="divide-y divide-white/[0.08]">
              {ABOUT_CONTENT.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid grid-cols-1 gap-2 py-6 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono-tech text-xs text-[#646D80] transition-colors group-hover:text-[#60A5FA] sm:col-span-2">
                    [{pillar.code}]
                  </span>
                  <h3 className="font-display text-base font-semibold tracking-wide text-[#F4F6FA] sm:col-span-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9CA3B4] sm:col-span-6">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
