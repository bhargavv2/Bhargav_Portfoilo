import { useEffect, useRef } from 'react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function buildGeodesicData() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    { x: -1, y: phi, z: 0 },
    { x: 1, y: phi, z: 0 },
    { x: -1, y: -phi, z: 0 },
    { x: 1, y: -phi, z: 0 },
    { x: 0, y: -1, z: phi },
    { x: 0, y: 1, z: phi },
    { x: 0, y: -1, z: -phi },
    { x: 0, y: 1, z: -phi },
    { x: phi, y: 0, z: -1 },
    { x: phi, y: 0, z: 1 },
    { x: -phi, y: 0, z: -1 },
    { x: -phi, y: 0, z: 1 },
  ];

  // Normalize icosahedron vertices to unit sphere
  const vertices: Vec3[] = raw.map((v) => {
    const len = Math.hypot(v.x, v.y, v.z);
    return { x: v.x / len, y: v.y / len, z: v.z / len };
  });

  // Connect nearest neighbors (edges of icosahedron)
  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dist = Math.hypot(
        vertices[i].x - vertices[j].x,
        vertices[i].y - vertices[j].y,
        vertices[i].z - vertices[j].z,
      );
      if (dist < 1.15) {
        edges.push([i, j]);
      }
    }
  }

  // Subtle orbital ring points
  const ringCount = 48;
  const ring: Vec3[] = Array.from({ length: ringCount }, (_, idx) => {
    const t = (idx / ringCount) * Math.PI * 2;
    return { x: Math.cos(t) * 1.38, y: Math.sin(t) * 1.38 * 0.25, z: Math.sin(t) * 1.38 };
  });

  return { vertices, edges, ring };
}

const GEOMETRY = buildGeodesicData();

/**
 * Minimal, zero-dependency 3D wireframe polyhedron sculpture.
 * Uses pure 3D perspective projection on 2D canvas for ~3KB footprint and smooth 60/120fps.
 * Automatically pauses when off-screen or when tab is inactive.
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
      width = rect.width || 460;
      height = rect.height || 460;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    let rotY = 0.4;
    let rotX = 0.28;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.35;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.35;
      targetTiltY = nx;
      targetTiltX = -ny;
    };

    const project = (v: Vec3, ax: number, ay: number, radius: number, cx: number, cy: number) => {
      // Rotate around Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.x * sinY + v.z * cosY;

      // Rotate around X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = v.y * cosX - z1 * sinX;
      const z2 = v.y * sinX + z1 * cosX;

      const focal = 3.8;
      const scale = focal / (focal - z2);
      return {
        x: cx + x1 * radius * scale,
        y: cy + y2 * radius * scale,
        z: z2,
      };
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.31;

      currentTiltX += (targetTiltX - currentTiltX) * 0.05;
      currentTiltY += (targetTiltY - currentTiltY) * 0.05;

      const ax = rotX + currentTiltX;
      const ay = rotY + currentTiltY;

      // Outer subtle ring
      const ringProjected = GEOMETRY.ring.map((p) =>
        project(p, ax * 0.7 - 0.35, ay * 1.15, radius, cx, cy),
      );
      for (let i = 0; i < ringProjected.length; i++) {
        const a = ringProjected[i];
        const b = ringProjected[(i + 1) % ringProjected.length];
        const depthAlpha = Math.max(0.03, ((a.z + b.z) * 0.5 + 1.4) * 0.045);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Geodesic wireframe
      const projected = GEOMETRY.vertices.map((v) => project(v, ax, ay, radius, cx, cy));
      const innerProjected = GEOMETRY.vertices.map((v) =>
        project(v, -ax * 0.8, -ay * 1.1, radius * 0.58, cx, cy),
      );

      for (let i = 0; i < GEOMETRY.edges.length; i++) {
        const [u, v] = GEOMETRY.edges[i];
        const p1 = projected[u];
        const p2 = projected[v];
        const avgZ = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.04, Math.min(0.24, (avgZ + 1.15) * 0.11));

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = avgZ > 0 ? 1.05 : 0.7;
        ctx.stroke();

        // Inner nested core wireframe
        const ip1 = innerProjected[u];
        const ip2 = innerProjected[v];
        const iAlpha = Math.max(0.025, Math.min(0.11, ((ip1.z + ip2.z) * 0.5 + 1.1) * 0.05));
        ctx.beginPath();
        ctx.moveTo(ip1.x, ip1.y);
        ctx.lineTo(ip2.x, ip2.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${iAlpha})`;
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }

      // Crisp specular vertex nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const alpha = Math.max(0.08, Math.min(0.45, (p.z + 1.1) * 0.2));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }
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
        rotY += dt * 0.22;
        rotX += dt * 0.08;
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
