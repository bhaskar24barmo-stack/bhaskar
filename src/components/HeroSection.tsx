"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const ParticleField = dynamic(
  () => import("@/components/ParticleField").then((m) => m.ParticleField),
  { ssr: false }
);

const Interactive3DCore = dynamic(
  () => import("@/components/Interactive3DCore").then((m) => m.Interactive3DCore),
  {
    ssr: false,
    loading: () => (
      <div className="h-[280px] w-full animate-pulse rounded-3xl border border-white/10 bg-[#0A1120] sm:h-[320px]" />
    ),
  }
);

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/[0.08] bg-[#040507] pb-14 pt-24 sm:pb-16 sm:pt-28"
    >
      {/* Architectural grid + ambient rim light */}
      <div
        aria-hidden="true"
        className="bg-cinema-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-16 h-[380px] w-[380px] rounded-full bg-sky-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-8 h-[420px] w-[420px] rounded-full bg-indigo-500/14 blur-[140px]"
      />

      {/* Ambient 3D Particle Field */}
      <ParticleField />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:px-8">
        {/* Left Identity Column — crisp & minimal text */}
        <div>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/[0.07] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
            <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.16em] text-sky-300">
              {PROFILE.badge}
            </span>
          </motion.div>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-2.5 font-mono-label text-[11px] uppercase tracking-[0.14em] text-slate-400 sm:text-xs"
          >
            {PROFILE.title}
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="font-display text-[clamp(2.35rem,6vw,4.5rem)] font-bold leading-[1.01] tracking-[-0.035em] text-white"
          >
            Curious About{" "}
            <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              AI.
            </span>{" "}
            Driven to Build Big Things.
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {PROFILE.description}
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 px-5 py-3 text-xs font-semibold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.28)] transition hover:brightness-110 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#reel"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-white backdrop-blur-md transition hover:border-sky-400/45 hover:bg-sky-400/10 sm:py-3.5 sm:text-sm"
            >
              <Play className="h-3.5 w-3.5 fill-sky-400 text-sky-400" />
              Vision Reel
            </a>
          </motion.div>

          {/* Compact 3D Interactive Core directly reachable on mobile & desktop */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 lg:hidden"
          >
            <Interactive3DCore compact />
          </motion.div>
        </div>

        {/* Right Stage: Portrait + Desktop 3D Interactive Switcher */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[440px]"
        >
          <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0B0D14] shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
            <Image
              src="/assets/hero.jpg"
              alt="Monochrome studio portrait of Bhaskar, young tech entrepreneur and independent builder"
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 440px"
              className="object-cover object-top contrast-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040507] via-[#040507]/20 to-transparent"
            />

            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#080A10]/80 px-4 py-3 backdrop-blur-xl">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-sky-300">
                  {PROFILE.altHeadline}
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-white">
                  BARMO · WhisperFlow AI · ONLYUS
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono-label text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Building
              </span>
            </div>
          </div>

          {/* Desktop Interactive 3D Lab Card */}
          <div className="mt-5 hidden lg:block">
            <Interactive3DCore compact />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
