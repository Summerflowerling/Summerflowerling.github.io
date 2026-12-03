import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { personJsonLd, routeSeo, type RouteSeo } from "./src/content/seo";
import { site } from "./src/content/site";

const OG_IMAGE = `${site.url}/og.png`;

const FONT_PRELOADS = `    <link rel="preload" href="/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin />`;

function escapeAttr(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function headBlock(meta: RouteSeo, includeJsonLd: boolean, preloads: string) {
  const url = `${site.url}${meta.path || "/"}`;
  const jsonLd = includeJsonLd
    ? `\n    <script type="application/ld+json">${JSON.stringify(personJsonLd)}</script>`
    : "";
  return `<!-- route-meta:start -->
${preloads}
    <title>${escapeAttr(meta.title)}</title>
    <meta name="description" content="${escapeAttr(meta.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${escapeAttr(meta.title)}" />
    <meta property="og:description" content="${escapeAttr(meta.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:locale" content="en_AU" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(meta.title)}" />
    <meta name="twitter:description" content="${escapeAttr(meta.description)}" />
    <meta name="twitter:image" content="${OG_IMAGE}" />${jsonLd}
    <!-- route-meta:end -->`;
}

function prerenderRoutes(): Plugin {
  return {
    name: "prerender-routes",
    apply: "build",
    closeBundle() {
      const dist = resolve("dist/index.html");
      const html = readFileSync(dist, "utf8");
      const pattern = /<!-- route-meta:start -->[\s\S]*?<!-- route-meta:end -->/;
      if (!pattern.test(html)) {
        throw new Error("index.html is missing route-meta markers");
      }
      const pages: { file: string; meta: RouteSeo; jsonLd?: boolean; preloads: string }[] = [
        { file: "dist/index.html", meta: routeSeo.home, jsonLd: true, preloads: FONT_PRELOADS },
        {
          file: "dist/linka/index.html",
          meta: routeSeo.linka,
          preloads: "",
        },
        {
          file: "dist/bakesfriend/index.html",
          meta: routeSeo.bakesfriend,
          preloads: "",
        },
        { file: "dist/404.html", meta: routeSeo.notFound, preloads: FONT_PRELOADS },
      ];
      for (const page of pages) {
        const next = html.replace(pattern, headBlock(page.meta, Boolean(page.jsonLd), page.preloads));
        mkdirSync(dirname(resolve(page.file)), { recursive: true });
        writeFileSync(resolve(page.file), next);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderRoutes()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) return "vendor";
        },
      },
    },
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    sourcemap: false,
    minify: "esbuild",
    target: "es2015",
  },
});
