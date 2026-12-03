export type Shot = {
  src?: string;
  alt: string;
  label: string;
  caption?: string;
  frame?: "phone";
  fit?: "natural";
  width?: number;
  height?: number;
  position?: "top" | "center";
};

export type CaseSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: { title: string; text: string }[];
  shots?: Shot[];
  shotsLayout?: "stack";
};

export type CaseStudyContent = {
  filename: string;
  eyebrow: string;
  title: string;
  deck: string;
  meta: { text: string; href?: string }[];
  hero: Shot & { filename: string };
  sections: CaseSection[];
  credit?: { heading: string; paragraphs: string[] };
  liveHref: string;
  liveLabel: string;
};
