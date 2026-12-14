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
      className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-14 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-12 md:py-24"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.05]">
          {PROFILE.headline}
        </h1>

        <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
          {PROFILE.subheadline}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-400"
          >
            See my work
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center rounded-xl border border-zinc-800 bg-[#121215] px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:text-white"
          >
            Contact
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
        className="mx-auto w-full max-w-sm md:max-w-none"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-800 bg-[#121215]">
          <Image
            src="/assets/hero.jpg"
            alt="Portrait of Bhaskar, 17-year-old software and AI builder"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 380px"
            className="object-cover object-top"
          />
        </div>
      </motion.div>
    </section>
  );
}
