import { Code2, Cpu, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const GROUP_ICONS = {
  languages: Code2,
  interests: Cpu,
  tools: Wrench,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-b border-white/[0.08] bg-[#07090F] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                03 // Technical Stack &amp; Exploration
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                What I Learn &amp; Build With.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-400">
              An honest snapshot of the languages, domains, and tools I actively
              use, learn, and explore—no inflated claims.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon =
              GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2;
            return (
              <Reveal key={group.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-white/[0.09] bg-[#0C1018] p-6 transition hover:border-sky-400/30 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-sky-300">
                      {group.eyebrow}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{group.note}</p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#111622]/80 px-3.5 py-2.5 transition hover:border-sky-400/25 hover:bg-[#151C2B]"
                      >
                        <span className="text-sm font-medium text-slate-100">
                          {item.name}
                        </span>
                        <span className="text-right font-mono-label text-[11px] text-slate-400 group-hover:text-sky-300">
                          {item.context}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
