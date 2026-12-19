import { Scene3D } from "@/components/Scene3D";
import { ScrollChrome } from "@/components/ScrollChrome";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesStackSection } from "@/components/ServicesStackSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { getFaqJsonLd } from "@/lib/schema";

export default function HomePage() {
  const faqJsonLd = getFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Scene3D />
      <ScrollChrome />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ServicesStackSection />
        <FaqSection />
        <ContactSection />
      </main>
    </>
  );
}
