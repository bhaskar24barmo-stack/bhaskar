import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ContactSection } from "@/components/ContactSection";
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

  const title = `${project.title} by ${PROFILE.name} | ${PROFILE.role}`;
  const url = `/projects/${project.slug}`;

  return {
    title,
    description: project.summary,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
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
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PROFILE.name,
          url: `${SITE_URL}/`,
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
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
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
      <main>
        <article className="mx-auto max-w-4xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all projects
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-blue-400">
              {project.number} — {project.category}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                project.isPrimaryStatus
                  ? "border border-blue-500/30 bg-blue-500/10 text-blue-400"
                  : "border border-white/[0.08] bg-[#101012] text-zinc-400"
              }`}
            >
              {project.status}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            {project.officialName}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-400"
              >
                Visit Live Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubHref && (
              <a
                href={project.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101012]/90 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
              >
                GitHub Repository
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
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
                <ArrowUpRight className="h-4 w-4 text-zinc-400" />
              </a>
            )}
          </div>

          <div className="mt-9 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101012] p-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#09090B]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 896px) 94vw, 860px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                Problem Addressed
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                Why It Was Built
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                {project.purpose}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {project.overview}
            </p>

            <h3 className="mt-7 text-base font-semibold text-white">
              Documented Capabilities
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {project.caveat && (
              <p className="mt-6 rounded-xl border border-white/[0.08] bg-[#09090B]/90 px-4 py-3 text-xs leading-relaxed text-zinc-400">
                Note: {project.caveat}
              </p>
            )}

            <h3 className="mt-7 text-base font-semibold text-white">
              Technologies Used or Explored
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-[#09090B]/90 px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </article>

        <ContactSection />
      </main>
    </>
  );
}
