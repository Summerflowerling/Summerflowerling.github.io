# Yuling (Phoebe) Lin, portfolio

Personal site for Yuling (Phoebe) Lin, a software engineer in Sydney. She turns problems she knows first-hand into products, and education is the field she cares about most.

Live site: [summerflowerling.github.io](https://summerflowerling.github.io/)

This repository is the source. It deploys to GitHub Pages from the `gh-pages` branch. Do not treat a pull request as a deploy.

## Stack

- React, TypeScript, Vite
- CSS Modules
- React Router (`BrowserRouter`)
- Self-hosted fonts: Fraunces, DM Sans, DM Mono (Font A)
- Colour: dusty peach (Palette B), light theme only

## Pages

| URL | Page |
| --- | --- |
| `/` | Home: hero, work, experience, watercolours, contact |
| `/linka` | Linka case study |
| `/bakesfriend` | BakesFriend case study |

The production build writes real `index.html` files for `/`, `/linka` and `/bakesfriend`, plus `404.html`, so a refresh on GitHub Pages does not depend on the hash. `vite.config.ts` injects a title, description and Open Graph tags into each file.

## Local development

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` type-checks, then builds. Open the preview and load `/`, `/linka` and `/bakesfriend` directly, including a refresh.

## Deploy

GitHub Actions (`.github/workflows/ci.yml`) lints, type-checks and builds on pull requests. A push to `main` publishes `dist/` to the `gh-pages` branch. GitHub Pages should stay set to deploy from that branch.

`npm run deploy` remains a manual escape hatch (`gh-pages -d dist`). It is not required once Actions is green.

## Copy

Public sentences come from the approved portfolio copy and from confirmed facts. Do not add teacher or student counts, usage metrics, or traction. BakesFriend has no real users. Linka is credited to “a collaborator”, never by name. There is no phone number and no Instagram link on the site.

The downloadable CV is `public/Yuling-Phoebe-Lin-CV.pdf`. Regenerate it from `scripts/cv.html` with headless Chrome if the source wording changes:

```bash
google-chrome --headless=new --no-sandbox --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=15000 \
  --print-to-pdf=public/Yuling-Phoebe-Lin-CV.pdf \
  scripts/cv.html
```

## What changed from the previous site

The old About / books / dark-mode loop is gone. The home page is a newest-first timeline (Linka, BakesFriend, Auggie AI, MobileDrive, First Code Academy, then a short background note), with retro window-cards for the two case studies and the watercolour gallery kept.
