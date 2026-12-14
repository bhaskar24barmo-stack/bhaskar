import Image from "next/image";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const PERSONAL_TRAITS = [
  "Self-learning builder",
  "Obsessed with AI & software",
  "Turns ideas into real prototypes",
  "Long-term company vision",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/[0.08] bg-[#040507] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        {/* Left Visual Column */}
        <Reveal>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#0B0E15]">
              <Image
                src="/assets/about.jpg"
                alt="Studio portrait of Bhaskar in a dark blazer, young tech entrepreneur behind BARMO"
                fill
                sizes="(max-width: 1024px) 92vw, 460px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040507]/85 via-transparent to-transparent"
              />
            </div>

            {/* Floating identity card */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#0B0F18]/90 p-5 backdrop-blur-xl sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-xs">
              <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-sky-300">
                Core Identity
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                &ldquo;{PROFILE.identityLine}&rdquo;
              </p>
            </div>
          </div>
        </Reveal>

        {/* Right Narrative Column */}
        <Reveal delay={0.1}>
          <div>
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-indigo-300">
              02 // About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Curiosity Builds Everything.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]">
              <p>
                I&apos;m <strong className="font-semibold text-white">Bhaskar</strong>, a
                17-year-old student, young tech entrepreneur, and independent
                builder learning through direct experimentation. Instead of
                talking endlessly about concepts, I prefer opening an editor
                and shipping real products.
              </p>
              <p>
                Under my creative technology brand{" "}
                <strong className="font-medium text-white">BARMO</strong>, I
                explore where{" "}
                <strong className="font-medium text-white">
                  Artificial Intelligence
                </strong>
                , software engineering, and thoughtful design intersect. Most of
                my work starts as a question—building{" "}
                <strong className="font-medium text-white">
                  Flowba (WhisperFlow AI)
                </strong>{" "}
                for voice-first Android interactions,{" "}
                <strong className="font-medium text-white">ONLYUS</strong> for
                couples, and{" "}
                <strong className="font-medium text-white">Looplab</strong> for
                interactive 3D web motion.
              </p>
              <p>
                I&apos;m still early in my journey, learning every day, and my
                long-term ambition is clear: to create large-scale products and
                build my own technology company.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PERSONAL_TRAITS.map((trait) => (
                <div
                  key={trait}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-sm text-slate-200"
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
