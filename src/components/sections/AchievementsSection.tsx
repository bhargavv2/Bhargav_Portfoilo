import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/profile';
import { GitHubIcon } from '../Icons';
import { SectionHeader } from '../SectionHeader';
import { SpotlightCard } from '../SpotlightCard';

export function AchievementsSection() {
  return (
    <section id="achievements" className="cv-section py-20 px-4">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader
          align="center"
          gradient
          eyebrow="HONORS & RECOGNITION"
          title="Achievements"
          description="National hackathon recognition and competitive engineering milestones."
        />

        <div className="space-y-6">
          {ACHIEVEMENTS.map((item) => (
            <SpotlightCard
              key={item.title}
              highlight
              className="rounded-3xl p-6 sm:p-8"
            >
              <article className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em]">
                      <Trophy className="w-3 h-3" />
                      <span>{item.badge}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-zinc-400">
                      <Award className="w-3.5 h-3.5 text-amber-300" />
                      <span>{item.eyebrow}</span>
                    </span>
                    <span className="font-mono text-xs text-zinc-500">
                      · {item.year}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-xs sm:text-sm text-zinc-300">
                    {item.subtitle}
                  </p>

                  <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-zinc-400 max-w-2xl">
                    {item.description}
                  </p>

                  {item.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                  {item.projectPath && (
                    <Link
                      to={item.projectPath}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-zinc-200 px-5 py-2.5 text-xs font-semibold transition-colors"
                    >
                      <span>View Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-2.5 text-xs font-medium text-zinc-200 transition-all"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  )}

                  {item.demoUrl && (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] hover:border-white/25 hover:text-white px-5 py-2.5 font-mono text-xs text-zinc-300 transition-all"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
