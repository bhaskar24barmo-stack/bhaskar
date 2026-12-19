import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE, PROJECTS, getWhatsAppHref } from "@/data/portfolio";
import { MagneticButton } from "@/components/MagneticButton";

export function ContactSection() {
  const whatsappHref = getWhatsAppHref(
    "Hi Bhaskar, I saw your portfolio and BARMO studio and would like to discuss a project."
  );

  const marqueeItems = [...PROJECTS, ...PROJECTS];

  return (
    <>
      <section id="contact" className="pb-16 pt-4 sm:pb-20 lg:pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 xl:max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#101218]/90 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09),0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-9 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(34,211,238,0.1),transparent)]"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
                  05 — Start a Project
                </p>
                <h2 className="mt-2.5 text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                  Let&apos;s build something ambitious.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                  {PROFILE.contactDescription}
                </p>
                <p className="mt-3 text-sm text-slate-300">
                  Email:{" "}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 transition-colors hover:text-cyan-200"
                  >
                    {PROFILE.email}
                  </a>
                </p>
              </div>

              <div className="flex flex-col items-stretch gap-3 sm:items-end">
                <MagneticButton
                  href="/contact"
                  className="btn-shine gap-2 rounded-2xl bg-cyan-400 px-7 py-4 text-sm font-semibold text-[#09090B] shadow-[0_10px_34px_rgba(34,211,238,0.3)] transition hover:bg-cyan-300"
                >
                  <span>Start a project</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </MagneticButton>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label={`Send an email to ${PROFILE.email}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 text-cyan-400" />
                    Email
                  </a>

                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Contact BARMO on WhatsApp Business"
                      className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#09090B]/90 px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                    >
                      WhatsApp
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-cyan-400" />
                    </a>
                  )}

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Bhaskar Reddy on LinkedIn"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                  >
                    LinkedIn
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Bhaskar Reddy on GitHub"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                  >
                    GitHub
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label="Bhaskar Reddy on Instagram (@_barmo_24)"
                    className="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#09090B]/90 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white sm:col-span-1"
                  >
                    Instagram
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>

            {/* Project names marquee */}
            <div
              aria-label="Portfolio project index"
              className="relative mt-8 overflow-hidden border-t border-white/[0.08] pt-5"
            >
              <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
                {marqueeItems.map((proj, idx) => (
                  <Link
                    key={`${proj.slug}-${idx}`}
                    href={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-3 transition-colors hover:text-cyan-300"
                  >
                    <span className="h-1 w-1 rounded-full bg-cyan-400/80" />
                    <span>{proj.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="pb-24 pt-6 text-xs text-slate-400 lg:pb-10">
        <div
          aria-hidden="true"
          className="mx-auto mb-8 h-px max-w-5xl bg-gradient-to-r from-transparent via-white/[0.08] to-transparent xl:max-w-6xl"
        />
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:grid-cols-[1.2fr_1fr_1fr] sm:px-6 lg:px-8 xl:max-w-6xl">
          <div>
            <p className="text-sm font-semibold text-white">
              © {PROFILE.name} · BARMO
            </p>
            <p className="mt-2 max-w-xs leading-relaxed text-slate-400">
              AI Builder, App Developer &amp; Founder of BARMO. Building
              software products and practical AI tools.
            </p>
          </div>

          <nav
            aria-label="Footer studio navigation"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-col"
          >
            <span className="col-span-2 font-semibold uppercase tracking-wider text-slate-300">
              Platform
            </span>
            <Link href="/about" className="py-1 transition-colors hover:text-white">
              About Bhaskar
            </Link>
            <Link href="/barmo" className="py-1 transition-colors hover:text-white">
              About BARMO
            </Link>
            <Link href="/services" className="py-1 transition-colors hover:text-white">
              Services
            </Link>
            <Link href="/projects" className="py-1 transition-colors hover:text-white">
              Projects
            </Link>
            <Link href="/experiments" className="py-1 transition-colors hover:text-white">
              AI Experiments
            </Link>
            <Link href="/insights" className="py-1 transition-colors hover:text-white">
              Insights
            </Link>
          </nav>

          <nav
            aria-label="Footer projects and profiles"
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-col"
          >
            <span className="col-span-2 font-semibold uppercase tracking-wider text-slate-300">
              Projects &amp; Profiles
            </span>
            <Link href="/projects/flowba" className="py-1 transition-colors hover:text-white">
              Flowba
            </Link>
            <Link href="/projects/onlyus" className="py-1 transition-colors hover:text-white">
              ONLYUS
            </Link>
            <Link href="/projects/barmo-ar" className="py-1 transition-colors hover:text-white">
              BARMO AR
            </Link>
            <Link href="/projects/barmo-vr" className="py-1 transition-colors hover:text-white">
              BARMO VR
            </Link>
            <Link href="/projects/looplab" className="py-1 transition-colors hover:text-white">
              Looplab
            </Link>
            <Link href="/projects/voice-crm" className="py-1 transition-colors hover:text-white">
              Voice CRM
            </Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
