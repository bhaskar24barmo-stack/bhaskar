"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Mic, Sparkles, Radio, CheckCircle2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const FILTERS = [
  { id: "all", label: "All Projects (4)" },
  { id: "ai", label: "AI & Android" },
  { id: "web", label: "Web & Motion" },
  { id: "brand", label: "Brand & Vision" },
] as const;

const VOICE_BAR_HEIGHTS = [
  32, 58, 86, 46, 94, 72, 42, 88, 64, 98, 52, 78, 38, 90, 68, 82, 48, 76, 36,
  62, 84, 44, 68, 34,
];

function WhisperFlowStage() {
  const [listening, setListening] = useState(false);

  return (
    <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#0B1220] via-[#090D16] to-[#0D1020] p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-sky-400/15 blur-3xl"
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono-label text-[11px] text-sky-300">
          <Radio className="h-3 w-3 animate-pulse" />
          {listening ? "Listening · Voice Active" : "Concept Preview · Hold or Click"}
        </span>
        <span className="font-mono-label text-[11px] text-slate-400">
          Android Overlay
        </span>
      </div>

      {/* Interactive waveform + floating character orb */}
      <div className="relative z-10 my-6 flex flex-col items-center justify-center gap-5">
        <div
          className={`flex h-20 w-20 items-center justify-center rounded-full border transition-all duration-300 ${
            listening
              ? "scale-110 border-sky-300 bg-sky-400/20 shadow-[0_0_40px_rgba(56,189,248,0.45)]"
              : "border-white/15 bg-white/[0.04] shadow-[0_0_24px_rgba(56,189,248,0.12)]"
          }`}
        >
          <Sparkles
            className={`h-8 w-8 transition-colors ${
              listening ? "text-sky-300" : "text-slate-300"
            }`}
          />
        </div>

        <div className="flex h-20 items-center gap-1.5" aria-hidden="true">
          {VOICE_BAR_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className={`w-1.5 rounded-full bg-gradient-to-t from-sky-500 to-indigo-300 transition-all duration-300 ${
                listening ? "animate-voice-bar opacity-100" : "opacity-55"
              }`}
              style={{
                height: `${listening ? h : Math.max(18, Math.round(h * 0.52))}%`,
                animationDelay: `${i * 0.055}s`,
              }}
            />
          ))}
        </div>

        <p className="max-w-xs text-center text-xs text-slate-300">
          {listening
            ? "Simulating press-and-hold speech capture → instant voice typing & translation."
            : "Press and hold the trigger below to preview Flowba's floating voice interaction."}
        </p>
      </div>

      {/* Hold-to-talk trigger */}
      <div className="relative z-10 flex justify-center">
        <button
          type="button"
          onPointerDown={() => setListening(true)}
          onPointerUp={() => setListening(false)}
          onPointerLeave={() => setListening(false)}
          onClick={() => setListening((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
            listening
              ? "border-sky-300 bg-sky-400 text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.5)]"
              : "border-white/15 bg-white/[0.06] text-white hover:border-sky-400/50 hover:bg-sky-400/15"
          }`}
        >
          <Mic className="h-3.5 w-3.5" />
          {listening ? "Release to Finish" : "Hold / Click to Test Voice"}
        </button>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.mediaType === "whisperflow") {
    return <WhisperFlowStage />;
  }

  if (project.mediaType === "onlyus") {
    return (
      <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-rose-400/20 bg-gradient-to-br from-[#190B14] via-[#0B0D14] to-[#0E0B1A] px-5 py-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/15 blur-3xl"
        />
        <div className="relative z-10 flex items-start justify-center gap-4 sm:gap-6">
          <div className="w-[148px] overflow-hidden rounded-[26px] border border-white/15 bg-black shadow-2xl transition duration-500 hover:-translate-y-1.5 sm:w-[178px]">
            <Image
              src="/assets/onlyus-home.jpg"
              alt="ONLYUS home screen showing days together counter and heartbeat pulse"
              width={360}
              height={760}
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="mt-8 w-[148px] overflow-hidden rounded-[26px] border border-white/15 bg-black shadow-2xl transition duration-500 hover:-translate-y-1.5 sm:w-[178px]">
            <Image
              src="/assets/onlyus-us.jpg"
              alt="ONLYUS Just Us screen showing countdowns, bucket list, date planner, and shared journal"
              width={360}
              height={760}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.mediaType === "barmo") {
    return (
      <div className="group relative min-h-[380px] overflow-hidden rounded-2xl border border-indigo-400/20 bg-[#07090E]">
        <Image
          src="/assets/barmo.jpg"
          alt="BARMO website interface showing Build The Unknown"
          fill
          sizes="(max-width: 1024px) 92vw, 540px"
          className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090E]/70 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#07131D] via-[#090D16] to-[#0B0F1A] p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full border border-cyan-400/20 bg-cyan-400/10 blur-2xl"
      />
      <div className="relative z-10 w-[195px] overflow-hidden rounded-[28px] border border-white/15 bg-black shadow-[0_24px_70px_rgba(34,211,238,0.18)] transition duration-500 hover:-translate-y-1.5 sm:w-[215px]">
        <Image
          src="/assets/looplab.jpg"
          alt="Looplab mobile interface: Motion and 3D for any website"
          width={430}
          height={860}
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.08] bg-[#040507] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                04 // Selected Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Projects I&apos;m Building &amp; Shipping.
              </h2>
            </div>

            {/* Interactive category filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-sky-400 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.28)]"
                        : "border border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-12 space-y-8">
          {visibleProjects.map((project, index) => {
            const statusClasses =
              project.statusTone === "active"
                ? "border-sky-400/35 bg-sky-400/12 text-sky-300"
                : project.statusTone === "live"
                  ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                  : "border-indigo-400/35 bg-indigo-400/12 text-indigo-300";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="grid items-center gap-8 rounded-[28px] border border-white/[0.09] bg-[#0A0D14] p-6 transition hover:border-white/20 sm:p-8 lg:grid-cols-2 lg:gap-10"
              >
                {/* Project Info */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono-label text-xs font-semibold text-slate-500">
                      PROJECT {project.number}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 font-mono-label text-[11px] font-medium ${statusClasses}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-sky-300/90">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  {project.workingNow && (
                    <div className="mt-4 rounded-xl border border-sky-400/20 bg-sky-400/[0.06] px-4 py-3 text-xs leading-relaxed text-slate-200">
                      <span className="font-semibold text-sky-300">
                        Current build:{" "}
                      </span>
                      {project.workingNow}
                    </div>
                  )}

                  {project.planned && project.planned.length > 0 && (
                    <ul className="mt-5 space-y-2">
                      {project.planned.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/80" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-label text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={project.primaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-sky-300"
                    >
                      {project.primaryLink.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>

                    {project.secondaryLink && (
                      <a
                        href={project.secondaryLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-white"
                      >
                        {project.secondaryLink.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Visual Stage */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <ProjectVisual project={project} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
