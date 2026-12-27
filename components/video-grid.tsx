"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Lightbox } from "@/components/lightbox";
import type { Video } from "@/lib/videos";

/** Covers only; a video is downloaded when it is opened. */
export function VideoGrid({ videos }: { videos: Video[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const video = index === null ? null : videos[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-[clamp(0.75rem,1.6vw,2rem)] md:grid-cols-3 lg:grid-cols-4">
        {videos.map(({ name, title, seconds }, i) => (
          <li key={name} data-reveal>
            <button
              type="button"
              aria-label={`Play video: ${title}, ${seconds} seconds`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="lift relative block aspect-[3/5] w-full cursor-pointer overflow-hidden rounded-2xl bg-maroon-dark"
            >
              <Image
                src={`/videos/${name}.webp`}
                alt=""
                fill
                sizes="(max-width: 767px) 46vw, (max-width: 1023px) 31vw, 23vw"
                className="object-cover"
              />
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid size-[clamp(3rem,4.5vw,5rem)] place-items-center rounded-full bg-maroon/85 text-ivory shadow-lg ring-2 ring-gold-light">
                  <svg viewBox="0 0 24 24" className="w-1/2 fill-current" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="absolute right-2 bottom-2 rounded-md bg-black/70 px-2 py-0.5 text-sm text-white">
                0:{String(seconds).padStart(2, "0")}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        ref={dialog}
        label="Video player"
        onMove={(step) =>
          setIndex((i) =>
            i === null ? i : (i + step + videos.length) % videos.length,
          )
        }
        onClose={() => setIndex(null)}
      >
        {video && (
          <video
            key={video.name}
            src={`/videos/${video.name}.mp4`}
            poster={`/videos/${video.name}.webp`}
            aria-label={video.title}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 size-full object-contain"
          />
        )}
      </Lightbox>
    </>
  );
}
