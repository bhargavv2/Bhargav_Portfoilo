import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, Cloud, Code, Maximize2, Sparkles, Star } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/profile';
import { ImageLightbox } from '../ImageLightbox';
import { SectionHeader } from '../SectionHeader';
import { SpotlightCard } from '../SpotlightCard';

const CERT_ICONS = {
  cloud: Cloud,
  sparkles: Sparkles,
  code: Code,
  award: Award,
} as const;

export function CertificationsSection() {
  const [activeCertPreview, setActiveCertPreview] = useState<{
    title: string;
    src: string;
  } | null>(null);

  return (
    <section id="certifications" className="cv-section py-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader
          align="center"
          gradient
          eyebrow="CREDENTIALS"
          title="Certifications"
          description="Verified credentials across AWS Cloud Architecture, Meta Full Stack Engineering, SmartBridge Google Cloud GenAI, INTI Semester Abroad, and national hackathons."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert) => {
            const Icon = CERT_ICONS[cert.iconName];
            const isHighlighted = Boolean(cert.featured);

            return (
              <SpotlightCard
                key={cert.title}
                highlight={isHighlighted}
                className="group rounded-2xl"
              >
                <article className="flex flex-col justify-between h-full">
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveCertPreview({
                          title: cert.title,
                          src: cert.certificateImage,
                        })
                      }
                      aria-label={`View full ${cert.title} certificate`}
                      className="relative w-full aspect-[16/11] overflow-hidden bg-black/80 p-3 border-b border-white/[0.08] block text-left"
                    >
                      <img
                        src={cert.certificateImage}
                        alt={`${cert.title} official certificate`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
                      />

                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/80 backdrop-blur-md px-3 py-1 font-mono text-[0.65rem] text-white shadow-lg">
                        <Maximize2 className="w-3 h-3" />
                        <span>Expand</span>
                      </span>
                    </button>

                    <div className="p-6">
                      {(isHighlighted || cert.badgeImage) && (
                        <div className="mb-4 flex items-center justify-between gap-3">
                          {isHighlighted && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.14em]">
                              <Star className="w-3 h-3 fill-black" />
                              <span>Featured Credential</span>
                            </span>
                          )}
                          {cert.badgeImage && (
                            <img
                              src={cert.badgeImage}
                              alt="AWS Certified Solutions Architect Credly Badge"
                              loading="lazy"
                              decoding="async"
                              className="w-12 h-12 object-contain drop-shadow-[0_0_16px_rgba(59,130,246,0.35)]"
                            />
                          )}
                        </div>
                      )}

                      <div className="flex items-center gap-2.5 mb-2">
                        <span
                          className={`p-1.5 rounded-lg border ${
                            isHighlighted
                              ? 'border-white/25 bg-white/10 text-white'
                              : 'border-white/10 bg-white/[0.03] text-zinc-300'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
                          {cert.eyebrow}
                        </span>
                      </div>

                      <h3 className="mt-2 font-mono text-lg font-semibold text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {cert.description}
                      </p>
                      {cert.credentialId && (
                        <p className="mt-3 font-mono text-[0.7rem] text-zinc-500">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-white/[0.06] flex items-center justify-between gap-2 font-mono text-xs text-zinc-500">
                    <span>{cert.year}</span>
                    <div className="flex items-center gap-3">
                      {cert.projectPath && (
                        <Link
                          to={cert.projectPath}
                          className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                        >
                          <span>{cert.projectLabel ?? 'View Project'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {activeCertPreview && (
        <ImageLightbox
          title={activeCertPreview.title}
          src={activeCertPreview.src}
          lightBackdrop
          onClose={() => setActiveCertPreview(null)}
        />
      )}
    </section>
  );
}
