import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GitHubIcon } from '../components/Icons';
import { SpotlightCard } from '../components/SpotlightCard';
import { FEATURED_HIGHLIGHTS } from '../data/profile';

export function FeaturedPage() {
  return (
    <main className="min-h-screen pt-28 pb-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">
            SPOTLIGHTS
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight gradient-text">
            Featured
          </h1>
          <p className="mt-4 text-base text-zinc-400">
            Flagship cloud, AI, and systems architectures showcasing deterministic guardrails, zero-trust infrastructure, and deep learning workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FEATURED_HIGHLIGHTS.map((item) => (
            <SpotlightCard key={item.slug} tilt className="group rounded-3xl">
              <article className="flex flex-col justify-between h-full">
                <div>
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
                  </Link>

                  <div className="p-7">
                    <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                      {item.eyebrow}
                    </span>
                    <h2 className="mt-2 font-mono text-xl font-semibold text-white">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-zinc-400">
                      {item.excerpt}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 py-5 border-t border-white/[0.06] flex items-center justify-between gap-4">
                  <Link
                    to={`/projects/${item.projectSlug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-zinc-300 transition-colors"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] hover:border-white/25 px-4 py-1.5 text-xs font-mono text-zinc-300 hover:text-white transition-all"
                    >
                      <GitHubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </main>
  );
}
