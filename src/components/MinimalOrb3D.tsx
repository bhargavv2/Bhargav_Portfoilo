import { useEffect, useRef } from 'react';

/**
 * Ultra-minimal 3D obsidian sphere + single tilted orbital ring.
 * Pure 2D canvas projection (~2KB), zero heavy WebGL/Three.js overhead,
 * smooth 60/120fps with automatic off-screen & hidden-tab pausing.
 */
export function MinimalOrb3D({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let animId = 0;
    let isVisible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width || 520;
      height = rect.height || 520;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let phase = 0.65;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 14;
      targetY = (e.clientY / window.innerHeight - 0.5) * 14;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;

      const cx = width / 2 + curX;
      const cy = height / 2 + curY;
      const radius = Math.min(width, height) * 0.31;

      // 1. Back half of single minimal 3D tilted ring
      const rx = radius * 1.48;
      const ry = radius * 0.36;
      const tiltAngle = -0.32 + curY * 0.004;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltAngle);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // 2. Minimal 3D volumetric obsidian sphere with crisp soft rim highlight
      const lightX = cx - radius * 0.38;
      const lightY = cy - radius * 0.42;
      const sphereGrad = ctx.createRadialGradient(
        lightX,
        lightY,
        radius * 0.08,
        cx,
        cy,
        radius,
      );
      sphereGrad.addColorStop(0, 'rgba(255, 255, 255, 0.09)');
      sphereGrad.addColorStop(0.42, 'rgba(32, 32, 38, 0.45)');
      sphereGrad.addColorStop(0.85, 'rgba(8, 8, 10, 0.85)');
      sphereGrad.addColorStop(1, 'rgba(3, 3, 4, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Ultra-subtle specular crescent rim
      const rimGrad = ctx.createLinearGradient(
        cx - radius,
        cy - radius,
        cx + radius,
        cy + radius,
      );
      rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
      rimGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.03)');
      rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.beginPath();
      ctx.arc(cx, cy, radius - 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1;
      ctx.stroke();

      // 3. Front half of tilted ring + single calm orbiting node
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltAngle);

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const orbX = Math.cos(phase) * rx;
      const orbY = Math.sin(phase) * ry;
      const isFront = Math.sin(phase) >= 0;
      const dotAlpha = isFront ? 0.75 : 0.2;

      ctx.beginPath();
      ctx.arc(orbX, orbY, isFront ? 2.2 : 1.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${dotAlpha})`;
      ctx.fill();

      ctx.restore();
    };

    if (prefersReduced) {
      drawFrame();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisible && !document.hidden) {
        phase += dt * 0.45;
        drawFrame();
      }
      animId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
