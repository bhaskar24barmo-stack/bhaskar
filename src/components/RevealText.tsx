"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealTextProps {
  text: string;
  mode?: "mask" | "scrub";
  className?: string;
  as?: "h1" | "h2" | "p" | "span";
  delay?: number;
}

export function RevealText({
  text,
  mode = "mask",
  className = "",
  as = "p",
  delay = 0,
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode !== "scrub") return;
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const words = container.querySelectorAll<HTMLElement>("[data-scrub-word]");
    if (!words.length) return;

    if (reduced) {
      words.forEach((w) => {
        w.style.opacity = "1";
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            end: "bottom 42%",
            scrub: 0.7,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, [mode, text]);

  if (mode === "scrub") {
    const words = text.split(" ");
    return (
      <div ref={containerRef} className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            data-scrub-word
            className="inline-block opacity-25 transition-colors"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </div>
    );
  }

  const Tag = as;

  return (
    <span className="block overflow-hidden">
      <motion.span
        initial={{ y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="block"
      >
        <Tag className={className}>{text}</Tag>
      </motion.span>
    </span>
  );
}
