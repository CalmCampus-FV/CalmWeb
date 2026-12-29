// Header, footer and other text shared by every page.
import type en from "./en";

const nl: typeof en = {
  homeLabel: "CalmCampus, startpagina",
  skipToContent: "Naar de inhoud",
  menuOpen: "Menu openen",
  menuClose: "Menu sluiten",
  nav: {
    universities: "Universiteiten",
    companies: "Bedrijven",
    app: "De app",
    report: "Impactrapport",
  },
  getInTouch: "Contact",
  language: "Taal",
  footerLabel: "Voettekst",
  socialLabel: "Onze profielen",
  privacy: "Privacy",
  security: "Beveiliging",
  documentsLabel: "Documenten",
  footerDossier: "Onderzoeksdossier (pdf, Engelstalig)",
  footerDataOverview: "Overzicht van de gegevens (pdf, Engelstalig)",
  footerTeamsPrivacy: "Privacybeleid van CalmTeams",
  footerTeamsDataOverview: "Overzicht van de gegevens van CalmTeams (pdf, Engelstalig)",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  huggingface: "Hugging Face",
  /** Shown in the footer of every page. It must keep all four points: students, not medical professionals; no diagnosis or treatment; see a doctor or student support; emergency services. */
  disclaimer:
    "Wij zijn studenten, geen zorgprofessionals. CalmCampus stelt geen diagnose en behandelt niet. Gaat het niet goed met je, dan raden we je sterk aan om met een arts of je studentenondersteuning te praten. Heb je nu meteen hulp nodig, neem dan contact op met de lokale hulpdiensten.",
  /** The same, for the companies page: support at work instead of student support. */
  disclaimerWork:
    "Wij zijn studenten, geen zorgprofessionals. CalmCampus stelt geen diagnose en behandelt niet. Gaat het niet goed met je, dan raden we je sterk aan om met een arts, HR of de arbeidsarts te praten. Heb je nu meteen hulp nodig, neem dan contact op met de lokale hulpdiensten.",
  opensInNewTab: "(opent in een nieuw tabblad)",
  trustpilotLink: "Beoordeel ons op Trustpilot",
  /** The link to the evidence dossier on the universities and report pages. The PDF is in English only. */
  dossier: "Lees het onderzoeksdossier (pdf, Engelstalig)",
  dataOverview: "Lees het overzicht van de gegevens (pdf, Engelstalig)",
  /** The link to the founders' own book (FounderBook.astro, home and app pages). The title is in English everywhere, so it is in the component. */
  founderBook: {
    label: "Van de oprichters",
    text: "Onze oprichters Florian Braùn en Hélène David schreven een boek voor studenten over stress, slaap, examens en hulp vragen. Het is hun eigen project, los van de app. Het boek is in het Engels.",
    link: "Bekijk het boek op Amazon",
  },
  /** Describes the social sharing image (public/assets/og-image.png). */
  ogImageAlt: "CalmCampus: een wekelijkse check-in die op je telefoon blijft",
};

export default nl;
