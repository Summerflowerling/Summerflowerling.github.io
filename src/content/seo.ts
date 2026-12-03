import { site } from "./site";

export type RouteSeo = {
  title: string;
  description: string;
  path: string;
  ogType: "website" | "article";
};

export const routeSeo = {
  home: {
    title: "Yuling (Phoebe) Lin — AI products and software",
    description:
      "Full-stack software engineer in Sydney. I build AI products, with a particular love of edtech. Founder of Linka; previously BakesFriend, Auggie AI, and MobileDrive.",
    path: "/",
    ogType: "website",
  },
  linka: {
    title: "Linka — case study · Yuling (Phoebe) Lin",
    description:
      "A multi-tenant AI review tool for private English teachers, deployed to production and piloted with students.",
    path: "/linka",
    ogType: "article",
  },
  bakesfriend: {
    title: "BakesFriend — case study · Yuling (Phoebe) Lin",
    description:
      "An AI recipe customisation platform I built end to end — model pipeline, evaluation, and a five-step wizard.",
    path: "/bakesfriend",
    ogType: "article",
  },
  notFound: {
    title: "Page not found · Yuling (Phoebe) Lin",
    description: "That page is not on this site. Back to Yuling (Phoebe) Lin’s portfolio.",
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
      jobTitle: "Full-stack software engineer",
      email: `mailto:${site.email}`,
      url: `${site.url}/`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Norwest",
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
