import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Projects
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            What it is. Why it matters.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-[#121215] p-5 transition duration-200 hover:-translate-y-1 hover:border-zinc-700">
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-800/80 bg-[#0A0A0B]">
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
                    <h3 className="text-xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        project.isPrimaryStatus
                          ? "border border-blue-500/30 bg-blue-500/10 text-blue-400"
                          : "border border-zinc-800 bg-[#0A0A0B] text-zinc-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#0A0A0B] px-2.5 py-1 text-xs text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-500 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-blue-400"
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
