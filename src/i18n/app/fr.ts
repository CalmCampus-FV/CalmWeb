// The app page (calmcampus.app/fr/app/), in French. Same shape as en.ts.
// Citation labels stay as in English (they are bibliographic).
import type en from "./en";

const fr: typeof en = {
  title: "L’app CalmCampus : un bilan hebdomadaire privé pour les étudiants",
  description:
    "L’app CalmCampus pour iPhone : quatre questions facultatives par semaine, et une piste vers du soutien. Les réponses restent sur le téléphone. Pas encore disponible.",
  ogDescription:
    "Un bilan hebdomadaire de quatre questions par oui ou par non, toutes facultatives. Les réponses restent sur votre téléphone. Bientôt disponible.",
  hero: {
    tags: ["L’app", "Bientôt disponible, mais pas encore"],
    title: "Un bilan hebdomadaire qui prend moins d’une minute.",
    lead: "L’app CalmCampus pour iPhone vous pose quatre questions par oui ou par non sur votre semaine, puis vous oriente vers du soutien si vous le souhaitez. Chaque question peut être passée, et vos réponses restent sur votre téléphone.",
    ctaHow: "Comment se passe un bilan",
    ctaData: "Où vont vos réponses",
    note: "Bientôt sur TestFlight et l’App Store. L’app n’est pas encore disponible.",
    phone: {
      label:
        "Un écran de bilan CalmCampus qui demande : Cette semaine, ton sommeil a-t-il été moins bon que d’habitude ? Avec les options Oui, Non et Passer cette question",
      step: "Question 1 sur 4",
      // U+2060 word joiners keep "a-t-il" on one line in the mock phone.
      question: "Cette semaine, ton sommeil a-⁠t-⁠il été moins bon que d’habitude ?",
      yes: "Oui",
      no: "Non",
      skip: "Passer cette question",
    },
  },
  how: {
    label: "Comment ça marche",
    title: "Un bilan, étape par étape.",
    lead: "Voici le bilan hebdomadaire, volontairement simple. Si vous connectez l’app Santé, l’app montre aussi votre sommeil, sa régularité, vos pas, les humeurs que vous notez et, avec une Apple Watch, quelques autres valeurs comme le rythme cardiaque au repos, à côté de votre semaine habituelle, lus uniquement sur le téléphone. La lecture du temps d’écran est prévue, mais pas encore dans l’app.",
    phone: {
      label:
        "Un écran de résultat CalmCampus : Une conversation utile. Quelques choses ressortent. En dessous, un bouton Voir les soutiens possibles et la mention Enregistré uniquement sur ce téléphone.",
      step: "Ton résultat",
      pill: "Une conversation utile",
      question: "Quelques choses ressortent",
      body: "Ce pourrait être un bon moment pour parler à quelqu’un.",
      button: "Voir les soutiens possibles",
      saved: "Enregistré uniquement sur ce téléphone.",
    },
    steps: [
      {
        title: "Ouvrez l’app",
        text: "Pas d’inscription, pas de compte. Si vous le souhaitez, activez un rappel le dimanche soir. Il reste désactivé tant que vous ne l’activez pas.",
      },
      {
        title: "Répondez à quatre questions",
        text: "Sur la semaine écoulée, une à la fois : un sommeil moins bon que d’habitude, du mal à planifier vos études, de la difficulté à vous y mettre, et le fait d’éviter vos amis, vos cours ou vos projets. Répondez par oui ou par non, passez celles que vous voulez, ou revenez en arrière.",
      },
      {
        title: "Découvrez votre résultat",
        text: "L’app compte vos réponses « oui » et affiche l’un de quatre courts messages, avec une piste pour la suite. Ce n’est ni un score, ni une note, ni un diagnostic.",
      },
      {
        title: "Voir le soutien qui existe déjà, si vous le souhaitez",
        text: "Dans l’onglet Soutien, choisissez votre établissement pour voir ses services aux étudiants : KU Leuven, KU Leuven Kulak, UGent, UAntwerpen, VUB ou UHasselt. Les lignes d’écoute pour toute personne en Belgique y figurent toujours. Vous pouvez l’ouvrir à tout moment, sans faire de bilan au préalable.",
      },
      {
        title: "Revoyez vos semaines",
        text: "Mes semaines affiche une entrée par semaine. Si quelque chose change, refaites le bilan de la semaine : il remplace le précédent.",
      },
    ],
    results: {
      title: "Les quatre résultats",
      head: ["Réponses « oui »", "Ce que dit l’app", "Ce qu’elle suggère"],
      cellLabels: ["Message", "Suggestion"],
      rows: [
        {
          yes: "Aucune",
          message: "Stable",
          suggests: "Si quelque chose change, du soutien est là quand vous le souhaitez.",
        },
        { yes: "Une", message: "Une pause utile", suggests: "C’est courant. En parler allège souvent les choses." },
        {
          yes: "Deux",
          message: "Une conversation utile",
          suggests: "Un bon moment pour en parler à quelqu’un.",
        },
        {
          yes: "Trois ou quatre",
          message: "Prends soin de toi",
          suggests:
            "Un médecin ou le service d’aide aux étudiants peut faire le point avec vous sur l’ensemble de la situation.",
        },
      ],
      foot: "Une question passée ne compte jamais comme un oui. Si vous passez les quatre, l’app vous dit que ce n’est pas grave et affiche quand même les options de soutien.",
    },
  },
  data: {
    label: "Vos réponses",
    title: "Vos réponses restent sur votre téléphone.",
    lead: "Elles sont enregistrées sur votre iPhone et nulle part ailleurs. Nous ne les recevons jamais, pas plus qu’une université ou un employeur.",
    items: [
      {
        icon: "phone",
        title: "Enregistrées sur le téléphone",
        text: "Chaque réponse est enregistrée sur votre iPhone. Il n’existe aucun serveur CalmCampus qui pourrait en garder une copie.",
      },
      {
        icon: "lock",
        title: "Pas de compte, pas de pistage",
        text: "Pas d’inscription, pas d’outil d’analyse, pas de pistage. L’app n’effectue aucune connexion réseau de son propre chef.",
      },
      {
        icon: "shield",
        title: "Des liens, seulement si vous les touchez",
        text: "L’app ne communique avec l’extérieur que lorsque vous touchez un lien de soutien, un numéro de téléphone ou un bouton e-mail. Rien de CalmCampus n’y est joint.",
      },
      {
        icon: "bell",
        title: "Un rappel local",
        text: "Le rappel hebdomadaire est programmé sur le téléphone. Il n’y a pas de serveur de notifications.",
      },
      {
        icon: "trash",
        title: "Tout supprimer",
        text: "Un seul bouton, dans À propos, efface toutes les réponses et tous les réglages enregistrés sur le téléphone.",
      },
    ],
    note: [
      "Pourquoi c’est important : beaucoup d’apps de santé mentale partagent ce que les gens y saisissent. Une étude a montré que 33 apps populaires sur 36, contre la dépression et pour l’arrêt du tabac, envoyaient des données à des tiers, souvent sans le dire (",
      { cite: 27, label: "Huckvale et al., 2019" },
      ").",
    ],
    policy:
      'Tous les détails sont dans la <a href="https://docs.calmcampus.app/fr/privacy/">politique de confidentialité</a>, et l’<a href="https://docs.calmcampus.app/data-overview.pdf">aperçu des données</a> (PDF, en anglais) explique ce que l’app utilise, d’où cela vient et pourquoi.',
  },
  limits: {
    label: "Ce que c’est, et ce que ce n’est pas",
    title: "Un soutien au bien-être, pas un traitement.",
    lead: "CalmCampus vous offre un moment pour faire une pause et vous indique des personnes qui peuvent vous aider. Ce n’est pas un outil médical.",
    does: {
      title: "Ce qu’elle fait",
      items: [
        "Pose quatre questions par oui ou par non une fois par semaine, en moins d’une minute.",
        "Affiche un court message selon vos réponses, avec une piste pour la suite.",
        "Liste des services aux étudiants et des lignes d’écoute que vous pouvez contacter.",
        "Garde une liste simple de vos semaines passées, sur votre téléphone, avec ce qui a marqué chaque semaine si vous choisissez de l’indiquer.",
        "Si vous connectez l’app Santé, montre votre sommeil, vos pas et quelques autres valeurs à côté de votre semaine habituelle, sur votre téléphone.",
        "Fonctionne en anglais, en français et en néerlandais.",
      ],
    },
    doesNot: {
      title: "Ce qu’elle ne fait pas",
      items: [
        "Poser un diagnostic, soigner ou faire de la thérapie. Elle ne remplace ni un médecin ni les services aux étudiants.",
        "Vous surveiller. Personne ne voit vos réponses, donc personne ne vous contactera à leur sujet.",
        "Envoyer les données de votre téléphone où que ce soit. Les données de l’app Santé sont lues uniquement sur votre téléphone, et le temps d’écran, qui est prévu, y resterait aussi.",
        "Envoyer vos réponses, que ce soit à nous, à une université ou à un employeur.",
      ],
    },
    help: {
      title: "Si vous avez besoin d’aide maintenant",
      text: "Si vous ou quelqu’un d’autre êtes en danger, appelez le numéro d’urgence local : le 112 en Belgique. Si vous traversez une période difficile, nous vous conseillons vivement d’en parler à un médecin ou au service d’aide aux étudiants. Nous sommes des étudiants, pas des professionnels de la santé, et CalmCampus ne diagnostique ni ne traite quoi que ce soit.",
    },
  },
  availability: {
    label: "Obtenir l’app",
    title: "Pas encore disponible.",
    when: {
      title: "Quand pourrai-je l’avoir ?",
      text: 'Elle arrive sur iPhone, d’abord sur TestFlight puis sur l’App Store. Elle n’est pas encore disponible, et nous n’avons pas de date à annoncer. Pour savoir quand vous pourrez l’essayer, écrivez à <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
    },
    demo: {
      title: "Un aperçu dans votre navigateur ?",
      text: "Il existe une démo dans le navigateur. C’est une démo, pas l’app iPhone, et elle peut en différer.",
      cta: "Ouvrir la démo",
      url: "https://uni.calmcampus.app/demo/",
    },
  },
  faq: {
    label: "Questions",
    title: "Avant de l’essayer.",
    items: [
      {
        q: "Est-ce un test de burn-out ou de dépression ?",
        a: [
          "Non. Les quatre questions portent sur des choses du quotidien que vous pouvez remarquer vous-même. Le résultat est un court message et une orientation vers du soutien, pas une évaluation clinique. Seul un professionnel peut vous dire ce qui se passe.",
        ],
      },
      {
        q: "Mon université ou mon employeur peut-il voir mes réponses ?",
        a: [
          "Non. Vos réponses sont enregistrées sur votre téléphone et ne sont jamais envoyées nulle part, donc personne d’autre ne peut les voir : ni nous, ni une université, ni un employeur. Choisir votre établissement dans l’app change seulement les services aux étudiants qu’elle vous montre.",
        ],
      },
      {
        q: "Et les sauvegardes de l’iPhone ?",
        a: [
          "Comme les autres apps, CalmCampus conserve ses données dans l’espace de stockage des apps de votre iPhone. Si vous utilisez la sauvegarde iCloud, Apple inclut les données des apps dans cette sauvegarde (",
          { cite: 37, label: "Apple Support" },
          "). Cette sauvegarde est liée à votre compte Apple, et CalmCampus n’en reçoit jamais de copie. Supprimer vos données dans l’app les efface du téléphone.",
        ],
      },
      {
        q: "Pourquoi une question sur le sommeil ?",
        a: [
          "Le sommeil est facile à observer et change souvent quand une semaine devient lourde. Des études associent un mauvais sommeil à une humeur basse et à de l’anxiété par la suite, chez les étudiants (",
          { cite: 11, label: "Lindsay et al., 2022" },
          ") comme dans la population générale (",
          { cite: 12, label: "Hertenstein et al., 2019" },
          "). Répondre oui à cette question n’est le signe de rien en soi.",
        ],
      },
      {
        q: "Pourquoi une seule fois par semaine ?",
        a: [
          "La plupart des gens arrêtent vite d’utiliser les apps de santé mentale. Dans une vaste étude, l’app médiane gardait 3,3 % de ses utilisateurs après 30 jours (",
          { cite: 31, label: "Baumel et al., 2019" },
          "). Nous avons voulu un bilan court et hebdomadaire pour qu’il soit facile à garder, et il y en a au maximum un par semaine.",
        ],
      },
      {
        q: "Et si un bilan me fait me sentir plus mal ?",
        a: [
          "Cela peut arriver. Dans des recherches sur le suivi de l’humeur chez des personnes vivant avec une dépression ou un trouble bipolaire, une petite partie des participants (environ 4 %) ont signalé une charge ou un stress supplémentaire (",
          { cite: 34, label: "Astill Wright et al., 2025" },
          "). Vous pouvez passer n’importe quelle question, arrêter à tout moment et tout supprimer. Si vous vous sentez plus mal, parlez-en à une personne de confiance, à un médecin ou au service d’aide aux étudiants.",
        ],
      },
      {
        q: "Est-il prouvé qu’elle aide ?",
        a: [
          'Pas encore. CalmCampus n’a pas été évalué, et nous ne savons pas s’il aide. Le <a href="/report/">rapport d’impact</a> présente les questions encore ouvertes.',
        ],
      },
      {
        q: "Je travaille dans une entreprise. L’app est-elle pour moi ?",
        a: [
          'Cette app est écrite pour les étudiants. Pour les personnes qui travaillent, il y a CalmTeams by CalmCampus, un prototype étudiant. Consultez la page <a href="/companies/">CalmTeams by CalmCampus</a> pour voir ce que nous explorons avec les employeurs.',
        ],
      },
      {
        q: "Quelles langues et quels téléphones ?",
        a: [
          "L’anglais, le français et le néerlandais. L’app suit la langue de votre téléphone, et vous pouvez la changer dans À propos. La première version est uniquement pour iPhone.",
        ],
      },
    ],
  },
  contact: {
    label: "Nous contacter",
    title: "Des questions sur l’app ?",
    lead: "Écrivez-nous au sujet de l’app, de votre vie privée, ou pour savoir quand vous pourrez l’essayer. Nous répondons à chaque message. Merci de ne rien nous envoyer au sujet de votre santé : nous ne sommes pas un service d’aide.",
  },
};

export default fr;
