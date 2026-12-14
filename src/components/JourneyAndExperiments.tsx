import { FlaskConical, Compass } from "lucide-react";
import { EXPERIMENTS, JOURNEY_STEPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function JourneyAndExperiments() {
  return (
    <>
      {/* 05 // My Journey */}
      <section
        id="journey"
        className="relative border-b border-white/[0.08] bg-[#07090F] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                05 // My Journey
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Learning. Building. Evolving.
              </h2>
              <p className="mt-4 text-base text-slate-400">
                How I&apos;ve been teaching myself software, exploring AI, and
                turning small experiments into focused products.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step, idx) => (
              <Reveal key={step.phase} delay={idx * 0.08}>
                <div
                  className={`relative flex h-full flex-col justify-between rounded-2xl border p-6 transition ${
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

                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
                    <Compass className="h-3.5 w-3.5 text-sky-400/70" />
                    <span>{step.active ? "Current Focus" : "Step"}</span>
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
        className="relative border-b border-white/[0.08] bg-[#040507] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-indigo-300">
                  06 // Experiments &amp; Workbench
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Testing Ideas in the Open.
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                Active prototypes across Voice AI, interactive 3D motion, and
                rapid product engineering.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {EXPERIMENTS.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-white/[0.09] bg-[#0A0E16] p-6 transition hover:border-indigo-400/35 sm:p-7">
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

                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {exp.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                    {exp.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-label text-[11px] text-slate-300"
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
