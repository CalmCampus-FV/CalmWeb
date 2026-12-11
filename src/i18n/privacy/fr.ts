// Politique de confidentialité (calmcampus.app/fr/privacy/), en français. Même forme que en.ts.
import type en from "./en";

const fr: typeof en = {
  title: "Politique de confidentialité | CalmCampus",
  description:
    "Comment l’application iPhone CalmCampus et calmcampus.app traitent vos données. Les réponses restent sur votre iPhone, l’app Santé est facultative et lue uniquement sur le téléphone, sans aucun suivi.",
  ogTitle: "Politique de confidentialité de CalmCampus",
  ogDescription:
    "Les réponses restent sur votre iPhone. L’app Santé est facultative et lue uniquement sur le téléphone. Ni compte, ni statistiques, ni suivi.",
  hero: {
    tags: ["Vos données", "Mise à jour le 11 décembre 2026"],
    title: "Politique de confidentialité",
    lead: "Comment l’application iPhone CalmCampus et ce site traitent vos données, en termes simples.",
  },
  summary: {
    title: "En bref",
    items: [
      "Vos réponses et vos réglages sont enregistrés uniquement sur votre iPhone. Nous ne les recevons jamais.",
      "L’application n’a ni compte, ni statistiques d’utilisation, ni suivi, ni publicité, ni code de tiers.",
      "L’app Santé est facultative. Si vous la connectez, l’application lit votre sommeil et vos pas sur votre iPhone, n’écrit jamais dans Santé et n’envoie ces données nulle part.",
      "Vous pouvez effacer tout ce que l’application enregistre d’un seul bouton, à tout moment.",
    ],
  },
  sections: [
    {
      id: "who",
      title: "Qui nous sommes",
      blocks: [
        "CalmCampus est un projet étudiant de Florian Braùn et Hélène David, à Louvain (Leuven), en Belgique. L’application est un prototype étudiant.",
        'Cette politique couvre l’application iPhone CalmCampus et ce site, calmcampus.app. Pour toute question sur votre vie privée, écrivez à <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
      ],
    },
    {
      id: "app",
      title: "Ce que l’application enregistre, et où",
      blocks: [
        "L’application enregistre deux types de données, uniquement sur votre iPhone :",
        [
          "<strong>Vos réponses au bilan de la semaine.</strong> Quatre questions par oui ou par non sur votre semaine. Vous pouvez passer chacune d’elles ; une question passée est enregistrée comme passée.",
          "<strong>Vos réglages.</strong> La langue de l’application, l’établissement choisi dans l’onglet Soutien, si le rappel est activé, si vous avez choisi de connecter l’app Santé, et si vous avez vu l’écran d’accueil.",
        ],
        "Il n’y a ni compte CalmCampus ni serveur CalmCampus, et l’application n’établit aucune connexion réseau par elle-même. Nous ne recevons donc jamais vos réponses, pas plus qu’une université ou un employeur.",
        "L’application ne contient aucun code de statistiques, de publicité ou de suivi, ni aucun kit logiciel de tiers. Son manifeste de confidentialité déclare aucun suivi et aucune donnée collectée, car rien ne quitte votre iPhone.",
      ],
    },
    {
      id: "health",
      title: "App Santé (facultatif)",
      blocks: [
        "Connecter l’app Santé est votre choix, et le reste de l’application fonctionne de la même façon sans elle. Rien n’est lu tant que vous n’avez pas touché Connecter l’app Santé et autorisé l’accès dans l’écran d’autorisation d’iOS.",
        "Si vous la connectez :",
        [
          "L’application lit deux types de données : le <strong>sommeil</strong> et les <strong>pas</strong>. Elle lit les quatre dernières semaines, pour montrer vos 7 derniers jours à côté de votre semaine habituelle.",
          "Elle les lit uniquement sur votre iPhone, quand elle doit les afficher. CalmCampus n’enregistre pas ces valeurs : elle les garde en mémoire pour les afficher, puis les relit dans l’app Santé la fois suivante. La seule chose enregistrée est le fait que vous avez choisi de la connecter.",
          "Elle n’écrit jamais rien dans l’app Santé et ne demande pas l’autorisation de le faire.",
          "Vos données de santé ne sont envoyées nulle part, ne sont partagées avec personne et ne servent ni à la publicité ni au marketing.",
          "Elles ne changent pas le résultat de votre bilan.",
        ],
        "Vous pouvez modifier ou couper l’accès à tout moment dans l’app Santé ou dans Réglages, Confidentialité et sécurité, Santé. Dans l’application, À propos permet aussi de masquer l’app Santé de l’écran.",
      ],
    },
    {
      id: "screen-time",
      title: "Temps d’écran",
      blocks: [
        "La lecture du temps d’écran est prévue. Elle ne fait pas partie de la version actuelle de l’application. Nous mettrons cette politique à jour avant de l’ajouter.",
      ],
    },
    {
      id: "reminder",
      title: "Le rappel hebdomadaire",
      blocks: [
        "Le rappel est facultatif et reste désactivé tant que vous ne l’activez pas dans À propos. C’est une notification locale, programmée sur votre iPhone le dimanche à 18 h. Aucun serveur n’intervient, et le désactiver le supprime.",
      ],
    },
    {
      id: "links",
      title: "Liens, numéros de téléphone et retours",
      blocks: [
        "Les liens de soutien s’ouvrent dans votre navigateur, les numéros de téléphone dans l’app Téléphone et les adresses e-mail dans votre app de messagerie, et seulement quand vous les touchez. Les sites et services que vous ouvrez ainsi ont leur propre politique de confidentialité.",
        "Envoyer un retour, dans À propos, ouvre un brouillon d’e-mail dans votre propre app de messagerie. Rien de l’application n’y est joint, et rien n’est envoyé tant que vous n’appuyez pas sur envoyer.",
        "Si vous nous écrivez, depuis l’application ou depuis ce site, votre message arrive à l’équipe CalmCampus comme un e-mail normal, avec votre adresse e-mail et ce que vous avez écrit. Notre messagerie est hébergée par Google. Nous lisons votre message, l’utilisons uniquement pour vous répondre et pour améliorer CalmCampus, et le supprimons si vous nous le demandez. Merci de ne rien nous envoyer sur votre santé : nous ne sommes pas un service d’aide.",
      ],
    },
    {
      id: "delete",
      title: "Supprimer vos données",
      blocks: [
        "Dans l’application, À propos, Supprimer mes données efface toutes les réponses et tous les réglages stockés sur votre iPhone et désactive le rappel. Elle garde seulement une note indiquant que vous avez déjà vu l’écran d’accueil, pour qu’il ne revienne pas. Cette action est définitive. Supprimer l’application les efface aussi.",
        "L’accès à l’app Santé est géré par iOS : vous le modifiez dans l’app Santé ou dans Réglages, pas dans CalmCampus.",
      ],
    },
    {
      id: "backups",
      title: "Sauvegardes et iCloud",
      blocks: [
        "L’application ne se synchronise pas avec iCloud. Comme toutes les données d’application, vos réponses et vos réglages peuvent faire partie de la sauvegarde de votre iPhone, dans iCloud ou sur un ordinateur, si les sauvegardes sont activées. Cette sauvegarde vous appartient, ainsi qu’à votre compte Apple, et CalmCampus n’en reçoit jamais de copie.",
      ],
    },
    {
      id: "website",
      title: "Ce site",
      blocks: [
        "calmcampus.app est un site statique. Il n’utilise ni cookies, ni statistiques de visite, ni traceurs, ni scripts ou polices de tiers.",
        'Il est hébergé par Vercel. Comme tout hébergeur, Vercel traite les données habituelles d’une requête, comme votre adresse IP, le type de navigateur et l’adresse de la page ouverte, pour afficher les pages et assurer la sécurité du service. Nous n’utilisons pas ces données pour suivre ou profiler les visiteurs. Voir la <a href="https://vercel.com/legal/privacy-notice" hreflang="en">politique de confidentialité de Vercel</a> (en anglais).',
        "Les liens vers d’autres sites, comme LinkedIn, GitHub ou la page pour réserver un appel, mènent à des services qui ont leur propre politique de confidentialité.",
      ],
    },
    {
      id: "rights",
      title: "Vos droits",
      blocks: [
        'Selon le RGPD, vous pouvez nous demander quelles données nous détenons sur vous, et nous demander de les corriger ou de les supprimer. Pour l’application, nous n’avons rien à consulter : vos réponses sont uniquement sur votre iPhone, et vous pouvez les supprimer vous-même. Pour les e-mails que vous nous avez envoyés, écrivez à <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
        'Si notre réponse ne vous satisfait pas, vous pouvez introduire une plainte auprès de l’<a href="https://www.autoriteprotectiondonnees.be/citoyen">Autorité de protection des données</a> belge.',
      ],
    },
    {
      id: "changes",
      title: "Modifications de cette politique",
      blocks: [
        "Nous mettrons cette politique à jour chaque fois que l’application changera ce qu’elle lit ou enregistre, par exemple avant l’ajout du temps d’écran, et nous changerons la date en haut de cette page. Dernière mise à jour : 11 décembre 2026.",
      ],
    },
  ],
  contact: {
    label: "Questions",
    title: "Des questions sur votre vie privée ?",
    lead: "Écrivez-nous. Nous répondons à chaque message.",
  },
};

export default fr;
