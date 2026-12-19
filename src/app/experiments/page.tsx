import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";
import { PageBackdrop } from "@/components/PageBackdrop";
import { ScrollChrome } from "@/components/ScrollChrome";
import { ContactSection } from "@/components/ContactSection";
import { RevealText } from "@/components/RevealText";
import { TiltCard } from "@/components/TiltCard";
import { AI_EXPERIMENTS } from "@/data/business";
import { PROJECTS } from "@/data/portfolio";

const EXPERIMENTS_TITLE = "AI Experiments & Prototypes | Bhaskar Reddy × BARMO";
const EXPERIMENTS_DESCRIPTION =
  "Explore genuine AI, voice, AR, and mixed-reality prototypes built by Bhaskar Reddy—including BARMO AI OS, ChemVision AI, ProofAI, BARMO AR, and BARMO VR.";

export const metadata: Metadata = {
  title: EXPERIMENTS_TITLE,
  description: EXPERIMENTS_DESCRIPTION,
  alternates: { canonical: "/experiments" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/experiments",
    title: EXPERIMENTS_TITLE,
    description: EXPERIMENTS_DESCRIPTION,
    images: [{ url: "/assets/og.jpg", alt: "AI Experiments by Bhaskar Reddy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: EXPERIMENTS_TITLE,
    description: EXPERIMENTS_DESCRIPTION,
    images: ["/assets/og.jpg"],
  },
};

export default function ExperimentsPage() {
  const experimentalProjects = PROJECTS.filter(
    (p) => p.developmentStage === "Active Prototype" || p.developmentStage === "Prototype"
  );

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
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-400">
              <FlaskConical aria-hidden="true" className="h-3.5 w-3.5" />
              BARMO R&amp;D Lab
            </p>
            <RevealText
              as="h1"
              mode="mask"
              text="AI Experiments & Working Prototypes"
              className="text-hero-gradient mt-2.5 pb-1 text-3xl font-semibold tracking-[-0.03em] sm:text-5xl"
            />
            <p className="mt-3 text-base leading-relaxed text-zinc-300">
              Experimental builds testing voice agents, computer vision,
              edtech chemistry AI, and cryptographic audit trails. Every item
              below is clearly labeled as a prototype or R&amp;D build—not a
              finished commercial SaaS claim.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {AI_EXPERIMENTS.map((exp) => (
              <TiltCard key={exp.id} intensity={6} className="h-full rounded-2xl">
                <article
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101218]/88 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] backdrop-blur-md"
                >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#09090B]">
                    <Image
                      src={exp.image}
                      alt={exp.imageAlt}
                      fill
                      loading="lazy"
                      quality={85}
                      sizes="(max-width: 768px) 92vw, 310px"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-blue-400">
                      {exp.number}
                    </span>
                    <span className="rounded-full border border-white/[0.09] bg-[#09090B] px-2.5 py-0.5 text-[10px] font-medium text-zinc-300">
                      {exp.status}
                    </span>
                  </div>

                  <h2 className="mt-2 text-lg font-semibold text-white">
                    {exp.title}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">{exp.category}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {exp.summary}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                    <strong className="text-zinc-200">Explores:</strong>{" "}
                    {exp.whatItTests}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-white/[0.07] pt-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-[#09090B] px-2 py-0.5 text-[11px] text-zinc-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] leading-relaxed text-slate-400">
                    {exp.caveat}
                  </p>
                </div>
              </article>
              </TiltCard>
            ))}
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-semibold text-white">
              Hardware, Spatial &amp; Voice R&amp;D Case Studies
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {experimentalProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="rounded-2xl border border-white/[0.08] bg-[#101012]/80 p-5 transition-colors hover:border-white/[0.2]"
                >
                  <span className="text-[11px] font-medium text-blue-400">
                    {project.developmentStage} · {project.status}
                  </span>
                  <h3 className="mt-1.5 text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {project.summary}
                  </p>
                  <span className="mt-4 inline-block text-xs font-medium text-blue-400">
                    View technical case study →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
    </>
  );
}
