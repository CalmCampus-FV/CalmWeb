// Where every "Book a 20-minute call" button goes (opens in a new tab).
export const BOOKING_URL = "https://calendar.app.google/NNy3jPpwusD2g5699";

// The evidence dossier (PDF, English only), built and served by the CalmDocs repo (docs.calmcampus.app).
export const DOSSIER_URL = "https://docs.calmcampus.app/evidence-dossier.pdf";

// The data overview (PDF, English only): what the app uses, from where and why. Built and served by CalmDocs.
export const DATA_OVERVIEW_URL = "https://docs.calmcampus.app/data-overview.pdf";

// The privacy policy (EN, FR, NL), served by the CalmDocs repo. calmcampus.app/privacy/ redirects there (vercel.json).
export const PRIVACY_URL = {
  en: "https://docs.calmcampus.app/privacy/",
  fr: "https://docs.calmcampus.app/fr/privacy/",
  nl: "https://docs.calmcampus.app/nl/privacy/",
} as const;
