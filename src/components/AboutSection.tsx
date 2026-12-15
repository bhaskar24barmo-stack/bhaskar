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
      className="relative overflow-hidden py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 sm:px-6 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
        {/* Monochrome portrait with hand */}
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
          <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101012] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <Image
              src="/assets/about.jpg"
              alt="Black and white portrait of Bhaskar Reddy in a blazer"
              fill
              loading="lazy"
              sizes="(max-width: 768px) 88vw, 360px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/40 via-transparent to-transparent"
            />
          </div>
        </motion.div>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
              01 — About Bhaskar Reddy
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              {PROFILE.aboutHeading}
            </h2>

            <div className="mt-5 space-y-2.5 text-base leading-relaxed text-zinc-400">
              {PROFILE.aboutParagraphs.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <p className="mt-5 border-l-2 border-blue-500/60 pl-4 text-sm font-medium text-zinc-200">
              &ldquo;{PROFILE.philosophy}&rdquo;
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {PROFILE.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-white/[0.08] bg-[#101012]/80 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition-colors hover:border-white/[0.18]"
                >
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-7 text-xs font-medium uppercase tracking-wider text-zinc-500">
              Technologies explored in projects
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {PROFILE.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-[#101012]/85 px-3 py-1.5 text-xs font-medium text-zinc-300 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                Read full About Bhaskar Reddy
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-20 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:mt-28"
      />
    </section>
  );
}
