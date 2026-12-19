import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { SpatialCore3D } from "@/components/SpatialCore3D";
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
      <main id="main-content" className="animate-page-fade">
        <section className="mx-auto max-w-5xl px-5 pb-16 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Back to homepage
          </Link>

          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                Technology &amp; AI Studio
              </p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
                BARMO
              </h1>
              <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                {PROFILE.barmo.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Founded by{" "}
                <Link
                  href="/about"
                  className="font-medium text-blue-400 hover:text-blue-300"
                >
                  Bhaskar Reddy
                </Link>
                , BARMO bridges two connected tracks: shipping original software
                and AR/VR experiments, and partnering with businesses to deliver
                dependable websites, AI workflows, mobile apps, and SaaS MVPs.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="btn-shine inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-[0_6px_24px_rgba(37,99,235,0.32)] transition hover:bg-blue-500"
                >
                  Explore BARMO Services
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <a
                  href={PROFILE.barmo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101012] px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                >
                  Visit BARMO Live
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
            </div>

            <div className="relative h-72 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#080A0F] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <SpatialCore3D />
              <span className="pointer-events-none absolute bottom-3 left-4 text-[11px] font-medium uppercase tracking-widest text-zinc-400">
                BARMO Studio · Interactive Spatial Core
              </span>
            </div>
          </div>

          <div className="mt-14 rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              Core Studio Focus Areas
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {BARMO_FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#09090B]/90 px-4 py-3 text-sm text-zinc-200"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-blue-400"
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
                className="text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                Request a custom quote →
              </Link>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-5"
                >
                  <span className="text-xs font-medium text-blue-400">
                    {service.number}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-white">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300">{service.tagline}</p>
                </div>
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
