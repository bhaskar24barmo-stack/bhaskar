"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const Scene3DInner = dynamic(() => import("@/components/Scene3DInner"), {
  ssr: false,
  loading: () => <Scene3DFallback />,
});

function Scene3DFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_75%_55%_at_65%_22%,rgba(34,211,238,0.12),transparent_65%),radial-gradient(ellipse_60%_50%_at_25%_75%,rgba(255,255,255,0.03),transparent_65%)]"
    />
  );
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function Scene3D({ subtle = false }: { subtle?: boolean }) {
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    // Delay slightly so first paint & LCP text/portrait render immediately
    const id = window.setTimeout(() => setMount3D(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090B]"
    >
      <Scene3DFallback />
      {mount3D && (
        <div className="absolute inset-0">
          <WebGLErrorBoundary fallback={<Scene3DFallback />}>
            <Scene3DInner subtle={subtle} />
          </WebGLErrorBoundary>
        </div>
      )}
      {/* Subtle film-grain overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(5,5,7,0.75)_100%)]" />
    </div>
  );
}
