"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Brain, Code2, Rocket } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const MINDSET_CARDS = [
  {
    icon: Zap,
    title: "Build > Talk",
    note: "Ship tangible software instead of only talking about ideas.",
  },
  {
    icon: Brain,
    title: "AI-First Mindset",
    note: "Exploring voice, reasoning, and natural mobile interfaces.",
  },
  {
    icon: Code2,
    title: "Self-Taught Craft",
    note: "Kotlin, Python, and modern web learned through hands-on builds.",
  },
  {
    icon: Rocket,
    title: "Founder Drive",
    note: "Working toward building my own technology company.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-card", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative border-b border-[#292F3B] bg-[#08090D] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-8">
        <div>
          <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#8B5CF6]">
            01 // About
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold leading-[1.05] tracking-tight text-[#F5F7FA] sm:text-5xl">
            Curiosity Builds Everything.
          </h2>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#A8B0BD] sm:text-base">
            <p>
              I&apos;m{" "}
              <strong className="font-semibold text-[#F5F7FA]">Bhaskar</strong>,
              a 17-year-old student, young tech entrepreneur, and independent
              builder learning through real products.
            </p>
            <p>
              Under <strong className="font-medium text-[#F5F7FA]">BARMO</strong>,
              I explore AI, mobile, and creative software—developing{" "}
              <strong className="font-medium text-[#F5F7FA]">
                Flowba (WhisperFlow AI)
              </strong>
              , <strong className="font-medium text-[#F5F7FA]">ONLYUS</strong>,
              and <strong className="font-medium text-[#F5F7FA]">Looplab</strong>{" "}
              toward building my own tech company.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-[#292F3B] bg-[#11141B] p-4 sm:p-5">
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4D8DFF]">
              Core Identity
            </p>
            <p className="mt-1.5 font-display text-base font-semibold text-[#F5F7FA] sm:text-lg">
              &ldquo;{PROFILE.identityLine}&rdquo;
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {MINDSET_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="about-card group rounded-2xl border border-[#292F3B] bg-[#151923] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#4D8DFF]/60"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#292F3B] bg-[#11141B] text-[#4D8DFF] transition group-hover:border-[#4D8DFF]/40 group-hover:text-[#8B5CF6]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F5F7FA]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A8B0BD] sm:text-sm">
                  {card.note}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
