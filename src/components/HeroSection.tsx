"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Play, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ParticleField = dynamic(
  () => import("@/components/ParticleField").then((m) => m.ParticleField),
  { ssr: false }
);

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/[0.08] bg-[#040507] pb-16 pt-28 sm:pt-32"
    >
      {/* Architectural grid + ambient rim light */}
      <div
        aria-hidden="true"
        className="bg-cinema-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-16 h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-[460px] w-[460px] rounded-full bg-indigo-500/12 blur-[140px]"
      />

      {/* Three.js 3D Neural Helix Background */}
      <ParticleField />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:px-8">
        {/* Left Identity Column */}
        <div>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-sky-400/25 bg-sky-400/[0.07] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
            <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.16em] text-sky-300">
              {PROFILE.badge}
            </span>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mb-3 font-mono-label text-xs uppercase tracking-[0.14em] text-slate-400 sm:text-[13px]"
          >
            {PROFILE.title}
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="font-display text-[clamp(2.5rem,5.4vw,4.65rem)] font-bold leading-[1.01] tracking-[-0.035em] text-white"
          >
            Curious About{" "}
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              AI.
            </span>{" "}
            Driven to Build Big Things.
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-4 inline-flex items-center gap-2 font-display text-base font-medium text-slate-200 sm:text-lg"
          >
            <Sparkles className="h-4 w-4 text-sky-400" />
            {PROFILE.altHeadline}
          </motion.p>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-[17px]"
          >
            {PROFILE.description}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_32px_rgba(56,189,248,0.28)] transition hover:brightness-110"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#reel"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-sky-400/45 hover:bg-sky-400/10"
            >
              <Play className="h-3.5 w-3.5 fill-sky-400 text-sky-400" />
              Watch Vision Reel
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/10 px-5 py-3.5 text-sm font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              Contact
            </a>
          </motion.div>

          {/* Compact honest focus strip */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42 }}
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/[0.08] pt-6"
          >
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-wider text-slate-500">
                Current Focus
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                Voice AI &amp; Android
              </p>
            </div>
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-wider text-slate-500">
                Active Build
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                WhisperFlow AI
              </p>
            </div>
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-wider text-slate-500">
                Ambition
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                Tech Company
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait + Stage Column */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[440px]"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0B0D14] shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
            <Image
              src="/assets/hero.jpg"
              alt="Monochrome studio portrait of Bhaskar, young tech entrepreneur and independent builder"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 440px"
              className="object-cover object-top contrast-105"
            />

            {/* Rim-light gradient blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040507] via-[#040507]/25 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
            />

            {/* Bottom glass overlay card */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/12 bg-[#080A10]/80 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-sky-300">
                    Independent Builder
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold text-white">
                    Bhaskar · Age 17
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono-label text-[11px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Building
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                &ldquo;Prefer building real things instead of only talking about
                ideas.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
