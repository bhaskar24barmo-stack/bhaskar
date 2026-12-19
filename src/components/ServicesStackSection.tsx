"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/business";
import { TiltCard } from "@/components/TiltCard";

gsap.registerPlugin(ScrollTrigger);

export function ServicesStackSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const cards = container.querySelectorAll<HTMLElement>("[data-service-fan]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        {
          y: 36,
          opacity: 0.25,
          rotateX: 8,
          scale: 0.96,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          stagger: 0.08,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
            end: "bottom 55%",
            scrub: 0.65,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="relative py-14 sm:py-18 lg:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:max-w-6xl">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
              03 — BARMO Studio Services
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
              Software, AI &amp; Automation for Businesses
            </h2>
          </div>
          <div className="flex items-center gap-4 text-xs sm:text-sm">
            <Link
              href="/barmo"
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              About BARMO →
            </Link>
            <Link
              href="/services"
              className="font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Full pricing &amp; scope →
            </Link>
          </div>
        </div>

        <div
          ref={containerRef}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: "1000px" }}
        >
          {SERVICES.map((service) => (
            <div key={service.id} data-service-fan>
              <TiltCard intensity={5} className="h-full rounded-2xl p-[1px]">
                {/* Animated gradient border glow */}
                <div
                  aria-hidden="true"
                  className="animate-gradient-border pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(120deg,rgba(255,255,255,0.08),rgba(34,211,238,0.4),rgba(255,255,255,0.06),rgba(34,211,238,0.35))] opacity-45 transition-opacity duration-300 hover:opacity-100"
                />
                <article className="relative flex h-full flex-col justify-between rounded-[15px] bg-[#101218]/90 p-5 backdrop-blur-xl">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tabular-nums text-cyan-400">
                        {service.number}
                      </span>
                      <span className="rounded-full border border-white/[0.1] bg-[#09090B]/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                        {service.typicalTimeline}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-semibold tracking-tight text-white sm:text-lg">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {service.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5">
                    <span className="text-[11px] text-slate-400">
                      {service.engagementModel}
                    </span>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      Inquire
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
