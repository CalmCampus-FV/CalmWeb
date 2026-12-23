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

// The site's own pages, in menu order: the header menu and the footer's second column. Labels are `nav.<key>` in src/i18n/common.
export const SITE_PAGES = [
  ["/universities/", "universities"],
  ["/companies/", "companies"],
  ["/app/", "app"],
  ["/report/", "report"],
] as const;

// Site pages in the footer's second column only, after the privacy link (not in the header menu). Labels are `<key>` in src/i18n/common.
export const FOOTER_EXTRA = [["/security/", "security"]] as const;

// Our profiles, in footer order (third column). Labels are the same keys in src/i18n/common. The Organization JSON-LD lists the same profiles.
export const PROFILES = [
  ["https://www.linkedin.com/company/calmcampus-fv", "linkedin"],
  ["https://www.instagram.com/calmcampusfv", "instagram"],
  ["https://github.com/CalmCampus-FV", "github"],
  ["https://huggingface.co/CalmCampus", "huggingface"],
] as const;
