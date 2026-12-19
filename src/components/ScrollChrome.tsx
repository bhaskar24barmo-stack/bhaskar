"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", href: "/", match: "/" },
  { label: "About", href: "/about", match: "/about" },
  { label: "BARMO", href: "/barmo", match: "/barmo" },
  { label: "Services", href: "/services", match: "/services" },
  { label: "Projects", href: "/projects", match: "/projects" },
  { label: "Experiments", href: "/experiments", match: "/experiments" },
  { label: "Insights", href: "/insights", match: "/insights" },
];

export function ScrollChrome() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isRouteActive = (match: string) => {
    if (match === "/") return pathname === "/";
    return pathname === match || pathname.startsWith(`${match}/`);
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.65)] motion-reduce:hidden"
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#09090B]/90 shadow-[0_8px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            : "bg-[#09090B]/55 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:max-w-6xl">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-[13px] font-semibold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-cyan-400"
            />
            <span>Bhaskar Reddy × BARMO</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.02] p-1 lg:flex"
          >
            {LINKS.map((link) => {
              const isActive = isRouteActive(link.match);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-white/[0.11] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]"
                      : "text-slate-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden min-h-[38px] items-center rounded-full bg-cyan-400 px-4 py-1.5 text-xs font-semibold text-[#09090B] transition hover:bg-cyan-300 lg:inline-flex"
            >
              Start a project
            </Link>

            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#101218] text-slate-200 transition hover:border-cyan-400/40 hover:text-white lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`h-px w-full bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
      </header>

      {/* Mobile Bottom-Sheet Full-Screen Navigation Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-end bg-black/75 backdrop-blur-md lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="rounded-t-3xl border-t border-white/[0.12] bg-[#0B0E17] px-5 pb-8 pt-5 shadow-[0_-24px_60px_rgba(0,0,0,0.85)]"
            >
              <div className="mx-auto mb-5 h-1 w-12 rounded-full bg-white/20" />
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                  Navigation
                </span>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#09090B] text-slate-200"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {LINKS.map((link) => {
                  const active = isRouteActive(link.match);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 text-sm font-medium transition ${
                        active
                          ? "border-cyan-400/40 bg-cyan-400/12 text-white"
                          : "border-white/[0.08] bg-[#09090B]/90 text-slate-200"
                      }`}
                    >
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="col-span-2 mt-1 flex min-h-[52px] items-center justify-between rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-[#09090B]"
                >
                  <span>Start a project / Request Quote</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky thumb-friendly Start a Project CTA */}
      {pathname !== "/contact" && (
        <div className="fixed bottom-4 right-4 z-40 lg:hidden">
          <Link
            href="/contact"
            className="btn-shine inline-flex min-h-[48px] items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-xs font-semibold text-[#09090B] shadow-[0_10px_30px_rgba(34,211,238,0.35)] transition active:scale-95"
          >
            <span>Start a project</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </>
  );
}
