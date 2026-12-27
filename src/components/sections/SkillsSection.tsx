import { Brain, Cloud, Database, Layout, Server, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/profile';
import { SectionHeader } from '../SectionHeader';
import { SpotlightCard } from '../SpotlightCard';

const SKILL_ICONS = {
  cloud: Cloud,
  brain: Brain,
  server: Server,
  layout: Layout,
  database: Database,
  terminal: Terminal,
} as const;

export function SkillsSection() {
  return (
    <section id="skills" className="cv-section py-28 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="CAPABILITIES"
          title="Technical Skills"
          description="Core technologies across cloud infrastructure, DevOps systems, generative & agentic AI orchestration, and full-stack software."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = SKILL_ICONS[category.iconName];
            const colSpan =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 3
                  ? 'lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-3';
            return (
              <SpotlightCard
                key={category.id}
                className={`${colSpan} rounded-3xl p-6 sm:p-7`}
              >
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {category.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-600">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs sm:text-sm rounded-lg bg-white/[0.04] text-zinc-300 border border-white/[0.06] hover:border-white/20 hover:bg-white/[0.08] hover:text-white transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
