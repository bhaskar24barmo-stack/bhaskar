import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { BarmoStudioCard } from "@/components/BarmoStudioCard";

const FLAGSHIP_SLUGS = ["flowba", "onlyus", "barmo-ar", "barmo-vr"];

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <Tilt3DCard intensity={6} className="h-full rounded-2xl">
      <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0E17]/88 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_48px_rgba(0,0,0,0.48)] backdrop-blur-sm transition-colors duration-300 hover:border-sky-400/30 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-sky-400/75 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transform-none motion-reduce:transition-none"
        />

        <div>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#05060A]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              loading="lazy"
              quality={85}
              sizes="(max-width: 768px) 92vw, 480px"
              className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transform-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05060A]/55 via-transparent to-transparent"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 sm:mt-5">
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-medium tabular-nums text-slate-400">
                {project.number}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                {project.title}
              </h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                project.isPrimaryStatus
                  ? "border border-sky-400/35 bg-sky-400/10 text-sky-300"
                  : "border border-white/[0.1] bg-[#05060A]/90 text-slate-300"
              }`}
            >
              {project.status}
            </span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>
        </div>

        <div className="mt-4 space-y-3.5 border-t border-white/[0.07] pt-3.5 sm:mt-5 sm:space-y-4 sm:pt-4">
          <ul
            className="flex flex-wrap gap-1.5 sm:gap-2"
            aria-label={`${project.title} technologies`}
          >
            {project.tags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-white/[0.08] bg-[#05060A]/90 px-2.5 py-1 text-[11px] text-slate-300 sm:text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live website`}
                className="btn-shine group/btn inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-3.5 py-1.5 text-xs font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.3),inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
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
                className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-white/[0.12] bg-[#05060A]/90 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
              >
                GitHub
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-slate-400"
                />
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Read ${project.title} case study`}
              className="group/link ml-auto inline-flex min-h-[38px] items-center gap-1 text-xs font-medium text-sky-400 transition-colors hover:text-sky-300"
            >
              Case study
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}

export function ProjectsSection() {
  const flagshipProjects = PROJECTS.filter((p) =>
    FLAGSHIP_SLUGS.includes(p.slug)
  );

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:max-w-6xl">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
                02 — Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
                Featured Products &amp; R&amp;D
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
              <Link
                href="/projects"
                className="font-medium text-slate-300 transition-colors hover:text-white"
              >
                All 7 projects →
              </Link>
              <Link
                href="/experiments"
                className="font-medium text-sky-400 transition-colors hover:text-sky-300"
              >
                AI Lab →
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-7 grid gap-5 sm:mt-9 sm:gap-6 md:grid-cols-2">
          {flagshipProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <BarmoStudioCard />
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-12 h-px max-w-5xl bg-gradient-to-r from-transparent via-sky-400/20 to-transparent sm:mt-16 lg:mt-20 xl:max-w-6xl"
      />
    </section>
  );
}
