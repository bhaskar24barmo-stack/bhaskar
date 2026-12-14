"use client";

import { useState } from "react";
import { Code2, Cpu, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

const GROUP_ICONS = {
  languages: Code2,
  interests: Cpu,
  tools: Wrench,
} as const;

export function SkillsSection() {
  const [mobileTab, setMobileTab] = useState<string>(SKILL_GROUPS[0].id);

  return (
    <section
      id="skills"
      className="relative border-b border-white/[0.08] bg-[#07090F] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                03 // Stack &amp; Focus
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                What I Build With.
              </h2>
            </div>
            <p className="max-w-xs text-xs text-slate-400 sm:text-sm">
              Languages, domains, and tools I learn and explore.
            </p>
          </div>
        </Reveal>

        {/* Mobile Segmented Switcher — keeps phone view ultra crisp & compact */}
        <div className="mt-6 flex gap-1.5 rounded-2xl border border-white/10 bg-[#0C1018] p-1 lg:hidden">
          {SKILL_GROUPS.map((group) => {
            const active = mobileTab === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setMobileTab(group.id)}
                className={`flex-1 rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-sky-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {group.eyebrow.split(" / ")[1]}
              </button>
            );
          })}
        </div>

        {/* Mobile Active Panel */}
        <div className="mt-4 lg:hidden">
          {SKILL_GROUPS.filter((g) => g.id === mobileTab).map((group) => {
            const Icon =
              GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2;
            return (
              <div
                key={group.id}
                className="rounded-2xl border border-white/[0.09] bg-[#0C1018] p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-white">
                    {group.title}
                  </h3>
                  <Icon className="h-4 w-4 text-sky-300" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-[#121826] px-3.5 py-1.5 text-xs font-medium text-slate-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop 3-Column Bento */}
        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon =
              GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2;
            return (
              <Reveal key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col rounded-3xl border border-white/[0.09] bg-[#0C1018] p-6 transition hover:border-sky-400/30">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-sky-300">
                      {group.eyebrow}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    {group.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#121826] px-3.5 py-1.5 text-xs font-medium text-slate-100 transition hover:border-sky-400/35 hover:text-sky-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
