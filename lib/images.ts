import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { galleryList } from "./gallery-list";

/**
 * Finds public/images/<name>.(webp|png|jpg|jpeg). Returns null until the file
 * is added, so sections can show a fallback in the meantime.
 */
export function siteImage(name: string): string | null {
  for (const ext of ["webp", "png", "jpg", "jpeg"]) {
    const file = `${name}.${ext}`;
    if (existsSync(join(process.cwd(), "public", "images", file))) {
      return `/images/${file}`;
    }
  }
  return null;
}

export type Photo = { src: string; alt: string; wide?: boolean };

/**
 * Photos from galleryList in its order. Other images dropped into public/Gallery
 * appear after them.
 */
export function galleryPhotos(): Photo[] {
  const files = readdirSync(join(process.cwd(), "public", "Gallery"))
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort();
  const listed = new Set(galleryList.map(({ file }) => file));

  return [
    ...galleryList.filter(({ file }) => files.includes(file)),
    ...files
      .filter((file) => !listed.has(file))
      .map((file) => ({
        file,
        alt: "Event lighting and decoration setup",
        wide: undefined,
      })),
  ].map(({ file, alt, wide }) => ({
    src: `/Gallery/${encodeURIComponent(file)}`,
    alt,
    wide,
  }));
}
