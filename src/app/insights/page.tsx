import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ContactSection } from "@/components/ContactSection";
import { INSIGHTS } from "@/data/business";

const INSIGHTS_TITLE = "Insights & Engineering Notes | Bhaskar Reddy × BARMO";
const INSIGHTS_DESCRIPTION =
  "Engineering notes from Bhaskar Reddy on Flowba voice AI, BARMO AR (COME RA) WebXR, BARMO VR Kotlin passthrough, and practical AI automation.";

export const metadata: Metadata = {
  title: INSIGHTS_TITLE,
  description: INSIGHTS_DESCRIPTION,
  alternates: { canonical: "/insights" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/insights",
    title: INSIGHTS_TITLE,
    description: INSIGHTS_DESCRIPTION,
    images: [{ url: "/assets/og.jpg", alt: "Insights by Bhaskar Reddy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: INSIGHTS_TITLE,
    description: INSIGHTS_DESCRIPTION,
    images: ["/assets/og.jpg"],
  },
};

export default function InsightsPage() {
  return (
    <>
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content" className="animate-page-fade">
        <section className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            Back to homepage
          </Link>

          <div className="mt-7 max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
              Blog &amp; Engineering Notes
            </p>
            <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Insights from Building Products &amp; AI Tools
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-300">
              Honest build notes on Android voice assistants, real-world camera
              multiplayer, mixed-reality shaders, and pragmatic software
              automation for businesses.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {INSIGHTS.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] transition-colors hover:border-white/[0.18]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-blue-400">
                      {article.category}
                    </span>
                    <span className="text-zinc-400">
                      {article.publishedLabel} · {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    <Link
                      href={`/insights/${article.slug}`}
                      className="transition-colors hover:text-blue-300"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
                  >
                    Read article
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
