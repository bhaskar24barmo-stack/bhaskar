import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE, getWhatsAppHref } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const whatsappHref = getWhatsAppHref(
    "Hi Bhaskar, I saw your portfolio and BARMO studio and would like to discuss a project."
  );

  return (
    <>
      <section id="contact" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0E17]/88 p-7 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-colors duration-300 hover:border-sky-400/25 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(56,189,248,0.11),transparent)]"
              />

              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
                    Start a Project
                  </p>
                  <h2 className="mt-2.5 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    {PROFILE.contactHeading}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-slate-400">
                    {PROFILE.contactDescription}
                  </p>
                  <p className="mt-3 text-sm text-slate-300">
                    Email:{" "}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium text-sky-400 underline decoration-sky-400/40 underline-offset-4 transition-colors hover:text-sky-300"
                    >
                      {PROFILE.email}
                    </a>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="btn-shine inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 text-sm font-medium text-white shadow-[0_8px_28px_rgba(37,99,235,0.36),inset_0_1px_0_0_rgba(255,255,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(56,189,248,0.4),inset_0_1px_0_0_rgba(255,255,255,0.32)] active:scale-[0.98] motion-reduce:transform-none"
                  >
                    Request a Quote
                  </Link>

                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label={`Send an email to ${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-zinc-400" />
                    Email
                  </a>

                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Contact BARMO on WhatsApp Business"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
                    >
                      WhatsApp
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-zinc-400"
                      />
                    </a>
                  )}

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
                    aria-label="Bhaskar Reddy on Instagram (@_barmo_24)"
                    className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-4 py-3 text-sm font-medium text-zinc-200 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-white motion-reduce:transform-none"
                  >
                    Instagram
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

      <footer className="py-10 text-xs text-zinc-400">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
        <div className="mx-auto grid max-w-5xl gap-8 px-5 sm:grid-cols-[1.2fr_1fr_1fr] sm:px-6">
          <div>
            <p className="text-sm font-semibold text-white">
              © {PROFILE.name} · BARMO
            </p>
            <p className="mt-2 max-w-xs leading-relaxed text-zinc-400">
              AI Builder, App Developer &amp; Founder of BARMO. Building
              software products and practical AI tools.
            </p>
          </div>

          <nav aria-label="Footer studio navigation" className="flex flex-col gap-2">
            <span className="font-semibold uppercase tracking-wider text-zinc-300">
              Platform
            </span>
            <Link href="/about" className="transition-colors hover:text-white">
              About Bhaskar Reddy
            </Link>
            <Link href="/barmo" className="transition-colors hover:text-white">
              About BARMO
            </Link>
            <Link href="/services" className="transition-colors hover:text-white">
              Services &amp; Quotes
            </Link>
            <Link href="/projects" className="transition-colors hover:text-white">
              Projects &amp; Case Studies
            </Link>
            <Link href="/experiments" className="transition-colors hover:text-white">
              AI Experiments
            </Link>
            <Link href="/insights" className="transition-colors hover:text-white">
              Insights
            </Link>
          </nav>

          <nav aria-label="Footer projects and profiles" className="flex flex-col gap-2">
            <span className="font-semibold uppercase tracking-wider text-zinc-300">
              Projects &amp; Profiles
            </span>
            <Link
              href="/projects/flowba"
              className="transition-colors hover:text-white"
            >
              Flowba
            </Link>
            <Link
              href="/projects/onlyus"
              className="transition-colors hover:text-white"
            >
              ONLYUS
            </Link>
            <Link
              href="/projects/barmo-ar"
              className="transition-colors hover:text-white"
            >
              BARMO AR (COME RA)
            </Link>
            <Link
              href="/projects/barmo-vr"
              className="transition-colors hover:text-white"
            >
              BARMO VR
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="me noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram (@_barmo_24)
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
