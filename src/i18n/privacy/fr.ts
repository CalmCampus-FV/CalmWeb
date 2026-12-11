// Politique de confidentialité (calmcampus.app/fr/privacy/), en français. Même forme que en.ts.
import type en from "./en";

const fr: typeof en = {
  title: "Politique de confidentialité | CalmCampus",
  description:
    "Comment l’application iPhone CalmCampus, calmcampus.app, les démos et les formulaires traitent vos données. Les réponses restent sur votre iPhone, l’app Santé est facultative et lue uniquement sur le téléphone, sans aucun suivi.",
  ogTitle: "Politique de confidentialité de CalmCampus",
  ogDescription:
    "Les réponses restent sur votre iPhone. L’app Santé est facultative et lue uniquement sur le téléphone. Ni compte, ni statistiques, ni suivi.",
  hero: {
    tags: ["Vos données", "Mise à jour le 11 décembre 2026"],
    title: "Politique de confidentialité",
    lead: "Comment l’application iPhone CalmCampus, nos sites, nos démos et nos formulaires traitent vos données, en termes simples.",
  },
  summary: {
    title: "En bref",
    items: [
      "Vos réponses et vos réglages sont enregistrés uniquement sur votre iPhone. Nous ne les recevons jamais.",
      "L’application n’a ni compte, ni statistiques d’utilisation, ni suivi, ni publicité, ni code de tiers.",
      "L’app Santé est facultative. Si vous la connectez, l’application lit votre sommeil et vos pas sur votre iPhone, n’écrit jamais dans Santé et n’envoie ces données nulle part.",
      "Vous pouvez effacer tout ce que l’application enregistre d’un seul bouton, à tout moment.",
      "Nos sites et nos démos dans le navigateur n’utilisent ni cookies, ni statistiques, ni traceurs. Ce que vous saisissez dans une démo reste dans votre navigateur.",
      "Nos formulaires fonctionnent autrement : ils envoient vos réponses vers une base de données dans l’UE. Chaque formulaire indique ce qu’il enregistre, et pour combien de temps, avant la première question.",
    ],
  },
  sections: [
    {
      id: "who",
      title: "Qui est responsable",
      blocks: [
        "CalmCampus est un projet étudiant de Florian Braùn et Hélène David, à Louvain (Leuven), en Belgique. L’application est un prototype étudiant. Florian Braùn et Hélène David décident de l’usage de vos données : au sens du RGPD, ils sont les responsables du traitement.",
        'Pour toute question sur votre vie privée, écrivez à <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
        "Cette politique couvre l’application iPhone CalmCampus, ce site (calmcampus.app), nos documents (docs.calmcampus.app), nos démos dans le navigateur (uni.calmcampus.app et biz.calmcampus.app) et nos formulaires (form.calmcampus.app). CalmCampus s’adresse aux étudiants de l’enseignement supérieur et aux adultes au travail. Il ne s’adresse pas aux enfants.",
      ],
    },
    {
      id: "app",
      title: "Ce que l’application enregistre, et où",
      blocks: [
        "L’application enregistre deux types de données, uniquement sur votre iPhone :",
        [
          "<strong>Vos réponses au bilan de la semaine.</strong> Quatre questions par oui ou par non sur votre semaine. Vous pouvez passer chacune d’elles ; une question passée est enregistrée comme passée.",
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
        "Si vous la connectez :",
        [
          "L’application lit deux types de données : le <strong>sommeil</strong> et les <strong>pas</strong>. Elle lit les quatre dernières semaines, pour montrer vos 7 derniers jours à côté de votre semaine habituelle.",
          "Elle les lit uniquement sur votre iPhone, quand elle doit les afficher. CalmCampus n’enregistre pas ces valeurs : elle les garde en mémoire pour les afficher, puis les relit dans l’app Santé la fois suivante. La seule chose enregistrée est le fait que vous avez choisi de la connecter.",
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
      id: "apple",
      title: "Ce qu’Apple partage avec nous",
      blocks: [
        "Apple distribue l’application, par TestFlight pendant la phase de test, puis par l’App Store. Apple gère votre compte Apple et vos téléchargements selon sa propre politique de confidentialité, et CalmCampus n’y a pas accès. Apple partage toutefois quelques éléments avec les développeurs d’apps :",
        [
          "<strong>TestFlight.</strong> Si nous vous avons invité par e-mail, nous voyons le nom et l’adresse e-mail utilisés. TestFlight nous montre aussi la date d’installation de l’application, le nombre de sessions et de plantages, ainsi que les commentaires ou captures d’écran que vous choisissez d’envoyer depuis TestFlight.",
          "<strong>Rapports de plantage et statistiques de l’app.</strong> Si l’option Partager avec les développeurs d’apps est activée dans Réglages, Confidentialité et sécurité, Analyse et améliorations, Apple nous envoie des rapports de plantage et des statistiques sur l’utilisation de l’application, sous une forme qui, selon Apple, ne vous identifie pas. Vous pouvez la désactiver à cet endroit à tout moment.",
        ],
        "Nous utilisons ces informations uniquement pour corriger des problèmes dans l’application.",
      ],
    },
    {
      id: "links",
      title: "Liens, numéros de téléphone et e-mails",
      blocks: [
        "Les liens de soutien s’ouvrent dans votre navigateur, les numéros de téléphone dans l’app Téléphone et les adresses e-mail dans votre app de messagerie, et seulement quand vous les touchez. Les sites et services que vous ouvrez ainsi ont leur propre politique de confidentialité.",
        "Envoyer un retour, dans À propos, ouvre un brouillon d’e-mail dans votre propre app de messagerie. Rien de l’application n’y est joint, et rien n’est envoyé tant que vous n’appuyez pas sur envoyer.",
        "Si vous nous écrivez, depuis l’application, un site ou une démo, votre message arrive à l’équipe CalmCampus comme un e-mail normal, avec votre adresse e-mail et ce que vous avez écrit. Notre messagerie est hébergée par Google. Nous lisons votre message et l’utilisons uniquement pour vous répondre et pour améliorer CalmCampus. Merci de ne rien nous envoyer sur votre santé : nous ne sommes pas un service d’aide.",
      ],
    },
    {
      id: "delete",
      title: "Supprimer vos données",
      blocks: [
        "Dans l’application, À propos, Supprimer mes données efface toutes les réponses et tous les réglages stockés sur votre iPhone et désactive le rappel. Elle garde seulement une note indiquant que vous avez déjà vu l’écran d’accueil, pour qu’il ne revienne pas. Cette action est définitive. Supprimer l’application les efface aussi.",
        "L’accès à l’app Santé est géré par iOS : vous le modifiez dans l’app Santé ou dans Réglages, pas dans CalmCampus.",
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
      title: "Ce site et nos documents",
      blocks: [
        "calmcampus.app et docs.calmcampus.app sont des sites statiques. Ils n’utilisent ni cookies, ni statistiques de visite, ni traceurs, ni scripts ou polices de tiers.",
        'Ils sont hébergés par Vercel. Comme tout hébergeur, Vercel traite les données habituelles d’une requête, comme votre adresse IP, le type de navigateur et l’adresse de la page ouverte, pour afficher les pages et assurer la sécurité du service. Nous n’utilisons pas ces données pour suivre ou profiler les visiteurs. Voir la <a href="https://vercel.com/legal/privacy-notice" hreflang="en">politique de confidentialité de Vercel</a> (en anglais).',
        "Les liens vers d’autres sites, comme LinkedIn, GitHub ou la page pour réserver un appel, mènent à des services qui ont leur propre politique de confidentialité.",
      ],
    },
    {
      id: "demos",
      title: "Démos dans le navigateur",
      blocks: [
        "uni.calmcampus.app et biz.calmcampus.app proposent des démos de CalmCampus qui fonctionnent dans votre navigateur. Ce ne sont pas l’application iPhone.",
        [
          "Ce que vous saisissez dans une démo, comme vos réponses, la langue et les parties que vous avez essayées, est conservé dans le stockage de votre navigateur, sur votre appareil. Rien n’est jamais envoyé chez nous.",
          "Les semaines passées et les données du téléphone affichées dans une démo sont des exemples inventés.",
          "Certaines démos gardent une copie de leurs propres fichiers sur votre appareil, pour s’ouvrir même sans connexion.",
          "Vous pouvez effacer les données d’une démo avec son bouton de suppression, s’il existe, ou en effaçant les données de votre navigateur pour ce site.",
        ],
        "Les démos n’utilisent ni cookies, ni statistiques, ni traceurs. Comme ce site, elles sont hébergées par Vercel.",
      ],
    },
    {
      id: "forms",
      title: "Formulaires",
      blocks: [
        "Nous gérons nos propres formulaires sur form.calmcampus.app, par exemple pour des enquêtes ou pour vous prévenir quand l’application sera prête. Contrairement à l’application, un formulaire doit envoyer vos réponses à un serveur. Avant la première question, chaque formulaire affiche une notice de confidentialité qui indique s’il est anonyme ou nominatif, ce qu’il enregistre et pour combien de temps. Cette notice complète la présente politique.",
        [
          "<strong>Les formulaires anonymes</strong> enregistrent vos réponses sans votre nom, votre adresse e-mail, votre adresse IP, des informations sur votre appareil, des cookies ou un compte, et sans date plus précise que la semaine. Nous ne pouvons pas savoir quelles réponses sont les vôtres, et nous ne pouvons donc pas les supprimer une fois envoyées. Merci de ne pas écrire, dans les champs libres, de noms ou de détails qui pourraient vous identifier, vous ou d’autres personnes.",
          "<strong>E-mail pour être tenu au courant.</strong> Certains formulaires anonymes vous permettent de laisser une adresse e-mail pour avoir de nos nouvelles. C’est facultatif, et elle est enregistrée séparément de vos réponses, sans aucun lien entre les deux.",
          "<strong>Les formulaires nominatifs</strong> ne recueillent que les informations demandées, comme votre nom et votre adresse e-mail, et uniquement avec votre consentement. Elles sont supprimées automatiquement à la fin de la durée indiquée par le formulaire. À l’envoi, vous recevez un code de suppression : utilisez-le sur form.calmcampus.app/f/ pour supprimer vous-même vos réponses à tout moment.",
          "<strong>Pendant que vous remplissez un formulaire</strong>, vos réponses sont conservées dans le stockage de votre navigateur, pour que vous puissiez reprendre là où vous en étiez. Elles sont effacées à l’envoi. Certains formulaires retiennent aussi, sur votre appareil, que vous avez déjà répondu.",
        ],
        "Les requêtes vers form.calmcampus.app passent par Cloudflare, qui voit votre adresse IP pendant leur acheminement. Nous ne l’enregistrons pas, et notre serveur ne journalise pas les requêtes. Les réponses sont enregistrées dans une base de données Supabase à Francfort, en Allemagne. Seule l’équipe CalmCampus peut se connecter pour les lire, et les formulaires ne chargent rien depuis des tiers.",
      ],
    },
    {
      id: "providers",
      title: "Qui traite des données pour nous",
      blocks: [
        "Nous faisons appel à quelques prestataires pour faire fonctionner CalmCampus. Chacun ne traite des données que pour nous fournir son service :",
        [
          "<strong>Google</strong> héberge notre messagerie, contact@calmcampus.app.",
          "<strong>Vercel</strong> héberge calmcampus.app, docs.calmcampus.app, les démos et les pages des formulaires.",
          "<strong>Cloudflare</strong> achemine les requêtes vers form.calmcampus.app et transmet les réponses aux formulaires à la base de données.",
          "<strong>Supabase</strong> enregistre les réponses aux formulaires, à Francfort, en Allemagne.",
        ],
        "Google, Vercel et Cloudflare sont établis aux États-Unis : les données qu’ils traitent pour nous peuvent donc l’être là-bas. Tous trois sont certifiés au titre du cadre de protection des données UE-États-Unis (Data Privacy Framework), dont la Commission européenne a reconnu qu’il protège les données personnelles de manière adéquate. Supabase garde notre base de données dans l’UE ; pour tout accès depuis l’extérieur de l’UE, il applique les clauses contractuelles types de la Commission européenne.",
        "Nous ne vendons pas vos données et ne les partageons avec personne d’autre, ni avec une université ni avec un employeur.",
      ],
    },
    {
      id: "basis",
      title: "Sur quelle base nous utilisons vos données",
      blocks: [
        "Le RGPD nous demande d’indiquer ce qui permet chaque usage de vos données :",
        [
          "<strong>L’application.</strong> Nous ne recevons rien de l’application et ne détenons donc aucune donnée de l’application sur vous. La lecture de l’app Santé repose sur l’autorisation que vous donnez dans iOS, que vous pouvez retirer à tout moment.",
          "<strong>Les e-mails que vous nous envoyez</strong>, et ce qu’Apple partage avec nous : notre intérêt légitime à vous répondre et à améliorer CalmCampus (article 6, paragraphe 1, point f, du RGPD).",
          "<strong>L’affichage des sites, des démos et des formulaires</strong> : notre intérêt légitime à afficher les pages et à les sécuriser (article 6, paragraphe 1, point f).",
          "<strong>Les formulaires nominatifs et une adresse e-mail laissée pour être tenu au courant</strong> : votre consentement (article 6, paragraphe 1, point a). Vous pouvez le retirer à tout moment ; cela ne remet pas en cause ce qui a été fait avant.",
        ],
        "Vous n’êtes jamais obligé de nous donner des données. L’application fonctionne sans compte ni adresse e-mail, et vous pouvez passer chaque question du bilan. Nous ne prenons aucune décision automatisée vous concernant et ne faisons aucun profilage : le résultat du bilan est calculé sur votre iPhone, et vous seul le voyez.",
      ],
    },
    {
      id: "retention",
      title: "Combien de temps nous gardons les données",
      blocks: [
        [
          "<strong>Les données de l’application</strong> restent sur votre iPhone jusqu’à ce que vous les supprimiez.",
          "<strong>Les e-mails que vous nous envoyez</strong> : le temps nécessaire pour vous répondre, et au plus 12 mois après notre dernière réponse. Nous les supprimons plus tôt si vous le demandez.",
          "<strong>Une adresse e-mail laissée sur un formulaire pour être tenu au courant</strong> : jusqu’à ce que nous ayons envoyé la nouvelle demandée, et au plus 12 mois après que vous l’avez laissée.",
          "<strong>Les réponses aux formulaires nominatifs</strong> : pendant la durée indiquée par le formulaire, puis elles sont supprimées automatiquement.",
          "<strong>Les réponses aux formulaires anonymes</strong> : pendant la durée indiquée dans la notice du formulaire.",
          "<strong>Les données de requête</strong> chez Vercel et Cloudflare : pendant une courte durée, selon leurs propres règles. Nous n’en gardons pas de copie.",
          "<strong>Ce qu’Apple partage</strong> : Apple décide combien de temps il nous le montre. Nous n’en gardons pas de copie.",
        ],
      ],
    },
    {
      id: "rights",
      title: "Vos droits",
      blocks: [
        "Selon le RGPD, vous pouvez nous demander :",
        [
          "quelles données nous détenons sur vous, et en recevoir une copie ;",
          "de les corriger, ou de les supprimer ;",
          "d’en limiter l’usage, ou d’arrêter de les utiliser lorsque nous nous fondons sur notre intérêt légitime ;",
          "de recevoir les données que vous nous avez données avec votre consentement dans un format courant, ou de les faire transmettre à quelqu’un d’autre.",
        ],
        'Écrivez à <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>. Nous répondons dans un délai d’un mois. Pour l’application, nous n’avons rien à consulter : vos réponses sont uniquement sur votre iPhone, et vous pouvez les supprimer vous-même. Les réponses aux formulaires anonymes ne peuvent pas être reliées à vous : nous ne pouvons donc ni les retrouver ni les supprimer.',
        'Si notre réponse ne vous satisfait pas, vous pouvez introduire une plainte auprès de l’<a href="https://www.autoriteprotectiondonnees.be/citoyen">Autorité de protection des données</a> belge, ou de l’autorité du pays de l’UE où vous vivez.',
      ],
    },
    {
      id: "changes",
      title: "Modifications de cette politique",
      blocks: [
        "Nous mettrons cette politique à jour chaque fois que l’application, les démos ou les formulaires changeront ce qu’ils lisent ou enregistrent, par exemple avant l’ajout du temps d’écran, et nous changerons la date en haut de cette page. Dernière mise à jour : 11 décembre 2026.",
      ],
    },
  ],
  contact: {
    label: "Questions",
    title: "Des questions sur votre vie privée ?",
    lead: "Écrivez-nous. Nous répondons à chaque message.",
  },
};

export default fr;
