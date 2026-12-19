"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/MagneticButton";
import { RevealText } from "@/components/RevealText";
import { TiltCard } from "@/components/TiltCard";

export function HeroSection() {
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 520], [0, 46]);
  const portraitScale = useTransform(scrollY, [0, 520], [1, 1.04]);

  return (
    <section
      id="top"
      className="relative overflow-hidden lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-between"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-8 px-4 pb-10 pt-6 sm:gap-10 sm:px-6 sm:pb-14 sm:pt-10 md:grid-cols-[1.18fr_0.82fr] md:gap-12 lg:my-auto lg:py-8 xl:max-w-6xl xl:gap-16 xl:px-8">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-cyan-300 sm:text-[11px]"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-cyan-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{PROFILE.combinedRole}</span>
          </motion.p>

          <RevealText
            as="h1"
            mode="mask"
            text={PROFILE.name}
            className="text-hero-gradient pb-1 text-[2.7rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4"
          >
            <MagneticButton
              href="#projects"
              className="btn-shine group w-full gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#09090B] shadow-[0_8px_30px_rgba(34,211,238,0.28)] transition hover:bg-cyan-300 sm:w-auto"
            >
              <span>See my work</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </MagneticButton>

            <MagneticButton
              href="/services"
              className="w-full rounded-xl border border-white/[0.12] bg-[#101218]/85 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-cyan-400/40 hover:text-white sm:w-auto"
            >
              BARMO Services
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[265px] sm:max-w-[330px] md:max-w-[360px] lg:max-w-[380px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_68%)] blur-2xl"
          />

          <TiltCard
            intensity={8}
            className="relative overflow-hidden rounded-2xl p-[1px] shadow-[0_28px_75px_rgba(0,0,0,0.75)]"
          >
            <div
              aria-hidden="true"
              className="animate-orbit-spin pointer-events-none absolute -inset-[50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(34,211,238,0.7)_60deg,rgba(255,255,255,0.22)_120deg,transparent_190deg,transparent_360deg)] motion-reduce:animate-none"
            />
            <div className="group relative aspect-[4/4.3] w-full overflow-hidden rounded-[15px] bg-[#0B0E17] md:aspect-[4/4.7] lg:max-h-[min(60svh,440px)]">
              <Image
                src="/assets/hero.jpg"
                alt="Bhaskar Reddy, founder of BARMO — monochrome studio portrait"
                fill
                priority
                quality={85}
                sizes="(max-width: 640px) 265px, (max-width: 1024px) 340px, 380px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[15px] ring-1 ring-inset ring-white/[0.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#09090B]/80 px-3 py-1.5 backdrop-blur-md">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-200">
                  Founder · BARMO
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-cyan-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  AI &amp; Apps
                </span>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Desktop scroll cue */}
      <div className="mx-auto hidden w-full max-w-5xl flex-col items-center pb-5 lg:flex xl:max-w-6xl">
        <a
          href="#about"
          aria-label="Scroll to About Bhaskar Reddy"
          className="flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-cyan-300"
        >
          <span>Scroll</span>
          <span
            aria-hidden="true"
            className="relative h-7 w-[1.5px] overflow-hidden rounded-full bg-white/[0.12]"
          >
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-3 rounded-full bg-cyan-400" />
          </span>
        </a>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent xl:max-w-6xl"
      />
    </section>
  );
}
