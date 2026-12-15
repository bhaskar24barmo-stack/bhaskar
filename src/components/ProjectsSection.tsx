import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_PROJECTS, PROFILE, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_16px_40px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-white/[0.18] motion-reduce:transform-none sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
      />

      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#09090B]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading="lazy"
            quality={85}
            sizes="(max-width: 768px) 92vw, 460px"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.06]"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs font-medium tabular-nums text-zinc-400">
              {project.number}
            </span>
            <h3 className="text-xl font-semibold tracking-tight text-white">
              {project.title}
            </h3>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
              project.isPrimaryStatus
                ? "border border-blue-500/35 bg-blue-500/15 text-blue-300"
                : "border border-white/[0.08] bg-[#09090B]/90 text-zinc-300"
            }`}
          >
            {project.status}
          </span>
        </div>

        <p className="mt-1 text-xs font-medium text-zinc-400">
          {project.category}
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
          {project.summary}
        </p>

        <p className="mt-2.5 text-xs font-medium text-blue-300">
          Outcome: <span className="text-zinc-300">{project.outcome}</span>
        </p>
      </div>

      <div className="mt-5 space-y-4 border-t border-white/[0.07] pt-4">
        <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tags`}>
          {project.tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-white/[0.07] bg-[#09090B]/90 px-2.5 py-1 text-xs text-zinc-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live website`}
              className="group/btn inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors hover:bg-blue-500 active:scale-[0.98]"
            >
              Visit
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transform-none"
              />
            </a>
          )}

          {project.githubHref && (
            <a
              href={project.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-[#09090B]/90 px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              GitHub
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-zinc-400"
              />
            </a>
          )}

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Read ${project.title} case study`}
            className="ml-auto text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
          >
            Case study →
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                02 — Selected Work
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Projects by Bhaskar Reddy
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              AI apps, developer tools, and web builds.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {HOME_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* BARMO Studio Callout */}
        <Reveal delay={0.1}>
          <div
            id="barmo"
            className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm sm:flex-row sm:items-center sm:p-7"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                {PROFILE.barmo.subtitle}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-white">
                {PROFILE.barmo.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {PROFILE.barmo.description}
              </p>
            </div>
            <a
              href={PROFILE.barmo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit BARMO studio website"
              className="group/btn inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors hover:bg-blue-500 active:scale-[0.98]"
            >
              Visit BARMO
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 motion-reduce:transform-none"
              />
            </a>
          </div>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-20 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:mt-28"
      />
    </section>
  );
}
