# Contributing to CalmWeb

Thanks for helping. This repo is the CalmCampus website and its evidence base, so accuracy matters more than volume. Small, focused changes are easiest to review. For the app itself, see the [CalmApp](https://github.com/CalmCampus-FV/CalmApp) repo; for the university demos, [CalmUni](https://github.com/CalmCampus-FV/CalmUni).

## Before you start

Open an issue first for anything larger than a typo, a broken link or a source correction.

## Ground rules

- **Every claim has a source.** If you add or change a number, add or update its row in `research/index.csv` and the dossier in the same pull request.
- **Wellness wording, not medical claims.** Say "supports", not "detects" or "diagnoses". No testimonials or figures we can't source.
- **No trackers.** No analytics, third-party scripts, embeds or fonts loaded from other hosts. CI fails if a page, stylesheet or script pulls in anything external.
- **Static Astro site.** No client-side framework and no new dependencies unless we agree on one in an issue first. No inline scripts or styles (the CSP blocks them); page-specific CSS goes in `src/styles/pages/<page>.css`.
- **Three languages.** Text lives in `src/i18n/<page>/en.ts`, `fr.ts` and `nl.ts`. When you change English text, change the French and Dutch in the same pull request (or open an issue saying they need it).
- **Website only.** The app, the university and company demos and the forms each have their own repo (see the README).
- **Keep it accessible.** Alt text on images, sensible heading order, readable contrast, works on a phone.

## Development

```bash
npm install
npm run dev      # the site, http://localhost:3400
npm run verify   # formatting, type check, build, site check and browser tests; CI runs the same
```

Check every page at phone width and at desktop width, with the keyboard, in each language.

## Pull requests

- Branch from `dev` and open the pull request against `dev`; keep the change focused, and explain the why. `dev` reaches `main` (production) in its own PR.
- Make sure CI passes.
- Match the surrounding Astro, HTML and CSS style.

By contributing you agree that your work is released under the [MIT License](LICENSE).

Please be respectful and constructive; see the [Code of Conduct](CODE_OF_CONDUCT.md).
