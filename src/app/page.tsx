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
  "Flowba",
  "WhisperFlow AI",
  "ONLYUS",
  "BARMO",
  "Looplab",
  "Voice AI",
  "Creative Tech",
];

export default function HomePage() {
  return (
    <>
      <ScrollChrome />
      <main>
        <HeroSection />

        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[#292F3B] bg-[#08090D] py-5 whitespace-nowrap"
        >
          <div className="animate-marquee inline-flex items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="mx-7 font-display text-2xl font-bold tracking-tight text-transparent sm:text-4xl"
                  style={{ WebkitTextStroke: "1px rgba(168, 176, 189, 0.38)" }}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        <CinemaShowcase />
        <AboutSection />
        <ProjectsSection />
        <div id="lab">
          <SkillsSection />
          <JourneyAndExperiments />
        </div>
        <InterestsAndVision />
        <ContactSection />
      </main>
    </>
  );
}
