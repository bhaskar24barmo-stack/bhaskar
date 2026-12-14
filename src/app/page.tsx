import { ScrollChrome } from "@/components/ScrollChrome";
import { HeroSection } from "@/components/HeroSection";
import { CinemaShowcase } from "@/components/CinemaShowcase";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { JourneyAndExperiments } from "@/components/JourneyAndExperiments";
import { InterestsAndVision } from "@/components/InterestsAndVision";
import { ContactSection } from "@/components/ContactSection";

const MARQUEE_ITEMS = [
  "WhisperFlow AI",
  "Flowba",
  "ONLYUS",
  "BARMO",
  "Looplab",
  "Voice AI",
  "Android & Web",
];

export default function HomePage() {
  return (
    <>
      <ScrollChrome />
      <main>
        <HeroSection />

        {/* Subtle kinetic brand marquee */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-white/[0.08] bg-[#05070C] py-5 whitespace-nowrap"
        >
          <div className="animate-marquee inline-flex items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="mx-7 font-display text-2xl font-bold tracking-tight text-transparent sm:text-4xl"
                  style={{ WebkitTextStroke: "1px rgba(148, 163, 184, 0.38)" }}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        <CinemaShowcase />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneyAndExperiments />
        <InterestsAndVision />
        <ContactSection />
      </main>
    </>
  );
}
