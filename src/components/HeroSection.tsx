import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden lg:flex lg:min-h-[calc(100svh-4rem)] lg:flex-col lg:justify-between"
    >
      <div className="mx-auto grid w-full max-w-5xl items-center gap-7 px-4 pb-10 pt-5 sm:gap-10 sm:px-6 sm:pb-14 sm:pt-8 md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:my-auto lg:py-10 xl:max-w-6xl xl:gap-16 xl:px-8">
        <div>
          <p className="animate-hero-fade mb-3.5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/[0.07] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-sky-300 sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.16em]">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-sky-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span>{PROFILE.combinedRole}</span>
          </p>

          <h1 className="text-[2.35rem] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl lg:text-[3.65rem] xl:text-6xl">
            <span className="block overflow-hidden">
              <span className="animate-hero-line text-gradient-accent block pb-1">
                {PROFILE.name}
              </span>
            </span>
          </h1>

          <p className="animate-hero-fade mt-3.5 max-w-lg text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="animate-hero-fade-delay mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
            <a
              href="#projects"
              className="btn-shine group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_28px_rgba(37,99,235,0.38),inset_0_1px_0_0_rgba(255,255,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(56,189,248,0.42),inset_0_1px_0_0_rgba(255,255,255,0.35)] active:scale-[0.98] motion-reduce:transform-none sm:px-5 sm:py-3"
            >
              See my work
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </a>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/[0.12] bg-[#0B0E17]/90 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white sm:py-3"
            >
              BARMO Services
            </Link>
          </div>
        </div>

        <div className="animate-hero-card relative mx-auto w-full max-w-[270px] sm:max-w-[330px] md:max-w-[360px] lg:max-w-[380px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-sky-500/20 via-blue-600/10 to-indigo-500/20 opacity-85 blur-2xl"
          />

          {/* Orbiting conic rim-light frame */}
          <Tilt3DCard
            intensity={8}
            className="relative overflow-hidden rounded-2xl p-[1px] shadow-[0_28px_75px_rgba(0,0,0,0.75)]"
          >
            <div
              aria-hidden="true"
              className="animate-orbit-spin pointer-events-none absolute -inset-[50%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(56,189,248,0.65)_60deg,rgba(129,140,248,0.4)_120deg,transparent_180deg,rgba(56,189,248,0.35)_260deg,transparent_360deg)] motion-reduce:animate-none"
            />
            <div className="group relative aspect-[4/4.3] w-full overflow-hidden rounded-[15px] bg-[#0B0E17] md:aspect-[4/4.7] lg:max-h-[min(60svh,440px)]">
              <Image
                src="/assets/hero.jpg"
                alt="Bhaskar Reddy, founder of BARMO — monochrome studio portrait"
                fill
                priority
                quality={85}
                sizes="(max-width: 640px) 270px, (max-width: 1024px) 340px, 380px"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[15px] ring-1 ring-inset ring-white/[0.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/75 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#05060A]/75 px-3 py-1.5 backdrop-blur-md">
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-200">
                  Founder · BARMO
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  AI &amp; Apps
                </span>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>

      {/* Desktop & laptop scroll cue */}
      <div className="mx-auto hidden w-full max-w-5xl flex-col items-center pb-5 lg:flex xl:max-w-6xl">
        <a
          href="#about"
          aria-label="Scroll to About Bhaskar Reddy"
          className="group flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-sky-300"
        >
          <span>Scroll</span>
          <span
            aria-hidden="true"
            className="relative h-7 w-[1.5px] overflow-hidden rounded-full bg-white/[0.12]"
          >
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-3 rounded-full bg-sky-400" />
          </span>
        </a>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-sky-400/25 to-transparent xl:max-w-6xl"
      />
    </section>
  );
}
