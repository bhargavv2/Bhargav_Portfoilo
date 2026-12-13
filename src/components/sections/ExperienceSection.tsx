import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../../data/profile';
import { SectionHeader } from '../SectionHeader';
import { SpotlightCard } from '../SpotlightCard';

export function ExperienceSection() {
  return (
    <section id="experience" className="cv-section py-28 md:py-32 relative px-4">
      <div className="container mx-auto max-w-4xl">
        <SectionHeader
          align="center"
          eyebrow="INTERNSHIPS & ENGINEERING"
          title="Experience"
          description="International academic exchange, Google Cloud GenAI virtual internship, AWS certification, and hands-on engineering across cloud, AI, and systems."
        />

        <div className="relative max-w-3xl mx-auto">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col md:flex-row ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } items-center gap-6`}
                >
                  <div className="w-full md:w-[calc(50%-1.5rem)]">
                    <SpotlightCard className="rounded-2xl p-6">
                      <div className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-400 mb-3">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        <span>{item.period}</span>
                      </div>

                      <h3 className="text-lg md:text-xl font-bold tracking-tight text-white leading-snug">
                        {item.title}
                      </h3>

                      <div className="mt-2 flex items-center gap-2 text-xs font-medium text-zinc-300">
                        <Briefcase className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                        <span>{item.organization}</span>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs font-mono text-zinc-500">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.subline}</span>
                      </div>

                      <p className="mt-4 pt-3.5 border-t border-white/[0.06] text-sm leading-relaxed text-zinc-400">
                        {item.summary}
                      </p>
                    </SpotlightCard>
                  </div>

                  <div
                    aria-hidden="true"
                    className="hidden md:flex items-center justify-center w-3.5 h-3.5 rounded-full bg-[#030304] border-2 border-white ring-4 ring-white/[0.06] z-10 shrink-0"
                  />

                  <div className="hidden md:block md:w-[calc(50%-1.5rem)]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
