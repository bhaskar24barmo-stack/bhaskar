import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:py-24">
        <div>
          <p className="animate-hero-fade mb-4 inline-flex items-center gap-2.5 rounded-full border border-sky-400/20 bg-sky-400/[0.06] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-sky-300">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-sky-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span>{PROFILE.combinedRole}</span>
          </p>

          <h1 className="text-4xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden">
              <span className="animate-hero-line text-gradient-accent block pb-1">
                {PROFILE.name}
              </span>
            </span>
          </h1>

          <p className="animate-hero-fade mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="animate-hero-fade-delay mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-shine group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-sm font-medium text-white shadow-[0_8px_28px_rgba(37,99,235,0.38),inset_0_1px_0_0_rgba(255,255,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(56,189,248,0.42),inset_0_1px_0_0_rgba(255,255,255,0.35)] active:scale-[0.98] motion-reduce:transform-none"
            >
              See my work
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#0B0E17]/90 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white"
            >
              BARMO Services
            </Link>
          </div>
        </div>

        <div className="animate-hero-card relative mx-auto w-full max-w-[360px] md:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/18 via-blue-600/10 to-indigo-500/18 opacity-80 blur-2xl"
          />
          <Tilt3DCard
            intensity={8}
            className="group aspect-[4/4.8] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0E17] shadow-[0_28px_75px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(255,255,255,0.14)] transition-colors duration-500 hover:border-sky-400/35"
          >
            <Image
              src="/assets/hero.jpg"
              alt="Bhaskar Reddy, founder of BARMO — monochrome studio portrait"
              fill
              priority
              quality={85}
              sizes="(max-width: 768px) 360px, 380px"
              className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/55 via-transparent to-transparent"
            />
          </Tilt3DCard>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-sky-400/20 to-transparent"
      />
    </section>
  );
}
