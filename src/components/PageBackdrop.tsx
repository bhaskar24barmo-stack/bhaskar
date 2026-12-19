"use client";

import { useEffect, useRef } from "react";

export function PageBackdrop() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      if (parallaxRef.current) {
        const y = Math.min(window.scrollY * 0.08, 120);
        parallaxRef.current.style.transform = `translate3d(0, -${y.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05060A]"
    >
      {/* Deep obsidian midnight gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0A0E19_0%,#06070B_48%,#040508_100%)]" />

      {/* Scroll-parallax architectural coordinate grid + subtle cyan/indigo nodes */}
      <div
        ref={parallaxRef}
        className="absolute -inset-y-24 inset-x-0 opacity-85 will-change-transform motion-reduce:transform-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(56, 189, 248, 0.24) 1px, transparent 1px), linear-gradient(to right, rgba(255, 255, 255, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.032) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 70% at 50% 24%, #000 18%, transparent 84%)",
          maskImage:
            "radial-gradient(ellipse 88% 70% at 50% 24%, #000 18%, transparent 84%)",
        }}
      />

      {/* Top cyan-cobalt studio aurora */}
      <div
        className="animate-wall-drift absolute -top-44 left-1/2 h-[640px] w-[min(96vw,1060px)] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(37, 99, 235, 0.14) 38%, rgba(15, 23, 42, 0.2) 66%, transparent 82%)",
        }}
      />

      {/* Mid-right electric indigo ambient glow */}
      <div
        className="animate-wall-drift-slow absolute -right-28 top-[34%] h-[560px] w-[560px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(129, 140, 248, 0.16) 0%, rgba(59, 130, 246, 0.09) 45%, transparent 76%)",
        }}
      />

      {/* Lower-left sky-cyan subtle balance */}
      <div
        className="animate-wall-drift-reverse absolute -bottom-32 -left-24 h-[520px] w-[520px] rounded-full blur-[135px]"
        style={{
          background:
            "radial-gradient(circle, rgba(14, 165, 233, 0.15) 0%, rgba(30, 41, 59, 0.16) 48%, transparent 78%)",
        }}
      />

      {/* Sweeping light beam */}
      <div className="animate-wall-beam absolute inset-y-0 left-[-25%] w-[50%] rotate-12 bg-gradient-to-r from-transparent via-sky-400/[0.045] to-transparent blur-2xl" />

      {/* Outer edge vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(3,4,7,0.78)_100%)]" />

      {/* Micro-grain texture */}
      <div
        className="absolute inset-0 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
