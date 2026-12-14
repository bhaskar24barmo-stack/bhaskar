"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, Pause, Play, RotateCcw, X, Film } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const EDITORIAL_FRAMES = [
  {
    src: "/assets/hero.jpg",
    alt: "Monochrome studio portrait of Bhaskar",
    caption: "01 / Focus",
    note: "Clarity over noise.",
  },
  {
    src: "/assets/about.jpg",
    alt: "Portrait of Bhaskar in a textured dark blazer",
    caption: "02 / Mindset",
    note: "Self-taught & relentless.",
  },
  {
    src: "/assets/seated.jpg",
    alt: "Bhaskar seated on concrete steps holding a smartphone",
    caption: "03 / Builder",
    note: "Always prototyping.",
  },
];

export function CinemaShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [theaterOpen, setTheaterOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (shouldReduceMotion) {
      vid.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          vid
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          vid.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(vid);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!theaterOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTheaterOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [theaterOpen]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const replay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = 0;
    vid
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  return (
    <section
      id="reel"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#06080D] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[min(94vw,1050px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-sky-500/18 via-blue-600/12 to-indigo-500/16 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                Vision Reel
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Built With Intent.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/40 hover:text-white"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-sky-400" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-sky-400" />
                    Play
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={replay}
                aria-label="Replay vision reel"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/40 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5 text-slate-400" />
                <span className="hidden sm:inline">Replay</span>
              </button>
              <button
                type="button"
                onClick={() => setTheaterOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-3.5 py-2 text-xs font-semibold text-sky-200 transition hover:bg-sky-400/20"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Theater
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="group relative overflow-hidden rounded-[26px] border border-white/12 bg-[#040507] shadow-[0_30px_120px_rgba(0,0,0,0.85)]">
            <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 flex items-center justify-between text-[10px] text-slate-300/85 sm:left-6 sm:right-6 sm:top-5 sm:text-[11px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/55 px-3 py-1 font-mono-label uppercase tracking-[0.16em] backdrop-blur-md">
                <Film className="h-3 w-3 text-sky-400" />
                BHASKAR // REEL
              </span>
              <span className="hidden rounded-full border border-white/12 bg-black/55 px-3 py-1 font-mono-label uppercase tracking-[0.16em] backdrop-blur-md sm:inline-block">
                AI · SOFTWARE · PRODUCT
              </span>
            </div>

            <div
              onClick={togglePlay}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  togglePlay();
                }
              }}
              aria-label="Toggle vision reel playback"
              className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-black sm:aspect-[16/8.6]"
            >
              <video
                ref={videoRef}
                src="/assets/clip.mp4"
                poster="/assets/clip-poster.jpg"
                autoPlay={!shouldReduceMotion}
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.015]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(4,5,7,0.78)_100%)]"
              />
              <div
                aria-hidden="true"
                className="film-grain pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#040507] via-[#040507]/65 to-transparent"
              />
            </div>

            <div className="relative z-20 -mt-14 px-5 pb-5 sm:-mt-24 sm:px-8 sm:pb-8 lg:px-10">
              <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
                <blockquote className="max-w-3xl font-display text-xl font-bold leading-[1.15] tracking-tight text-white sm:text-3xl lg:text-4xl">
                  &ldquo;{PROFILE.manifestoStatement}&rdquo;
                </blockquote>
                <div className="flex shrink-0 items-center gap-3 text-xs text-slate-300">
                  <span className="h-px w-6 bg-sky-400/60" />
                  <span className="font-mono-label uppercase tracking-[0.18em] text-sky-300">
                    Bhaskar · 17
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile: horizontal swipe carousel | Desktop: 3-column grid */}
        <div className="mt-5 flex items-center justify-between sm:hidden">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Frames
          </span>
          <span className="font-mono-label text-[10px] text-sky-300">
            Swipe →
          </span>
        </div>

        <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-6 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0">
          {EDITORIAL_FRAMES.map((frame, i) => (
            <Reveal
              key={frame.src}
              delay={0.04 * (i + 1)}
              className="w-[74vw] shrink-0 snap-center sm:w-auto"
            >
              <figure className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0E15]">
                <div className="relative aspect-[4/4.3] overflow-hidden">
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    sizes="(max-width: 640px) 75vw, 33vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080D] via-transparent to-transparent"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.15em] text-sky-300">
                    {frame.caption}
                  </span>
                  <span className="text-xs text-slate-400">{frame.note}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Theater Modal */}
      <AnimatePresence>
        {theaterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTheaterOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-white/15 bg-[#040507] shadow-[0_32px_120px_rgba(56,189,248,0.2)]"
            >
              <button
                type="button"
                aria-label="Close theater mode"
                onClick={() => setTheaterOpen(false)}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md transition hover:border-sky-400/50 hover:text-sky-300"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-video w-full bg-black">
                <video
                  ref={modalVideoRef}
                  src="/assets/clip.mp4"
                  poster="/assets/clip-poster.jpg"
                  autoPlay
                  controls
                  loop
                  playsInline
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-6 py-4">
                <p className="font-display text-sm font-semibold text-white sm:text-base">
                  &ldquo;{PROFILE.manifestoStatement}&rdquo;
                </p>
                <span className="font-mono-label text-xs uppercase tracking-widest text-sky-300">
                  ESC to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
