import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-20 sm:py-24"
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
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="card-surface group flex h-full flex-col justify-between rounded-2xl p-4 transition duration-200 hover:-translate-y-1 hover:border-white/20 sm:p-5">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#0A0A0B]">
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
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        project.isPrimaryStatus
                          ? "border border-blue-500/35 bg-blue-500/10 text-blue-400"
                          : "border border-white/[0.08] bg-[#0A0A0B] text-zinc-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.06] bg-[#0A0A0B] px-2.5 py-1 text-xs text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-blue-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-blue-400"
                  >
                    Visit
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
