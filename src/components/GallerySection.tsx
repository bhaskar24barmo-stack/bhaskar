import Image from "next/image";
import { Reveal } from "@/components/Reveal";

export interface GalleryPhoto {
  src: string;
  alt: string;
}

export function GallerySection({ photos }: { photos: GalleryPhoto[] }) {
  if (photos.length === 0) return null;

  return (
    <section
      id="gallery"
      className="border-t border-zinc-900 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Photos
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Moments behind the builds.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {photos.map((photo, idx) => (
            <Reveal key={photo.src} delay={idx * 0.04}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-800 bg-[#121215]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 46vw, 310px"
                  className="object-cover object-top transition duration-300 hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
