import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { FEATURED_HIGHLIGHTS } from '../../data/profile';
import { GitHubIcon } from '../Icons';
import { SpotlightCard } from '../SpotlightCard';

export function FeaturedSection() {
  const topHighlights = FEATURED_HIGHLIGHTS.slice(0, 2);

  return (
    <section className="cv-section py-24 bg-[#060608] border-y border-white/[0.06] px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-500">
              <Star className="w-3.5 h-3.5 text-zinc-400" />
              <span>HIGHLIGHTS</span>
            </div>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-white">
              Featured Work
            </h2>
            <p className="mt-2 text-sm md:text-base text-zinc-400 max-w-xl">
              Deep-dive architecture spotlights from my cloud FinOps and Kubernetes AIOps systems.
            </p>
          </div>

          <Link
            to="/featured"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/[0.14] bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-2.5 text-sm font-medium text-white transition-all"
          >
            <span>View All Featured</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {topHighlights.map((item) => (
            <SpotlightCard key={item.slug} tilt className="group rounded-3xl">
              <article className="flex flex-col h-full">
                <Link
                  to={`/projects/${item.projectSlug}`}
                  className="relative aspect-[16/9] block overflow-hidden bg-black border-b border-white/[0.06]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top opacity-85 group-hover:scale-[1.03] group-hover:opacity-100 transition-all duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-transparent to-transparent"
                  />
                </Link>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                      {item.eyebrow}
                    </span>
                    <h3 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-zinc-400">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={`/projects/${item.projectSlug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-zinc-300 transition-colors"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                      >
                        <GitHubIcon className="w-3.5 h-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
