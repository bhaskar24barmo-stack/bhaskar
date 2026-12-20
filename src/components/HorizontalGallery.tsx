"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { TiltCard } from "@/components/TiltCard";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_SLUGS = ["flowba", "onlyus", "barmo-ar", "barmo-vr"];

function GalleryProjectCard({ project }: { project: ProjectItem }) {
  return (
    <TiltCard
      intensity={8}
      cursorTag="project"
      className="h-full rounded-2xl"
    >
      <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101218]/88 p-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-md transition-colors duration-300 hover:border-cyan-400/40 sm:p-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/65 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        <div>
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Open ${project.title} case study`}
            className="block"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                loading="eager"
                unoptimized={project.image.endsWith(".svg")}
                quality={85}
                sizes="(max-width: 768px) 84vw, 440px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent"
              />
            </div>
          </Link>

          <div className="mt-4 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-medium tabular-nums text-cyan-400">
                {project.number}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {project.title}
              </h3>
            </div>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 text-[11px] font-medium text-cyan-200">
              {project.status}
            </span>
          </div>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>
        </div>

        <div className="mt-4 space-y-3 border-t border-white/[0.07] pt-3.5">
          <ul
            className="flex flex-wrap gap-1.5"
            aria-label={`${project.title} technologies`}
          >
            {project.tags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-white/[0.08] bg-[#09090B]/90 px-2.5 py-1 text-[11px] text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} live website`}
                className="btn-shine inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-cyan-400 px-3.5 py-1.5 text-xs font-semibold text-[#09090B] transition hover:bg-cyan-300"
              >
                Visit
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              href={`/projects/${project.slug}`}
              className="ml-auto inline-flex min-h-[40px] items-center gap-1 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Case study
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export function HorizontalGallery() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const items = PROJECTS.filter((p) => GALLERY_SLUGS.includes(p.slug));

  useEffect(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    if (!runway || !sticky || !track) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      runway.style.height = "auto";
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - sticky.clientWidth + 64);

      const syncRunwayHeight = () => {
        const amount = getScrollAmount();
        runway.style.height =
          amount > 0 ? `${sticky.offsetHeight + amount}px` : "auto";
      };

      syncRunwayHeight();
      ScrollTrigger.addEventListener("refreshInit", syncRunwayHeight);

      if (getScrollAmount() <= 0) {
        return () => {
          ScrollTrigger.removeEventListener("refreshInit", syncRunwayHeight);
          runway.style.height = "auto";
        };
      }

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: runway,
          start: "top 64px",
          end: () => `+=${getScrollAmount()}`,
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", syncRunwayHeight);
        runway.style.height = "auto";
      };
    });

    return () => mm.revert();
  }, []);

  const scrollMobileTo = (index: number) => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length, index));
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({
        left: card.offsetLeft - 16,
        behavior: "smooth",
      });
      setActiveSlide(clamped);
    }
  };

  const onMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const approxWidth = el.clientWidth * 0.84;
    if (approxWidth > 0) {
      setActiveSlide(Math.round(el.scrollLeft / approxWidth));
    }
  };

  return (
    <div id="projects" className="relative py-14 lg:py-20">
      {/* Desktop CSS-sticky horizontal scroll runway (avoids GSAP pin-spacer DOM reparenting) */}
      <div ref={runwayRef} className="relative hidden lg:block">
        <div ref={stickyRef} className="sticky top-16 overflow-hidden py-4">
          <div className="mx-auto mb-8 flex max-w-6xl items-end justify-between px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
              02 — Selected Work
            </p>
            <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-white">
              Featured Products &amp; R&amp;D
            </h2>
          </div>
          <div className="flex items-center gap-5 text-sm">
            <Link
              href="/projects"
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              All 7 projects (incl. Looplab &amp; Voice CRM) →
            </Link>
            <Link
              href="/experiments"
              className="font-medium text-cyan-300 transition-colors hover:text-cyan-200"
            >
              AI Lab →
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-7 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-16"
        >
          {items.map((project) => (
            <div key={project.id} className="w-[430px] shrink-0">
              <GalleryProjectCard project={project} />
            </div>
          ))}

          <div className="flex w-[360px] shrink-0 items-stretch">
            <TiltCard intensity={6} className="flex w-full rounded-2xl">
              <div className="flex w-full flex-col justify-between rounded-2xl border border-cyan-400/25 bg-[#101218]/90 p-6 backdrop-blur-md">
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-400">
                    Full Catalog
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold text-white">
                    BARMO, Looplab, Voice CRM &amp; AI Lab
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Explore every live release, zero-dependency developer tool,
                    and working AI/XR experiment built by Bhaskar Reddy.
                  </p>
                </div>
                <div className="space-y-2.5 pt-6">
                  <Link
                    href="/projects"
                    className="btn-shine flex min-h-[48px] items-center justify-between rounded-xl bg-cyan-400 px-4 text-sm font-semibold text-[#09090B] transition hover:bg-cyan-300"
                  >
                    <span>Browse All Projects</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/experiments"
                    className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-4 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                  >
                    <span>Open AI Experiments</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                  </Link>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
        </div>
      </div>

      {/* Dedicated Mobile & Tablet swipeable 3D snap carousel */}
      <div className="lg:hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
                02 — Selected Work
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Featured Builds
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-xs font-medium text-cyan-300 hover:text-cyan-200"
            >
              All 7 →
            </Link>
          </div>
        </div>

        <div
          ref={mobileTrackRef}
          onScroll={onMobileScroll}
          aria-label="Featured projects carousel"
          className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:px-6"
        >
          {items.map((project, idx) => (
            <div
              key={project.id}
              style={{
                transform:
                  activeSlide === idx
                    ? "perspective(900px) scale(1) translateZ(0)"
                    : "perspective(900px) scale(0.96) translateZ(-20px)",
              }}
              className="w-[84vw] max-w-[380px] shrink-0 snap-center transition-transform duration-300 motion-reduce:transform-none"
            >
              <GalleryProjectCard project={project} />
            </div>
          ))}

          <div className="flex w-[80vw] max-w-[340px] shrink-0 snap-center">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-cyan-400/25 bg-[#101218]/90 p-5">
              <div>
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-400">
                  Full Archive
                </span>
                <h3 className="mt-2.5 text-xl font-semibold text-white">
                  More Products &amp; AI Lab
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  See BARMO, Looplab, Voice CRM, BARMO AI OS, ChemVision AI, and
                  ProofAI.
                </p>
              </div>
              <div className="mt-6 space-y-2.5">
                <Link
                  href="/projects"
                  className="flex min-h-[48px] items-center justify-between rounded-xl bg-cyan-400 px-4 text-sm font-semibold text-[#09090B]"
                >
                  <span>All 7 Projects</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link
                  href="/experiments"
                  className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.12] bg-[#09090B] px-4 text-sm font-medium text-slate-200"
                >
                  <span>AI Experiments</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls & pagination dots */}
        <div className="mx-auto mt-4 flex max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: items.length + 1 }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  activeSlide === idx ? "w-6 bg-cyan-400" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => scrollMobileTo(activeSlide - 1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#101218] text-slate-200 transition hover:border-cyan-400/40"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => scrollMobileTo(activeSlide + 1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#101218] text-slate-200 transition hover:border-cyan-400/40"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
