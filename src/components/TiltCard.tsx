"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  cursorTag?: string;
}

export function TiltCard({
  children,
  className = "",
  intensity = 7,
  cursorTag,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rx: (0.5 - py) * intensity,
      ry: (px - 0.5) * intensity,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const onPointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      ref={ref}
      data-cursor={cursorTag}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{
        transform: tilt.active
          ? `perspective(1100px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`
          : "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)",
        transition: tilt.active
          ? "transform 100ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "transform 440ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`relative will-change-transform motion-reduce:transform-none ${className}`}
    >
      {/* Dynamic glare layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300 motion-reduce:hidden"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(400px circle at ${tilt.gx}% ${tilt.gy}%, rgba(34, 211, 238, 0.16), rgba(255, 255, 255, 0.05) 38%, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}
