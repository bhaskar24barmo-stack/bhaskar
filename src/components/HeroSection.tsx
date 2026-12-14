"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ChevronDown, Play } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const Sculpture3D = dynamic(
  () => import("@/components/Sculpture3D").then((m) => m.Sculpture3D),
  { ssr: false }
);

const HERO_WORDS = PROFILE.heroHeadline.split(" ");

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const primaryBtnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-word", {
        yPercent: 110,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power4.out",
        clearProps: "transform",
      });

      gsap.from(".hero-fade", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Subtle magnetic CTA interaction on fine pointer desktop
  useEffect(() => {
    const btn = primaryBtnRef.current;
    if (!btn) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!fine || reduced) return;

    const onMove = (e: PointerEvent) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const onLeave = () => {
      btn.style.transform = "";
    };

    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    return () => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[#292F3B] bg-[#08090D] pb-16 pt-24 sm:pt-28"
    >
      {/* Subtle architectural grid & studio aura */}
      <div
        aria-hidden="true"
        className="bg-studio-grid pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-[#4D8DFF]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-[440px] w-[440px] rounded-full bg-[#8B5CF6]/14 blur-[150px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8">
        {/* Left Editorial Typography */}
        <div>
          <div className="hero-fade mb-4 inline-flex items-center gap-2 rounded-full border border-[#292F3B] bg-[#11141B]/90 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#4D8DFF] shadow-[0_0_10px_#4D8DFF]" />
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A8B0BD]">
              {PROFILE.badge} · {PROFILE.title}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.55rem,6.4vw,4.95rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F7FA]">
            {HERO_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="mr-[0.22em] inline-block overflow-hidden pb-1 align-top"
              >
                <span
                  className={`hero-word inline-block ${
                    word.startsWith("Digital") || word.startsWith("Experiences")
                      ? "bg-gradient-to-r from-[#4D8DFF] to-[#8B5CF6] bg-clip-text text-transparent"
                      : ""
                  }`}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-5 max-w-lg text-sm leading-relaxed text-[#A8B0BD] sm:text-base">
            {PROFILE.description}
          </p>

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3.5">
            <a
              ref={primaryBtnRef}
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4D8DFF] to-[#8B5CF6] px-6 py-3.5 font-label text-xs font-semibold text-[#08090D] shadow-[0_0_30px_rgba(77,141,255,0.28)] transition-[filter,transform] duration-200 hover:brightness-110 sm:text-sm"
            >
              Explore My Work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#reel"
              className="inline-flex items-center gap-2 rounded-full border border-[#292F3B] bg-[#11141B] px-5 py-3.5 font-label text-xs font-semibold text-[#F5F7FA] transition hover:border-[#4D8DFF] sm:text-sm"
            >
              <Play className="h-3.5 w-3.5 fill-[#4D8DFF] text-[#4D8DFF]" />
              Vision Reel
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-transparent px-4 py-3.5 font-label text-xs font-semibold text-[#A8B0BD] transition hover:text-[#F5F7FA] sm:text-sm"
            >
              Contact
            </a>
          </div>

          <div className="hero-fade mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#292F3B] pt-5">
            <div>
              <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8B0BD]">
                Age
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#F5F7FA]">
                17 · Builder
              </p>
            </div>
            <div>
              <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8B0BD]">
                Developing
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#F5F7FA]">
                Flowba AI
              </p>
            </div>
            <div>
              <p className="font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8B0BD]">
                Ecosystem
              </p>
              <p className="mt-1 font-display text-base font-bold text-[#F5F7FA]">
                BARMO
              </p>
            </div>
          </div>
        </div>

        {/* Right Seamless PBR Metallic & Glass 3D Sculpture */}
        <div className="relative h-[300px] w-full sm:h-[380px] lg:h-[520px]">
          <Sculpture3D className="h-full w-full" />
        </div>
      </div>

      {/* Smooth Scroll Cue */}
      <a
        href="#reel"
        aria-label="Scroll to Vision Reel"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A8B0BD] transition hover:text-[#F5F7FA] md:inline-flex"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#4D8DFF]" />
      </a>
    </section>
  );
}
