"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07]"
    >
      {/* Clean architectural grid + multi-tone ambient color pattern */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-80 w-80 rounded-full bg-violet-500/16 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-14 sm:px-6 md:grid-cols-[1.18fr_0.82fr] md:gap-14 md:py-24">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span>17 · Student &amp; Independent Builder</span>
          </div>

          <h1 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.03]">
            {PROFILE.headlineLead}{" "}
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              {PROFILE.headlineAccent}
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-5 py-3 text-sm font-medium text-white shadow-[0_8px_24px_rgba(59,130,246,0.28)] transition hover:brightness-110"
            >
              See my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-xl border border-white/[0.12] bg-[#111115]/90 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-blue-400/40 hover:text-white"
            >
              Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          className="mx-auto w-full max-w-[340px] md:max-w-none"
        >
          <div className="relative rounded-2xl bg-gradient-to-br from-blue-500/35 via-white/10 to-violet-500/35 p-[1px] shadow-[0_20px_70px_rgba(0,0,0,0.6)]">
            <div className="relative aspect-[4/4.8] overflow-hidden rounded-2xl bg-[#0E0F13] p-2">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#0A0A0B]">
                <Image
                  src="/assets/hero.jpg"
                  alt="Portrait of Bhaskar, 17-year-old software and AI builder"
                  fill
                  priority
                  sizes="(max-width: 768px) 88vw, 360px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
