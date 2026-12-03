import { useEffect } from "react";
import { site } from "../content/site";
import { personJsonLd, type RouteSeo } from "../content/seo";

const OG_IMAGE = `${site.url}/og.png`;

function setMeta(attribute: "name" | "property", key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

type SeoProps = {
  meta: RouteSeo;
  jsonLd?: boolean;
};

export function Seo({ meta, jsonLd = false }: SeoProps) {
  useEffect(() => {
    document.title = meta.title;
    const url = meta.path ? `${site.url}${meta.path}` : site.url;
    setMeta("name", "description", meta.description);
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", OG_IMAGE);
    setMeta("property", "og:type", meta.ogType);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", OG_IMAGE);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
  }, [meta]);

  if (!jsonLd) return null;

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
  );
}
