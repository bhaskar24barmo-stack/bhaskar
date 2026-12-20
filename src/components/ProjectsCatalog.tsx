"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type DevelopmentStage } from "@/data/portfolio";
import { TiltCard } from "@/components/TiltCard";

type FilterKey = "all" | "live" | "prototypes" | "studio";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "live", label: "Live Products" },
  { key: "prototypes", label: "Prototypes & AR/VR" },
  { key: "studio", label: "Studio Brand" },
];

function matchesFilter(stage: DevelopmentStage, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "live") return stage === "Live Product" || stage === "V1 Live";
  if (filter === "prototypes")
    return stage === "Active Prototype" || stage === "Prototype";
  return stage === "Studio Brand";
}

export function ProjectsCatalog() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const visibleProjects = PROJECTS.filter((p) =>
    matchesFilter(p.developmentStage, filter)
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by release stage"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item.key)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-cyan-400 font-semibold text-[#09090B]"
                  : "border border-white/[0.1] bg-[#101218] text-slate-300 hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <TiltCard key={project.id} intensity={6} cursorTag="project" className="h-full rounded-2xl">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101218]/88 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] backdrop-blur-md">
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#09090B]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  loading="lazy"
                  unoptimized={project.image.endsWith(".svg")}
                  quality={85}
                  sizes="(max-width: 768px) 92vw, 460px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-medium tabular-nums text-zinc-400">
                    {project.number}
                  </span>
                  <h2 className="text-xl font-semibold text-white">
                    {project.title}
                  </h2>
                </div>
                <span className="rounded-full border border-white/[0.09] bg-[#09090B] px-2.5 py-0.5 text-[11px] font-medium text-blue-300">
                  {project.developmentStage} · {project.status}
                </span>
              </div>

              <p className="mt-1 text-xs font-medium text-zinc-400">
                {project.category}
              </p>

              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {project.summary}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                <strong className="text-zinc-200">Progress:</strong>{" "}
                {project.progress}
              </p>
            </div>

            <div className="mt-5 space-y-4 border-t border-white/[0.07] pt-4">
              <ul className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-white/[0.07] bg-[#09090B] px-2.5 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-[#09090B] transition hover:bg-cyan-300"
                  >
                    Visit
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubHref && (
                  <a
                    href={project.githubHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.12] bg-[#09090B] px-3 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                  >
                    GitHub
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-zinc-400" />
                  </a>
                )}
                <Link
                  href={`/projects/${project.slug}`}
                  className="ml-auto text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Read case study →
                </Link>
              </div>
            </div>
          </article>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
