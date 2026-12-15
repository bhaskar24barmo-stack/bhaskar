"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 pb-20 pt-14 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:py-28">
        <div>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-blue-400"
          >
            {PROFILE.name} · {PROFILE.role}
          </motion.p>

          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl sm:leading-[1.03]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, ease: EASE }}
              >
                {PROFILE.headlineTop}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block text-zinc-400"
                initial={reduced ? false : { y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              >
                {PROFILE.headlineBottom}
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
            className="mt-6 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#projects"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(59,130,246,0.28),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-colors hover:bg-blue-400"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.a>

            <motion.div
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center rounded-xl border border-white/[0.1] bg-[#101012]/90 px-5 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors hover:border-white/25 hover:text-white"
              >
                About Me
              </Link>
            </motion.div>

            <motion.a
              href="#contact"
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center rounded-xl border border-white/[0.08] px-4 py-3 text-sm font-medium text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
            >
              Contact
            </motion.a>
          </motion.div>
        </div>

        {/* Main Landing Page Portrait */}
        <motion.div
          style={reduced ? undefined : { y: imageY }}
          initial={
            reduced
              ? false
              : { opacity: 0, clipPath: "inset(8% 0% 0% 0% round 16px)" }
          }
          animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 16px)" }}
          transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
          className="mx-auto w-full max-w-[360px] md:max-w-none"
        >
          <div className="group relative aspect-[4/4.8] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101012] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <Image
              src="/assets/hero.jpg"
              alt="Monochrome portrait of Bhaskar Reddy, AI Builder and App Developer"
              fill
              priority
              sizes="(max-width: 768px) 88vw, 380px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/45 via-transparent to-transparent"
            />
          </div>
        </motion.div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />
    </section>
  );
}
