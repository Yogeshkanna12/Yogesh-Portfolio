import { motion } from 'framer-motion';
import { ACHIEVEMENTS } from '../data/portfolioData';

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#60A5FA] uppercase">
              04 // Milestones
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.025em] text-[#F4F6FA] sm:text-5xl">
              Competitions &amp; Presentations.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9CA3B4]">
              Expos, regional pitch stages, and collaborative hackathon experiences that sharpened my
              engineering and technical communication.
            </p>
          </motion.div>

          {/* Editorial Timeline */}
          <div className="relative lg:col-span-8">
            <div className="space-y-6 border-l border-white/12 pl-6 sm:pl-8">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-editorial relative p-6 transition-colors hover:border-[#3B82F6]/40 sm:p-7"
                >
                  {/* Timeline node */}
                  <span
                    className="absolute top-8 -left-[31px] h-2.5 w-2.5 border border-[#60A5FA] bg-[#07080B] sm:-left-[39px]"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#60A5FA]">{item.index}</span>
                      <span className="font-mono-tech text-[11px] tracking-wider text-[#9CA3B4] uppercase">
                        {item.context}
                      </span>
                    </div>
                    <span
                      className={`border px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase ${
                        item.type === 'Recognition'
                          ? 'border-[#3B82F6]/45 bg-[#3B82F6]/12 text-[#60A5FA]'
                          : 'border-white/15 bg-white/[0.03] text-[#D4D8E0]'
                      }`}
                    >
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-[#F4F6FA] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3B4]">
                    {item.description}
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
