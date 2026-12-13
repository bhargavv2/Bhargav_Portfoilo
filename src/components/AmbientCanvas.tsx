import { useEffect, useRef } from 'react';

interface StarMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * Ultra-lightweight ambient background canvas.
 * Pauses automatically when tab is hidden or when prefers-reduced-motion is active.
 */
export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;

    const setCanvasSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setCanvasSize();

    const count = Math.min(28, Math.max(14, Math.floor((width * height) / 52000)));
    const motes: StarMote[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.25 + 0.45,
      alpha: Math.random() * 0.32 + 0.12,
    }));

    const renderFrame = (advance: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (advance) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.x < 0) m.x = width;
          else if (m.x > width) m.x = 0;
          if (m.y < 0) m.y = height;
          else if (m.y > height) m.y = 0;
        }
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha})`;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      renderFrame(false);
      return;
    }

    const tick = () => {
      if (!document.hidden) {
        renderFrame(true);
      }
      animationId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (!document.hidden) {
        cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', setCanvasSize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    animationId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', setCanvasSize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 opacity-50 pointer-events-none"
    />
  );
}
