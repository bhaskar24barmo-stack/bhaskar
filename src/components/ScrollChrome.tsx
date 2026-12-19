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
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-90"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-blue-500"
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

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="hidden rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition hover:bg-blue-500 sm:inline-flex"
            >
              Start a project
            </Link>

            <button
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#101012] text-zinc-300 transition hover:text-white lg:hidden"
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
            className="animate-menu-in border-t border-white/[0.08] bg-[#09090B]/95 px-5 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 py-4">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-white/[0.04] hover:text-white ${
                    isRouteActive(link.match)
                      ? "bg-white/[0.06] text-white"
                      : "text-zinc-300"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-blue-600 px-3.5 py-2.5 text-center text-sm font-medium text-white transition hover:bg-blue-500"
              >
                Start a project
              </Link>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
