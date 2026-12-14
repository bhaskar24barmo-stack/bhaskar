import { FlaskConical, Compass } from "lucide-react";
import { EXPERIMENTS, JOURNEY_STEPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function JourneyAndExperiments() {
  return (
    <>
      {/* 04 // Experiments & Lab */}
      <section
        id="experiments"
        className="relative border-b border-[#292F3B] bg-[#08090D] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5CF6]">
                  04 // Experiments
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
                  Active Lab Prototypes.
                </h2>
              </div>
              <span className="font-label text-[10px] font-semibold text-[#8B5CF6] lg:hidden">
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
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#292F3B] bg-[#151923] p-6 transition hover:-translate-y-1 hover:border-[#8B5CF6]/60">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                        <FlaskConical className="h-3.5 w-3.5" />
                        {exp.tag}
                      </span>
                      <span className="rounded-full border border-[#292F3B] bg-[#11141B] px-2.5 py-0.5 font-label text-[10px] font-semibold text-[#A8B0BD]">
                        {exp.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#F5F7FA] sm:text-2xl">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B0BD]">
                      {exp.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#292F3B] pt-3.5">
                    {exp.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#292F3B] bg-[#11141B] px-2.5 py-1 font-label text-[10px] font-semibold text-[#A8B0BD]"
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

      {/* 05 // My Journey */}
      <section
        id="journey"
        className="relative border-b border-[#292F3B] bg-[#11141B] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8DFF]">
                  05 // Journey
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
                  Learning. Building. Evolving.
                </h2>
              </div>
              <span className="font-label text-[10px] font-semibold text-[#4D8DFF] md:hidden">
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
                      ? "border-[#4D8DFF]/60 bg-[#151923] shadow-[0_0_40px_rgba(77,141,255,0.12)]"
                      : "border-[#292F3B] bg-[#151923] hover:border-[#4D8DFF]/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-label text-xs font-bold text-[#4D8DFF]">
                        {step.phase}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider ${
                          step.active
                            ? "border border-[#4D8DFF]/40 bg-[#4D8DFF]/15 text-[#F5F7FA]"
                            : "border border-[#292F3B] bg-[#11141B] text-[#A8B0BD]"
                        }`}
                      >
                        {step.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#F5F7FA]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B0BD]">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 font-label text-xs text-[#A8B0BD]">
                    <Compass className="h-3.5 w-3.5 text-[#4D8DFF]" />
                    <span>{step.active ? "Active" : "Milestone"}</span>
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
