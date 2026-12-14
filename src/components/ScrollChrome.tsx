"use client";

import { useEffect, useRef, useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  User,
  Layers,
  FlaskConical,
  Mail,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "HOME", href: "#top", sectionId: "top", icon: Home },
  { label: "ABOUT", href: "#about", sectionId: "about", icon: User },
  { label: "PROJECTS", href: "#projects", sectionId: "projects", icon: Layers },
  { label: "LAB", href: "#lab", sectionId: "lab", icon: FlaskConical },
  { label: "CONTACT", href: "#contact", sectionId: "contact", icon: Mail },
];

export function ScrollChrome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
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
      setScrolled(window.scrollY > 28);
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
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.sectionId)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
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
      {/* Subtle desktop pointer studio light */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden md:block"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx, 50%) var(--my, 28%), rgba(77, 141, 255, 0.08), rgba(139, 92, 246, 0.04) 42%, transparent 72%)",
        }}
      />

      {/* Top scroll hairline progress */}
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#4D8DFF] to-[#8B5CF6] transition-transform duration-75"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Minimal transparent -> frosted header */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#292F3B] bg-[#08090D]/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8DFF]"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-[#292F3B] bg-[#11141B]">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#4D8DFF] to-[#8B5CF6]" />
            </span>
            <span className="font-display">BHASKAR</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-[#292F3B]/80 bg-[#11141B]/75 p-1 backdrop-blur-xl md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.sectionId;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-1.5 font-label text-[11px] font-semibold tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#F5F7FA]"
                      : "text-[#A8B0BD] hover:text-[#F5F7FA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#4D8DFF]/35 bg-[#151923]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full border border-[#4D8DFF]/40 bg-[#4D8DFF]/10 px-4 py-1.5 font-label text-xs font-semibold text-[#F5F7FA] transition hover:border-[#4D8DFF] hover:bg-[#4D8DFF] hover:text-[#08090D] sm:inline-flex"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#292F3B] bg-[#11141B] text-[#F5F7FA] transition hover:border-[#4D8DFF] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Bottom App Dock */}
      <nav
        aria-label="Mobile quick dock"
        className="fixed bottom-3 left-1/2 z-40 flex w-[min(94vw,400px)] -translate-x-1/2 items-center justify-between rounded-2xl border border-[#292F3B] bg-[#11141B]/90 px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.75)] backdrop-blur-2xl md:hidden"
        style={{ paddingBottom: "max(6px, env(safe-area-inset-bottom, 6px))" }}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeId === item.sectionId;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 font-label text-[10px] font-semibold tracking-wider transition ${
                active
                  ? "bg-[#4D8DFF]/15 text-[#4D8DFF]"
                  : "text-[#A8B0BD] hover:text-[#F5F7FA]"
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
            className="fixed inset-0 z-50 bg-[#08090D]/96 backdrop-blur-2xl md:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 pb-10 pt-6">
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold text-[#F5F7FA]">
                  BHASKAR
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#292F3B] bg-[#11141B] text-[#F5F7FA]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className="flex items-center justify-between border-b border-[#292F3B] py-4 font-display text-2xl font-bold tracking-tight text-[#F5F7FA] transition hover:text-[#4D8DFF]"
                  >
                    <span>{item.label}</span>
                    <span className="font-label text-xs text-[#A8B0BD]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 border-t border-[#292F3B] pt-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4D8DFF] px-5 py-3 font-label text-sm font-semibold text-[#08090D] transition hover:brightness-110"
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
