import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ContactSection } from "@/components/ContactSection";
import { INSIGHTS } from "@/data/business";
import { PROFILE, SITE_URL } from "@/data/portfolio";

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((item) => item.slug === slug);
  if (!article) return { title: `Article Not Found | ${PROFILE.name}` };

  const url = `/insights/${article.slug}`;
  return {
    title: `${article.title} | ${PROFILE.name}`,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url,
      title: article.title,
      description: article.excerpt,
      images: [{ url: "/assets/og.jpg", alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((item) => item.slug === slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    url: `${SITE_URL}/insights/${article.slug}`,
    author: {
      "@id": `${SITE_URL}/#person`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content" className="animate-page-fade">
        <article className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            All insights
          </Link>

          <p className="mt-7 text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
            {article.category} · {article.readTime}
          </p>
          <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            {article.excerpt}
          </p>

          <div className="mt-10 space-y-8 border-t border-white/[0.08] pt-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold text-white">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {article.relatedProjectSlug && (
            <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#101012]/85 p-5">
              <p className="text-xs uppercase tracking-wider text-zinc-400">
                Related Case Study
              </p>
              <Link
                href={`/projects/${article.relatedProjectSlug}`}
                className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300"
              >
                Explore the full case study
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          )}
        </article>

        <ContactSection />
      </main>
    </>
  );
}
