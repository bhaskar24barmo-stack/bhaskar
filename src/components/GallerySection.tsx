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
      className="border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-400">
                Gallery
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Photos
              </h2>
            </div>
            <p className="text-sm text-zinc-400">
              Outside the editor.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {photos.slice(0, 2).map((photo, idx) => (
            <Reveal key={photo.src} delay={idx * 0.05}>
              <div className="card-surface overflow-hidden rounded-2xl p-2">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-xl bg-[#0A0A0B]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 92vw, 460px"
                    className="object-cover object-top transition duration-300 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
