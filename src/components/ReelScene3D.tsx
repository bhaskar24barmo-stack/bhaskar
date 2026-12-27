"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";

const ReelScene3DInner = dynamic(() => import("@/components/ReelScene3DInner"), {
  ssr: false,
});

class ReelWebGLBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

export function ReelScene3D() {
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const id = window.setTimeout(() => setMount(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  if (!mount) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      <ReelWebGLBoundary>
        <ReelScene3DInner />
      </ReelWebGLBoundary>
    </div>
  );
}
