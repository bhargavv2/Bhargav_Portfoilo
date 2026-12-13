import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../Icons';
import { MinimalOrb3D } from '../MinimalOrb3D';
import { PROFILE } from '../../data/profile';

export function HeroSection() {
  return (
    <section
      id="home"
      className="isolate min-h-screen flex flex-col justify-center items-center relative overflow-hidden pt-28 pb-20 px-4"
    >
      {/* Subtle Radial Glow & Architectural 32px Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_40%,rgba(255,255,255,0.075),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff0c_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0c_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_38%,#000_55%,transparent_100%)]"
      />

      {/* Minimal 3D Geodesic Wireframe Sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <MinimalOrb3D className="w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] md:w-[580px] md:h-[580px] opacity-90" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="container mx-auto max-w-4xl flex flex-col items-center text-center relative z-10"
      >
        <a
          href="#certifications"
          className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-black/60 backdrop-blur-xl hover:border-white/30 hover:bg-white/[0.06] px-4 py-1.5 font-mono text-[0.68rem] tracking-[0.16em] text-zinc-200 mb-8 transition-all shadow-[0_0_28px_rgba(255,255,255,0.05)]"
        >
          <img
            src="/aws-saa-badge.png"
            alt="AWS Certified Solutions Architect Badge"
            className="w-4 h-4 object-contain"
          />
          <span>{PROFILE.eyebrow}</span>
        </a>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-[-0.04em] leading-[1.02] text-white">
          {PROFILE.name}
          <span className="text-zinc-600">.</span>
        </h1>

        <p className="mt-4 font-mono text-xs sm:text-sm tracking-[0.14em] text-zinc-500">
          @{PROFILE.handle} · SRM University-AP · {PROFILE.location}
        </p>

        <h2 className="mt-6 text-lg md:text-2xl font-medium tracking-tight text-zinc-200 max-w-2xl">
          {PROFILE.tagline}
        </h2>

        <p className="mt-4 max-w-xl text-sm md:text-[15px] leading-7 text-zinc-400">
          {PROFILE.bio}
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-8 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-zinc-200 px-7 py-3 text-sm font-semibold transition-colors shadow-[0_0_24px_rgba(255,255,255,0.12)]"
          >
            <span>Explore Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            to="/featured"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-black/50 backdrop-blur-md hover:border-white/30 hover:bg-white/[0.06] px-7 py-3 text-sm font-medium text-white transition-all"
          >
            <span>Featured Highlights</span>
          </Link>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <span>Contact</span>
          </a>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.06] px-4 py-2 text-xs font-mono text-zinc-300 hover:text-white transition-all"
          >
            <GitHubIcon className="w-3.5 h-3.5" />
            <span>github.com/{PROFILE.githubUsername}</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.06] px-4 py-2 text-xs font-mono text-zinc-300 hover:text-white transition-all"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>

      {/* Minimal Scroll Hairline Indicator */}
      <a
        href="#experience"
        aria-label="Scroll down to experience"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-200 transition-colors"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
        <span className="w-px h-7 bg-gradient-to-b from-zinc-400 to-transparent" />
      </a>
    </section>
  );
}
