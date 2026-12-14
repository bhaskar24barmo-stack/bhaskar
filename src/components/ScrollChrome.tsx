"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  Film,
  Layers,
  FlaskConical,
  Mail,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Reel", href: "#reel" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Lab", href: "#experiments" },
  { label: "Vision", href: "#vision" },
  { label: "Contact", href: "#contact" },
];

const MOBILE_DOCK_ITEMS = [
  { label: "Home", href: "#top", icon: Home },
  { label: "Reel", href: "#reel", icon: Film },
  { label: "Projects", href: "#projects", icon: Layers },
  { label: "Lab", href: "#experiments", icon: FlaskConical },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function ScrollChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("#top");
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      ticking = false;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 24);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...NAV_ITEMS.map((item) => item.href.slice(1))];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    const onPointerMove = (e: PointerEvent) => {
      if (glowRef.current) {
        glowRef.current.style.setProperty("--mx", `${e.clientX}px`);
        glowRef.current.style.setProperty("--my", `${e.clientY}px`);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Subtle desktop pointer ambient glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden md:block"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 28%), rgba(56, 189, 248, 0.08), rgba(129, 140, 248, 0.03) 40%, transparent 72%)",
        }}
      />

      {/* Top scroll progress indicator */}
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 transition-transform duration-75"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Sticky header */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#040507]/85 backdrop-blur-xl"
            : "border-b border-transparent bg-[#040507]/45 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04]">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]" />
            </span>
            <span className="font-display">Bhaskar</span>
            <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono-label text-[10px] font-medium uppercase tracking-wider text-sky-300">
              17 · AI
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-1.5 text-xs font-semibold text-sky-200 transition hover:border-sky-400/60 hover:bg-sky-400/20 sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-white/25 hover:text-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom App Dock */}
      <nav
        aria-label="Mobile quick dock"
        className="fixed bottom-3 left-1/2 z-40 flex w-[min(94vw,400px)] -translate-x-1/2 items-center justify-between rounded-2xl border border-white/14 bg-[#090D16]/88 px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-2xl lg:hidden"
        style={{ paddingBottom: "max(6px, env(safe-area-inset-bottom, 6px))" }}
      >
        {MOBILE_DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition ${
                active
                  ? "bg-sky-400/15 text-sky-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#040507]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold text-white">
                  Bhaskar
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="flex items-center justify-between border-b border-white/[0.07] py-3 font-display text-2xl font-semibold text-slate-200 transition hover:text-sky-300"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-label text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                >
                  {PROFILE.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
