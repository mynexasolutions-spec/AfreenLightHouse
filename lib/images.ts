import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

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

export type Photo = { src: string; alt: string };

const photo = (id: string) => `WhatsApp Image 2026-12-27 at ${id}.jpeg`;

// Listed in display order. Photos added to the folder later appear after these.
const described: Record<string, string> = {
  [photo("14.52.58 (1)")]:
    "Entrance gate with red drapes, roses and a glowing chandelier",
  [photo("14.53.00")]: "Walkway under rows of illuminated bulb arches",
  [photo("14.52.59 (3)")]:
    "White draped entrance with a chandelier and floral arch",
  [photo("14.52.57 (2)")]:
    "Wedding stage lit in red and gold with a flower-lined aisle",
  [photo("14.52.59 (1)")]: "Blue draped entrance with chandeliers and flowers",
  [photo("14.52.58")]: "Lounge seating under chandeliers and red drapes",
  [photo("14.52.59 (2)")]: "Floral counter under purple lighting",
  [photo("14.52.59")]: "Lamp and candles on a lounge table",
  [photo("14.52.58 (2)")]: "Mist fan cooling an outdoor lawn event",
};

export function galleryPhotos(): Photo[] {
  const files = readdirSync(join(process.cwd(), "public", "Gallery")).filter(
    (file) => /\.(jpe?g|png|webp|avif)$/i.test(file),
  );
  const order = Object.keys(described);
  const rank = (file: string) => {
    const i = order.indexOf(file);
    return i === -1 ? order.length : i;
  };
  return files
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((file) => ({
      src: `/Gallery/${encodeURIComponent(file)}`,
      alt: described[file] ?? "Event lighting and decoration setup",
    }));
}
