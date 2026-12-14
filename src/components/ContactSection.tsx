"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const openEmail = () => {
    const [user, domain] = PROFILE.mailParts;
    window.location.href = `mailto:${user}@${domain}`;
  };

  return (
    <>
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Reveal>
            <div className="card-surface flex flex-col justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-400">
                  Contact
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                  Let&apos;s build something.
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Open to collaborations, feedback, and tech ideas.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openEmail}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-400"
                >
                  <Mail className="h-4 w-4" />
                  Send a message
                </button>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0A0A0B] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                >
                  {PROFILE.instagramLabel}
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0A0A0B] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                >
                  {PROFILE.githubLabel}
                  <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] py-8 text-xs text-zinc-500">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <div className="flex gap-5">
            <a href="#top" className="transition hover:text-zinc-300">
              Home
            </a>
            <a href="#about" className="transition hover:text-zinc-300">
              About
            </a>
            <a href="#projects" className="transition hover:text-zinc-300">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-zinc-300">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
