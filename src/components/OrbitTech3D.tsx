"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

const OrbitTechCanvas = dynamic(
  () => import("@/components/OrbitTech3DInner"),
  {
    ssr: false,
    loading: () => (
      <div className="h-56 w-full animate-pulse rounded-2xl border border-white/[0.08] bg-[#101218]/80" />
    ),
  }
);

export function OrbitTech3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const el = hostRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="space-y-4">
      <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0D14]/85 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:h-64">
        {shouldRender ? (
          <OrbitTechCanvas />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-slate-400">
            Interactive 3D Tech Orbit
          </div>
        )}
        <span className="pointer-events-none absolute bottom-2.5 left-3.5 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
          3D Orbiting Tech Stack
        </span>
      </div>

      {/* Accessible semantic tech list synchronized below for screen readers & quick tap scan */}
      <ul className="flex flex-wrap gap-2" aria-label="Core technologies">
        {PROFILE.technologies.slice(0, 10).map((tech) => (
          <li
            key={tech}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101218]/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
            />
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}
