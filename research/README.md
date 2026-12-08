# Research evidence

Backing for the claims on the website. The evidence dossier is [`public/evidence-dossier.pdf`](../public/evidence-dossier.pdf), version 1.1 (December 2026), linked from `/universities/` and `/report/` in every language. It has the same 35 sources, numbers and citations as version 1.0 (October 2026), with the text brought in line with today's concept and wording rules. Version 1.0 is kept unchanged in [`archive/`](archive/evidence-dossier-v1.0.pdf) and is not served by the site.

- `index.csv`: all sources with DOI, design, key finding, limitations, verification status. Rows 1 to 35 are in the dossier (versions 1.0 and 1.1); rows 36 to 40 (the app's own code and Apple's iCloud documentation for the app page, and three workplace sources for the companies page) were added later and are not in the dossier
- `NOTES.md`: what was verified, what was left out, and why
- `research_log.md`: which number came from which source
- `download_papers.sh`: re-downloads the open-access papers into `papers/` (gitignored: third-party copyright)
- `dossier/`: the source of the dossier (`dossier.html`, `dossier.css`, and the Figtree fonts under the SIL Open Font License)
- `archive/`: earlier versions of the dossier

## Building the dossier

```bash
brew install weasyprint    # once; or: pip install weasyprint (version 70 or later)
scripts/build-dossier.sh   # research/dossier/dossier.html -> public/evidence-dossier.pdf
```

Commit the PDF together with the source: Vercel does not build it. For a new version, copy the current PDF to `archive/`, change the version and date on the cover (`dossier.html`) and in the page footer (`dossier.css`), and update the "Changes" box at the end. Text about CalmCampus follows the wording rules in `AGENTS.md`; findings of cited studies keep the studies' own wording. The script stops if it finds an em or en dash.

## Verification

Every figure was checked against full texts (or abstracts for paywalled papers) and all references against Crossref; see `NOTES.md`, including the independent re-check of 18 October 2026. One open item: the RIVM report's DOI does not resolve yet.
