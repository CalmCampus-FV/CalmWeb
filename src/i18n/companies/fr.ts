// The companies page (calmcampus.app/fr/companies/), titled "CalmTeams by CalmCampus", in French.
// Same shape as en.ts. Citation labels stay as in English (they are bibliographic).
import type en from "./en";

const osha = { id: 39, label: "EU-OSHA, OSH Pulse (Flash Eurobarometer), 2022" };
const who = { id: 40, label: "World Health Organization, <em>Guidelines on mental health at work</em>, 2022" };

const fr: typeof en = {
  title: "CalmTeams by CalmCampus : un bilan hebdomadaire privé pour le personnel",
  description:
    "Pour les RH et le bien-être : CalmTeams est la version de CalmCampus pour les personnes qui travaillent, un prototype étudiant. Les réponses restent sur le téléphone, l’employeur ne voit rien.",
  ogDescription:
    "Un bilan hebdomadaire privé pourrait-il aider votre personnel ? La recherche, la protection de la vie privée et comment nous pourrions travailler avec un employeur. CalmTeams est un prototype étudiant.",
  hero: {
    tag: "Prototype étudiant, pas encore sur l’App Store",
    title: "Un court bilan hebdomadaire pourrait-il aider votre personnel ?",
    lead: "CalmCampus est un bilan de bien-être hebdomadaire qui prend moins d’une minute, et chaque réponse reste sur le téléphone. Nous l’avons conçu pour les étudiants. CalmTeams by CalmCampus est notre version pour les personnes qui travaillent : le même type de bilan, avec des questions écrites pour le travail. C’est un prototype étudiant, pas encore sur l’App Store. Avec des responsables RH, du personnel et du bien-être, nous aimerions voir s’il pourrait trouver sa place à côté du soutien qu’ils proposent déjà.",
    ctaCall: "Réserver un appel de 20 minutes",
    ctaPilot: "Comment nous pourrions travailler ensemble",
    note: "Pas de tableau de bord pour l’employeur. Vous ne verriez les réponses de personne, pas même des moyennes.",
    phone: {
      label:
        "Un écran de bilan de l’app étudiante CalmCampus qui demande : Cette semaine, ton sommeil a-t-il été moins bon que d’habitude ? Avec les options Oui, Non et Passer cette question",
      step: "Question 1 sur 4",
      question: "Cette semaine, ton sommeil a⁠-⁠t⁠-⁠il été moins bon que d’habitude ?",
      yes: "Oui",
      no: "Non",
      skip: "Passer cette question",
    },
    caption: "Une question de l’app étudiante, telle qu’elle existe aujourd’hui.",
  },
  why: {
    label: "Le problème",
    title: "La pression au travail est fréquente, et difficile à aborder.",
    lead: "Beaucoup d’employeurs proposent déjà du soutien : médecine du travail, programme d’aide aux employés, un responsable de confiance. Ce qui manque, c’est souvent l’étape d’avant. Les membres du personnel ne savent pas si ce qu’ils ressentent mérite d’être évoqué, et beaucoup craignent ce que cela pourrait leur coûter.",
    evidence: [
      {
        stat: "27 %",
        text: "des travailleurs de l’UE ont connu au cours des 12 derniers mois du stress, de la dépression ou de l’anxiété causés ou aggravés par leur travail (Belgique 30 %, Pays-Bas 28 %). 27 250 travailleurs ont été interrogés en 2022.",
        cite: osha,
      },
      {
        stat: "46 %",
        text: "des travailleurs de l’UE interrogés dans la même enquête se disaient exposés à une forte pression temporelle ou à une surcharge de travail, le facteur de risque le plus courant dans tous les pays.",
        cite: osha,
      },
      {
        stat: "1 sur 2",
        text: "Un travailleur de l’UE sur deux estimait que révéler un problème de santé mentale nuirait à sa carrière (50 %). Près de six sur dix (58 %) se sentiraient pourtant à l’aise d’en parler à leur responsable. Les deux sont vrais, et les deux comptent.",
        cite: osha,
      },
      {
        stat: "15 %",
        text: "des adultes en âge de travailler vivent avec un trouble mental à un instant donné. La dépression et l’anxiété coûtent à l’économie mondiale environ 1 000 milliards de dollars US par an, surtout en perte de productivité.",
        cite: who,
      },
    ],
    foot: "Ces chiffres décrivent le besoin. Ils ne disent rien sur la question de savoir si CalmCampus pourrait y répondre, ce que personne ne sait encore.",
  },
  how: {
    label: "Comment ça marche",
    title: "Quatre questions, une fois par semaine.",
    lead: "Voici ce que fait l’app étudiante aujourd’hui. CalmTeams fonctionne de la même manière, avec des questions écrites pour le travail.",
    steps: [
      {
        title: "Un bilan court",
        text: "Quatre questions par oui ou par non sur la semaine écoulée, par exemple sur le sommeil, la difficulté à se mettre en route et le fait d’éviter des personnes ou des projets. Cela prend moins d’une minute, et chaque question peut être passée.",
      },
      {
        title: "Une piste pour la suite",
        text: "L’app montre ce à quoi la personne a répondu oui et, si elle le souhaite, lui indique le soutien qui existe déjà. Ce n’est ni un score ni un diagnostic.",
      },
      {
        title: "Ses semaines, sur son téléphone",
        text: "Les semaines passées restent sur le téléphone, pour que la personne puisse les revoir. Elle peut tout supprimer à tout moment. Un rappel hebdomadaire est facultatif et désactivé par défaut.",
      },
    ],
    panel: {
      title: "Ce que CalmTeams change",
      items: [
        "<strong>Des questions pour le travail.</strong> Les questions de l’app étudiante parlent d’études et de cours. Celles de CalmTeams parlent du travail et des collègues. Si nous travaillions avec vous, votre équipe relirait chaque texte avant qu’un membre du personnel ne le voie.",
        "<strong>Votre soutien, pas le nôtre.</strong> L’app étudiante oriente vers les services de soutien de l’université. Dans CalmTeams, un code d’entreprise ajoute le soutien qu’une entreprise propose déjà, comme la médecine du travail ou un programme d’aide aux employés, à côté des lignes d’écoute nationales. Sans code, l’app affiche les lignes d’écoute nationales.",
        "<strong>La même vie privée.</strong> La protection de la vie privée décrite plus bas ne changerait pas pour un employeur.",
      ],
    },
    foot: "CalmTeams est conçue pour iPhone, en anglais, en français et en néerlandais. Elle n’est pas encore sur l’App Store. La démo dans le navigateur montre aux employeurs à quoi pourrait ressembler un bilan pour le personnel, et elle peut différer de l’app.",
    demo: "Essayer la démo pour le personnel dans le navigateur",
    demoUrl: "https://biz.calmcampus.app/demo/?lang=fr",
  },
  privacy: {
    label: "Vie privée",
    title: "Vous ne verriez les réponses de personne.",
    lead: "Il ne s’agit pas d’une promesse de confidentialité ajoutée à une plateforme de données. L’app n’a nulle part où envoyer les réponses. C’est tout l’intérêt : un bilan n’aide que si l’on y répond honnêtement, et l’on répond honnêtement quand personne ne regarde.",
    items: [
      {
        icon: "phone",
        title: "Uniquement sur le téléphone",
        text: "Les réponses sont enregistrées sur le téléphone de la personne. L’app n’effectue aucune connexion réseau de son propre chef, et aucun serveur ne conserve de réponses.",
      },
      {
        icon: "eye-off",
        title: "Pas de tableau de bord pour l’employeur",
        text: "Pas de résultats individuels, pas de moyennes d’équipe, pas de rapports d’utilisation. Rien de ce qui concerne qui que ce soit ne parvient à l’employeur, ni à nous.",
      },
      {
        icon: "lock",
        title: "Pas de compte, pas d’outil d’analyse",
        text: "Pas de nom, d’e-mail professionnel ni d’identifiant. Pas de traceurs, pas de régies publicitaires.",
      },
      {
        icon: "trash",
        title: "Supprimé quand on le décide",
        text: "Un seul bouton efface toutes les réponses et tous les réglages du téléphone, à tout moment.",
      },
    ],
    backup: {
      text: "Une réserve, en toute honnêteté : si une personne sauvegarde son iPhone, Apple inclut les données des apps dans cette sauvegarde. CalmCampus n’en reçoit jamais de copie.",
      cite: { id: 37, label: "Apple Support" },
    },
    foot: "Le compromis est réel : vous ne pourriez mesurer ni l’utilisation ni les résultats à partir de l’app elle-même. Si nous travaillions ensemble, nous apprendrions par d’autres moyens, décrits plus bas.",
    docs: {
      policy: "Lire la politique de confidentialité de CalmTeams",
      overview: "Lire l’aperçu des données de CalmTeams (PDF, en anglais)",
    },
  },
  demos: {
    label: "Démos",
    title: "Voyez à quoi cela pourrait ressembler.",
    lead: "Commencez par la démo générale. Chacune des autres montre à quoi le bilan pourrait ressembler pour une organisation : son nom, sa langue et l’aide vers laquelle les gens peuvent déjà se tourner. Elles fonctionnent dans votre navigateur, sans rien installer, et prennent quelques minutes.",
    note: "Préparer une démo ne fait pas de nous des partenaires : aucune de ces organisations n’a donné son accord, n’utilise CalmCampus ni ne l’a soutenu. Les réponses données dans une démo restent dans votre navigateur.",
    items: [
      {
        name: "Démo générale",
        text: "Un bilan hebdomadaire pour le personnel, qui montre à quoi CalmTeams by CalmCampus pourrait ressembler pour n’importe quel employeur. En néerlandais, en français et en anglais.",
        link: '<a href="https://biz.calmcampus.app/demo/?lang=fr" hreflang="fr">Ouvrir la démo</a>',
      },
      {
        name: "BubblyDoo",
        text: "Un bilan hebdomadaire tel qu’il pourrait se présenter pour l’équipe de BubblyDoo, qui oriente vers de l’aide au travail et en dehors. En anglais et en néerlandais.",
        link: '<a href="https://biz.calmcampus.app/bubblydoo/">Ouvrir la démo BubblyDoo</a>',
      },
      {
        name: "Liantis",
        text: "Un bilan hebdomadaire pour les petites équipes, qui oriente vers le médecin généraliste et le service externe de prévention de l’entreprise. En néerlandais.",
        link: '<a href="https://biz.calmcampus.app/for/liantis/" hreflang="nl">Ouvrir la démo Liantis</a>',
      },
      {
        name: "Securex",
        text: "Une option de bien-être en plus, qu’un conseiller en prévention ou une équipe RH pourrait proposer à des entreprises clientes. En néerlandais, en français et en anglais.",
        link: '<a href="https://biz.calmcampus.app/for/securex/">Ouvrir la démo Securex</a>',
      },
      {
        name: "Xerius",
        text: "Un bilan pour les indépendants et les freelances, qui n’ont ni employeur ni service RH, que Xerius pourrait proposer à ses membres. En néerlandais, en français et en anglais.",
        link: '<a href="https://biz.calmcampus.app/for/xerius/">Ouvrir la démo Xerius</a>',
      },
    ],
  },
  research: {
    label: "Recherche",
    title: "Fondé sur la recherche. Honnête sur ses limites.",
    lead: "Les programmes numériques de bien-être peuvent aider un peu les personnes au travail. La plupart des apps perdent vite leurs utilisateurs, et beaucoup partagent des données qu’elles ne devraient pas. CalmCampus est conçu en tenant compte de ces constats, mais il n’a pas encore été évalué lui-même.",
    work: {
      title: "Ce que le soutien numérique au travail peut apporter",
      evidence: [
        {
          stat: "g = 0,37",
          text: "Sur 21 essais, des programmes psychologiques en ligne proposés sur le lieu de travail ont amélioré le bien-être (g = 0,37) et l’efficacité au travail (g = 0,25). Il s’agissait de programmes psychologiques complets. CalmCampus est beaucoup plus léger, ces résultats ne s’appliquent donc pas à lui.",
          cite: { id: 38, label: "Carolan et al., <em>J. Medical Internet Research</em>, 2017" },
        },
        {
          stat: "Effets modestes",
          text: "Sur 176 essais, les apps de santé mentale avaient des effets modestes sur la dépression (g = 0,28) et l’anxiété (g = 0,26). Nous y voyons une raison de promettre peu et de mesurer avec soin.",
          cite: { id: 22, label: "Linardon et al., <em>World Psychiatry</em>, 2024" },
        },
      ],
    },
    design: {
      title: "Pourquoi la conception est minimale et privée",
      evidence: [
        {
          stat: "33 sur 36",
          text: "des apps les mieux classées contre la dépression et pour l’arrêt du tabac envoyaient des données à des tiers, souvent sans le dire. Une app qui n’a nulle part où envoyer de données évite ce risque.",
          cite: { id: 27, label: "Huckvale et al., <em>JAMA Network Open</em>, 2019" },
        },
        {
          stat: "3,3 %",
          text: "Sur 93 apps de santé mentale, en médiane, 3,3 % des utilisateurs étaient encore actifs après 30 jours. C’est pourquoi le bilan est hebdomadaire et prend moins d’une minute, et pourquoi l’engagement est la première chose que nous voudrions mesurer.",
          cite: { id: 31, label: "Baumel et al., <em>J. Medical Internet Research</em>, 2019" },
        },
        {
          stat: "Les conditions de travail",
          text: "L’OMS recommande aux employeurs d’agir directement sur les conditions de travail, par des changements dans l’organisation et des formations pour les managers et les travailleurs. Une app ne remplace rien de tout cela.",
          cite: who,
        },
      ],
    },
    claims: {
      title: "Ce que nous ne prétendons pas",
      items: [
        "CalmCampus est un outil de bien-être, pas un dispositif médical. Il ne diagnostique ni ne traite quoi que ce soit.",
        "CalmTeams est un prototype étudiant pour les personnes qui travaillent, et aucune entreprise n’utilise CalmCampus ni CalmTeams. Aucune étude n’a encore évalué l’une ou l’autre app.",
        "Nous ne prétendons pas que l’app réduit l’absentéisme, le stress ou le burn-out, ni qu’elle peut les repérer. Elle est conçue pour lire des données du téléphone, uniquement sur celui-ci, de sorte que l’employeur ne les verrait jamais, et pour poser quelques questions, rien de plus.",
        "Elle ne remplace ni la médecine du travail, ni un programme d’aide aux employés, ni un médecin, ni de meilleures conditions de travail.",
      ],
    },
    plan: {
      title: "Questions ouvertes",
      note: "Des questions seulement. Il n’y a pas encore de résultats et rien n’est planifié.",
      items: [
        "<strong>Pertinence.</strong> Le personnel veut-il vraiment un bilan hebdomadaire, et proposé par son employeur ?",
        "<strong>Confiance.</strong> Le personnel croit-il que l’employeur ne peut pas voir ses réponses, et cela change-t-il sa façon de répondre ?",
        "<strong>Engagement.</strong> Les gens continuent-ils au-delà de quelques semaines ?",
        "<strong>Accès au soutien.</strong> Rend-il votre soutien existant plus facile ou plus difficile à atteindre ? Nous ne le savons pas encore.",
        "<strong>Sécurité.</strong> À quelle fréquence un bilan fait-il qu’une personne se sent plus mal, et comment faudrait-il y réagir ?",
      ],
      foot: "Nous comptons partager ouvertement ce que nous trouverons, y compris les résultats qui ne nous sont pas favorables.",
    },
  },
  pilot: {
    label: "Travailler avec les entreprises",
    title: "Comment nous pourrions travailler ensemble.",
    lead: "C’est une proposition à construire ensemble, pas une offre toute faite. Rien n’est planifié, aucun test n’est prévu et aucune entreprise n’a donné son accord à quoi que ce soit. Si une entreprise voulait l’essayer, voici les étapes que nous suivrions.",
    steps: [
      {
        title: "Un appel de 20 minutes",
        text: "Vous nous dites ce que vous proposez déjà au personnel et où sont les manques. Nous vous disons honnêtement ce qui existe et ce qui n’existe pas. Chacun peut en rester là.",
      },
      {
        title: "Le construire ensemble",
        text: "Se mettre d’accord sur une équipe ou un site, une durée, et les services de soutien vers lesquels l’app doit orienter. Impliquer tôt votre délégué à la protection des données et les représentants du personnel.",
      },
      {
        title: "Adapter les formulations et relire chaque texte",
        text: "Nous réécrivons les questions pour le travail, et votre équipe relit chaque texte avant qu’un membre du personnel ne le voie.",
      },
      {
        title: "Une utilisation volontaire",
        text: "Les membres du personnel qui veulent l’essayer l’installent sur leur propre téléphone. Personne ne leur demande s’ils l’ont fait, ni comment cela s’est passé.",
      },
      {
        title: "Apprendre sans voir les réponses",
        text: "À la fin, un questionnaire facultatif, distinct de l’app, demande au personnel ce qu’il en a pensé. Nous partageons avec vous ce que nous apprenons, y compris ce qui n’a pas fonctionné.",
      },
    ],
    get: {
      title: "Ce que vous obtiendriez",
      items: [
        "Un bilan qui oriente le personnel vers le soutien que vous proposez déjà.",
        "Un retour honnête des membres du personnel qui ont choisi de répondre au questionnaire.",
        "Votre mot à dire sur la façon dont CalmTeams évolue pour votre personnel.",
      ],
    },
    notGet: {
      title: "Ce que vous n’obtiendriez pas",
      items: [
        "Aucune réponse, aucun score ni aucune donnée d’utilisation sur des personnes ou des équipes.",
        "Une promesse de baisse de l’absentéisme ou de meilleurs résultats. Nous ne pourrions pas l’étayer.",
      ],
    },
    foot: "Limites pratiques à ce jour : l’app ne fonctionne que sur iPhone et n’est pas encore sur l’App Store. Nous sommes des étudiants, donc si nous travaillions avec une entreprise, ce serait à petite échelle et à un rythme que nous pouvons tenir.",
  },
  contact: {
    label: "Nous contacter",
    title: "Un appel de 20 minutes suffit pour commencer.",
    book: "Réserver un appel de 20 minutes",
    lead: "Si vous veillez au bien-être du personnel, réservez un moment qui vous convient, ou écrivez-nous. Nous répondons à chaque message.",
    cards: [
      {
        title: "Responsables RH et du personnel",
        text: "Vous vous demandez si un bilan privé aurait sa place à côté de ce que vous proposez déjà ? Un court appel est un bon premier pas.",
      },
      {
        title: "Bien-être et médecine du travail",
        text: "Dites-nous ce que le personnel vous demande et où il se retrouve bloqué. Cela nous aiderait à formuler les questions et à choisir vers quoi l’app oriente.",
      },
      {
        title: "Vie privée et représentants du personnel",
        text: "Vous voulez examiner la protection de la vie privée avant toute chose ? Posez-nous toutes vos questions. Le code de l’app est public.",
        link: {
          href: "https://github.com/CalmCampus-FV/CalmCampus",
          label: "Lire le code de l’app sur GitHub (en anglais)",
        },
      },
    ],
  },
};

export default fr;
