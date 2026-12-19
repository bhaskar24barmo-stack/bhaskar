"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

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
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      setScrolled(window.scrollY > 20);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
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
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-400 shadow-[0_0_12px_rgba(56,189,248,0.55)] transition-transform duration-75 motion-reduce:hidden"
        style={{ transform: "scaleX(0)" }}
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#09090B]/90 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl"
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
              className="h-1.5 w-1.5 rounded-full bg-sky-400"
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
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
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
              className="inline-flex min-h-[34px] items-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-3 py-1 text-[11px] font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.22)] transition hover:brightness-110 sm:px-3.5 sm:py-1.5 sm:text-xs"
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Start a project</span>
            </Link>

            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0B0E17] text-slate-300 transition hover:text-white lg:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`h-px w-full bg-gradient-to-r from-transparent via-white/[0.1] to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        {open && (
          <nav
            aria-label="Mobile"
            className="animate-menu-in border-t border-white/[0.08] bg-[#05060A]/95 px-4 backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 py-4">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                    isRouteActive(link.match)
                      ? "border-sky-400/35 bg-sky-400/10 text-white"
                      : "border-white/[0.07] bg-[#0B0E17]/90 text-slate-300 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="col-span-2 mt-1 flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-sm font-medium text-white shadow-[0_6px_20px_rgba(37,99,235,0.3)]"
              >
                Start a project / Request Quote
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
