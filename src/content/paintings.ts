export type Painting = {
  id: string;
  title: string;
  alt: string;
  thumb: string;
  full: string;
  thumbWidth: number;
  thumbHeight: number;
  fullWidth: number;
  fullHeight: number;
  fit?: "contain";
};

export const paintings: Painting[] = [
  {
    id: "eyes-wide-open",
    title: "Eyes Wide Open",
    alt: "Watercolour of eyes and flowers",
    thumb: "/img/paintings/eyes-wide-open-600.webp",
    full: "/img/paintings/eyes-wide-open-1600.webp",
    thumbWidth: 600,
    thumbHeight: 750,
    fullWidth: 1440,
    fullHeight: 1800,
  },
  {
    id: "flowers-make-us-girl",
    title: "Flowers Make Us Girl",
    alt: "Watercolour of a girl and flowers",
    thumb: "/img/paintings/flowers-make-us-girl-600.webp",
    full: "/img/paintings/flowers-make-us-girl-1600.webp",
    thumbWidth: 600,
    thumbHeight: 450,
    fullWidth: 1600,
    fullHeight: 1200,
    fit: "contain",
  },
  {
    id: "flowers-make-us-girl-2",
    title: "Flowers Make Us Girl-2",
    alt: "Watercolour of a girl with a sunflower",
    thumb: "/img/paintings/flowers-make-us-girl-2-600.webp",
    full: "/img/paintings/flowers-make-us-girl-2-1600.webp",
    thumbWidth: 600,
    thumbHeight: 750,
    fullWidth: 900,
    fullHeight: 1125,
  },
  {
    id: "the-hometown",
    title: "The Hometown",
    alt: "Watercolour of the earth",
    thumb: "/img/paintings/the-hometown-600.webp",
    full: "/img/paintings/the-hometown-1600.webp",
    thumbWidth: 600,
    thumbHeight: 754,
    fullWidth: 1600,
    fullHeight: 2010,
  },
  {
    id: "the-night",
    title: "The Night",
    alt: "Watercolour of a moon with flowers",
    thumb: "/img/paintings/the-night-600.webp",
    full: "/img/paintings/the-night-1600.webp",
    thumbWidth: 600,
    thumbHeight: 754,
    fullWidth: 1600,
    fullHeight: 2010,
  },
  {
    id: "in-a-dream",
    title: "In a Dream",
    alt: "Watercolour of giant purple flowers",
    thumb: "/img/paintings/in-a-dream-600.webp",
    full: "/img/paintings/in-a-dream-1600.webp",
    thumbWidth: 600,
    thumbHeight: 754,
    fullWidth: 1600,
    fullHeight: 2010,
  },
];
