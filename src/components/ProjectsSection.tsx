import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_PROJECTS, PROFILE, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";
import { SpatialCore3D } from "@/components/SpatialCore3D";

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-white/[0.2] hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_24px_60px_rgba(0,0,0,0.6)] motion-reduce:transform-none sm:p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-blue-400/70 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transform-none motion-reduce:transition-none"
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
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transform-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/45 via-transparent to-transparent"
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
            {project.developmentStage} · {project.status}
          </span>
        </div>

        <p className="mt-1 text-xs font-medium text-zinc-400">
          {project.category}
        </p>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
          {project.summary}
        </p>

        <p className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-1.5 text-xs font-medium text-blue-300">
          <span>Status:</span>
          <span className="text-zinc-200">{project.outcome}</span>
        </p>
      </div>

      <div className="mt-5 space-y-4 border-t border-white/[0.07] pt-4">
        <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tags`}>
          {project.tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-white/[0.07] bg-[#09090B]/90 px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-white/[0.16] hover:text-zinc-100"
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
              className="btn-shine group/btn inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.28),inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-200 hover:bg-blue-500 active:scale-[0.98]"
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
            className="group/link ml-auto inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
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
                03 — Selected Work
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Products &amp; Prototypes
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <Link
                href="/projects"
                className="font-medium text-zinc-300 transition-colors hover:text-white"
              >
                All projects →
              </Link>
              <Link
                href="/experiments"
                className="font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                AI Experiments →
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {HOME_PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.04}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {/* BARMO Interactive 3D Studio Callout */}
        <Reveal delay={0.1}>
          <div
            id="barmo"
            className="group relative mt-10 grid items-center gap-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#11141C]/90 via-[#101012]/85 to-[#0D1018]/90 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors duration-300 hover:border-white/[0.18] md:grid-cols-[1.2fr_0.8fr] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transform-none motion-reduce:transition-none"
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                {PROFILE.barmo.subtitle}
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
                {PROFILE.barmo.title} — Built for Real-World Products &amp; Clients
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {PROFILE.barmo.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/barmo"
                  className="btn-shine inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.28),inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-200 hover:bg-blue-500"
                >
                  About BARMO Studio
                </Link>
                <a
                  href={PROFILE.barmo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit BARMO live site"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-[#09090B]/90 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                >
                  Live Site
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-400" />
                </a>
              </div>
            </div>

            <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#080A0F]">
              <SpatialCore3D />
              <span className="pointer-events-none absolute bottom-2.5 left-3 text-[10px] font-medium uppercase tracking-widest text-zinc-400">
                BARMO Spatial Core · Move pointer to orbit
              </span>
            </div>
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
