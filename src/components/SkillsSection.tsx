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
      className="relative border-b border-[#292F3B] bg-[#11141B] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8DFF]">
                03 // Lab &amp; Stack
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-5xl">
                What I Build With.
              </h2>
            </div>
            <p className="max-w-xs text-xs text-[#A8B0BD] sm:text-sm">
              Languages, domains, and tools I use, learn, and explore.
            </p>
          </div>
        </Reveal>

        {/* Mobile Segmented Switcher */}
        <div className="mt-6 flex gap-1.5 rounded-2xl border border-[#292F3B] bg-[#08090D] p-1 lg:hidden">
          {SKILL_GROUPS.map((group) => {
            const active = mobileTab === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setMobileTab(group.id)}
                className={`flex-1 rounded-xl px-2.5 py-2 font-label text-xs font-semibold transition ${
                  active
                    ? "bg-[#4D8DFF] text-[#08090D]"
                    : "text-[#A8B0BD] hover:text-[#F5F7FA]"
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
                className="rounded-2xl border border-[#292F3B] bg-[#151923] p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                    {group.title}
                  </h3>
                  <Icon className="h-4 w-4 text-[#4D8DFF]" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#292F3B] bg-[#11141B] px-3.5 py-1.5 font-label text-xs font-semibold text-[#F5F7FA]"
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
                <div className="flex h-full flex-col rounded-3xl border border-[#292F3B] bg-[#151923] p-6 transition hover:border-[#4D8DFF]/50">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4D8DFF]">
                      {group.eyebrow}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#292F3B] bg-[#11141B] text-[#4D8DFF]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F7FA]">
                    {group.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#292F3B] bg-[#11141B] px-3.5 py-1.5 font-label text-xs font-semibold text-[#F5F7FA] transition hover:border-[#4D8DFF]"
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
