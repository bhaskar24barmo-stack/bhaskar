"use client";

import { useEffect, useRef } from "react";

interface SpatialCore3DProps {
  className?: string;
}

/**
 * Lightweight, zero-dependency 3D wireframe geodesic lattice canvas
 * with pointer-parallax rotation and reduced-motion/offscreen pausing.
 */
export function SpatialCore3D({ className = "" }: SpatialCore3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Generate vertices of an octahedron + outer orbital ring
    const rawVertices: [number, number, number][] = [
      [0, 1.18, 0],
      [0, -1.18, 0],
      [1.05, 0, 0],
      [-1.05, 0, 0],
      [0, 0, 1.05],
      [0, 0, -1.05],
      [0.68, 0.68, 0.68],
      [-0.68, 0.68, 0.68],
      [0.68, -0.68, 0.68],
      [-0.68, -0.68, 0.68],
      [0.68, 0.68, -0.68],
      [-0.68, 0.68, -0.68],
      [0.68, -0.68, -0.68],
      [-0.68, -0.68, -0.68],
    ];

    const edges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
      [6, 7], [7, 9], [9, 8], [8, 6],
      [10, 11], [11, 13], [13, 12], [12, 10],
      [6, 10], [7, 11], [8, 12], [9, 13],
      [0, 6], [0, 7], [0, 10], [0, 11],
      [1, 8], [1, 9], [1, 12], [1, 13],
    ];

    let rx = 0.45;
    let ry = 0.35;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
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
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = Math.min(w, h) * 0.28;
      const depth = 3.6 / (3.6 - z2);
      return {
        sx: w / 2 + x1 * scale * depth,
        sy: h / 2 - y2 * scale * depth,
        z: z2,
      };
    };

    const drawFrame = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const ax = rx + targetOffsetY * 0.35;
      const ay = ry + targetOffsetX * 0.45;

      // Subtle core halo
      const grad = ctx.createRadialGradient(
        w / 2,
        h / 2,
        4,
        w / 2,
        h / 2,
        Math.min(w, h) * 0.42
      );
      grad.addColorStop(0, "rgba(59, 130, 246, 0.22)");
      grad.addColorStop(0.55, "rgba(37, 99, 235, 0.08)");
      grad.addColorStop(1, "rgba(9, 9, 11, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const pts = rawVertices.map(([vx, vy, vz]) =>
        project(vx, vy, vz, ax, ay, w, h)
      );

      for (const [a, b] of edges) {
        const pa = pts[a];
        const pb = pts[b];
        const depthAlpha = Math.max(
          0.16,
          Math.min(0.85, 0.45 + (pa.z + pb.z) * 0.16)
        );
        ctx.strokeStyle = `rgba(96, 165, 250, ${depthAlpha.toFixed(2)})`;
        ctx.lineWidth = Math.max(1, (w / 320) * 1.15);
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
      }

      for (const p of pts) {
        const radius = Math.max(1.8, (p.z + 1.5) * 1.35 * (w / 320));
        ctx.fillStyle = p.z > 0 ? "#93C5FD" : "#3B82F6";
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (inView && !reducedMotion) {
        ry += 0.0055;
        rx = 0.42 + Math.sin(ry * 0.7) * 0.12;
        drawFrame();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetOffsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetOffsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (reducedMotion) drawFrame();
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
    canvas.addEventListener("pointermove", onPointerMove);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive 3D spatial geometry core representing BARMO engineering"
      className={`h-full w-full touch-pan-y ${className}`}
    />
  );
}
