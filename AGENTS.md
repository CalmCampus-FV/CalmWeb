# AGENTS.md

CalmWeb is the website of CalmCampus and nothing else: the marketing site (hub, universities, companies (CalmTeams by CalmCampus), app), the impact report, and the evidence that backs their claims. Live at calmcampus.app. The rest of CalmCampus has its own repos: the iOS app in `CalmCampus-FV/CalmApp`, university demos in `CalmCampus-FV/CalmUni` (uni.calmcampus.app), company demos in `CalmCampus-FV/CalmBiz` (biz.calmcampus.app), the forms platform in `CalmCampus-FV/CalmForms` (form.calmcampus.app), the research and design archive in `CalmCampus-FV/CalmCampus`. Don't copy their files into this repo; link to them.

## Layout

- `site/`: the website, served as is by Vercel (no build step). Pages: `index.html` (hub), `report.html` (impact report), `universities/`, `companies/`, `app/` (one `index.html` each, plus `page.css` when the page has its own rules). Shared: `tokens.css` (design tokens, self-hosted fonts), `site.css`, `site.js` (mobile menu), `assets/icons.svg` (Lucide icons, `<use href="/assets/icons.svg#i-name">`), `assets/` (brand, fonts, og image), `evidence-dossier.pdf`, `sitemap.xml`, `robots.txt`.
- `research/`: `index.csv` (one row per cited source), `NOTES.md`, `research_log.md`, `download_papers.sh` (`papers/` is gitignored). The dossier PDF itself is `site/evidence-dossier.pdf`.
- `scripts/check-site.py`: the check CI runs. `vercel.json`: output folder, redirects, headers (CSP).

## Commands

```bash
python3 -m http.server 3400 --directory site   # http://localhost:3400
python3 scripts/check-site.py                  # run before pushing; CI runs it too
```

## Branches

Work on a branch off `dev` and open the PR against `dev` (preview deploys at calmweb-git-dev-braunf250.vercel.app). `main` is production (calmcampus.app) and only receives PRs from `dev`. Don't add Co-Authored-By lines to commits.

## How to change the site

- Page-specific CSS goes in that page's `page.css`, every rule scoped to `body.page-<name>`. Only change `site.css` for things shared by several pages.
- The header and footer are repeated in every page. Change them on all pages together; the check fails if their links differ.
- No inline code: no `<script>` blocks (JSON-LD excepted), `<style>` blocks, `style=""` or `on*=""` attributes. The CSP (`vercel.json`) blocks them in production.
- Old addresses that were sent out must keep working: `/quivr/`, `/quivr/?lang=en`, `/demo/`, `/epfl/`, `/unil/` redirect to uni.calmcampus.app, `/f/` and `/forms/` to form.calmcampus.app, `/report` and `/report.html` to `/report/`. Don't remove those redirects, and don't create pages at those paths.

## Principles

- Claims on the site must trace to a source in `research/index.csv`; update the index (and the dossier when it gets a new version) together with the page.
- Wellness wording, not medical claims ("supports", not "detects burnout"). No "early signs" or "stop burnout". No fabricated numbers, testimonials, pilots, customers or partners. No em dashes.
- Every page carries the disclaimer: we are students, not medical professionals; CalmCampus does not diagnose or treat.
- Privacy: no third-party trackers, analytics, scripts, fonts or embeds, and no Vercel Analytics or Speed Insights. The product keeps all data on-device, and the site must not contradict that.
- Names: Florian Braùn (with the ù) and Hélène David.
