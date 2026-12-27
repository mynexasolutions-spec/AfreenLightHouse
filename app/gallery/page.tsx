import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { Reveal } from "@/components/reveal";
import { galleryPhotos } from "@/lib/images";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of wedding lighting, entrance gates, stages and event decoration by Afreen Light House, Ramnagar.",
};

export default function GalleryPage() {
  return (
    <main>
      <Reveal />
      <section className="bg-linear-to-br from-maroon-dark to-[#6d1424] text-ivory">
        <div className="container-main py-[clamp(2.5rem,5vw,6rem)] max-lg:text-center">
          <div className="mb-4 h-0.5 w-20 bg-gold max-lg:mx-auto" />
          <h1 className="text-h2">Our Gallery</h1>
          <p className="mt-2 max-lg:mx-auto">
            Stages, entrance gates, chandeliers and lawn setups. Tap a photo to
            see it full size.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container-main">
          <GalleryGrid photos={galleryPhotos()} />
        </div>
      </section>
    </main>
  );
}
