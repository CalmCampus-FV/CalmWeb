// Header, footer and other text shared by every page (French).
import type en from "./en";

const fr: typeof en = {
  homeLabel: "Accueil CalmCampus",
  skipToContent: "Aller au contenu",
  menuOpen: "Ouvrir le menu",
  menuClose: "Fermer le menu",
  nav: {
    universities: "Universités",
    companies: "Entreprises",
    app: "L’app",
    report: "Rapport d’impact",
  },
  getInTouch: "Contact",
  language: "Langue",
  footerLabel: "Pied de page",
  socialLabel: "Nos profils",
  privacy: "Confidentialité",
  security: "Sécurité",
  documentsLabel: "Documents",
  footerDossier: "Dossier de recherche (PDF, en anglais)",
  footerDataOverview: "Aperçu des données (PDF, en anglais)",
  footerTeamsPrivacy: "Politique de confidentialité de CalmTeams",
  footerTeamsDataOverview: "Aperçu des données de CalmTeams (PDF, en anglais)",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  huggingface: "Hugging Face",
  disclaimer:
    "Nous sommes des étudiants, pas des professionnels de la santé. CalmCampus ne diagnostique ni ne traite quoi que ce soit. Si vous traversez une période difficile, nous vous conseillons vivement d’en parler à un médecin ou au service d’aide aux étudiants. Si vous avez besoin d’aide tout de suite, contactez les services d’urgence de votre pays.",
  disclaimerWork:
    "Nous sommes des étudiants, pas des professionnels de la santé. CalmCampus ne diagnostique ni ne traite quoi que ce soit. Si vous traversez une période difficile, nous vous conseillons vivement d’en parler à un médecin, aux RH ou à la médecine du travail. Si vous avez besoin d’aide tout de suite, contactez les services d’urgence de votre pays.",
  opensInNewTab: "(s’ouvre dans un nouvel onglet)",
  trustpilotLink: "Évaluez-nous sur Trustpilot",
  /** The link to the evidence dossier on the universities and report pages. The PDF is in English only. */
  dossier: "Lire le dossier de recherche (PDF, en anglais)",
  dataOverview: "Lire l’aperçu des données (PDF, en anglais)",
  /** The link to the founders' own book (FounderBook.astro, home and app pages). The title is in English everywhere, so it is in the component. */
  founderBook: {
    label: "De la part des fondateurs",
    text: "Nos fondateurs Florian Braùn et Hélène David ont écrit un livre pour les étudiants sur le stress, le sommeil, les examens et le fait de demander de l’aide. C’est leur projet personnel, distinct de l’application. Le livre est en anglais.",
    link: "Voir le livre sur Amazon",
  },
  /** Describes the social sharing image (public/assets/og-image.png). */
  ogImageAlt: "CalmCampus : un bilan hebdomadaire qui reste sur votre téléphone",
};

export default fr;
