"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/lib/images";

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<string | null>(null);
  const photo = index === null ? null : photos[index];

  const move = (step: number) =>
    setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length));

  return (
    <>
      <ul className="grid grid-cols-2 gap-[clamp(0.75rem,1.6vw,2rem)] md:grid-cols-3">
        {photos.map(({ src, alt }, i) => (
          <li
            key={src}
            data-reveal
            className="max-md:last:odd:col-span-2 max-md:last:odd:mx-auto max-md:last:odd:w-1/2"
          >
            <button
              type="button"
              aria-label={`View photo: ${alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="relative block aspect-[5/6] w-full cursor-pointer overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt=""
                fill
                loading={i < 3 ? "eager" : "lazy"}
                sizes="(max-width: 767px) 46vw, 31vw"
                className="object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => {
          setIndex(null);
          setLoaded(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
        className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-black p-3 text-ivory backdrop:bg-black open:flex open:flex-col sm:p-5"
      >
        <div className="relative min-h-0 grow">
          {photo && (
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              onLoad={() => setLoaded(photo.src)}
              className={`object-contain transition duration-300 ease-out ${loaded === photo.src ? "" : "scale-92 opacity-0"}`}
            />
          )}
        </div>
        <div className="flex justify-center gap-2 pt-3 sm:gap-4">
          <button type="button" className="btn btn-gold" onClick={() => move(-1)}>
            Previous
          </button>
          <button type="button" className="btn btn-gold" onClick={() => move(1)}>
            Next
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
