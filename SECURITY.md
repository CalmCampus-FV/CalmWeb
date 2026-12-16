# Security Policy

This repo is the static CalmCampus website and its research material. It collects no user data, but we still take security and privacy reports seriously.

## Reporting a vulnerability

Please **do not open a public issue**. Use GitHub's private reporting instead: go to the [Security tab](https://github.com/CalmCampus-FV/CalmWeb/security/advisories/new) and choose *Report a vulnerability*.

Include what you found, how to reproduce it, and the impact. You can expect an initial response within a week.

## Scope

In scope: the site (`src/`, `public/`, `vercel.json`) (for example injected scripts, trackers, unsafe links, or anything that could collect visitor data) and the deployment setup. For the app, see the [CalmCampus](https://github.com/CalmCampus-FV/CalmCampus) repo. The old `/quivr/`, `/demo/`, `/epfl/` and `/unil/` addresses only redirect to uni.calmcampus.app, which the [CalmUni](https://github.com/CalmCampus-FV/CalmUni) repo serves; `/f/` and `/forms/` redirect to form.calmcampus.app ([CalmForms](https://github.com/CalmCampus-FV/CalmForms)).

Only the version on `main` (what is live at calmcampus.app) is supported.

## Crisis resources

This repository is not a crisis service. If you or someone else is in danger, contact your local emergency number.
