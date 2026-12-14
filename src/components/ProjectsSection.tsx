"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Heart, Mic, Radio, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const FILTERS = [
  { id: "all", label: "All (4)" },
  { id: "ai", label: "AI & Mobile" },
  { id: "web", label: "Web & 3D" },
  { id: "brand", label: "Brand" },
] as const;

const VOICE_BAR_HEIGHTS = [
  32, 58, 86, 46, 94, 72, 42, 88, 64, 98, 52, 78, 38, 90, 68, 82, 48, 76, 36,
  62, 84, 44, 68, 34,
];

const VOICE_PROMPTS = ["Voice type", "Translate", "Screen AI"];

function WhisperFlowVisual() {
  const [listening, setListening] = useState(false);
  const [activePrompt, setActivePrompt] = useState(VOICE_PROMPTS[0]);

  return (
    <div className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-[#292F3B] bg-gradient-to-br from-[#11141B] via-[#0B0E16] to-[#151923] p-5 sm:min-h-[360px] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-[#4D8DFF]/15 blur-3xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#4D8DFF]/30 bg-[#4D8DFF]/10 px-3 py-1 font-label text-[10px] font-semibold text-[#4D8DFF] sm:text-[11px]">
          <Radio className="h-3 w-3 animate-pulse" />
          {listening ? `Active · ${activePrompt}` : "Interactive Preview"}
        </span>
        <div className="flex gap-1">
          {VOICE_PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setActivePrompt(p);
                setListening(true);
              }}
              className={`rounded-full px-2.5 py-0.5 font-label text-[10px] font-semibold transition ${
                activePrompt === p
                  ? "bg-[#4D8DFF]/20 text-[#F5F7FA]"
                  : "text-[#A8B0BD] hover:text-[#F5F7FA]"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 my-5 flex flex-col items-center justify-center gap-4">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full border transition-all duration-300 sm:h-20 sm:w-20 ${
            listening
              ? "scale-110 border-[#4D8DFF] bg-[#4D8DFF]/20 shadow-[0_0_40px_rgba(77,141,255,0.45)]"
              : "border-[#292F3B] bg-[#151923]"
          }`}
        >
          <Sparkles
            className={`h-7 w-7 transition-colors ${
              listening ? "text-[#4D8DFF]" : "text-[#A8B0BD]"
            }`}
          />
        </div>

        <div className="flex h-16 items-center gap-1.5" aria-hidden="true">
          {VOICE_BAR_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className={`w-1.5 rounded-full bg-gradient-to-t from-[#4D8DFF] to-[#8B5CF6] transition-all duration-300 ${
                listening ? "animate-voice-bar opacity-100" : "opacity-55"
              }`}
              style={{
                height: `${listening ? h : Math.max(18, Math.round(h * 0.5))}%`,
                animationDelay: `${i * 0.055}s`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 flex justify-center">
        <button
          type="button"
          onPointerDown={() => setListening(true)}
          onPointerUp={() => setListening(false)}
          onPointerLeave={() => setListening(false)}
          onClick={() => setListening((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-label text-xs font-semibold transition ${
            listening
              ? "border-[#4D8DFF] bg-[#4D8DFF] text-[#08090D] shadow-[0_0_24px_rgba(77,141,255,0.5)]"
              : "border-[#292F3B] bg-[#151923] text-[#F5F7FA] hover:border-[#4D8DFF]"
          }`}
        >
          <Mic className="h-3.5 w-3.5" />
          {listening ? "Release to Finish" : "Hold / Click to Test Voice"}
        </button>
      </div>
    </div>
  );
}

function OnlyUsVisual() {
  const [pulsing, setPulsing] = useState(false);

  const triggerPulse = () => {
    setPulsing(true);
    setTimeout(() => setPulsing(false), 950);
  };

  return (
    <div className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#292F3B] bg-gradient-to-br from-[#190B14] via-[#11141B] to-[#151923] px-4 py-6 sm:min-h-[380px]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/20 blur-3xl transition-transform duration-500 ${
          pulsing ? "scale-125 opacity-100" : "scale-100 opacity-75"
        }`}
      />
      <div className="relative z-10 flex items-start justify-center gap-3.5 sm:gap-5">
        <div className="w-[132px] overflow-hidden rounded-[22px] border border-[#292F3B] bg-black shadow-2xl transition duration-500 hover:-translate-y-1.5 sm:w-[168px]">
          <Image
            src="/assets/onlyus-home.jpg"
            alt="ONLYUS home screen showing days together counter and heartbeat pulse"
            width={360}
            height={760}
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="mt-6 w-[132px] overflow-hidden rounded-[22px] border border-[#292F3B] bg-black shadow-2xl transition duration-500 hover:-translate-y-1.5 sm:w-[168px]">
          <Image
            src="/assets/onlyus-us.jpg"
            alt="ONLYUS Just Us screen showing countdowns, bucket list, date planner, and shared journal"
            width={360}
            height={760}
            className="h-auto w-full object-cover"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={triggerPulse}
        className={`relative z-10 mt-4 inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-label text-xs font-semibold transition ${
          pulsing
            ? "scale-105 border-rose-300 bg-rose-500 text-white shadow-[0_0_24px_rgba(244,63,94,0.65)]"
            : "border-rose-400/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${pulsing ? "fill-white" : "fill-rose-400"}`} />
        {pulsing ? "Heartbeat Sent" : "Tap to Pulse"}
      </button>
    </div>
  );
}

function StatusPill({
  status,
  tone,
}: {
  status: string;
  tone: ProjectItem["statusTone"];
}) {
  const cls =
    tone === "active"
      ? "border-[#4D8DFF]/40 bg-[#4D8DFF]/15 text-[#4D8DFF]"
      : tone === "live"
        ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
        : "border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#8B5CF6]";

  return (
    <span
      className={`rounded-full border px-3 py-0.5 font-label text-[10px] font-semibold uppercase tracking-wider ${cls}`}
    >
      {status}
    </span>
  );
}

function ProjectMetaBlock({ project }: { project: ProjectItem }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A8B0BD]">
          {project.number} · {project.categoryLabel}
        </span>
        <StatusPill status={project.status} tone={project.statusTone} />
      </div>

      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl">
        {project.title}
      </h3>
      <p className="mt-1 font-label text-xs font-semibold text-[#4D8DFF] sm:text-sm">
        {project.subtitle}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-[#A8B0BD] sm:text-base">
        {project.summary}
      </p>

      {project.workingNow && (
        <div className="mt-3 space-y-1.5 rounded-xl border border-[#292F3B] bg-[#11141B] px-3.5 py-2.5 text-xs text-[#F5F7FA]">
          <p>
            <span className="font-semibold text-[#4D8DFF]">Live V1: </span>
            {project.workingNow}
          </p>
          {project.plannedNote && (
            <p className="text-[#A8B0BD]">{project.plannedNote}</p>
          )}
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {project.highlights.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-lg border border-[#292F3B]/80 bg-[#11141B]/70 px-3 py-1.5 text-xs text-[#A8B0BD]"
          >
            <span className="h-1 w-1 shrink-0 rounded-full bg-[#4D8DFF]" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-[#292F3B] bg-[#11141B] px-2.5 py-1 font-label text-[10px] font-semibold text-[#A8B0BD]"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <a
          href={project.primaryLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-4 py-2 font-label text-xs font-semibold text-[#08090D] transition hover:bg-[#4D8DFF]"
        >
          {project.primaryLink.label}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        {project.secondaryLink && (
          <a
            href={project.secondaryLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#292F3B] px-4 py-2 font-label text-xs font-semibold text-[#F5F7FA] transition hover:border-[#4D8DFF]"
          >
            {project.secondaryLink.label}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const flowba = visible.find((p) => p.id === "whisperflow");
  const onlyus = visible.find((p) => p.id === "onlyus");
  const barmo = visible.find((p) => p.id === "barmo");
  const looplab = visible.find((p) => p.id === "looplab");

  return (
    <section
      id="projects"
      className="relative border-b border-[#292F3B] bg-[#08090D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8DFF]">
                02 // Case Studies
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
                Selected Projects.
              </h2>
            </div>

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
                    className={`rounded-full px-4 py-2 font-label text-xs font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-[#4D8DFF] to-[#8B5CF6] text-[#08090D]"
                        : "border border-[#292F3B] bg-[#11141B] text-[#A8B0BD] hover:border-[#4D8DFF] hover:text-[#F5F7FA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-8">
          {/* 01 // Flagship Full-Width Case Study: Flowba / WhisperFlow AI */}
          {flowba && (
            <motion.article
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="grid items-center gap-8 rounded-[28px] border border-[#292F3B] bg-[#151923] p-6 transition hover:border-[#4D8DFF]/50 sm:p-8 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <ProjectMetaBlock project={flowba} />
              <WhisperFlowVisual />
            </motion.article>
          )}

          {/* 02 // Split Visual-First Case Study: ONLYUS */}
          {onlyus && (
            <motion.article
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="grid items-center gap-8 rounded-[28px] border border-[#292F3B] bg-[#11141B] p-6 transition hover:border-[#8B5CF6]/50 sm:p-8 lg:grid-cols-[0.95fr_1.05fr]"
            >
              <OnlyUsVisual />
              <ProjectMetaBlock project={onlyus} />
            </motion.article>
          )}

          {/* 03 & 04 // Asymmetric Editorial Pair: BARMO (Wide) + Looplab (Spotlight) */}
          {(barmo || looplab) && (
            <div
              className={`grid gap-8 ${
                barmo && looplab ? "lg:grid-cols-[1.18fr_0.82fr]" : "grid-cols-1"
              }`}
            >
              {barmo && (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#292F3B] bg-[#151923] p-6 transition hover:border-[#8B5CF6]/55 sm:p-8"
                >
                  <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#292F3B] bg-[#08090D]">
                    <Image
                      src="/assets/barmo.jpg"
                      alt="BARMO website interface showing Build The Unknown"
                      fill
                      sizes="(max-width: 1024px) 92vw, 620px"
                      className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <ProjectMetaBlock project={barmo} />
                </motion.article>
              )}

              {looplab && (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-[28px] border border-[#292F3B] bg-[#11141B] p-6 transition hover:border-[#4D8DFF]/55 sm:p-8"
                >
                  <div className="relative mb-6 flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl border border-[#292F3B] bg-gradient-to-b from-[#08090D] to-[#151923] p-5">
                    <div className="w-[156px] overflow-hidden rounded-[24px] border border-[#292F3B] bg-black shadow-[0_20px_60px_rgba(77,141,255,0.2)] transition duration-500 group-hover:-translate-y-1.5 sm:w-[175px]">
                      <Image
                        src="/assets/looplab.jpg"
                        alt="Looplab mobile interface: Motion and 3D for any website"
                        width={430}
                        height={860}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  </div>
                  <ProjectMetaBlock project={looplab} />
                </motion.article>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
