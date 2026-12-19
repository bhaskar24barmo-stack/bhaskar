import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { RevealText } from "@/components/RevealText";
import { TiltCard } from "@/components/TiltCard";
import { SERVICES } from "@/data/business";
import { getFaqJsonLd, getServicesJsonLd } from "@/lib/schema";

const SERVICES_TITLE =
  "BARMO Services | Websites, AI Chatbots, Mobile Apps & SaaS MVPs";
const SERVICES_DESCRIPTION =
  "Work with Bhaskar Reddy and BARMO on business websites, AI chatbots, Android apps, SaaS MVPs, workflow automation, and internal AI tools.";

export const metadata: Metadata = {
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/services",
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    images: [{ url: "/assets/og.jpg", alt: "BARMO Software and AI Services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    images: ["/assets/og.jpg"],
  },
};

export default function ServicesPage() {
  const servicesJsonLd = getServicesJsonLd();
  const faqJsonLd = getFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content" className="animate-page-fade">
        <section className="mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Back to homepage
          </Link>

          <div className="mt-7 max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
              BARMO Studio Services
            </p>
            <RevealText
              as="h1"
              mode="mask"
              text="Practical Software & AI Solutions Built to Solve Real Business Problems"
              className="text-hero-gradient mt-2.5 pb-1 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
            />
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Every engagement starts with a clear problem, a focused build scope,
              and transparent deliverables. Choose a service below or request a
              custom quote tailored to your timeline.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {SERVICES.map((service) => (
              <TiltCard key={service.id} intensity={4} className="rounded-2xl">
                <article
                  id={service.id}
                  className="rounded-2xl border border-white/[0.09] bg-[#101218]/90 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07),0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8"
                >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                    Service {service.number}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/[0.09] bg-[#09090B] px-3 py-1 text-xs font-medium text-zinc-300">
                      Timeline: {service.typicalTimeline}
                    </span>
                    <span className="rounded-full border border-blue-500/35 bg-blue-500/15 px-3 py-1 text-xs font-medium text-blue-300">
                      {service.engagementModel}
                    </span>
                  </div>
                </div>

                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                  {service.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {service.tagline}
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.07] bg-[#09090B]/90 p-5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      What problem it solves
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {service.problem}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.07] bg-[#09090B]/90 p-5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                      Who needs it
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {service.audience}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      What BARMO delivers
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <CheckCircle2
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Business benefits
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                  <span className="text-xs text-zinc-400">
                    Scoped directly with Bhaskar Reddy — no inflated agency retainers.
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                    className="btn-shine inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-[#09090B] transition hover:bg-cyan-300"
                  >
                    Inquire about {service.shortTitle}
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
              </TiltCard>
            ))}
          </div>
        </section>

        <FaqSection />
        <ContactSection />
      </main>
    </>
  );
}
