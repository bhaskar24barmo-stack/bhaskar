"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const pathname = usePathname();
  const isHomeReel = pathname === "/";
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "project">("default");
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setMode("project");
      } else if (target.closest("a, button, summary, [role='button']")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || isHomeReel) return null;

  const size = mode === "project" ? 72 : mode === "link" ? 44 : 26;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: ringX,
        y: ringY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className={`pointer-events-none fixed left-0 top-0 z-[70] hidden items-center justify-center rounded-full mix-blend-difference lg:flex ${
        mode === "project"
          ? "border border-cyan-300 bg-white text-[#09090B]"
          : mode === "link"
            ? "border border-cyan-300/80 bg-white/15"
            : "border border-white/50 bg-transparent"
      }`}
    >
      {mode === "project" && (
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#09090B]">
          View
        </span>
      )}
    </motion.div>
  );
}
