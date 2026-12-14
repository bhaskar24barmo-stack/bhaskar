"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative border-b border-[#292F3B] bg-[#08090D] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.08fr] lg:items-end">
              <div>
                <p className="font-label text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8DFF]">
                  08 // Contact
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold leading-[1.06] tracking-tight text-[#F5F7FA] sm:text-5xl">
                  Have an Idea? Let&apos;s Build Something.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A8B0BD] sm:text-base">
                  Always open to connecting with builders, engineers, and
                  creative minds exploring AI and software.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4D8DFF] to-[#8B5CF6] px-5 py-3 font-label text-sm font-semibold text-[#08090D] transition hover:brightness-110"
                  >
                    <Mail className="h-4 w-4" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-[#292F3B] bg-[#151923] px-4 py-3 font-label text-sm font-semibold text-[#F5F7FA] transition hover:border-[#4D8DFF]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#A8B0BD]" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-[#292F3B] rounded-3xl border border-[#292F3B] bg-[#151923]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between gap-4 p-5 transition hover:bg-[#11141B] sm:p-6"
                >
                  <div>
                    <p className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8B0BD]">
                      Email
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#F5F7FA] transition group-hover:text-[#4D8DFF] sm:text-2xl">
                      {PROFILE.email}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A8B0BD] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4D8DFF]" />
                </a>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-5 transition hover:bg-[#11141B] sm:p-6"
                >
                  <div>
                    <p className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8B0BD]">
                      Instagram
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#F5F7FA] transition group-hover:text-[#4D8DFF] sm:text-2xl">
                      {PROFILE.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A8B0BD] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4D8DFF]" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-5 transition hover:bg-[#11141B] sm:p-6"
                >
                  <div>
                    <p className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A8B0BD]">
                      GitHub
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-[#F5F7FA] transition group-hover:text-[#4D8DFF] sm:text-2xl">
                      {PROFILE.githubHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#A8B0BD] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4D8DFF]" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-[#08090D] pb-24 pt-10 text-sm text-[#A8B0BD] md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display font-bold text-[#F5F7FA]">
              {PROFILE.name}{" "}
              <span className="font-normal text-[#A8B0BD]">
                · Young Tech Entrepreneur
              </span>
            </p>
            <p className="mt-1 text-xs text-[#A8B0BD]/75">
              © {new Date().getFullYear()} {PROFILE.name}.{" "}
              {PROFILE.closingStatement}
            </p>
          </div>

          <div className="flex flex-wrap gap-5 font-label text-xs font-semibold text-[#A8B0BD]">
            <a href="#top" className="transition hover:text-[#4D8DFF]">
              Home
            </a>
            <a href="#about" className="transition hover:text-[#4D8DFF]">
              About
            </a>
            <a href="#projects" className="transition hover:text-[#4D8DFF]">
              Projects
            </a>
            <a href="#lab" className="transition hover:text-[#4D8DFF]">
              Lab
            </a>
            <a href="#contact" className="transition hover:text-[#4D8DFF]">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
