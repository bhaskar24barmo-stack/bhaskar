import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const ACCENTS: Record<
  ProjectItem["accent"],
  {
    card: string;
    glow: string;
    badge: string;
    button: string;
  }
> = {
  blue: {
    card: "border-blue-500/20 hover:border-blue-400/50",
    glow: "from-blue-500/15 via-transparent to-transparent",
    badge: "border-blue-500/35 bg-blue-500/15 text-blue-300",
    button: "bg-blue-500 hover:bg-blue-400 text-white",
  },
  rose: {
    card: "border-rose-500/20 hover:border-rose-400/50",
    glow: "from-rose-500/15 via-transparent to-transparent",
    badge: "border-rose-500/35 bg-rose-500/15 text-rose-300",
    button: "bg-rose-500 hover:bg-rose-400 text-white",
  },
  violet: {
    card: "border-violet-500/20 hover:border-violet-400/50",
    glow: "from-violet-500/15 via-transparent to-transparent",
    badge: "border-violet-500/35 bg-violet-500/15 text-violet-300",
    button: "bg-violet-500 hover:bg-violet-400 text-white",
  },
  cyan: {
    card: "border-cyan-500/20 hover:border-cyan-400/50",
    glow: "from-cyan-500/15 via-transparent to-transparent",
    badge: "border-cyan-500/35 bg-cyan-500/15 text-cyan-300",
    button: "bg-cyan-500 hover:bg-cyan-400 text-zinc-950",
  },
};

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.07] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-400">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Projects
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              What it is. Why it matters.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const theme = ACCENTS[project.accent];
            return (
              <Reveal key={project.id} delay={idx * 0.05}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-[#111115] p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition duration-200 hover:-translate-y-1 sm:p-5 ${theme.card}`}
                >
                  {/* Subtle per-project color wash & dot texture */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${theme.glow}`}
                  />
                  <div
                    aria-hidden="true"
                    className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-25"
                  />

                  <div className="relative z-10">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.09] bg-[#0A0A0B]">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 92vw, 460px"
                        className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <h3 className="text-xl font-semibold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${theme.badge}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/[0.07] bg-[#0A0A0B]/90 px-2.5 py-1 text-xs text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${theme.button}`}
                    >
                      Visit
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
