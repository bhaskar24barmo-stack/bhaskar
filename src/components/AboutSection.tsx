import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { RevealText } from "@/components/RevealText";
import { TiltCard } from "@/components/TiltCard";
import { OrbitTech3D } from "@/components/OrbitTech3D";

export function AboutSection() {
  const scrubbedStory = `${PROFILE.aboutParagraphs[0]} ${PROFILE.aboutParagraphs[1]}`;

  return (
    <section
      id="about"
      className="relative overflow-hidden py-14 sm:py-18 lg:py-24"
    >
      <div className="mx-auto grid max-w-5xl items-start gap-10 px-4 sm:px-6 md:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:px-8 xl:max-w-6xl">
        <div className="mx-auto w-full max-w-[265px] sm:max-w-[320px] md:sticky md:top-24 md:max-w-[350px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_70%)] blur-2xl"
          />
          <TiltCard
            intensity={7}
            className="group aspect-[4/4.6] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101218] shadow-[0_24px_70px_rgba(0,0,0,0.68)] transition-colors duration-500 hover:border-cyan-400/35 sm:aspect-[4/5]"
          >
            <Image
              src="/assets/about.jpg"
              alt="Bhaskar Reddy, founder of BARMO, adjusting his dark blazer in a black-and-white portrait"
              fill
              loading="lazy"
              quality={85}
              sizes="(max-width: 640px) 265px, (max-width: 1024px) 320px, 350px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/50 via-transparent to-transparent"
            />
          </TiltCard>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
            01 — About Bhaskar Reddy
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
            {PROFILE.aboutHeading}
          </h2>

          {/* Scrubbed scroll-illuminated narrative */}
          <RevealText
            mode="scrub"
            text={scrubbedStory}
            className="mt-5 text-base font-medium leading-relaxed text-white sm:text-xl sm:leading-relaxed"
          />

          <p className="mt-5 border-l-2 border-cyan-400/70 pl-4 text-xs font-medium text-slate-200 sm:text-sm">
            &ldquo;{PROFILE.philosophy}&rdquo;
          </p>

          <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3">
            {PROFILE.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl border border-white/[0.09] bg-[#101218]/85 p-3 backdrop-blur-sm transition-colors hover:border-cyan-400/35 sm:p-4"
              >
                <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 sm:text-[11px]">
                  {fact.label}
                </p>
                <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <OrbitTech3D />
          </div>

          <div className="mt-6">
            <Link
              href="/about"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Full story &amp; capabilities
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-14 h-px max-w-5xl bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent lg:mt-20 xl:max-w-6xl"
      />
    </section>
  );
}
