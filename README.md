# CalmWeb

[![CI](https://github.com/CalmCampus-FV/CalmWeb/actions/workflows/ci.yml/badge.svg)](https://github.com/CalmCampus-FV/CalmWeb/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![Stack: Astro, static](https://img.shields.io/badge/stack-Astro%20(static)-blue.svg)
![Languages: EN FR NL](https://img.shields.io/badge/languages-EN%20%C2%B7%20FR%20%C2%B7%20NL-blue.svg)
![No trackers](https://img.shields.io/badge/trackers-none-brightgreen.svg)
[![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmWeb&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmWeb)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmWeb&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmWeb)
[![Reliability Rating](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmWeb&metric=reliability_rating)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmWeb)
[![Maintainability Rating](https://sonarcloud.io/api/project_badges/measure?project=CalmCampus-FV_CalmWeb&metric=sqale_rating)](https://sonarcloud.io/summary/new_code?id=CalmCampus-FV_CalmWeb)

**The website of CalmCampus**, a privacy-first wellness companion for university students: the marketing site (hub, universities, companies (CalmTeams by CalmCampus), app) and the impact report. The privacy policy is at [docs.calmcampus.app/privacy/](https://docs.calmcampus.app/privacy/) (CalmDocs). Live at [**calmcampus.app**](https://calmcampus.app/).

<p align="center">
  <img src="public/assets/og-image.png" width="600" alt="CalmCampus: A weekly check-in that stays on your phone">
</p>

## What's here

| Path | What it is |
|---|---|
| [`src/pages/[...lang]/`](src/pages/%5B...lang%5D/) | One template per page: `index.astro` (hub), `universities.astro`, `companies.astro` (CalmTeams by CalmCampus), `app.astro`, `report.astro` (impact report). Each is built in English at the root and in French and Dutch under `/fr/` and `/nl/` |
| [`src/i18n/`](src/i18n/) | The text. One folder per page (plus `common/` for the header and footer) with `en.ts`, `fr.ts`, `nl.ts`. `index.ts` has the language helpers |
| [`src/layouts/`](src/layouts/), [`src/components/`](src/components/) | `Base.astro` (head, header, footer), `Header`, `Footer`, `Icon`, `Cite` (a link to a source in `research/index.csv`) |
| [`src/styles/`](src/styles/) | `tokens.css` (design tokens, fonts), `site.css` (shared styles), `pages/<page>.css` (one page's own rules) |
| [`public/`](public/) | Files served as they are: `assets/` (brand, fonts, `icons.svg`, og image), `robots.txt` |
| [`research/`](research/) | The evidence behind the site's claims: source index (`index.csv`, one row per source), `NOTES.md`, `research_log.md`, `download_papers.sh` |
| [`scripts/`](scripts/) | `check-site.py` (the check CI runs on the built site) and `check-sources.py` (the weekly check that every source still resolves) |
| [`tests/`](tests/) | Playwright browser tests with axe accessibility checks (`site.spec.ts`) |
| [`.github/`](.github/) | CI and the weekly source check (`workflows/`), Dependabot, issue and pull request templates |
| [`vercel.json`](vercel.json) | Hosting: build, redirects, security headers (including the CSP) |
| `astro.config.mjs`, `lighthouserc.json`, `playwright.config.ts` | Build, Lighthouse and browser test settings |

This repo holds the website only. The rest of CalmCampus lives in its own repos: the iOS app in [CalmCampus](https://github.com/CalmCampus-FV/CalmCampus), the university demos in [CalmUni](https://github.com/CalmCampus-FV/CalmUni) (uni.calmcampus.app), the company demos in [CalmBiz](https://github.com/CalmCampus-FV/CalmBiz) (biz.calmcampus.app), the forms platform in [CalmForms](https://github.com/CalmCampus-FV/CalmForms) (form.calmcampus.app), the generated PDFs, including the evidence dossier, in [CalmDocs](https://github.com/CalmCampus-FV/CalmDocs) (docs.calmcampus.app), and the research and design archive in [CalmCampus/archive](https://github.com/CalmCampus-FV/CalmCampus/tree/main/archive).

## How the site is built

[Astro](https://astro.build), building a fully static site: every page becomes a plain HTML file in `dist/`, with one small script (the mobile menu) and no JavaScript framework sent to visitors. Everything is self-hosted, fonts included, except the Trustpilot "Review us" widget.

- **Shared parts are components.** The header, footer and `<head>` are written once in `src/layouts/Base.astro` and `src/components/`.
- **Text lives apart from markup.** Each page's template reads its text from `src/i18n/<page>/<lang>.ts`. `en.ts` is the source; TypeScript (`astro check`) fails if a translation misses or adds a string. A page appears in a language as soon as its file for that language exists, and the header shows a language switcher.
- **Citations come from the research index.** `<Cite id={1} lang={lang} />` links to row 1 of `research/index.csv`; the build fails if the row does not exist.
- **Page-specific styles** go in `src/styles/pages/<page>.css`, every rule scoped to `body.page-<name>`.
- **Two brands, one site.** The First Sprout is the CalmCampus logo everywhere. The companies page (`/companies/`, all languages) carries the CalmTeams by CalmCampus mark in its hero, footer, favicons and share image, through `brand="calmteams"`, `ogImage` and `ogImageAlt` on `Base.astro`; the nav keeps the CalmCampus logo. The files are `public/assets/brand/calmteams-*`, built by `docs/brand/build_calmteams_assets.py` from the site's fonts; `docs/brand/` also holds the brand sheet and a preview page, and is not deployed.
- **No inline code.** The Content-Security-Policy in `vercel.json` only allows files from calmcampus.app, plus the script and frame of the Trustpilot widget (widget.trustpilot.com). Astro is set to keep every stylesheet and script in its own file, and the site check fails on any inline `<script>` (JSON-LD data excepted), `<style>` or `style=""`.

## Run it locally

Needs Node 22.23 or later.

```bash
npm install
npm run dev       # http://localhost:3400, reloads on save
npm run verify    # formatting, type check, build, site check, browser tests
npm run format    # format the code with Prettier
npm run lighthouse  # Lighthouse scores for the built site (needs Chrome)
```

`research/papers/` (the downloaded PDFs) is gitignored. Run `research/download_papers.sh` to fetch it again.

## Branches and deployment

Vercel builds and hosts the site (project `calmweb`, `npm run build`, output `dist/`).

- `dev` is the working branch: open pull requests against it. Every push and PR gets a preview deploy; `dev` itself is at `calmweb-git-dev-braunf250.vercel.app` (Vercel login).
- `main` is production: a PR from `dev` into `main` publishes calmcampus.app.

## Addresses that must keep working

Links have been sent out on older addresses. `vercel.json` redirects them, keeping the path and query string:

- `/quivr/`, `/demo/`, `/epfl/`, `/unil/` (for example `/quivr/?lang=en`) go to the same path on uni.calmcampus.app, which CalmUni serves.
- `/f/` and `/forms/` go to form.calmcampus.app, which CalmForms serves.
- `/report.html` (the impact report's first address) goes to `/report/`.
- `/evidence-dossier.pdf` goes to https://docs.calmcampus.app/evidence-dossier.pdf, which CalmDocs serves.

cc.braunf.com, the old address, redirects to calmcampus.app (and `/f/*`, `/forms/*` to form.calmcampus.app) by Cloudflare rules in the braunf.com zone, path and query string preserved. calmcampus.app and www.calmcampus.app point at Vercel; DNS is in Cloudflare.

## Checks

CI runs on every PR and on pushes to `dev` and `main`:

1. **Prettier** checks the formatting of `src/`, `tests/` and the config files.
2. **`astro check`** fails if a translation has missing or extra strings, or on a type error.
3. **The build** fails if a page cites a source that is not in `research/index.csv`.
4. **`scripts/check-site.py`** checks the built pages: missing links or icons; anything loaded from another host (except the Trustpilot widget script); inline code the CSP would block; `lang` matching the folder and language alternates that exist; the disclaimer in each language; banned wording ("early signs", "stop burnout", "detect(s)" and their French and Dutch equivalents) and em dashes.
5. **Browser tests** (`tests/site.spec.ts`, Playwright in Chromium) open every page in every language at 1280, 1000 and 390 pixels wide, with the production CSP. They fail on any console error, failed request or CSP violation; on sideways scrolling; on accessibility violations (axe, WCAG 2.2 A and AA); if the header wraps; or if the menu or the language switcher stops working.
6. **Lighthouse** scores all 15 pages (every language) and fails when the median of 2 runs is below 90 for performance or below 100 for accessibility, best practices or SEO.

Every Monday, `scripts/check-sources.py` (workflow `Sources`) checks that every source in `research/index.csv` still resolves: DOIs against the DOI registry, other links directly. When one is broken it opens or updates an issue. Run it by hand with `python3 scripts/check-sources.py`.

The Playwright and Lighthouse reports are attached to each CI run. Dependabot opens a weekly PR into `dev` for package and GitHub Actions updates.

## Principles

- **Every claim has a source.** Numbers on the site trace to a row in `research/index.csv`.
- **Wellness wording, not medical claims.** The product "supports", it does not "detect burnout".
- **No trackers.** No analytics, third-party scripts, fonts or embeds, matching the app's on-device promise. The one exception is Trustpilot's Review Collector widget (`src/components/TrustpilotWidget.astro`), in the footer and on the app page. Where a form stores data on a server, it says so.

## Contributing

Corrections to a claim or source are especially welcome, see [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).

## Team

- **Florian Braùn**, co-founder, product and engineering, studies Applied Computer Science (AI & Data Engineering): [braunf.com](https://braunf.com)
- **Hélène David**, co-founder, business, studies International Business Management (Marketing): [helene-david.com](https://helene-david.com)

## License

[MIT](LICENSE). The CalmCampus name and logo are not covered by the license.
