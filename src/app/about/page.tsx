import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ContactSection } from "@/components/ContactSection";
import { PROFILE, PROJECTS, SITE_URL } from "@/data/portfolio";

const ABOUT_TITLE = "About Bhaskar Reddy | AI Builder, App Developer & Founder of BARMO";
const ABOUT_DESCRIPTION =
  "Meet Bhaskar Reddy, AI Builder, App Developer, and founder of BARMO creating Flowba, ONLYUS, BARMO AR, BARMO VR, Looplab, and custom business software.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: "/about",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: [
      {
        url: "/assets/about.jpg",
        width: 900,
        height: 1104,
        alt: "Portrait of Bhaskar Reddy, Android and AI developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: ["/assets/about.jpg"],
  },
};

export default function AboutPage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/about#profilepage`,
    url: `${SITE_URL}/about`,
    name: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    mainEntity: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      jobTitle: PROFILE.combinedRole,
      url: SITE_URL,
      image: `${SITE_URL}/assets/about.jpg`,
      sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.instagram],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <PageBackdrop />
      <ScrollChrome />
      <main id="main-content" className="animate-page-fade">
        <section className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-6 sm:pt-16">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to homepage
          </Link>

          <div className="mt-8 grid items-start gap-12 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
            <div className="mx-auto w-full max-w-[340px] md:sticky md:top-24 md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101012] shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
                <Image
                  src="/assets/about.jpg"
                  alt="Bhaskar Reddy, AI Builder, App Developer and Founder of BARMO"
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 768px) 340px, 360px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.08]"
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="Bhaskar Reddy on LinkedIn"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#101012]/85 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="Bhaskar Reddy on GitHub"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#101012]/85 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  GitHub
                  <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                </a>
                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label="Bhaskar Reddy on Instagram"
                  className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-[#101012]/85 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  Instagram
                  <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
                About {PROFILE.name}
              </p>
              <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.06]">
                {PROFILE.combinedRole}
              </h1>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
                {PROFILE.fullAboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#101012]/80 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
                <p className="text-[11px] font-medium uppercase tracking-wider text-blue-400">
                  Philosophy
                </p>
                <p className="mt-1.5 text-base font-medium text-white">
                  &ldquo;{PROFILE.philosophy}&rdquo;
                </p>
              </div>

              <div className="mt-9">
                <h2 className="text-lg font-semibold tracking-tight text-white">
                  Tech stack
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                  {PROFILE.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-[#101012]/85 px-3 py-1.5 text-xs font-medium text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h2 className="text-lg font-semibold tracking-tight text-white">
                  Projects
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {PROJECTS.map((project) => (
                    <Link
                      key={project.id}
                      href={`/projects/${project.slug}`}
                      className="rounded-xl border border-white/[0.08] bg-[#101012]/80 p-4 transition-colors hover:border-white/[0.2]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">
                          {project.title}
                        </span>
                        <span className="text-[11px] text-zinc-400">
                          {project.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">
                        {project.category}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
