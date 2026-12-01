# CalmWeb

[![CI](https://github.com/CalmCampus-FV/CalmWeb/actions/workflows/ci.yml/badge.svg)](https://github.com/CalmCampus-FV/CalmWeb/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![Stack: plain HTML/CSS/JS](https://img.shields.io/badge/stack-plain%20HTML%2FCSS%2FJS-blue.svg)
![No trackers](https://img.shields.io/badge/trackers-none-brightgreen.svg)

**The website of CalmCampus**, a privacy-first wellness companion for university students: the marketing site (hub, universities, companies (CalmTeams by CalmCampus), app), the impact report and the evidence dossier behind their claims. Live at [**calmcampus.app**](https://calmcampus.app/).

<p align="center">
  <img src="site/assets/og-image.png" width="600" alt="CalmCampus: A weekly check-in that stays on your phone">
</p>

## What's here

| Path | What it is |
|---|---|
| [`site/`](site/) | The website, served as is (no build step). `index.html` (hub), `report.html` (impact report), and `universities/`, `companies/` (CalmTeams by CalmCampus) and `app/` with an `index.html` each (plus a `page.css` when the page has its own rules). Shared: `tokens.css` (design tokens, fonts), `site.css` (all shared styles), `site.js` (mobile menu), `assets/` (brand, fonts, `icons.svg`, og image), `evidence-dossier.pdf`, `sitemap.xml`, `robots.txt` |
| [`research/`](research/) | The evidence behind the site's claims: source index (`index.csv`, one row per source), `NOTES.md`, `research_log.md`, `download_papers.sh` |
| [`scripts/check-site.py`](scripts/check-site.py) | The site check CI runs |
| [`vercel.json`](vercel.json) | Hosting: serves `site/`, redirects, security headers (including the CSP) |

This repo holds the website only. The rest of CalmCampus lives in its own repos: the iOS app in [CalmApp](https://github.com/CalmCampus-FV/CalmApp), the university demos in [CalmUni](https://github.com/CalmCampus-FV/CalmUni) (uni.calmcampus.app), the company demos in [CalmBiz](https://github.com/CalmCampus-FV/CalmBiz) (biz.calmcampus.app), the forms platform in [CalmForms](https://github.com/CalmCampus-FV/CalmForms) (form.calmcampus.app), and the research and design archive in [CalmCampus](https://github.com/CalmCampus-FV/CalmCampus).

## How the site is built

Plain HTML, CSS and a few lines of JavaScript, with no build step, framework or dependencies. For a handful of static pages with a strict privacy promise this keeps the site fast, easy to review and free of third-party code. Everything is self-hosted, fonts included.

- **Shared parts** live in one file each: `site.css`, `site.js`, `assets/icons.svg` (Lucide icons, used as `<use href="/assets/icons.svg#i-arrow">`).
- **Page-specific styles** go in that page's `page.css`, every rule scoped to `body.page-<name>`, so work on one page does not touch `site.css`.
- **Header and footer** are repeated in each page (there is no build step to include them). The site check fails if their links differ between pages, so change them on every page at once.
- **No inline code.** The Content-Security-Policy in `vercel.json` only allows files from calmcampus.app, so no `<script>` blocks (JSON-LD data excepted), `<style>` blocks or `style=""` attributes.

## Run it locally

Nothing to install:

```bash
python3 -m http.server 3400 --directory site   # http://localhost:3400
python3 scripts/check-site.py                  # what CI runs
```

`research/papers/` (the downloaded PDFs) is gitignored. Run `research/download_papers.sh` to fetch it again.

## Branches and deployment

Vercel hosts the site (project `calmweb`, no build step).

- `dev` is the working branch: open pull requests against it. Every push and PR gets a preview deploy; `dev` itself is at `calmweb-git-dev-braunf250.vercel.app` (Vercel login).
- `main` is production: a PR from `dev` into `main` publishes calmcampus.app.

## Addresses that must keep working

Links have been sent out on older addresses. `vercel.json` redirects them, keeping the path and query string:

- `/quivr/`, `/demo/`, `/epfl/`, `/unil/` (for example `/quivr/?lang=en`) go to the same path on uni.calmcampus.app, which CalmUni serves.
- `/f/` and `/forms/` go to form.calmcampus.app, which CalmForms serves.
- `/report` and `/report.html` go to `/report/`.

cc.braunf.com, the old address, redirects to calmcampus.app (and `/f/*`, `/forms/*` to form.calmcampus.app) by Cloudflare rules in the braunf.com zone, path and query string preserved. calmcampus.app and www.calmcampus.app point at Vercel; DNS is in Cloudflare.

## Checks

`python3 scripts/check-site.py` (run by CI on every PR and on pushes to `dev` and `main`) fails when:

- a local link or icon is missing, or a page, stylesheet or script loads anything from another host;
- a page has inline code the CSP would block;
- the header or footer links differ between pages;
- a page lacks the disclaimer, or uses "early signs", "stop burnout", "detect(s)" or an em dash.

## Principles

- **Every claim has a source.** Numbers on the site trace to a row in `research/index.csv`.
- **Wellness wording, not medical claims.** The product "supports", it does not "detect burnout".
- **No trackers.** No analytics, third-party scripts, fonts or embeds, matching the app's on-device promise. Where a form stores data on a server, it says so.

## Contributing

Corrections to a claim or source are especially welcome, see [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md).

## Team

- **Florian Braùn**: Engineering Technology
- **Hélène David**: Economics and Business

## License

[MIT](LICENSE). The CalmCampus name and logo are not covered by the license.
