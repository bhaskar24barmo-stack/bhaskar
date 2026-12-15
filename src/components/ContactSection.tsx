import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  return (
    <>
      <section id="contact" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors duration-300 hover:border-white/[0.15] sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(59,130,246,0.11),transparent)]"
              />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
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
                  <p className="mt-3 text-sm text-zinc-300">
                    Email:{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-blue-400 underline decoration-blue-400/40 underline-offset-4 transition-colors hover:text-blue-300"
                    >
                      {PROFILE.email}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label={`Send an email to ${PROFILE.email}`}
                    className="btn-shine inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(37,99,235,0.32),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-[0_12px_30px_rgba(37,99,235,0.42),inset_0_1px_0_0_rgba(255,255,255,0.3)] active:scale-[0.98] motion-reduce:transform-none"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Send a message
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Bhaskar Reddy on LinkedIn"
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-white motion-reduce:transform-none"
                  >
                    {PROFILE.linkedinLabel}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200 motion-reduce:transform-none"
                    />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Bhaskar Reddy on GitHub"
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-white motion-reduce:transform-none"
                  >
                    {PROFILE.githubLabel}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200 motion-reduce:transform-none"
                    />
                  </a>

                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Bhaskar Reddy on Instagram"
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-white motion-reduce:transform-none"
                  >
                    {PROFILE.instagramLabel}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200 motion-reduce:transform-none"
                    />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="py-8 text-xs text-zinc-400">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.role}
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-5">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <Link href="/about" className="transition-colors hover:text-white">
              About
            </Link>
            <Link
              href="/#projects"
              className="transition-colors hover:text-white"
            >
              Projects
            </Link>
            <Link
              href="/#contact"
              className="transition-colors hover:text-white"
            >
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
