import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";
import { SectionHeading } from "@/components/section-heading";
import { VideoGrid } from "@/components/video-grid";
import { Reveal } from "@/components/reveal";
import { galleryPhotos } from "@/lib/images";
import { videos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and videos of wedding lighting, entrance gates, stages and event decoration by Afreen Light House, Ramnagar.",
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
          <div className="mt-5 flex flex-wrap gap-3 max-lg:justify-center">
            <a href="#photos" className="btn btn-gold">
              Photos
            </a>
            <a href="#videos" className="btn btn-gold">
              Videos
            </a>
          </div>
        </div>
      </section>
      <section id="photos" className="section">
        <div className="container-main">
          <GalleryGrid photos={galleryPhotos()} />
        </div>
      </section>
      <section id="videos" className="section pt-0">
        <div className="container-main">
          <SectionHeading label="Videos" title="See Our Lights in Action" />
          <VideoGrid videos={videos} />
        </div>
      </section>
    </main>
  );
}
