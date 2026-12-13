import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { GitHubIcon, LinkedInIcon } from '../Icons';
import { SpotlightCard } from '../SpotlightCard';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="cv-section relative overflow-hidden py-28 md:py-32 px-4">
      <div className="container mx-auto max-w-4xl">
        <SpotlightCard
          tilt
          highlight
          className="rounded-[2rem] p-7 sm:p-10 md:p-14 text-center backdrop-blur-2xl"
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/[0.04] blur-3xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-white/[0.04] blur-3xl pointer-events-none"
          />

          <span className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            CONTACT
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Let&apos;s work together.
          </h2>

          <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
            Open to cloud, DevOps, AI engineering, and full-stack software opportunities. Feel free to reach out directly or explore my repositories.
          </p>

          <div className="mt-4 inline-flex items-center justify-center gap-2 font-mono text-xs text-zinc-500">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{PROFILE.location}</span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.14] bg-black/60 px-5 py-3">
              <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-mono text-xs sm:text-sm text-zinc-200 hover:text-white transition-colors"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                className="ml-1 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                title="Copy email address"
              >
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.14] bg-black/60 px-5 py-3">
              <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="font-mono text-xs sm:text-sm text-zinc-200 hover:text-white transition-colors"
              >
                {PROFILE.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="ml-1 p-1.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors"
                title="Copy phone number"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition-all"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub (@{PROFILE.githubUsername})</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-5 py-3 text-sm font-medium text-white transition-all"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>

          <p className="mt-8 font-mono text-[0.7rem] text-zinc-600">
            © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle})
          </p>
        </SpotlightCard>
      </div>
    </section>
  );
}
