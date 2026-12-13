import { PROFILE } from '../data/profile';

export function TechMarquee() {
  const items = [...PROFILE.marqueeTech, ...PROFILE.marqueeTech];

  return (
    <section
      aria-label="Core Technologies"
      className="py-9 border-y border-white/[0.06] bg-black/40 backdrop-blur-sm overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center gap-12">
            <span className="text-lg md:text-xl font-mono text-zinc-500 font-medium hover:text-zinc-200 transition-colors">
              {tech}
            </span>
            <span className="w-1 h-1 rounded-full bg-zinc-700" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
