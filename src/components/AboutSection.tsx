import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About
          </h2>

          <div className="mt-6 max-w-2xl space-y-2.5 text-base leading-relaxed text-zinc-400">
            {PROFILE.aboutLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          {/* 3 Quick Facts */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {PROFILE.facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-zinc-800 bg-[#121215] p-5"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {fact.label}
                </p>
                <p className="mt-1.5 text-lg font-semibold text-white">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          {/* Simple Skills Row */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            {PROFILE.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-zinc-800 bg-[#121215] px-3 py-1.5 text-xs font-medium text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
