# Research evidence

Backing for the claims on the website. The evidence dossier is at version 1.1 (December 2026), linked from `/universities/` and `/report/` in every language. It has the same 35 sources, numbers and citations as version 1.0 (October 2026), with the text brought in line with today's concept and wording rules.

- `index.csv`: all sources with DOI, design, key finding, limitations, verification status. Rows 1 to 35 are in the dossier (versions 1.0 and 1.1); rows 36 to 40 (the app's own code and Apple's iCloud documentation for the app page, and three workplace sources for the companies page) were added later and are not in the dossier
- `NOTES.md`: what was verified, what was left out, and why
- `research_log.md`: which number came from which source
- `download_papers.sh`: re-downloads the open-access papers into `papers/` (gitignored: third-party copyright)

## The dossier

The dossier and its source moved to the [CalmDocs](https://github.com/CalmCampus-FV/CalmDocs) repo (`docs/evidence-dossier/`, built by its `scripts/build-docs.sh`). It is served at https://docs.calmcampus.app/evidence-dossier.pdf. Version 1.0 is archived there and not served.

## Verification

Every figure was checked against full texts (or abstracts for paywalled papers) and all references against Crossref; see `NOTES.md`, including the independent re-check of 18 October 2026. One open item: the RIVM report's DOI does not resolve yet.
