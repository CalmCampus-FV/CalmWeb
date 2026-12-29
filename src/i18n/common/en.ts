// Header, footer and other text shared by every page.
export default {
  homeLabel: "CalmCampus home",
  skipToContent: "Skip to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  nav: {
    universities: "For universities",
    companies: "For companies",
    app: "The app",
    report: "Impact report",
  },
  getInTouch: "Get in touch",
  language: "Language",
  footerLabel: "Footer",
  /** Screen reader name of the footer column with our profiles (LinkedIn, Instagram, GitHub, Hugging Face). */
  socialLabel: "Our profiles",
  /** The footer link to the privacy policy (docs.calmcampus.app/privacy/). */
  privacy: "Privacy",
  /** The footer link to the security overview (/security/). */
  security: "Security",
  /** The footer row of documents on docs.calmcampus.app (screen reader name, then the four links). The privacy policy is already in the site links. */
  documentsLabel: "Documents",
  footerDossier: "Evidence dossier (PDF, English)",
  footerDataOverview: "Data overview (PDF, English)",
  footerTeamsPrivacy: "CalmTeams privacy policy",
  footerTeamsDataOverview: "CalmTeams data overview (PDF, English)",
  /** Footer links to our profiles; the names stay as they are in every language. */
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  huggingface: "Hugging Face",
  /** Shown in the footer of every page. It must keep all four points: students, not medical professionals; no diagnosis or treatment; see a doctor or student support; emergency services. */
  disclaimer:
    "We are students, not medical professionals. CalmCampus does not diagnose or treat anything. We strongly suggest speaking to a doctor or student support if you are struggling. If you need help right now, please contact your local emergency services.",
  /** The same, for the companies page: support at work instead of student support. */
  disclaimerWork:
    "We are students, not medical professionals. CalmCampus does not diagnose or treat anything. We strongly suggest speaking to a doctor, HR or occupational health if you are struggling. If you need help right now, please contact your local emergency services.",
  opensInNewTab: "(opens in a new tab)",
  /** The plain link shown when Trustpilot's widget does not load; same wording as the widget. */
  trustpilotLink: "Review us on Trustpilot",
  /** The link to the evidence dossier on the universities and report pages. The PDF is in English only. */
  dossier: "Read the evidence dossier (PDF, English)",
  /** The link to the data overview (what the app uses, from where and why) on the report page. The PDF is in English only. */
  dataOverview: "Read the data overview (PDF, English)",
  /** The link to the founders' own book (FounderBook.astro, home and app pages). The title is in English everywhere, so it is in the component. */
  founderBook: {
    label: "From the founders",
    text: "Our founders Florian Braùn and Hélène David wrote a book for students about stress, sleep, exams and asking for help. It is their own project, separate from the app.",
    link: "See the book on Amazon",
  },
  /** Describes the social sharing image (public/assets/og-image.png). */
  ogImageAlt: "CalmCampus: a weekly check-in that stays on your phone",
};
