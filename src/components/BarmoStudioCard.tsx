"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SERVICES } from "@/data/business";
import { SpatialCore3D, type CoreAccent } from "@/components/SpatialCore3D";

const STUDIO_MODES: {
  id: string;
  label: string;
  accent: CoreAccent;
  headline: string;
  summary: string;
  highlights: { title: string; href: string }[];
}[] = [
  {
    id: "ai",
    label: "AI & Voice",
    accent: "sky",
    headline: "Voice Companions, Chatbots & AI Tools",
    summary:
      "Designing speech-first assistants like Flowba alongside grounded AI customer chatbots and internal business tools.",
    highlights: [
      { title: "Flowba", href: "/projects/flowba" },
      { title: "Voice CRM", href: "/projects/voice-crm" },
      { title: "AI Chatbots", href: "/services#ai-chatbots" },
      { title: "AI Internal Tools", href: "/services#internal-ai-tools" },
    ],
  },
  {
    id: "spatial",
    label: "Mobile & AR/VR",
    accent: "indigo",
    headline: "Native Android, Live Camera AR & Stereo VR",
    summary:
      "Building responsive Kotlin apps, real-world MediaPipe camera multiplayer in BARMO AR, and dual-eye OpenGL ES shells in BARMO VR.",
    highlights: [
      { title: "BARMO AR (COME RA)", href: "/projects/barmo-ar" },
      { title: "BARMO VR", href: "/projects/barmo-vr" },
      { title: "Mobile Apps", href: "/services#mobile-apps" },
      { title: "AI Experiments", href: "/experiments" },
    ],
  },
  {
    id: "web",
    label: "Web & SaaS",
    accent: "emerald",
    headline: "Fast Websites, SaaS MVPs & Workflow Automation",
    summary:
      "Shipping Next.js websites, private apps like ONLYUS, lightweight libraries like Looplab, and automated business lead workflows.",
    highlights: [
      { title: "ONLYUS", href: "/projects/onlyus" },
      { title: "Looplab", href: "/projects/looplab" },
      { title: "Business Websites", href: "/services#websites" },
      { title: "SaaS MVPs", href: "/services#saas-mvp" },
    ],
  },
];

export function BarmoStudioCard() {
  const [modeIdx, setModeIdx] = useState(0);
  const current = STUDIO_MODES[modeIdx];

  return (
    <div
      id="barmo"
      className="group relative mt-10 grid items-center gap-6 overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#0F1629]/90 via-[#0B0E17]/94 to-[#080B12]/95 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_24px_60px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-colors duration-300 hover:border-sky-400/35 sm:p-7 lg:grid-cols-[1.18fr_0.82fr] lg:gap-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/70 to-transparent"
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
            03 — {PROFILE.barmo.title} Studio &amp; Services
          </p>

          <div
            role="tablist"
            aria-label="BARMO capability focus"
            className="grid w-full grid-cols-3 rounded-xl border border-white/[0.08] bg-[#05060A]/90 p-1 sm:inline-flex sm:w-auto sm:rounded-full"
          >
            {STUDIO_MODES.map((mode, idx) => {
              const active = idx === modeIdx;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setModeIdx(idx)}
                  className={`min-h-[34px] rounded-lg px-2 py-1 text-[11px] font-medium transition-all sm:rounded-full sm:px-3 ${
                    active
                      ? "bg-white/[0.13] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14)]"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl lg:text-3xl">
          {current.headline}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
          {current.summary}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-2"
          aria-label={`${current.label} highlights`}
        >
          {current.highlights.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="inline-flex items-center rounded-lg border border-white/[0.09] bg-[#05060A]/85 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:bg-sky-500/[0.08] hover:text-white"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href="/services"
            className="btn-shine inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-4 py-2.5 text-xs font-medium text-white shadow-[0_6px_20px_rgba(37,99,235,0.34),inset_0_1px_0_0_rgba(255,255,255,0.22)] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transform-none"
          >
            All {SERVICES.length} Business Services
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/barmo"
            className="inline-flex items-center gap-1 rounded-xl border border-white/[0.12] bg-[#05060A]/90 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
          >
            About BARMO
          </Link>
        </div>
      </div>

      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/[0.09] bg-[#05070D] sm:h-60">
        <SpatialCore3D accent={current.accent} />
        <span className="pointer-events-none absolute bottom-2.5 left-3.5 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
          BARMO 3D Core · {current.label}
        </span>
      </div>
    </div>
  );
}
