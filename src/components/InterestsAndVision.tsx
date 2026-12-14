import { Brain, Trophy, Palette, Rocket } from "lucide-react";
import { INTERESTS, PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const INTEREST_ICONS = {
  ai: Brain,
  football: Trophy,
  creativity: Palette,
  entrepreneurship: Rocket,
} as const;

export function InterestsAndVision() {
  return (
    <>
      {/* 07 // Interests */}
      <section
        id="interests"
        className="relative border-b border-white/[0.08] bg-[#07090F] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
              07 // Beyond the Code
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Interests That Shape How I Think.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INTERESTS.map((item, idx) => {
              const Icon =
                INTEREST_ICONS[item.id as keyof typeof INTEREST_ICONS] ?? Brain;
              return (
                <Reveal key={item.id} delay={idx * 0.07}>
                  <div className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0C1018] p-6 transition hover:border-sky-400/35">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-5 font-mono-label text-[11px] uppercase tracking-wider text-slate-400">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 08 // Future Vision */}
      <section
        id="vision"
        className="relative overflow-hidden border-b border-white/[0.08] bg-[#040507] py-24 sm:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[740px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-sky-500/12 via-blue-500/10 to-indigo-500/14 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono-label text-xs uppercase tracking-[0.24em] text-sky-300">
              08 // Future Vision
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building Toward My Own Technology Company.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I want to spend the coming years mastering AI systems, shipping
              ambitious software, and learning what it takes to build products
              that genuinely improve how people interact with technology.
            </p>

            <div className="mt-10 inline-block rounded-3xl border border-white/12 bg-white/[0.03] px-7 py-5 backdrop-blur-xl sm:px-10 sm:py-6">
              <p className="font-display text-xl font-bold tracking-tight text-white sm:text-3xl">
                <span className="bg-gradient-to-r from-sky-300 via-white to-indigo-300 bg-clip-text text-transparent">
                  {PROFILE.closingStatement}
                </span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
