"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const reduced = useReducedMotion();

  const openEmail = () => {
    const [user, domain] = PROFILE.mailParts;
    window.location.href = `mailto:${user}@${domain}`;
  };

  return (
    <>
      <section id="contact" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
              />

              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                    03 — Contact
                  </p>
                  <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    {PROFILE.contactHeading}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    {PROFILE.contactDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    onClick={openEmail}
                    whileHover={reduced ? undefined : { y: -2 }}
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(59,130,246,0.28),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-colors hover:bg-blue-400"
                  >
                    <Mail className="h-4 w-4" />
                    Send a message
                  </motion.button>

                  <motion.a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="me noopener noreferrer"
                    whileHover={reduced ? undefined : { y: -2 }}
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/25 hover:text-white"
                  >
                    {PROFILE.linkedinLabel}
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                  </motion.a>

                  <motion.a
                    href={PROFILE.github}
                    target="_blank"
                    rel="me noopener noreferrer"
                    whileHover={reduced ? undefined : { y: -2 }}
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/25 hover:text-white"
                  >
                    {PROFILE.githubLabel}
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                  </motion.a>

                  <motion.a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="me noopener noreferrer"
                    whileHover={reduced ? undefined : { y: -2 }}
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-colors hover:border-white/25 hover:text-white"
                  >
                    {PROFILE.instagramLabel}
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
                  </motion.a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="py-8 text-xs text-zinc-500">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
          </span>
          <div className="flex flex-wrap gap-5">
            <Link href="/" className="transition-colors hover:text-zinc-300">
              Home
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-zinc-300"
            >
              About
            </Link>
            <Link
              href="/#projects"
              className="transition-colors hover:text-zinc-300"
            >
              Projects
            </Link>
            <Link
              href="/#contact"
              className="transition-colors hover:text-zinc-300"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
