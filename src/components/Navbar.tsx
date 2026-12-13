import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Cpu, Mail, Menu, Star, X, Zap } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { PROFILE } from '../data/profile';

interface NavLinkItem {
  label: string;
  to: string;
  hash?: string;
  sectionId?: string;
  icon: typeof Zap;
}

const NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', to: '/', hash: '#home', sectionId: 'home', icon: Zap },
  { label: 'Experience', to: '/', hash: '#experience', sectionId: 'experience', icon: Briefcase },
  { label: 'Projects', to: '/projects', sectionId: 'projects', icon: Code },
  { label: 'Skills', to: '/', hash: '#skills', sectionId: 'skills', icon: Cpu },
  { label: 'Certs', to: '/', hash: '#certifications', sectionId: 'certifications', icon: Award },
  { label: 'Contact', to: '/', hash: '#contact', sectionId: 'contact', icon: Mail },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const location = useLocation();
  const navigate = useNavigate();

  // Smooth rAF-throttled scroll-spy for '/' that handles lazy-mounted sections reliably
  useEffect(() => {
    if (location.pathname !== '/') return;

    const sectionIds = ['home', 'experience', 'projects', 'skills', 'certifications', 'contact'];
    let ticking = false;

    const updateActiveFromScroll = () => {
      ticking = false;
      const anchorY = window.innerHeight * 0.38;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          current = id;
        }
      }

      // Snap to contact at the very bottom of the page
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 64
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveFromScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Run shortly after route mount in case lazy HomePage mounts asynchronously
    const initTimer = setTimeout(updateActiveFromScroll, 150);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [location.pathname]);

  const handleNavClick = (item: NavLinkItem) => {
    setMobileOpen(false);
    if (item.hash) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.querySelector(item.hash!)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.querySelector(item.hash)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    navigate(item.to);
  };

  const isActive = (item: NavLinkItem) => {
    if (location.pathname !== '/') {
      if (item.to === '/projects') {
        return location.pathname.startsWith('/projects');
      }
      return location.pathname === item.to;
    }
    return item.sectionId === activeSection;
  };

  return (
    <>
      <header className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        {/* Desktop Floating Glass Pill */}
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto hidden md:flex items-center gap-0.5 p-1.5 rounded-full border border-white/[0.09] bg-[#060608]/75 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative px-3.5 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                  active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/[0.11] border border-white/[0.08]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}

          <div className="w-px h-4 bg-white/10 mx-1.5" aria-hidden="true" />

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-zinc-300 border border-white/10 bg-white/[0.03] hover:text-white hover:border-white/25 hover:bg-white/[0.08] transition-all whitespace-nowrap mr-1"
          >
            <LinkedInIcon className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-white text-black hover:bg-zinc-200 px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </nav>

        {/* Mobile Compact Pill */}
        <div className="pointer-events-auto flex md:hidden items-center justify-between w-[min(20rem,calc(100vw-2rem))] p-1.5 px-3 rounded-full border border-white/[0.1] bg-[#060608]/80 backdrop-blur-2xl shadow-lg shadow-black/40">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono text-xs font-semibold tracking-[0.2em] text-white px-2 py-1"
          >
            {PROFILE.monogram}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-black/95 backdrop-blur-2xl flex flex-col justify-center px-6 py-24 overflow-y-auto">
          <div className="max-w-sm w-full mx-auto space-y-2.5">
            <p className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-zinc-500 mb-3 px-1">
              @{PROFILE.handle}
            </p>
            {[
              ...NAV_ITEMS,
              { label: 'Featured', to: '/featured', icon: Star },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className="w-full flex items-center gap-4 p-3.5 rounded-2xl border border-white/10 bg-[#08080a] hover:border-white/25 hover:bg-zinc-900/80 text-left transition-all"
                >
                  <span className="p-2 rounded-xl bg-white/5 text-white">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </button>
              );
            })}

            <div className="grid grid-cols-2 gap-3 pt-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white text-black font-semibold text-sm"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border border-white/15 bg-white/[0.04] text-white font-medium text-sm"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
