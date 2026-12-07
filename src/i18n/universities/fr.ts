// For universities (calmcampus.app/fr/universities/), in French. Same shape as en.ts.
// Citation labels stay as in English (they are bibliographic).
import type en from "./en";

const fr: typeof en = {
  title: "CalmCampus pour les universités",
  description:
    "Un bilan de bien-être hebdomadaire dont les réponses restent sur le téléphone : la recherche, des aperçus à essayer et ce qu’impliquerait un projet pilote.",
  ogDescription:
    "Un bilan hebdomadaire dont les réponses restent sur le téléphone. Aperçus, recherche et ce qu’impliquerait un projet pilote avec les services aux étudiants.",
  hero: {
    tags: ["Pour les universités", "Né au KU Leuven KICK Challenge 2026"],
    title: "Un court bilan hebdomadaire où les réponses des étudiants restent privées.",
    lead: "CalmCampus est un petit projet d’étudiants : un bilan de bien-être hebdomadaire dont les réponses restent sur le téléphone de l’étudiant. Nous aimerions l’évaluer avec soin, avec les services aux étudiants.",
    ctaCall: "Réserver un appel de 20 minutes",
    ctaPreview: "L’essayer dans le navigateur",
    note: "Pas de compte, pas d’outil d’analyse, rien n’est envoyé à l’université.",
    phone: {
      label:
        "Un écran de bilan CalmCampus qui demande : Avez-vous eu du mal à planifier ou à organiser vos études ? Avec les options Oui, Non et Passer cette question",
      step: "Question 2 sur 4",
      question: "Avez-vous eu du mal à planifier ou à organiser vos études ?",
      yes: "Oui",
      no: "Non",
      skip: "Passer cette question",
    },
  },
  why: {
    label: "Pourquoi CalmCampus",
    title: "Beaucoup d’étudiants souffrent en silence.",
    lead: "Le soutien existe, mais beaucoup d’étudiants qui en auraient besoin n’y font jamais appel. Les jeunes citent le plus souvent la stigmatisation, la difficulté à reconnaître ce qui leur arrive et l’envie de s’en sortir seuls. Nous voulons savoir si un bilan très léger et privé peut aider.",
    cite: { source: 9, label: "Gulliver et al., <em>BMC Psychiatry</em>, 2010" },
    cards: [
      {
        icon: "clock",
        terra: false,
        title: "Assez léger pour durer",
        text: "Quatre questions par oui ou par non, une fois par semaine, en moins d’une minute. Chaque question peut être passée.",
      },
      {
        icon: "users",
        terra: true,
        title: "Oriente vers vos services",
        text: "Si l’étudiant le souhaite, le bilan l’oriente vers le soutien que votre université propose déjà. Il vient compléter les services aux étudiants et les psychologues, sans les remplacer.",
      },
      {
        icon: "check",
        terra: false,
        title: "Du bien-être, pas un diagnostic",
        text: "Des questions simples, pas un questionnaire clinique. CalmCampus ne diagnostique ni ne traite quoi que ce soit, et ne remplace pas un suivi professionnel.",
      },
    ],
  },
  privacy: {
    label: "Vie privée",
    title: "Les réponses restent sur le téléphone.",
    lead: "La vie privée est dans la conception même de l’app, pas une ligne dans une politique de confidentialité. Ce qu’un étudiant confie à CalmCampus lui appartient. Cela ne devient jamais quelque chose qu’une université, ou notre équipe, peut consulter.",
    items: [
      {
        icon: "phone",
        title: "Uniquement sur l’appareil",
        text: "Les réponses aux bilans sont enregistrées sur le téléphone de l’étudiant. Il n’existe aucun serveur CalmCampus qui pourrait en garder une copie.",
      },
      {
        icon: "shield",
        title: "Pas de compte",
        text: "Aucun nom, e-mail ni identifiant n’est nécessaire pour utiliser l’app.",
      },
      {
        icon: "lock",
        title: "Pas d’outil d’analyse",
        text: "Pas de traceurs, pas de régies publicitaires. Rien de ce qui concerne un étudiant ne parvient à l’université.",
      },
      {
        icon: "activity",
        title: "Les données du téléphone y restent",
        text: "L’app iPhone est conçue pour lire les données de santé, le temps d’écran, le sommeil, les pas et la localisation, avec au maximum quatre questions rapides par semaine. Tout serait traité uniquement sur le téléphone, et rien n’en sortirait. La lecture des données du téléphone est prévue, mais pas encore dans la version actuelle.",
      },
    ],
  },
  previews: {
    label: "Aperçus",
    title: "Essayez-le comme le ferait un étudiant.",
    lead: "Les aperçus fonctionnent dans votre navigateur, sans rien installer. Un tour complet prend environ cinq minutes. Les semaines passées et les données du téléphone qu’ils affichent sont des exemples inventés, et ils peuvent différer de l’app iPhone.",
    main: {
      title: "L’aperçu général",
      text: "Un bilan pour « votre université », en anglais ou en français. Commencez par là.",
      cta: "Ouvrir l’aperçu général",
      url: "https://uni.calmcampus.app/demo/",
    },
    institutionsTitle: "Préparés pour qu’un établissement précis les examine",
    institutionsNote:
      "Ils montrent comment CalmCampus s’adapte au nom, à la langue et aux services de soutien d’une université. Préparer un aperçu ne fait pas de nous des partenaires : aucun de ces établissements n’a donné son accord ni n’a soutenu CalmCampus.",
    institutions: [
      {
        name: "EPFL",
        text: "Le bilan en français et en anglais, qui oriente vers les services de soutien de l’EPFL.",
        links: '<a href="https://uni.calmcampus.app/epfl/">Ouvrir l’aperçu EPFL</a>',
        wrap: false,
      },
      {
        name: "UNIL",
        text: "Une maquette en français de CalmCampus intégrée à l’app UNIL Campus existante. Ce n’est pas l’app officielle.",
        links: '<a href="https://uni.calmcampus.app/unil/" hreflang="fr">Ouvrir la maquette UNIL</a>',
        wrap: false,
      },
      {
        name: "Quivr",
        text: "Le bilan intégré au tableau de bord de l’app étudiante Quivr, en néerlandais. Ce n’est pas une fonctionnalité de Quivr.",
        links:
          '<a href="https://uni.calmcampus.app/quivr/" hreflang="nl">Ouvrir l’aperçu Quivr en néerlandais</a><a href="https://uni.calmcampus.app/quivr/?lang=en" hreflang="en">Ouvrir l’aperçu Quivr en anglais</a>',
        wrap: true,
      },
    ],
  },
  research: {
    label: "Recherche",
    title: "Fondé sur la recherche. Conçu pour être évalué.",
    lead: "Notre dossier scientifique passe en revue 35 études et rapports. Le besoin est bien documenté. Ce qui reste à savoir, c’est si CalmCampus aide réellement qui que ce soit, et c’est ce que nous aimerions évaluer.",
    dossier: "Lire le dossier scientifique complet (PDF, en anglais)",
    dossierMeta:
      "16 pages pour les services aux étudiants, les comités d’éthique et les chercheurs. Chaque source est accompagnée d’un lien et vérifiée auprès de son éditeur ou de son dépôt.",
    groups: [
      {
        title: "Le besoin, dans les études publiées",
        items: [
          {
            stat: "1 sur 3",
            word: false,
            text: "Parmi les étudiants de première année de la KU Leuven (n = 4 921), un sur trois a signalé un problème de santé mentale au cours de l’année écoulée. Ces problèmes allaient de pair avec un pourcentage de réussite annuel plus faible.",
            source: 1,
            label: "Bruffaerts et al., <em>J. Affective Disorders</em>, 2018",
          },
          {
            stat: "35 %",
            word: false,
            text: "des 13 984 étudiants de première année dans 8 pays, dont la Belgique, présentaient à un moment de leur vie un dépistage positif pour un trouble mental courant (31 % au cours de l’année écoulée).",
            source: 2,
            label: "Auerbach et al., <em>J. Abnormal Psychology</em>, 2018",
          },
          {
            stat: "23 %",
            word: false,
            text: "des 27 446 étudiants néerlandais interrogés pour le baromètre national de 2025 étaient « épanouis ». Cinq des dix indicateurs de santé mentale s’étaient améliorés depuis 2021.",
            source: 5,
            label: "Nuijen et al., RIVM and Trimbos, 2025",
          },
        ],
      },
      {
        title: "Pourquoi la vie privée et un bilan court",
        items: [
          {
            stat: "24,6 %",
            word: false,
            text: "des étudiants de première année affirmaient qu’ils demanderaient certainement de l’aide pour un problème émotionnel. La raison la plus fréquente de ne pas le faire : vouloir s’en sortir seul (56,4 %).",
            source: 8,
            label: "Ebert et al., <em>Int. J. Methods in Psychiatric Research</em>, 2019",
          },
          {
            stat: "33 sur 36",
            word: true,
            text: "des apps les mieux classées contre la dépression et pour l’arrêt du tabac envoyaient des données à des tiers, souvent sans le dire. Garder les réponses sur le téléphone, sans outil d’analyse, évite ce risque.",
            source: 27,
            label: "Huckvale et al., <em>JAMA Network Open</em>, 2019",
          },
        ],
      },
      {
        title: "Là où les preuves sont minces",
        items: [
          {
            stat: "Effets modestes",
            word: true,
            text: "Sur 48 essais, l’auto-assistance numérique avait des effets modestes chez les étudiants : g = 0,18 pour la dépression et 0,20 pour le stress. Nous y voyons une raison de mesurer avec soin.",
            source: 21,
            label: "Harrer et al., <em>Int. J. Methods in Psychiatric Research</em>, 2019",
          },
          {
            stat: "De 0,82 à 0,57",
            word: true,
            text: "Un modèle de dépression fondé sur le GPS semblait précis chez 57 étudiants (AUC 0,82), puis à peine meilleur que le hasard sur un échantillon de 5 262 (AUC 0,57). C’est pourquoi CalmCampus ne s’appuierait pas uniquement sur les données du téléphone. Il les combinerait avec les propres réponses de l’étudiant et lui montrerait cette vue d’ensemble, sans aucun diagnostic.",
            source: 18,
            label: "Müller et al., <em>Scientific Reports</em>, 2021",
          },
          {
            stat: "3,3 %",
            word: true,
            text: "Sur 93 apps de santé mentale, en médiane, 3,3 % des utilisateurs étaient encore actifs après 30 jours. Maintenir l’engagement des étudiants est notre plus grand défi, et nous aimerions le mesurer.",
            source: 31,
            label: "Baumel et al., <em>J. Medical Internet Research</em>, 2019",
          },
        ],
      },
    ],
    claims: {
      title: "Ce que nous ne prétendons pas",
      items: [
        "CalmCampus est un outil de bien-être, pas un dispositif médical. Il ne diagnostique ni ne traite, et ne remplace ni les services aux étudiants ni un suivi professionnel.",
        "Aucune étude n’a encore évalué CalmCampus. Les études ci-dessus portent sur d’autres programmes. Elles soutiennent le raisonnement derrière la conception, pas le produit.",
        "Nous ne prétendons pas que l’app peut repérer un burn-out ou un quelconque trouble. Elle est conçue pour lire des données du téléphone, uniquement sur celui-ci, et poser quelques questions, rien de plus.",
        "Là où l’auto-assistance numérique fonctionne, ses effets chez les étudiants sont modestes, et nous ne prétendons pas davantage.",
      ],
    },
    plan: {
      title: "Ce que nous aimerions évaluer",
      note: "Des questions seulement. Il n’y a pas encore de résultats, et toute étude serait conçue avec des chercheurs et des conseillers en éthique.",
      items: [
        "<strong>Engagement.</strong> Les étudiants continuent-ils à faire un bilan hebdomadaire tout au long d’un semestre ?",
        "<strong>Confiance.</strong> Les étudiants comprennent-ils que leurs réponses restent sur le téléphone, et est-ce important pour eux ?",
        "<strong>Bien-être.</strong> Qu’est-ce qui change au fil d’un semestre, par rapport à un groupe de comparaison ?",
        "<strong>Accès au soutien.</strong> L’app rend-elle les services aux étudiants plus faciles ou plus difficiles à atteindre ? Nous ne le savons pas encore.",
        "<strong>Sécurité.</strong> À quelle fréquence un bilan fait-il qu’une personne se sent plus mal, et comment faudrait-il y réagir ?",
      ],
      closing:
        "Nous comptons partager ouvertement ce que nous trouverons, y compris les résultats qui ne nous sont pas favorables.",
    },
  },
  working: {
    label: "Travailler avec les universités",
    title: "Ce qu’impliquerait un projet pilote.",
    lead: "Rien n’est planifié, et aucun établissement n’a donné son accord à quoi que ce soit. CalmCampus est né au KU Leuven KICK Challenge 2026 : c’est là que l’idée a vu le jour, ce n’est pas un soutien de l’université. Si nous travaillons ensemble, voici les étapes que nous suivrions.",
    steps: [
      { title: "Essayer un aperçu", text: "Environ cinq minutes dans un navigateur, avant d’en parler." },
      {
        title: "Un appel de 20 minutes",
        text: "Ce que font déjà vos services aux étudiants, et où un bilan léger pourrait trouver sa place, ou pas.",
      },
      {
        title: "L’adapter et relire chaque texte",
        text: "Le nom de votre université, sa langue (anglais, français ou néerlandais) et ses services de soutien. Votre équipe relit chaque texte avant qu’un étudiant ne le voie.",
      },
      {
        title: "L’éthique et la protection des données d’abord",
        text: "Nous examinons ensemble l’éthique, la vie privée et la protection des données, et nous nous accordons sur les questions de recherche, avant d’impliquer le moindre étudiant.",
      },
      {
        title: "Tester avec des étudiants",
        text: "Ensuite, nous partageons nos résultats avec vous et publiquement, y compris ceux qui ne nous sont pas favorables.",
      },
    ],
    gets: {
      title: "Ce que votre université obtient, et ce qu’elle n’obtient pas",
      items: [
        {
          icon: "check",
          text: "Un bilan au nom de votre université, qui oriente les étudiants vers vos propres services de soutien.",
        },
        { icon: "check", text: "Les résultats de ce que nous évaluons ensemble, partagés ouvertement." },
        {
          icon: "eye",
          text: "<strong>Aucune réponse d’étudiant ni donnée individuelle.</strong> Elles restent sur chaque téléphone. Personne d’autre n’y a accès : ni l’université, ni notre équipe.",
        },
      ],
    },
  },
  contact: {
    label: "Nous contacter",
    title: "Un appel de 20 minutes suffit pour commencer.",
    lead: "Écrivez-nous et nous trouverons un moment. Nous répondons à chaque message.",
    cards: [
      {
        title: "Services aux étudiants",
        text: "Responsables du bien-être, psychologues et doyens : dites-nous comment le soutien fonctionne dans votre établissement.",
      },
      {
        title: "Chercheurs",
        text: "Vous travaillez sur le bien-être des étudiants, l’éthique ou la vie privée ? Votre regard sur nos questions de recherche nous serait précieux.",
      },
      {
        title: "Étudiants",
        text: "Vous voulez essayer l’app quand elle sera prête, ou nous dire ce qui vous aiderait ? Parlez-nous de votre vie d’étudiant.",
      },
    ],
  },
};

export default fr;
