import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const PERSONAL_TRAITS = [
  "Self-taught builder",
  "AI & software obsessed",
  "Ship real prototypes",
  "Tech company vision",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/[0.08] bg-[#040507] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-3xl border border-white/10 bg-[#0B0E15]">
              <Image
                src="/assets/about.jpg"
                alt="Studio portrait of Bhaskar in a dark blazer, young tech entrepreneur behind BARMO"
                fill
                sizes="(max-width: 1024px) 92vw, 440px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040507]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-[#0B0F18]/85 p-4 backdrop-blur-xl">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-sky-300">
                  Core Identity
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  &ldquo;{PROFILE.identityLine}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-indigo-300">
              02 // About
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl">
              Curiosity Builds Everything.
            </h2>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                I&apos;m <strong className="font-semibold text-white">Bhaskar</strong>, a
                17-year-old student and independent builder learning by shipping
                real software.
              </p>
              <p>
                Under <strong className="font-medium text-white">BARMO</strong>,
                I explore AI, mobile, and expressive web craft—building{" "}
                <strong className="font-medium text-white">
                  Flowba (WhisperFlow AI)
                </strong>
                , <strong className="font-medium text-white">ONLYUS</strong>,
                and <strong className="font-medium text-white">Looplab</strong>{" "}
                toward my long-term goal of founding a technology company.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {PERSONAL_TRAITS.map((trait) => (
                <div
                  key={trait}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200 sm:text-sm"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{trait}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
