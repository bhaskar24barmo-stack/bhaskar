import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { OrbitTech3D } from "@/components/OrbitTech3D";
import { RevealText } from "@/components/RevealText";
import { TiltCard } from "@/components/TiltCard";
import { MagneticButton } from "@/components/MagneticButton";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { BARMO_FOCUS_AREAS, SERVICES } from "@/data/business";
import { PROFILE, SITE_URL } from "@/data/portfolio";

const BARMO_TITLE =
  "About BARMO | Technology & AI Innovation Studio by Bhaskar Reddy";
const BARMO_DESCRIPTION =
  "BARMO is Bhaskar Reddy's technology studio focused on AI development, custom web and mobile apps, SaaS MVPs, and business automation.";

export const metadata: Metadata = {
  title: BARMO_TITLE,
  description: BARMO_DESCRIPTION,
  alternates: { canonical: "/barmo" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/barmo",
    title: BARMO_TITLE,
    description: BARMO_DESCRIPTION,
    images: [{ url: "/assets/barmo.jpg", alt: "BARMO Studio founded by Bhaskar Reddy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: BARMO_TITLE,
    description: BARMO_DESCRIPTION,
    images: ["/assets/barmo.jpg"],
  },
};

export default function BarmoPage() {
  const barmoPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/barmo#aboutpage`,
    url: `${SITE_URL}/barmo`,
    name: BARMO_TITLE,
    description: BARMO_DESCRIPTION,
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(barmoPageJsonLd) }}
      />
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content">
        <section className="mx-auto max-w-5xl px-4 pb-14 pt-10 sm:px-6 sm:pt-16 lg:px-8 xl:max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Back to homepage
          </Link>

          <div className="mt-7 grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
                Technology &amp; AI Studio
              </p>
              <RevealText
                as="h1"
                mode="mask"
                text="BARMO"
                className="text-hero-gradient mt-2 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl"
              />
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                {PROFILE.barmo.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Founded by{" "}
                <Link
                  href="/about"
                  className="font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Bhaskar Reddy
                </Link>
                , BARMO unites original software R&amp;D with business-grade
                websites, AI chatbots, mobile apps, and workflow automation.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <MagneticButton
                  href="/services"
                  className="btn-shine gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-[#09090B] transition hover:bg-cyan-300"
                >
                  <span>Explore BARMO Services</span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </MagneticButton>
                <a
                  href={PROFILE.barmo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101218] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  Visit BARMO Live
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-cyan-300" />
                </a>
              </div>
            </div>

            <OrbitTech3D />
          </div>

          <div className="mt-12 rounded-2xl border border-white/[0.09] bg-[#101218]/85 p-6 backdrop-blur-md sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              Core Studio Focus Areas
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {BARMO_FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#09090B]/90 px-4 py-3 text-sm text-slate-200"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-cyan-400"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="text-2xl font-semibold text-white">
                How BARMO Helps Businesses
              </h2>
              <Link
                href="/contact"
                className="text-sm font-medium text-cyan-300 hover:text-cyan-200"
              >
                Request a custom quote →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {SERVICES.map((service) => (
                <TiltCard key={service.id} intensity={5} className="h-full rounded-2xl">
                  <div className="h-full rounded-2xl border border-white/[0.09] bg-[#101218]/88 p-5 backdrop-blur-md">
                    <span className="text-xs font-medium text-cyan-400">
                      {service.number}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-white">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">{service.tagline}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />
        <ContactSection />
      </main>
    </>
  );
}
