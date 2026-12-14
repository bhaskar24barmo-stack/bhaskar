"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, Pause, Play, RotateCcw, X, Film } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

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
      className="relative overflow-hidden border-b border-[#292F3B] bg-[#11141B] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[min(94vw,1050px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#4D8DFF]/16 via-[#4D8DFF]/8 to-[#8B5CF6]/16 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8DFF]">
                Vision Reel
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
                Built With Intent.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#292F3B] bg-[#151923] px-3.5 py-2 font-label text-xs font-semibold text-[#F5F7FA] transition hover:border-[#4D8DFF]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#4D8DFF]" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#4D8DFF]" />
                    Play
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={replay}
                aria-label="Replay vision reel"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#292F3B] bg-[#151923] px-3 py-2 font-label text-xs font-semibold text-[#A8B0BD] transition hover:border-[#4D8DFF] hover:text-[#F5F7FA]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Replay</span>
              </button>
              <button
                type="button"
                onClick={() => setTheaterOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#4D8DFF]/40 bg-[#4D8DFF]/15 px-3.5 py-2 font-label text-xs font-semibold text-[#F5F7FA] transition hover:bg-[#4D8DFF] hover:text-[#08090D]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Theater
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="group relative overflow-hidden rounded-[26px] border border-[#292F3B] bg-[#08090D] shadow-[0_30px_120px_rgba(0,0,0,0.8)]">
            <div className="pointer-events-none absolute left-4 right-4 top-4 z-20 flex items-center justify-between text-[10px] text-[#F5F7FA]/85 sm:left-6 sm:right-6 sm:top-5 sm:text-[11px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#292F3B] bg-[#08090D]/75 px-3 py-1 font-label font-semibold uppercase tracking-[0.16em] backdrop-blur-md">
                <Film className="h-3 w-3 text-[#4D8DFF]" />
                BHASKAR // REEL
              </span>
              <span className="hidden rounded-full border border-[#292F3B] bg-[#08090D]/75 px-3 py-1 font-label font-semibold uppercase tracking-[0.16em] backdrop-blur-md sm:inline-block">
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
              className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-black sm:aspect-[16/8.4]"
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
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,9,13,0.8)_100%)]"
              />
              <div
                aria-hidden="true"
                className="film-grain pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#08090D] via-[#08090D]/65 to-transparent"
              />
            </div>

            <div className="relative z-20 -mt-14 px-5 pb-5 sm:-mt-24 sm:px-8 sm:pb-8 lg:px-10">
              <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
                <blockquote className="max-w-3xl font-display text-xl font-bold leading-[1.15] tracking-tight text-[#F5F7FA] sm:text-3xl lg:text-4xl">
                  &ldquo;{PROFILE.manifestoStatement}&rdquo;
                </blockquote>
                <div className="flex shrink-0 items-center gap-3 text-xs text-[#A8B0BD]">
                  <span className="h-px w-6 bg-[#4D8DFF]" />
                  <span className="font-label font-semibold uppercase tracking-[0.18em] text-[#4D8DFF]">
                    Bhaskar · 17
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Theater Modal */}
      <AnimatePresence>
        {theaterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTheaterOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090D]/95 p-4 backdrop-blur-2xl sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-[#292F3B] bg-[#08090D] shadow-[0_32px_120px_rgba(77,141,255,0.2)]"
            >
              <button
                type="button"
                aria-label="Close theater mode"
                onClick={() => setTheaterOpen(false)}
                className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292F3B] bg-[#11141B]/80 text-[#F5F7FA] backdrop-blur-md transition hover:border-[#4D8DFF]"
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

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#292F3B] px-6 py-4">
                <p className="font-display text-sm font-semibold text-[#F5F7FA] sm:text-base">
                  &ldquo;{PROFILE.manifestoStatement}&rdquo;
                </p>
                <span className="font-label text-xs font-semibold uppercase tracking-widest text-[#4D8DFF]">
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
