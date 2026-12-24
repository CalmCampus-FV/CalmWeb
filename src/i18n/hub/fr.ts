// The hub (calmcampus.app/fr/), in French. Same shape as en.ts.
import type en from "./en";

const fr: typeof en = {
  title: "CalmCampus à Leuven : un bilan hebdomadaire privé pour les étudiants universitaires",
  description:
    "CalmCampus est un court bilan de bien-être hebdomadaire pour les étudiants universitaires, lancé à Leuven. Il prend moins d’une minute, et les réponses restent sur le téléphone. Pour les universités, pour les entreprises, et l’app.",
  ogDescription:
    "Un court bilan hebdomadaire dont les réponses restent sur votre téléphone. Pour les universités, pour les entreprises, et l’app.",
  orgDescription:
    "CalmCampus est un court bilan de bien-être hebdomadaire pour les étudiants universitaires, lancé à Leuven. Il prend moins d’une minute, et les réponses restent sur le téléphone. Ce n’est pas un service médical.",
  hero: {
    tags: ["Bien-être, sur le téléphone", "Né au KU Leuven KICK Challenge 2026"],
    title: "CalmCampus est un bilan hebdomadaire tout en douceur. Vos réponses restent sur votre téléphone.",
    lead: "CalmCampus est un court bilan pour les étudiants, pensé autour de la vie privée. Nous sommes une petite équipe d’étudiants, et le projet n’en est qu’à ses débuts. Choisissez par où vous souhaitez commencer.",
  },
  /** Heading of the three cards, read by screen readers only. */
  startHeading: "Par où souhaitez-vous commencer ?",
  cards: {
    universities: {
      title: "Pour les universités",
      text: "Pour les services aux étudiants et les chercheurs. Ce que nous construisons, la recherche sur laquelle nous nous appuyons, et la façon dont nous aimerions travailler avec vous.",
      cta: "Pour les universités",
    },
    companies: {
      title: "Pour les entreprises",
      text: "Pour les employeurs attentifs au bien-être de leur personnel. CalmTeams by CalmCampus est notre version pour les personnes qui travaillent, un prototype étudiant.",
      cta: "Pour les entreprises",
    },
    app: {
      title: "L’app",
      text: "Un bilan hebdomadaire pour iPhone. Bientôt disponible, mais pas encore.",
      cta: "Découvrir l’app",
    },
  },
  privacy: {
    label: "Vie privée",
    title: "Les réponses restent sur le téléphone.",
    lead: "Pas de compte, pas d’outil d’analyse. Rien de ce qui concerne une personne ne parvient à une université ou à un employeur.",
    items: [
      {
        icon: "phone",
        title: "Uniquement sur l’appareil",
        text: "Les réponses aux bilans restent sur le téléphone. Si vous connectez l’app Santé, l’app lit le sommeil, les pas et quelques autres valeurs de bien-être uniquement sur le téléphone. Le temps d’écran y resterait aussi : sa lecture est prévue.",
      },
      { icon: "lock", title: "Pas d’outil d’analyse", text: "Pas de traceurs, pas de régies publicitaires." },
      {
        icon: "check",
        title: "Du bien-être, pas un diagnostic",
        text: "CalmCampus ne diagnostique ni ne traite quoi que ce soit.",
      },
    ],
  },
  report: {
    label: "Rapport d’impact",
    title: "Nos engagements pour le bien-être.",
    lead: "Les principes sur lesquels repose CalmCampus, les données qu’utilise la première version et les questions encore ouvertes. Il n’y a pas encore de résultats.",
    cta: "Lire le rapport d’impact",
  },
  team: {
    label: "L’équipe",
    title: "Les personnes derrière CalmCampus.",
    lead: "Deux étudiants qui ont lancé CalmCampus lors du KU Leuven KICK Challenge 2026.",
    people: [
      {
        name: "Florian Braùn",
        role: "Cofondateur · Produit et technique",
        study: "Informatique appliquée (IA et ingénierie des données)",
        url: "https://braunf.com",
        site: "braunf.com",
        initials: "FB",
        tone: "sage",
      },
      {
        name: "Hélène David",
        role: "Cofondatrice · Business",
        study: "International Business Management (marketing)",
        url: "https://helene-david.com",
        site: "helene-david.com",
        initials: "HD",
        tone: "terra",
      },
    ],
  },
  contact: {
    label: "Nous contacter",
    title: "Parlons-en.",
    lead: "Que vous travailliez dans une université ou une entreprise, ou que vous ayez simplement une question, écrivez-nous. Nous répondons à chaque message.",
  },
};

export default fr;
