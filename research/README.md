# Research evidence

Backing for the claims on the website. Version 1.0 of the dossier is [`public/evidence-dossier.pdf`](../public/evidence-dossier.pdf), served at calmcampus.app/evidence-dossier.pdf and linked from the pages.

- `index.csv`: all sources with DOI, design, key finding, limitations, verification status. Rows 1 to 35 are in dossier version 1.0; rows 36 to 40 (the app's own code and Apple's iCloud documentation for the app page, and three workplace sources for the companies page) were added later and go into the next version
- `NOTES.md`: what was verified, what was left out, and why
- `research_log.md`: which number came from which source
- `download_papers.sh`: re-downloads the open-access papers into `papers/` (gitignored: third-party copyright)

Verification: every figure was checked against full texts (or abstracts for paywalled papers) and all references against Crossref; see `NOTES.md`, including the independent re-check of 18 October 2026. One open item: the RIVM report's DOI does not resolve yet.
