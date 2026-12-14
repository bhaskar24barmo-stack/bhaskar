import fs from "fs";
import path from "path";
import { ScrollChrome } from "@/components/ScrollChrome";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { GallerySection, type GalleryPhoto } from "@/components/GallerySection";
import { ContactSection } from "@/components/ContactSection";

function getGalleryPhotos(): GalleryPhoto[] {
  const galleryDir = path.join(process.cwd(), "public", "assets", "gallery");
  if (!fs.existsSync(galleryDir)) return [];

  const imageExt = /\.(jpe?g|png|webp|avif)$/i;
  return fs
    .readdirSync(galleryDir)
    .filter((file) => imageExt.test(file))
    .sort()
    .map((file) => ({
      src: `/assets/gallery/${file}`,
      alt: `Bhaskar photo — ${file.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")}`,
    }));
}

export default function HomePage() {
  const galleryPhotos = getGalleryPhotos();

  return (
    <>
      <ScrollChrome />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <GallerySection photos={galleryPhotos} />
        <ContactSection />
      </main>
    </>
  );
}
