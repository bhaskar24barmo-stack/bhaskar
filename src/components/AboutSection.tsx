import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-20 sm:py-24"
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

              {/* Simple Skills Row */}
              <div className="mt-7 flex flex-wrap gap-2">
                {PROFILE.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/[0.08] bg-[#111114] px-3 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* 3 Quick Facts */}
            <div className="grid gap-3">
              {PROFILE.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="card-surface flex items-center justify-between gap-4 rounded-2xl px-5 py-4"
                >
                  <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                    {fact.label}
                  </span>
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
