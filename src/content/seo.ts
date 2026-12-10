import { site } from "./site";

export type RouteSeo = {
  title: string;
  description: string;
  path: string;
  ogType: "website" | "article";
};

export const routeSeo = {
  home: {
    title: "Yuling (Phoebe) Lin · Software Engineer",
    description:
      "Software Engineer in Sydney, with full working rights. I build and ship software for problems I have faced myself, and I care most about tools for teachers and students. I founded Linka, now in production and piloted with students. Previously BakesFriend, Auggie AI and MobileDrive.",
    path: "/",
    ogType: "website",
  },
  linka: {
    title: "Linka, case study · Yuling (Phoebe) Lin",
    description:
      "A review tool I built for my own classes, now in production and piloted with students. Teachers turn a lesson into short, spaced practice. Students review on their phones, without creating an account.",
    path: "/linka",
    ogType: "article",
  },
  bakesfriend: {
    title: "BakesFriend, case study · Yuling (Phoebe) Lin",
    description:
      "I built BakesFriend after trying to remake a gluten-free banana cake from texture alone. Bakers set their diet, sugar type, sweetness, texture and portion size, and get a recipe made for them. A 49-case evaluation harness checks the model pipeline.",
    path: "/bakesfriend",
    ogType: "article",
  },
  notFound: {
    title: "Page not found · Yuling (Phoebe) Lin",
    description: "There’s no page at that address. This is Yuling (Phoebe) Lin’s portfolio.",
    path: "",
    ogType: "website",
  },
} as const satisfies Record<string, RouteSeo>;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.name,
      jobTitle: "Software Engineer",
      email: `mailto:${site.email}`,
      url: `${site.url}/`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sydney",
        addressRegion: "NSW",
        addressCountry: "AU",
      },
      sameAs: [site.linkedin, site.github],
    },
    {
      "@type": "WebSite",
      name: site.name,
      url: `${site.url}/`,
    },
  ],
};
