import { useRef, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  highlight?: boolean;
}

/**
 * Minimal architectural surface card with zero-rerender pointer spotlight
 * and optional restrained 3D perspective micro-tilt.
 */
export function SpotlightCard({
  children,
  className = '',
  tilt = false,
  highlight = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--spot-opacity', '1');

      if (tilt) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const rx = (-py * 2.1).toFixed(2);
        const ry = (px * 2.1).toFixed(2);
        el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -2px, 0)`;
      }
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(frameRef.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
    if (tilt) {
      el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease',
        willChange: tilt ? 'transform' : undefined,
      }}
      className={`group/spot relative overflow-hidden ${
        highlight
          ? 'border border-white/25 bg-gradient-to-b from-zinc-900/90 to-[#070709] shadow-[0_0_40px_rgba(255,255,255,0.05)] hover:border-white/45'
          : 'border border-white/[0.08] bg-[#08080a]/90 hover:border-white/20'
      } ${className}`}
    >
      {/* Top 1px specular hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />
      {/* Dynamic pointer-following subtle radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity, 0)',
          background:
            'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.085), transparent 65%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
