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
      className="relative overflow-hidden border-b border-white/[0.06]"
    >
      {/* Subtle studio top light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 h-72 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(59,130,246,0.12),transparent)]"
      />

      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-14 sm:px-6 md:grid-cols-[1.18fr_0.82fr] md:gap-14 md:py-24">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#111114] px-3 py-1 text-xs font-medium text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            <span>17 · Student &amp; Independent Builder</span>
          </div>

          <h1 className="text-4xl font-bold tracking-[-0.035em] text-white sm:text-6xl sm:leading-[1.03]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-400"
            >
              See my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-xl border border-white/[0.1] bg-[#111114] px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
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
          <div className="card-surface relative aspect-[4/4.8] overflow-hidden rounded-2xl p-2">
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
        </motion.div>
      </div>
    </section>
  );
}
