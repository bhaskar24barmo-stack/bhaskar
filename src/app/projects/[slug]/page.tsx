import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Compass } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ContactSection } from "@/components/ContactSection";
import { RevealText } from "@/components/RevealText";
import { MagneticButton } from "@/components/MagneticButton";
import { PROFILE, PROJECTS, SITE_URL, getProjectBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: `Project Not Found | ${PROFILE.name}`,
    };
  }

  const title = `${project.officialName} – Case Study | ${PROFILE.name} × BARMO`;
  const url = `/projects/${project.slug}`;

  return {
    title,
    description: project.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url,
      title,
      description: project.summary,
      images: [
        {
          url: project.image.endsWith(".svg") ? "/assets/og.jpg" : project.image,
          alt: project.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/projects/${project.slug}#work`,
        name: project.officialName,
        description: project.summary,
        url: `${SITE_URL}/projects/${project.slug}`,
        sameAs: project.href ? [project.href] : undefined,
        author: {
          "@id": `${SITE_URL}/#person`,
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        keywords: project.technologies.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: PROFILE.name,
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkJsonLd) }}
      />
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content" className="animate-page-fade">
        <article className="mx-auto max-w-4xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16">
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-400">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              All projects
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/" className="transition-colors hover:text-white">
              Back to homepage
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
              {project.number} — {project.category}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                project.isPrimaryStatus
                  ? "border border-blue-500/35 bg-blue-500/15 text-blue-300"
                  : "border border-white/[0.08] bg-[#101012] text-zinc-300"
              }`}
            >
              {project.developmentStage} · {project.status}
            </span>
          </div>

          <RevealText
            as="h1"
            mode="mask"
            text={project.officialName}
            className="text-hero-gradient mt-3 pb-1 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
          />

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.href && (
              <MagneticButton
                href={project.href}
                external
                ariaLabel={`Visit live ${project.title} site`}
                className="btn-shine gap-1.5 rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-colors hover:bg-cyan-300"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </MagneticButton>
            )}
            {project.githubHref && (
              <a
                href={project.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} GitHub repository`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101012]/90 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                GitHub Repository
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-zinc-400" />
              </a>
            )}
            {project.extraGithubHref && (
              <a
                href={project.extraGithubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101012]/90 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                {project.extraGithubLabel ?? "Related Repo"}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-zinc-400" />
              </a>
            )}
          </div>

          {/* Screenshots & Demonstrations */}
          <section className="mt-9">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Screenshots &amp; Visual Demonstration
            </h2>
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101012] p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#09090B]">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority
                  unoptimized={project.image.endsWith(".svg")}
                  quality={85}
                  sizes="(max-width: 896px) 94vw, 840px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <ul className="mt-3 flex flex-wrap gap-3 text-xs text-zinc-400">
              {project.demonstrations.map((demo) => (
                <li
                  key={demo}
                  className="rounded-lg border border-white/[0.07] bg-[#101012]/80 px-3 py-1.5 text-zinc-300"
                >
                  {demo}
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-10 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <section className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                  Problem Being Solved
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {project.problem}
                </p>
              </section>

              <section className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                  Development Progress
                </h2>
                <p className="mt-2.5 text-sm font-medium text-white">
                  {project.developmentStage} · {project.outcome}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {project.progress}
                </p>
              </section>
            </div>

            <section className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-white">
                Project Overview &amp; Features
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.overview}
              </p>

              <ul className="mt-5 space-y-2.5">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {project.caveat && (
                <p className="mt-6 rounded-xl border border-white/[0.08] bg-[#09090B]/90 px-4 py-3 text-xs leading-relaxed text-zinc-400">
                  Scope &amp; Requirements Note: {project.caveat}
                </p>
              )}
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6">
                <h2 className="text-lg font-semibold text-white">
                  Technology Used
                </h2>
                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label={`${project.title} technology stack`}
                >
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-[#09090B]/90 px-3 py-1.5 text-xs font-medium text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6">
                <h2 className="text-lg font-semibold text-white">
                  Future Roadmap
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {project.roadmap.map((step) => (
                    <li
                      key={step}
                      className="flex items-start gap-2.5 text-sm text-zinc-300"
                    >
                      <Compass
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </article>

        <ContactSection />
      </main>
    </>
  );
}
