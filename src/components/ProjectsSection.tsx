"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

function ProjectCard({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.article
      whileHover={reduced ? undefined : { y: -4 }}
      transition={{ duration: 0.25, ease: EASE }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_16px_40px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-colors duration-300 hover:border-white/[0.18] sm:p-5 ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-7" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className={featured ? "md:order-2" : ""}>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#09090B]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            loading="lazy"
            sizes={
              featured
                ? "(max-width: 768px) 92vw, 480px"
                : "(max-width: 768px) 92vw, 460px"
            }
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.06]"
          />
        </div>
      </div>

      <div className={`flex flex-col justify-between ${featured ? "mt-5 md:order-1 md:mt-0" : "mt-5 flex-1"}`}>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xs font-medium tabular-nums text-zinc-500">
                {project.number}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {project.title}
              </h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                project.isPrimaryStatus
                  ? "border border-blue-500/30 bg-blue-500/10 text-blue-400"
                  : "border border-white/[0.08] bg-[#09090B]/90 text-zinc-400"
              }`}
            >
              {project.status}
            </span>
          </div>

          <p className="mt-1 text-xs font-medium text-zinc-500">
            {project.category}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 space-y-4 border-t border-white/[0.07] pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.06] bg-[#09090B]/90 px-2.5 py-1 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.href && (
              <motion.a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={reduced ? undefined : { scale: 0.97 }}
                className="group/btn inline-flex items-center gap-1 rounded-lg bg-blue-500 px-3.5 py-2 text-xs font-medium text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors hover:bg-blue-400"
              >
                Visit
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </motion.a>
            )}

            {project.githubHref && (
              <a
                href={project.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#09090B]/90 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="ml-auto text-xs font-medium text-zinc-400 transition-colors hover:text-blue-400"
            >
              Details →
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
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
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              delay={idx * 0.05}
              className={idx === 0 ? "md:col-span-2" : ""}
            >
              <ProjectCard project={project} featured={idx === 0} />
            </Reveal>
          ))}
        </div>

        {/* Section 05 — BARMO Creative Technology Brand */}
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
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {PROFILE.barmo.description}
              </p>
            </div>
            <a
              href={PROFILE.barmo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-4 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              Visit BARMO
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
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
