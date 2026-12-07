// The impact report (calmcampus.app/fr/report/), in French. Same shape as en.ts.
import type en from "./en";

const fr: typeof en = {
  title: "Rapport d’impact | CalmCampus",
  description:
    "Les principes sur lesquels repose CalmCampus : les réponses restent sur votre téléphone, pas de compte, pas d’outil d’analyse, du bien-être et pas de diagnostic. Il n’y a pas encore de résultats.",
  ogTitle: "Rapport d’impact de CalmCampus",
  ogDescription:
    "Les principes sur lesquels repose CalmCampus, et ce que nous aimerions évaluer. Il n’y a pas encore de résultats.",
  hero: {
    tags: ["Rapport d’impact", "Mis à jour en décembre 2026"],
    title: "Nos engagements pour le bien-être.",
    lead: "La technologie doit être au service de la personne qui l’utilise, et non l’exploiter. Voici les principes sur lesquels repose CalmCampus, les données qu’utilise la première version et ce que nous aimerions évaluer. Il n’y a pas encore de résultats.",
  },
  principles: {
    label: "Principes",
    title: "Cinq principes auxquels nous tenons.",
    lead: "Chacun décrit la première version de l’app, un bilan hebdomadaire. Si cela change, cette page changera aussi.",
    cards: [
      {
        icon: "phone",
        terra: false,
        title: "Sur votre téléphone, dès la conception",
        text: "Les réponses aux bilans sont enregistrées sur l’appareil. L’app n’a aucun serveur auquel les envoyer.",
        bullets: [
          "Les réponses sont enregistrées sur le téléphone",
          "Aucun compte, nom ou e-mail n’est nécessaire pour utiliser l’app",
        ],
      },
      {
        icon: "shield",
        terra: true,
        title: "Pas de compte, pas d’outil d’analyse",
        text: "Nous n’utilisons ni régies publicitaires, ni traceurs, ni services d’analyse.",
        bullets: ["Pas d’identifiant publicitaire", "Pas d’analyse d’utilisation ni de rapports de plantage"],
      },
      {
        icon: "moon",
        terra: false,
        title: "Léger, et toujours facultatif",
        text: "Le bilan hebdomadaire prend moins d’une minute. Vous pouvez passer n’importe quelle question.",
        bullets: ["Quatre questions par oui ou par non", "Pas de questionnaire clinique, pas de score"],
      },
      {
        icon: "users",
        terra: true,
        title: "Du bien-être, pas un diagnostic",
        text: "Nous sommes des étudiants, pas des professionnels de la santé. CalmCampus ne diagnostique ni ne traite quoi que ce soit.",
        bullets: [
          "Des mots simples et apaisants",
          "Pas un dispositif médical",
          "Nous vous conseillons vivement d’en parler à un médecin ou au service d’aide aux étudiants",
        ],
      },
      {
        icon: "activity",
        terra: false,
        title: "Tester avant de grandir",
        text: "Notre approche s’appuie sur la recherche publiée, et nous disons clairement ce qui n’est pas démontré.",
        bullets: [
          "35 études et rapports passés en revue dans notre dossier scientifique",
          "Nous aimerions vérifier si l’app aide vraiment",
          "Nous comptons partager les résultats ouvertement, y compris ceux qui nous sont défavorables",
        ],
      },
    ],
  },
  data: {
    label: "Données et vie privée",
    title: "Ce que l’app utilise, et ce qu’elle ne touche jamais.",
    lead: "Tout ce que l’app est conçue pour traiter figure ici, avec l’endroit où ce serait conservé.",
    columns: { signal: "Donnée", why: "Pourquoi", where: "Où elle se trouve", status: "Statut" },
    rows: [
      {
        signal: "Réponses aux bilans",
        why: "Pour afficher votre résultat de la semaine et vos semaines passées",
        where: "Enregistrées sur votre téléphone",
        status: "Sur votre téléphone",
        ok: true,
      },
      {
        signal: "Nom, e-mail ou compte",
        why: "Pas nécessaire",
        where: "Non collecté",
        status: "Jamais collecté",
        ok: false,
      },
      {
        signal: "Données de santé, temps d’écran, sommeil, pas et localisation",
        why: "Compléteraient vos réponses pour donner une vue d’ensemble de votre semaine",
        where: "Seraient traitées uniquement sur votre téléphone",
        status: "Prévu",
        ok: "planned",
      },
      {
        signal: "Contacts ou calendrier",
        why: "Pas nécessaire",
        where: "Non collectés",
        status: "Jamais collectés",
        ok: false,
      },
      {
        signal: "Identifiants publicitaires",
        why: "Pas nécessaire",
        where: "Non collectés",
        status: "Jamais collectés",
        ok: false,
      },
      {
        signal: "Statistiques d’usage ou rapports de plantage",
        why: "Pas nécessaire",
        where: "Pas intégrés à l’app",
        status: "Non intégrés",
        ok: false,
      },
    ],
  },
  measure: {
    label: "Ce que nous aimerions évaluer",
    title: "Jugés sur les preuves, pas sur l’engagement.",
    lead: "Notre critère de réussite serait des personnes qui se sentent mieux soutenues, pas des personnes qui passent plus de temps dans l’app. Voici les questions que nous aimerions étudier, avec les bons partenaires.",
    items: [
      { title: "Engagement", text: "Les gens continuent-ils à faire leur bilan, et qu’est-ce qui les fait arrêter ?" },
      {
        title: "Bien-être",
        text: "Qu’est-ce qui change au fil d’un semestre, par rapport à un groupe de comparaison ?",
      },
      {
        title: "Accès au soutien",
        text: "L’app rend-elle le soutien plus facile ou plus difficile à atteindre ? Nous ne le savons pas encore.",
      },
      {
        title: "Sécurité",
        text: "À quelle fréquence un bilan fait-il qu’une personne se sent plus mal, et comment faudrait-il assurer un suivi ?",
      },
    ],
    foot: 'Rien n’est planifié et il n’y a pas encore de résultats. Pour la recherche sur laquelle tout cela s’appuie, lisez notre <a href="/evidence-dossier.pdf" target="_blank" rel="noopener">dossier scientifique<span class="sr"> (s’ouvre dans un nouvel onglet)</span></a> (en anglais).',
  },
  contact: {
    label: "Questions",
    title: "Posez-nous toutes vos questions.",
    lead: "Sur nos principes, notre façon de traiter les données ou la manière dont nous aimerions mesurer l’impact. Nous répondons à chaque message.",
  },
};

export default fr;
