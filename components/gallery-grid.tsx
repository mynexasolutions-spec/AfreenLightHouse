"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Photo } from "@/lib/images";

/** Grid cells per batch: fills whole rows with either two or three columns. */
const BATCH_CELLS = 24;

/** How many photos fit in the given number of cells; wide photos take two. */
function photosInCells(photos: Photo[], cells: number) {
  let used = 0;
  const end = photos.findIndex(({ wide }) => (used += wide ? 2 : 1) > cells);
  return end === -1 ? photos.length : end;
}

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [loaded, setLoaded] = useState<string | null>(null);
  const [batches, setBatches] = useState(1);
  const grid = useRef<HTMLUListElement>(null);
  const shown = photosInCells(photos, batches * BATCH_CELLS);
  const photo = index === null ? null : photos[index];

  const move = (step: number) =>
    setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length));

  return (
    <>
      <ul ref={grid} className="grid grid-flow-dense grid-cols-2 gap-[clamp(0.75rem,1.6vw,2rem)] md:grid-cols-3">
        {photos.slice(0, shown).map(({ src, alt, wide }, i) => (
          <li
            key={src}
            data-reveal
            className={wide ? "col-span-2" : undefined}
          >
            <button
              type="button"
              aria-label={`View photo: ${alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl"
            >
              {/* Sets the height; a wide photo then stretches to match its row. */}
              <span className={`block ${wide ? "aspect-[7/4]" : "aspect-[5/6]"}`} />
              <Image
                src={src}
                alt=""
                fill
                loading={i < 3 ? "eager" : "lazy"}
                sizes={
                  wide
                    ? "(max-width: 767px) 92vw, 62vw"
                    : "(max-width: 767px) 46vw, 31vw"
                }
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {shown < photos.length && (
        <div className="mt-8 text-center">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              flushSync(() => setBatches(batches + 1));
              // Keeps keyboard users at the first new photo.
              grid.current?.children[shown]
                ?.querySelector("button")
                ?.focus({ preventScroll: true });
            }}
          >
            Load More Photos
          </button>
        </div>
      )}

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
