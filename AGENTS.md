# AGENTS.md

CalmWeb is the website of CalmCampus and nothing else: the marketing site (hub, universities, companies (CalmTeams by CalmCampus), app), the impact report, and the evidence that backs their claims. Live at calmcampus.app. The rest of CalmCampus has its own repos: the iOS app in `CalmCampus-FV/CalmCampus`, university demos in `CalmCampus-FV/CalmUni` (uni.calmcampus.app), company demos in `CalmCampus-FV/CalmBiz` (biz.calmcampus.app), the forms platform in `CalmCampus-FV/CalmForms` (form.calmcampus.app), the generated PDFs, including the evidence dossier, and the privacy policy in `CalmCampus-FV/CalmDocs` (docs.calmcampus.app), the research and design archive in `CalmCampus-FV/CalmCampus` under `archive/`. Don't copy their files into this repo; link to them.

## Layout

Astro, static output (`dist/`), built by Vercel. No client-side framework.

- `src/pages/[...lang]/`: one template per page (`index.astro` hub, `universities`, `companies`, `app`, `report`). Each is built in English at `/` and in every other language that has a strings file, at `/fr/` and `/nl/`.
- `src/i18n/<page>/{en,fr,nl}.ts`: all visible text of a page (`common/` is the header and footer). `en.ts` is the source; the other files must have exactly the same shape (`astro check` enforces it). `src/i18n/index.ts`: languages and helpers (`href`, `localize`, `langPaths`).
- `src/layouts/Base.astro` (head, header, footer), `src/components/` (`Header`, `Footer`, `Icon`, `Cite`), `src/lib/sources.ts` (reads `research/index.csv`).
- `src/styles/`: `tokens.css`, `site.css` (shared), `pages/<page>.css`. `public/`: served as is (`assets/` with brand, fonts, `icons.svg`; `robots.txt`). The sitemap is generated.
- `research/`: `index.csv` (one row per cited source), `NOTES.md`, `research_log.md`, `download_papers.sh` (`papers/` is gitignored).
- The evidence dossier is built in `CalmCampus-FV/CalmDocs` and served at https://docs.calmcampus.app/evidence-dossier.pdf. The site links there through `DOSSIER_URL` in `src/lib/links.ts`; `/evidence-dossier.pdf` on this site redirects there (`vercel.json`). Don't add a dossier PDF to this repo.
- `scripts/check-site.py`: checks the built site. `tests/site.spec.ts`: Playwright browser tests (every page and language, 3 widths plus 320px, CSP, axe accessibility, layout: no word wider than its box and no lone card in a grid, menu, language switcher). `lighthouserc.json`: Lighthouse thresholds. `.github/dependabot.yml`: weekly update PRs into `dev`. `scripts/check-sources.py`: checks that every source in `research/index.csv` still resolves (weekly workflow `Sources` opens an issue when one breaks). `vercel.json`: build, redirects, headers (CSP).

## Commands

```bash
npm install
npm run dev      # http://localhost:3400
npm run verify   # prettier, astro check, build, scripts/check-site.py, Playwright tests; run before pushing
npm run format   # Prettier
npm run lighthouse  # Lighthouse on dist/ (CI also runs it)
```

## Branches

Work on a branch off `dev` and open the PR against `dev` (both `dev` and `main` only accept pull requests with a passing `site` CI check) (preview deploys at calmweb-git-dev-braunf250.vercel.app). `main` is production (calmcampus.app) and only receives PRs from `dev`. Don't add Co-Authored-By lines to commits.

## How to change the site

- Text changes go in `src/i18n/<page>/en.ts` and the same keys in `fr.ts` and `nl.ts`, in the same change. Never put visible text directly in a template. Strings may hold inline HTML; write site links in English (`/report/`), `localize()` adds the language prefix.
- Translations: natural, plain French and Dutch (Belgian usage is fine) with the same meaning and the same restraint as the English, including the wellness wording rules below. The disclaimer must start with the phrase `scripts/check-site.py` expects for that language. Proper names stay as they are (CalmCampus, CalmTeams by CalmCampus, KU Leuven KICK Challenge, source labels).
- Cite sources with `<Cite id={N} lang={lang} />` (N = row in `research/index.csv`), never a hand-written link to a paper.
- Page-specific CSS goes in `src/styles/pages/<page>.css`, every rule scoped to `body.page-<name>`. Only change `site.css` for things shared by several pages.
- No inline code: no `<script>` blocks other than Astro-processed ones (JSON-LD excepted), no `<style>` blocks in output, no `style=""` or `on*=""`. The CSP (`vercel.json`) blocks them in production; the site check fails on them.
- Old addresses that were sent out must keep working: `/quivr/`, `/quivr/?lang=en`, `/demo/`, `/epfl/`, `/unil/` redirect to uni.calmcampus.app, `/f/` and `/forms/` to form.calmcampus.app, `/report.html` to `/report/`, `/evidence-dossier.pdf` and `/privacy/` (also `/fr/privacy/`, `/nl/privacy/`) to docs.calmcampus.app. Don't remove those redirects, and don't create pages at those paths.

## Brand

The First Sprout stays the CalmCampus logo: the nav on every page, every other page's icons, the default share image, the manifest and the JSON-LD. The companies side, CalmTeams by CalmCampus, has its own mark ("5f Moving forward": two rings sharing a tangent and a terracotta dot), used on `/companies/` only (all languages): the hero lockup, the footer logo, the favicons and apple-touch-icon, and the share image. The files are `public/assets/brand/calmteams-*` (SVG lockups and icons with outlined text, PNG favicons, `calmteams-favicon.ico`, `calmteams-og.png`). A page opts in with `brand="calmteams"` on `<Base>` (icons and footer logo), plus `ogImage` and `ogImageAlt` for its share card; the default is `"calmcampus"`. The brand sheet, the generator (`build_calmteams_assets.py`, run it to rebuild every file) and a preview page are in `docs/brand/`, which is not deployed. Alt text for the logo is exactly "CalmTeams by CalmCampus".

## Principles

- Claims on the site must trace to a source in `research/index.csv`; update the index (and the dossier, in CalmDocs, when it gets a new version) together with the page.
- Wellness wording, not medical claims ("supports", not "detects burnout"). No "early signs" or "stop burnout". No fabricated numbers, testimonials, pilots, customers or partners. No em dashes.
- Every page, in every language, carries the disclaimer: we are students, not medical professionals; CalmCampus does not diagnose or treat.
- Privacy: no third-party trackers, analytics, scripts, fonts or embeds, and no Vercel Analytics or Speed Insights. The only exception is Trustpilot's Review Collector (`src/components/TrustpilotWidget.astro`, its script in `Base.astro`); `vercel.json` and `scripts/check-site.py` allow that one host and script, nothing else. The product keeps all data on-device, and the site must not contradict that. The privacy policy of the app, calmcampus.app, docs.calmcampus.app, the demos and the forms is at docs.calmcampus.app/privacy/, in `CalmCampus-FV/CalmDocs` (`PRIVACY_URL` in `src/lib/links.ts`; the footer and the app page link to it). When this site starts to read or store something, or uses a new provider, update that policy and its date first.
- Names: Florian Braùn (with the ù) and Hélène David.
