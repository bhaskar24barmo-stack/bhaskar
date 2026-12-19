import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/business";
import { Reveal } from "@/components/Reveal";

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                02 — BARMO Studio Services
              </p>
              <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Software &amp; AI Solutions for Businesses
              </h2>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
            >
              View full service details
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_16px_40px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.18] motion-reduce:transform-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transform-none motion-reduce:transition-none"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium tabular-nums text-blue-400">
                      {service.number}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-[#09090B]/90 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                      {service.typicalTimeline}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                    {service.shortTitle}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {service.tagline}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    <strong className="font-medium text-zinc-200">For:</strong>{" "}
                    {service.audience}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                  <span className="text-[11px] font-medium text-zinc-400">
                    {service.engagementModel}
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                    className="group/link inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                  >
                    Start project
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transform-none"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mx-auto mt-20 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:mt-28"
      />
    </section>
  );
}
