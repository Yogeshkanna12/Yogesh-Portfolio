import { motion } from 'framer-motion';
import { EXPERTISE_GROUPS } from '../data/portfolioData';

export function ExpertiseSection() {
  return (
    <section id="expertise" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#60A5FA] uppercase">
              02 // Technical Expertise
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.025em] text-[#F4F6FA] sm:text-5xl">
              Core Stack &amp; Active Learning.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3B4]">
            A transparent view of the languages and tools I build with daily, alongside the AI
            disciplines I am actively exploring.
          </p>
        </motion.div>

        {/* Structured Editorial Architecture */}
        <div className="space-y-8">
          {EXPERTISE_GROUPS.map((group, groupIdx) => {
            const isActiveLearning = group.index === '03';
            return (
              <motion.div
                key={group.index}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.6, delay: groupIdx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="glass-editorial grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
              >
                {/* Category Metadata */}
                <div className="flex flex-col justify-between lg:col-span-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#60A5FA]">
                        {group.index}
                      </span>
                      {isActiveLearning && (
                        <span className="border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#60A5FA] uppercase">
                          Areas of Interest
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F6FA]">
                      {group.category}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#9CA3B4]">{group.note}</p>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex flex-col justify-between border border-white/[0.08] bg-[#07080B]/70 p-5 transition-all duration-300 hover:border-[#3B82F6]/45 hover:bg-[#0D1017]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold text-[#F4F6FA] transition-colors group-hover:text-white">
                          {item.name}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActiveLearning
                              ? 'bg-[#60A5FA]/70 group-hover:bg-[#60A5FA]'
                              : 'bg-white/25 group-hover:bg-[#3B82F6]'
                          }`}
                        />
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#9CA3B4]">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
