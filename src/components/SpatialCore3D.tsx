"use client";

import { useEffect, useRef } from "react";

export type CoreAccent = "sky" | "indigo" | "emerald";

interface SpatialCore3DProps {
  className?: string;
  accent?: CoreAccent;
}

const ACCENT_PALETTES: Record<
  CoreAccent,
  {
    glowA: string;
    glowB: string;
    ringA: string;
    ringB: string;
    frontRgb: string;
    backRgb: string;
    nodeFront: string;
    nodeBack: string;
    core: string;
  }
> = {
  sky: {
    glowA: "rgba(56, 189, 248, 0.28)",
    glowB: "rgba(59, 130, 246, 0.14)",
    ringA: "rgba(56, 189, 248, 0.34)",
    ringB: "rgba(129, 140, 248, 0.26)",
    frontRgb: "56, 189, 248",
    backRgb: "99, 102, 241",
    nodeFront: "#7DD3FC",
    nodeBack: "#6366F1",
    core: "rgba(186, 230, 253, 0.94)",
  },
  indigo: {
    glowA: "rgba(129, 140, 248, 0.28)",
    glowB: "rgba(99, 102, 241, 0.15)",
    ringA: "rgba(165, 180, 252, 0.34)",
    ringB: "rgba(56, 189, 248, 0.24)",
    frontRgb: "165, 180, 252",
    backRgb: "59, 130, 246",
    nodeFront: "#C7D2FE",
    nodeBack: "#38BDF8",
    core: "rgba(224, 231, 255, 0.94)",
  },
  emerald: {
    glowA: "rgba(52, 211, 153, 0.26)",
    glowB: "rgba(14, 165, 233, 0.14)",
    ringA: "rgba(52, 211, 153, 0.34)",
    ringB: "rgba(56, 189, 248, 0.26)",
    frontRgb: "52, 211, 153",
    backRgb: "56, 189, 248",
    nodeFront: "#6EE7B7",
    nodeBack: "#38BDF8",
    core: "rgba(209, 250, 229, 0.94)",
  },
};

/**
 * Interactive dual-shell 3D wireframe lattice + tilted orbital rings + orbiting particles,
 * reactive to pointer movement, scroll velocity, and studio accent modes.
 */
