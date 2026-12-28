// The security overview (calmcampus.app/fr/security/), in French. Same shape as en.ts.
import type en from "./en";

const fr: typeof en = {
  title: "Sécurité et confidentialité | CalmCampus",
  description:
    "Un bref aperçu de la confidentialité et de la sécurité chez CalmCampus : où l’app iPhone garde les données, comment notre code est vérifié, qui gère nos sites.",
  ogTitle: "Confidentialité et sécurité chez CalmCampus",
  ogDescription:
    "Où l’app iPhone conserve les données, comment notre code est vérifié et quels prestataires font fonctionner nos sites et nos formulaires.",
  hero: {
    tag: "Sécurité",
    title: "Confidentialité et sécurité chez CalmCampus",
    lead: "Un bref aperçu pour les universités, les services aux étudiants et les entreprises : où l’app iPhone conserve les données, comment notre code est vérifié et quels prestataires font fonctionner nos sites et nos formulaires. La politique de confidentialité complète fait foi.",
  },
  app: {
    label: "L’app iPhone",
    title: "Sur l’appareil, dès la conception.",
    paragraphs: [
      "Vos réponses au bilan hebdomadaire, ce que vous indiquez sur votre semaine et vos réglages sont enregistrés uniquement sur votre iPhone. Il n’y a ni compte CalmCampus ni serveur CalmCampus, et l’app n’effectue aucun appel réseau de son propre chef. Elle ne contient ni statistiques d’usage, ni pistage, ni publicité.",
      "Apple Santé est facultatif. Si vous le connectez, l’app y lit des données de bien-être (sommeil, activité, cœur, temps passé à la lumière du jour, minutes de pleine conscience et État d’esprit) uniquement sur votre iPhone, n’écrit jamais dans Santé et n’envoie ces données nulle part.",
      "La lecture du temps d’écran est prévue. Elle ne fait pas partie de la version actuelle de l’app.",
      "L’app iPhone arrive bientôt et n’est pas encore disponible.",
    ],
  },
  code: {
    label: "Notre code",
    title: "Code open source et vérifications automatiques.",
    paragraphs: [
      'Notre code est public sur GitHub : <a href="https://github.com/CalmCampus-FV">github.com/CalmCampus-FV</a>.',
      "Nos dépôts GitHub publics sont vérifiés avec Aikido Security, qui effectue des analyses de sécurité automatiques, et avec SonarQube Cloud, qui effectue des contrôles continus de la qualité du code. Ce sont des vérifications automatiques de notre code. Ce n’est ni un audit de sécurité réalisé par un tiers, ni une certification, ni une approbation, ni un partenariat.",
    ],
  },
  web: {
    label: "Sites et formulaires",
    title: "Séparés de l’app.",
    paragraphs: [
      "Nos sites (calmcampus.app et docs.calmcampus.app) et nos démos dans le navigateur sont statiques et n’utilisent ni cookies, ni statistiques d’usage, ni traceurs. Ils sont hébergés par Vercel. calmcampus.app affiche aussi le Review Collector de Trustpilot, un petit widget avec un lien pour nous évaluer. Il se charge depuis Trustpilot quand vous ouvrez une page : Trustpilot reçoit donc des données de requête standard, comme votre adresse IP et le type de votre navigateur. Le widget ne dépose aucun cookie lors de son chargement.",
      "Nos formulaires sur form.calmcampus.app sont différents : un formulaire envoie vos réponses à un serveur. Les requêtes passent par Cloudflare, et les réponses sont enregistrées dans une base de données Supabase à Francfort, en Allemagne. Chaque formulaire explique ce qu’il conserve, et pendant combien de temps, avant la première question.",
      "Vercel, Cloudflare et Supabase servent uniquement à nos sites, à nos documents, à nos démos et à nos formulaires. L’app iPhone ne les utilise pas : vos réponses au bilan, ce que vous indiquez sur votre semaine, vos réglages et les données facultatives d’Apple Santé que l’app lit restent sur votre iPhone et ne sont jamais envoyés à Supabase, Vercel ou Cloudflare.",
    ],
  },
  status: {
    label: "Où nous en sommes",
    title: "Statut et politique de confidentialité.",
    text: "CalmCampus est un prototype étudiant de Florian Braùn et Hélène David. Il n’y a ni projet pilote, ni résultats, ni partenaires, ni clients.",
    policy: "Lire la politique de confidentialité complète",
    questions:
      'Questions sur la confidentialité ou la sécurité : <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
  },
  documents: {
    label: "Documents",
    title: "Tous nos documents.",
    lead: "Nos documents se trouvent sur docs.calmcampus.app. Les politiques de confidentialité font foi.",
    campus: "CalmCampus",
    teams: "CalmTeams by CalmCampus",
    dossier: { name: "Dossier de recherche", note: "PDF, en anglais" },
    dataOverview: { name: "Aperçu des données", note: "PDF, en anglais" },
    privacy: { name: "Politique de confidentialité", note: "Page web" },
    teamsPrivacy: { name: "Politique de confidentialité de CalmTeams", note: "Page web" },
    teamsDataOverview: { name: "Aperçu des données de CalmTeams", note: "PDF, en anglais" },
  },
  contact: {
    label: "Questions",
    title: "Posez-nous vos questions sur la confidentialité ou la sécurité.",
    lead: "Nous répondons à chaque message.",
  },
};

export default fr;
