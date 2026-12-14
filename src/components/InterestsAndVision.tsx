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
      {/* 06 // Interests */}
      <section
        id="interests"
        className="relative border-b border-[#292F3B] bg-[#08090D] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8DFF]">
                  06 // Beyond Code
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
                  Interests.
                </h2>
              </div>
              <span className="font-label text-[10px] font-semibold text-[#4D8DFF] sm:hidden">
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
                  <div className="group flex h-full flex-col rounded-2xl border border-[#292F3B] bg-[#151923] p-5 transition hover:-translate-y-1 hover:border-[#4D8DFF]/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#292F3B] bg-[#11141B] text-[#4D8DFF] transition group-hover:text-[#8B5CF6]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-label text-[10px] font-semibold uppercase tracking-wider text-[#A8B0BD]">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#F5F7FA] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B0BD]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07 // Future Vision */}
      <section
        id="vision"
        className="relative overflow-hidden border-b border-[#292F3B] bg-[#11141B] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#4D8DFF]/14 to-[#8B5CF6]/14 blur-[130px]"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.24em] text-[#8B5CF6]">
              07 // Future Vision
            </p>
            <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
              Building Toward My Own Tech Company.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A8B0BD] sm:text-base">
              Mastering AI systems and shipping ambitious software that feels
              natural, fast, and human.
            </p>

            <div className="mt-8 inline-block rounded-3xl border border-[#292F3B] bg-[#151923] px-6 py-4 sm:px-10 sm:py-5">
              <p className="font-display text-lg font-bold tracking-tight sm:text-3xl">
                <span className="bg-gradient-to-r from-[#4D8DFF] via-[#F5F7FA] to-[#8B5CF6] bg-clip-text text-transparent">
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
