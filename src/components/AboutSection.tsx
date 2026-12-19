import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-18 sm:py-24"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 sm:px-6 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-sky-500/14 via-transparent to-indigo-500/14 opacity-75 blur-2xl"
            />
            <Tilt3DCard
              intensity={7}
              className="group aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0E17] shadow-[0_24px_70px_rgba(0,0,0,0.68),inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-colors duration-500 hover:border-sky-400/30"
            >
              <Image
                src="/assets/about.jpg"
                alt="Bhaskar Reddy, founder of BARMO, adjusting his dark blazer in a black-and-white portrait"
                fill
                loading="lazy"
                quality={85}
                sizes="(max-width: 768px) 340px, 360px"
                className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/45 via-transparent to-transparent"
              />
            </Tilt3DCard>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
              01 — About Bhaskar Reddy
            </p>
            <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              {PROFILE.aboutHeading}
            </h2>

            <div className="mt-5 space-y-2.5 text-base leading-relaxed text-slate-300">
              {PROFILE.aboutParagraphs.slice(0, 2).map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <p className="mt-5 border-l-2 border-sky-400/60 pl-4 text-sm font-medium text-slate-200">
              &ldquo;{PROFILE.philosophy}&rdquo;
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {PROFILE.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0E17]/85 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/30 motion-reduce:transform-none"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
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
            <p className="mt-7 text-xs font-medium uppercase tracking-wider text-slate-400">
              Core stack
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
              {PROFILE.technologies.slice(0, 10).map((tech) => (
                <li
                  key={tech}
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0E17]/85 px-3 py-1.5 text-xs font-medium text-slate-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/35 hover:bg-sky-500/[0.08] hover:text-white motion-reduce:transform-none"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 rounded-full bg-sky-400/75 transition-colors group-hover:bg-sky-300"
                  />
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
              >
                Full story &amp; capabilities
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-18 h-px max-w-5xl bg-gradient-to-r from-transparent via-sky-400/20 to-transparent sm:mt-24"
      />
    </section>
  );
}
