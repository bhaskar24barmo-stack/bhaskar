"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  strength?: number;
}

export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  className = "",
  ariaLabel,
  type = "button",
  disabled = false,
  strength = 0.24,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.3 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.3 });

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !window.matchMedia("(hover: hover) and (pointer: fine)").matches)
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(dx);
    y.set(dy);
  };

  const onMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseClass = `inline-flex min-h-[48px] items-center justify-center ${className}`;

  const content = href ? (
    external || href.startsWith("mailto:") || href.startsWith("https://") ? (
      <a
        href={href}
        target={href.startsWith("https://") ? "_blank" : undefined}
        rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
        aria-label={ariaLabel}
        className={baseClass}
      >
        {children}
      </a>
    ) : (
      <Link href={href} aria-label={ariaLabel} className={baseClass}>
        {children}
      </Link>
    )
  ) : (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClass}
    >
      {children}
    </button>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
}
