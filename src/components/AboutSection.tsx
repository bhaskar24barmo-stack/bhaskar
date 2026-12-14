"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-b border-white/[0.07] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 sm:px-6 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
        {/* Second Photo: Black-and-white portrait with hand */}
        <motion.div
          style={reduced ? undefined : { y: photoY }}
          initial={
            reduced
              ? false
              : { opacity: 0, clipPath: "inset(0% 0% 10% 0% round 16px)" }
          }
          whileInView={{
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 16px)",
          }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mx-auto w-full max-w-[340px] md:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]">
            <Image
              src="/assets/about.jpg"
              alt="Black and white portrait of Bhaskar in a blazer"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 88vw, 360px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/35 via-transparent to-transparent"
            />
          </div>
        </motion.div>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
              01 — About
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Built to learn by shipping.
            </h2>

            <div className="mt-5 space-y-2.5 text-base leading-relaxed text-zinc-400">
              {PROFILE.aboutLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {PROFILE.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/[0.08] bg-[#101012]/80 p-4 backdrop-blur-sm transition-colors hover:border-white/[0.16]"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-7 flex flex-wrap gap-2">
              {PROFILE.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/[0.08] bg-[#101012] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