export function SpatialCore3D({
  className = "",
  accent = "sky",
}: SpatialCore3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const accentRef = useRef<CoreAccent>(accent);

  useEffect(() => {
    accentRef.current = accent;
  }, [accent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const outerNodes: [number, number, number][] = [
      [0, 1.24, 0],
      [0, -1.24, 0],
      [1.14, 0, 0],
      [-1.14, 0, 0],
      [0, 0, 1.14],
      [0, 0, -1.14],
      [0.72, 0.72, 0.72],
      [-0.72, 0.72, 0.72],
      [0.72, -0.72, 0.72],
      [-0.72, -0.72, 0.72],
      [0.72, 0.72, -0.72],
      [-0.72, 0.72, -0.72],
      [0.72, -0.72, -0.72],
      [-0.72, -0.72, -0.72],
    ];

    const outerEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
      [6, 7], [7, 9], [9, 8], [8, 6],
      [10, 11], [11, 13], [13, 12], [12, 10],
      [6, 10], [7, 11], [8, 12], [9, 13],
      [0, 6], [0, 7], [0, 10], [0, 11],
      [1, 8], [1, 9], [1, 12], [1, 13],
    ];

    const ringCount = 30;
    const ringA: [number, number, number][] = Array.from(
      { length: ringCount },
      (_, i) => {
        const a = (i / ringCount) * Math.PI * 2;
        return [Math.cos(a) * 1.54, Math.sin(a) * 0.42, Math.sin(a) * 1.48];
      }
    );
    const ringB: [number, number, number][] = Array.from(
      { length: ringCount },
      (_, i) => {
        const a = (i / ringCount) * Math.PI * 2;
        return [Math.cos(a) * 1.4, -Math.sin(a) * 0.72, Math.sin(a) * 1.2];
      }
    );

    const dustSeeds = Array.from({ length: 14 }, (_, i) => ({
      angle: (i / 14) * Math.PI * 2,
      radius: 1.55 + (i % 3) * 0.2,
      tilt: ((i % 5) - 2) * 0.26,
      speed: 0.45 + (i % 4) * 0.16,
    }));

    let rx = 0.42;
    let ry = 0.35;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPX = 0;
    let smoothPY = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let inView = true;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    };

    const project = (
      x: number,
      y: number,
      z: number,
      ax: number,
      ay: number,
      w: number,
      h: number
    ) => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = Math.min(w, h) * 0.25;
      const depth = 3.85 / (3.85 - z2);
      return {
        sx: w / 2 + x1 * scale * depth,
        sy: h / 2 - y2 * scale * depth,
        z: z2,
      };
    };

    const drawRing = (
      pts3d: [number, number, number][],
      ax: number,
      ay: number,
      w: number,
      h: number,
      strokeColor: string
    ) => {
      const proj = pts3d.map(([x, y, z]) => project(x, y, z, ax, ay, w, h));
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(0.85, w / 360);
      ctx.beginPath();
      proj.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      });
      ctx.closePath();
      ctx.stroke();
    };

    const drawFrame = () => {
      const palette = ACCENT_PALETTES[accentRef.current];
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const ax = rx + smoothPY * 0.45;
      const ay = ry + smoothPX * 0.55;

      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        4,
        w / 2,
        h / 2,
        Math.min(w, h) * 0.47
      );
      grad.addColorStop(0, palette.glowA);
      grad.addColorStop(0.45, palette.glowB);
      grad.addColorStop(1, "rgba(5, 6, 10, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      drawRing(ringA, ax, ay * 1.15, w, h, palette.ringA);
      drawRing(ringB, ax * 0.85, -ay * 0.9, w, h, palette.ringB);

      // Orbiting particles
      for (const d of dustSeeds) {
        const a = d.angle + ry * d.speed;
        const px = Math.cos(a) * d.radius;
        const py = Math.sin(a * 0.8) * d.tilt;
        const pz = Math.sin(a) * d.radius;
        const sp = project(px, py, pz, ax, ay * 0.5, w, h);
        ctx.fillStyle = sp.z > 0 ? palette.nodeFront : palette.nodeBack;
        ctx.globalAlpha = Math.max(0.25, Math.min(0.85, 0.5 + sp.z * 0.2));
        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy, Math.max(1.2, w / 280), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const pts = outerNodes.map(([vx, vy, vz]) =>
        project(vx, vy, vz, ax, ay, w, h)
      );

      for (const [a, b] of outerEdges) {
        const pa = pts[a];
        const pb = pts[b];
        const depthAlpha = Math.max(
          0.18,
          Math.min(0.92, 0.48 + (pa.z + pb.z) * 0.18)
        );
        ctx.strokeStyle =
          pa.z + pb.z > 0.3
            ? `rgba(${palette.frontRgb}, ${depthAlpha.toFixed(2)})`
            : `rgba(${palette.backRgb}, ${(depthAlpha * 0.78).toFixed(2)})`;
        ctx.lineWidth = Math.max(1, (w / 320) * 1.2);
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      for (const p of pts) {
        const radius = Math.max(1.8, (p.z + 1.55) * 1.45 * (w / 320));
        ctx.fillStyle = p.z > 0.15 ? palette.nodeFront : palette.nodeBack;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      const center = project(0, 0, 0, ax, ay, w, h);
      ctx.fillStyle = palette.core;
      ctx.beginPath();
      ctx.arc(center.sx, center.sy, Math.max(3, (w / 320) * 3.8), 0, Math.PI * 2);
      ctx.fill();
    };

    const tick = () => {
      if (inView && !reducedMotion) {
        smoothPX += (pointerX - smoothPX) * 0.08;
        smoothPY += (pointerY - smoothPY) * 0.08;
        scrollBoost *= 0.92;
        ry += 0.0065 + scrollBoost;
        rx = 0.4 + Math.sin(ry * 0.65) * 0.14;
        drawFrame();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const current = window.scrollY;
      const delta = Math.abs(current - lastScrollY);
      lastScrollY = current;
      scrollBoost = Math.min(0.055, scrollBoost + delta * 0.00022);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (reducedMotion) {
        smoothPX = pointerX;
        smoothPY = pointerY;
        drawFrame();
      }
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !inView) {
          inView = true;
          if (!reducedMotion) rafId = requestAnimationFrame(tick);
        } else if (!visible) {
          inView = false;
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );

    resize();
    drawFrame();
    if (!reducedMotion) rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive 3D holographic spatial core representing BARMO engineering"
      className={`h-full w-full touch-pan-y ${className}`}
    />
  );
}
