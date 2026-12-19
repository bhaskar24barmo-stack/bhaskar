import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:py-28">
        <div>
          <p className="animate-hero-fade mb-4 inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-blue-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
            </span>
            <span>{PROFILE.combinedRole}</span>
          </p>

          <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            <span className="block overflow-hidden">
              <span className="animate-hero-line block">{PROFILE.name}</span>
            </span>
          </h1>

          <p className="animate-hero-fade mt-5 max-w-lg text-base leading-relaxed text-zinc-300 sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="animate-hero-fade-delay mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="btn-shine group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(37,99,235,0.34),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_12px_32px_rgba(37,99,235,0.45),inset_0_1px_0_0_rgba(255,255,255,0.3)] active:scale-[0.98] motion-reduce:transform-none"
            >
              See my work
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101012]/90 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              BARMO Services
            </Link>
          </div>
        </div>

        <div className="animate-hero-card relative mx-auto w-full max-w-[360px] md:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-500/15 via-transparent to-indigo-500/15 opacity-75 blur-2xl"
          />
          <div className="group relative aspect-[4/4.8] overflow-hidden rounded-2xl border border-white/[0.11] bg-[#101012] shadow-[0_24px_70px_rgba(0,0,0,0.7),inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-colors duration-500 hover:border-white/[0.2]">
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
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/50 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />
    </section>
  );
}
