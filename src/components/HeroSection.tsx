import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-12 sm:px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14 md:py-28">
        <div>
          <p className="animate-hero-fade mb-4 text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            {PROFILE.name} · {PROFILE.role}
          </p>

          <h1 className="text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl lg:leading-[1.03]">
            <span className="block overflow-hidden">
              <span className="animate-hero-line block">
                {PROFILE.headlineTop}
              </span>
            </span>{" "}
            <span className="block overflow-hidden">
              <span className="animate-hero-line-delay block text-zinc-300">
                {PROFILE.headlineBottom}
              </span>
            </span>
          </h1>

          <p className="animate-hero-fade mt-6 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PROFILE.intro}
          </p>

          <div className="animate-hero-fade mt-8">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(37,99,235,0.32),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:scale-[0.98] motion-reduce:transform-none"
            >
              See my work
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </a>
          </div>
        </div>

        <div className="animate-hero-fade mx-auto w-full max-w-[360px] md:max-w-none">
          <div className="group relative aspect-[4/4.8] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101012] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <Image
              src="/assets/hero.jpg"
              alt="Monochrome studio portrait of Bhaskar Reddy, Android and AI developer"
              fill
              priority
              quality={85}
              sizes="(max-width: 768px) 360px, 380px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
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
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />
    </section>
  );
}
