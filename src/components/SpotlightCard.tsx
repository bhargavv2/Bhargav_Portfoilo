import { useRef, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}

/**
 * Minimal architectural surface card with zero-rerender pointer spotlight sheen
 * and 1px specular top hairline (flat 2D surface, zero 3D tilt).
 */
export function SpotlightCard({
  children,
  className = '',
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
      el.style.setProperty('--mx', `${clientX - rect.left}px`);
      el.style.setProperty('--my', `${clientY - rect.top}px`);
      el.style.setProperty('--spot-opacity', '1');
    });
  };

  const handlePointerLeave = () => {
    cancelAnimationFrame(frameRef.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group/spot relative overflow-hidden transition-colors duration-300 ${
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
            'radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.08), transparent 65%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
