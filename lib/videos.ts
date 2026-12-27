/**
 * Videos on the gallery page, in display order. Each name has a <name>.mp4 and a
 * <name>.webp cover image in public/videos.
 */
export const videos = [
  {
    name: "garden-path-lights",
    title: "Garden path lined with fairy lights and coloured trees",
    seconds: 11,
  },
  {
    name: "floral-arch-entrance",
    title: "Walk through a floral arch entrance",
    seconds: 20,
  },
  {
    name: "blue-chandelier-entrance",
    title: "Blue draped entrance with golden chandeliers",
    seconds: 20,
  },
  {
    name: "white-drape-walkway",
    title: "Walkway with white drapes and chandeliers",
    seconds: 18,
  },
  {
    name: "chandelier-gate",
    title: "Entrance gate with chandeliers and light curtains",
    seconds: 17,
  },
  {
    name: "purple-flower-canopy",
    title: "Path under a purple lit flower canopy",
    seconds: 18,
  },
  {
    name: "banquet-hall",
    title: "Banquet hall with fairy light ceiling",
    seconds: 12,
  },
  {
    name: "fairy-light-aisle",
    title: "Wedding aisle under a fairy light canopy",
    seconds: 6,
  },
  {
    name: "lawn-lounge",
    title: "Lawn lounge with colour changing lights",
    seconds: 10,
  },
  {
    name: "light-curtain-walkway",
    title: "Walkway with hanging light curtains",
    seconds: 19,
  },
  {
    name: "purple-entrance",
    title: "Purple lit floral entrance",
    seconds: 8,
  },
  {
    name: "draped-marquee",
    title: "Draped marquee with chandeliers at dusk",
    seconds: 9,
  },
];

export type Video = (typeof videos)[number];
