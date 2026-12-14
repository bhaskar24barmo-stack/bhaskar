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
      // Fallback ignored if clipboard unavailable
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative border-b border-white/[0.08] bg-[#06080E] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
              <div>
                <p className="font-mono-label text-xs uppercase tracking-[0.2em] text-sky-300">
                  09 // Contact &amp; Collaboration
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
                  Have an Idea? Let&apos;s Build Something Meaningful.
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-300">
                  Always open to connecting with fellow builders, engineers,
                  designers, and curious minds exploring AI and product craft.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
                  >
                    <Mail className="h-4 w-4" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-slate-400" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/[0.08] rounded-3xl border border-white/[0.09] bg-[#0B0E16]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between gap-4 p-6 transition hover:bg-white/[0.03]"
                >
                  <div>
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white transition group-hover:text-sky-300 sm:text-2xl">
                      {PROFILE.email}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-6 transition hover:bg-white/[0.03]"
                >
                  <div>
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      GitHub
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white transition group-hover:text-sky-300 sm:text-2xl">
                      {PROFILE.githubHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
                </a>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-6 transition hover:bg-white/[0.03]"
                >
                  <div>
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Instagram
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white transition group-hover:text-sky-300 sm:text-2xl">
                      {PROFILE.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="bg-[#040507] py-10 text-sm text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display font-bold text-white">
              {PROFILE.name}{" "}
              <span className="font-normal text-slate-400">
                · {PROFILE.title}
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.closingStatement}
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-xs font-medium text-slate-300">
            <a href="#reel" className="transition hover:text-sky-300">
              Vision Reel
            </a>
            <a href="#about" className="transition hover:text-sky-300">
              About
            </a>
            <a href="#skills" className="transition hover:text-sky-300">
              Skills
            </a>
            <a href="#projects" className="transition hover:text-sky-300">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-sky-300">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
