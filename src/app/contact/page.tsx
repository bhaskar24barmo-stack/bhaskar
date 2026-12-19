import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { InquiryForm } from "@/components/InquiryForm";
import { PROFILE, getWhatsAppHref } from "@/data/portfolio";

const CONTACT_TITLE = "Contact & Request a Quote | Bhaskar Reddy × BARMO";
const CONTACT_DESCRIPTION =
  "Start a project with Bhaskar Reddy and BARMO. Request a quote for websites, AI chatbots, Android apps, SaaS MVPs, or workflow automation.";

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/contact",
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    images: [{ url: "/assets/og.jpg", alt: "Contact Bhaskar Reddy × BARMO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    images: ["/assets/og.jpg"],
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const whatsappHref = getWhatsAppHref(
    "Hi Bhaskar, I would like to discuss a software or AI project with BARMO."
  );

  return (
    <>
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content" className="animate-page-fade">
        <section className="mx-auto max-w-5xl px-5 pb-24 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Back to homepage
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                Bhaskar Reddy × BARMO
              </p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                Start a Project
              </h1>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                Whether you need a fast Next.js website, an AI customer chatbot,
                an Android app, a SaaS MVP, or workflow automation, share what
                you are building and I will reply directly.
              </p>

              <div className="mt-7 space-y-4 rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-5 text-sm">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 inline-flex items-center gap-2 font-medium text-blue-400 hover:text-blue-300"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    {PROFILE.email}
                  </a>
                </div>

                {whatsappHref && (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                      WhatsApp Business
                    </p>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 font-medium text-zinc-200 hover:text-white"
                    >
                      Message on WhatsApp
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-zinc-400" />
                    </a>
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                    Official Profiles
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25 hover:text-white"
                    >
                      LinkedIn
                      <ArrowUpRight aria-hidden="true" className="h-3 w-3 text-zinc-400" />
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25 hover:text-white"
                    >
                      GitHub
                      <ArrowUpRight aria-hidden="true" className="h-3 w-3 text-zinc-400" />
                    </a>
                    <a
                      href={PROFILE.instagram}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#09090B] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25 hover:text-white"
                    >
                      Instagram (@_barmo_24)
                      <ArrowUpRight aria-hidden="true" className="h-3 w-3 text-zinc-400" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <InquiryForm defaultService={service} />
          </div>
        </section>
      </main>
    </>
  );
}
