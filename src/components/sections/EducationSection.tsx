import { Cpu, GraduationCap, Layers, ShieldCheck } from 'lucide-react';
import { EDUCATION_ITEMS, ENGINEERING_PILLARS, PROFILE } from '../../data/profile';
import { SectionHeader } from '../SectionHeader';
import { SpotlightCard } from '../SpotlightCard';

const PILLAR_ICONS = {
  shield: ShieldCheck,
  cpu: Cpu,
  layers: Layers,
} as const;

export function EducationSection() {
  return (
    <section id="education" className="cv-section py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <SectionHeader
          align="center"
          gradient
          eyebrow="FOUNDATION"
          title="Education & Engineering Focus"
          description="Academic foundation across SRM University-AP and INTI International University, paired with core architecture standards."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {EDUCATION_ITEMS.map((edu) => (
            <SpotlightCard key={edu.institution} className="rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400">
                  <GraduationCap className="w-4 h-4 text-zinc-300 shrink-0" />
                  <span>{edu.institution}</span>
                </span>
                <span className="font-mono text-xs text-zinc-500 shrink-0">{edu.period}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold tracking-tight text-white">{edu.degree}</h3>
                <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-0.5 font-mono text-xs font-semibold text-white">
                  {edu.cgpa}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {edu.details}
              </p>
            </SpotlightCard>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mr-1">
            Languages:
          </span>
          {PROFILE.languages.map((lang) => (
            <span
              key={lang}
              className="rounded-full border border-white/[0.08] bg-[#08080a] px-3.5 py-1 font-mono text-xs text-zinc-300"
            >
              {lang}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGINEERING_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            return (
              <SpotlightCard
                key={pillar.title}
                className="rounded-2xl p-6 flex flex-col justify-between text-center"
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="w-12 h-12 mx-auto rounded-2xl border border-white/15 bg-white/[0.04] flex items-center justify-center text-white mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="block font-mono text-[0.65rem] uppercase tracking-[0.2em] text-zinc-500">
                      {pillar.eyebrow}
                    </span>
                    <h3 className="mt-2 font-mono text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] font-mono text-xs text-zinc-500">
                    {pillar.year}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
