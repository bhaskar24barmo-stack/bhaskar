import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { ContactSection } from "@/components/ContactSection";

const PROJECTS_TITLE =
  "Projects & Case Studies | Bhaskar Reddy × BARMO";
const PROJECTS_DESCRIPTION =
  "Explore Flowba, ONLYUS, BARMO, BARMO AR (COME RA), BARMO VR, Looplab, and Voice CRM—live products and experimental prototypes by Bhaskar Reddy.";

export const metadata: Metadata = {
  title: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/projects",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    images: [{ url: "/assets/og.jpg", alt: "Projects built by Bhaskar Reddy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    images: ["/assets/og.jpg"],
  },
};

export default function ProjectsPage() {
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
              Portfolio &amp; Case Studies
            </p>
            <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Projects by Bhaskar Reddy
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-300">
              Clear separation between live deployed products, V1 releases, and
              experimental prototypes across AI, Android, Web, AR, and VR.
            </p>
          </div>

          <div className="mt-9">
            <ProjectsCatalog />
          </div>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
