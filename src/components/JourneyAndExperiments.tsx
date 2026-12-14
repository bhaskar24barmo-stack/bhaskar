import { FlaskConical, Compass } from "lucide-react";
import { EXPERIMENTS, JOURNEY_STEPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function JourneyAndExperiments() {
  return (
    <>
      {/* 05 // My Journey */}
      <section
        id="journey"
        className="relative border-b border-white/[0.08] bg-[#07090F] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                  05 // Journey
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Learning. Building. Evolving.
                </h2>
              </div>
              <span className="font-mono-label text-[10px] text-sky-300 md:hidden">
                Swipe →
              </span>
            </div>
          </Reveal>

          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mt-10 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step, idx) => (
              <Reveal
                key={step.phase}
                delay={idx * 0.06}
                className="w-[78vw] shrink-0 snap-center md:w-auto"
              >
                <div
                  className={`relative flex h-full flex-col justify-between rounded-2xl border p-5 transition ${
                    step.active
                      ? "border-sky-400/40 bg-gradient-to-b from-sky-400/[0.09] to-[#0C1018] shadow-[0_0_40px_rgba(56,189,248,0.08)]"
                      : "border-white/[0.08] bg-[#0C1018] hover:border-white/20"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-label text-xs font-semibold text-sky-300">
                        {step.phase}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono-label text-[10px] uppercase tracking-wider ${
                          step.active
                            ? "border border-sky-400/40 bg-sky-400/15 text-sky-200"
                            : "border border-white/10 bg-white/[0.03] text-slate-400"
                        }`}
                      >
                        {step.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                    <Compass className="h-3.5 w-3.5 text-sky-400/70" />
                    <span>{step.active ? "Active" : "Milestone"}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 // Experiments & Lab */}
      <section
        id="experiments"
        className="relative border-b border-white/[0.08] bg-[#040507] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-indigo-300">
                  06 // Lab
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Experiments.
                </h2>
              </div>
              <span className="font-mono-label text-[10px] text-indigo-300 lg:hidden">
                Swipe →
              </span>
            </div>
          </Reveal>

          <div className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
            {EXPERIMENTS.map((exp, idx) => (
              <Reveal
                key={exp.id}
                delay={idx * 0.06}
                className="w-[80vw] shrink-0 snap-center lg:w-auto"
              >
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0A0E16] p-5 transition hover:border-indigo-400/35 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] uppercase tracking-wider text-indigo-300">
                        <FlaskConical className="h-3.5 w-3.5" />
                        {exp.tag}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-label text-[10px] text-slate-300">
                        {exp.status}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-3.5">
                    {exp.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono-label text-[10px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
