import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  FUTURE_PILLARS,
  PROFILE,
  getProjectBySlug,
} from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function FutureSection() {
  const nowProject = getProjectBySlug(PROFILE.future.nowProjectSlug);

  return (
    <section id="future" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                04 — Now &amp; Future
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                {PROFILE.future.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              {PROFILE.future.subtitle}
            </p>
          </div>
        </Reveal>

        {nowProject && (
          <Reveal delay={0.05}>
            <article className="group relative mt-10 overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#121622]/90 via-[#101012]/90 to-[#0C0F17]/95 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-colors duration-300 hover:border-blue-400/35 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_85%_10%,rgba(59,130,246,0.12),transparent)]"
              />

              <div className="relative grid items-center gap-7 md:grid-cols-[1.05fr_0.95fr] md:gap-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/35 bg-blue-500/15 px-3 py-1 text-[11px] font-medium text-blue-300">
                      <Sparkles aria-hidden="true" className="h-3 w-3" />
                      {PROFILE.future.nowEyebrow}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-[#09090B]/85 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                      {nowProject.status}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {nowProject.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {PROFILE.future.nowSummary}
                  </p>

                  <ul
                    className="mt-5 flex flex-wrap gap-2"
                    aria-label={`${nowProject.title} technologies`}
                  >
                    {nowProject.technologies.slice(0, 5).map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#09090B]/90 px-2.5 py-1 text-xs font-medium text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${nowProject.slug}`}
                      aria-label={`Read ${nowProject.title} case study`}
                      className="btn-shine group/btn inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-medium text-white shadow-[0_6px_20px_rgba(37,99,235,0.3),inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 active:scale-[0.98] motion-reduce:transform-none"
                    >
                      Explore COME RA
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transform-none"
                      >
                        →
                      </span>
                    </Link>

                    {nowProject.githubHref && (
                      <a
                        href={nowProject.githubHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${nowProject.title} source code on GitHub`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-3.5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                      >
                        GitHub
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-zinc-400"
                        />
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
                  <Image
                    src={nowProject.image}
                    alt={nowProject.imageAlt}
                    fill
                    loading="lazy"
                    quality={85}
                    sizes="(max-width: 768px) 92vw, 440px"
                    className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/[0.06]"
                  />
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {FUTURE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={0.08 + idx * 0.05}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] motion-reduce:transform-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transform-none motion-reduce:transition-none"
                />
                <div>
                  <span className="text-xs font-medium tabular-nums text-blue-400">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18}>
          <p className="mt-8 text-center text-sm font-medium text-zinc-300">
            &ldquo;{PROFILE.future.statement}&rdquo;
          </p>
        </Reveal>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-20 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:mt-28"
      />
    </section>
  );
}
