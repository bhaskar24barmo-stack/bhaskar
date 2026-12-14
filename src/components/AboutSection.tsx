import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const FACT_TONES = {
  blue: {
    border: "border-blue-500/25",
    bg: "from-blue-500/12 via-[#111115] to-[#111115]",
    dot: "bg-blue-400",
  },
  cyan: {
    border: "border-cyan-500/25",
    bg: "from-cyan-500/12 via-[#111115] to-[#111115]",
    dot: "bg-cyan-400",
  },
  violet: {
    border: "border-violet-500/25",
    bg: "from-violet-500/12 via-[#111115] to-[#111115]",
    dot: "bg-violet-400",
  },
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-start">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-400">
                About
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Built to learn by shipping.
              </h2>

              <div className="mt-5 space-y-2.5 text-base leading-relaxed text-zinc-400">
                {PROFILE.aboutLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                {PROFILE.skills.map((skill, idx) => {
                  const dotColors = [
                    "bg-blue-400",
                    "bg-cyan-400",
                    "bg-violet-400",
                    "bg-indigo-400",
                  ];
                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#111115] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-blue-400/35"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          dotColors[idx % dotColors.length]
                        }`}
                      />
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* 3 Color-Tinted Quick Fact Cards */}
            <div className="grid gap-3.5">
              {PROFILE.facts.map((fact) => {
                const style = FACT_TONES[fact.tone];
                return (
                  <div
                    key={fact.label}
                    className={`flex items-center justify-between gap-4 rounded-2xl border bg-gradient-to-r px-5 py-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ${style.border} ${style.bg}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                      <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        {fact.label}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-white sm:text-base">
                      {fact.value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
