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
        className="relative border-b border-white/[0.08] bg-[#07090F] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                  07 // Beyond Code
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Interests.
                </h2>
              </div>
              <span className="font-mono-label text-[10px] text-sky-300 sm:hidden">
                Swipe →
              </span>
            </div>
          </Reveal>

          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
            {INTERESTS.map((item, idx) => {
              const Icon =
                INTEREST_ICONS[item.id as keyof typeof INTEREST_ICONS] ?? Brain;
              return (
                <Reveal
                  key={item.id}
                  delay={idx * 0.06}
                  className="w-[72vw] shrink-0 snap-center sm:w-auto"
                >
                  <div className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0C1018] p-5 transition hover:border-sky-400/35">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-mono-label text-[10px] uppercase tracking-wider text-slate-400">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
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
        className="relative overflow-hidden border-b border-white/[0.08] bg-[#040507] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-sky-500/12 via-blue-500/10 to-indigo-500/14 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-mono-label text-xs uppercase tracking-[0.24em] text-sky-300">
              08 // Future Vision
            </p>
            <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building Toward My Own Tech Company.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Mastering AI systems and shipping ambitious software that feels
              natural, fast, and human.
            </p>

            <div className="mt-8 inline-block rounded-3xl border border-white/12 bg-white/[0.03] px-6 py-4 backdrop-blur-xl sm:px-10 sm:py-5">
              <p className="font-display text-lg font-bold tracking-tight text-white sm:text-3xl">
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
