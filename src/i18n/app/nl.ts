// The app page (calmcampus.app/nl/app/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
// Paragraphs that cite research are arrays: text pieces, and { cite, label } where cite is the
// row id in research/index.csv (the link URL comes from the index) and label is the link text.
// Wording of the app screens follows the Dutch strings of the iOS app (CalmCampus repo, Strings.swift).
import type en from "./en";

const nl: typeof en = {
  title: "De CalmCampus-app: een wekelijkse check-in voor studenten, privé op je telefoon",
  description:
    "De CalmCampus-app voor iPhone: vier vragen per week, die je kunt overslaan, en een wegwijzer naar ondersteuning. Antwoorden blijven op je telefoon. Nog niet beschikbaar.",
  ogDescription:
    "Een wekelijkse check-in met vier ja-of-neevragen die je kunt overslaan. Je antwoorden blijven op je telefoon. Komt binnenkort.",
  hero: {
    tags: ["De app", "Komt binnenkort, nog niet beschikbaar"],
    title: "Een wekelijkse check-in die minder dan een minuut duurt.",
    lead: "De CalmCampus-app voor iPhone stelt je vier ja-of-neevragen over je week en wijst je daarna de weg naar ondersteuning, als je dat wilt. Elke vraag kun je overslaan, en je antwoorden blijven op je telefoon.",
    ctaHow: "Zo werkt een check-in",
    ctaData: "Waar je antwoorden naartoe gaan",
    note: "Binnenkort via TestFlight en in de App Store. Nu nog niet beschikbaar.",
    phone: {
      label:
        "Een check-inscherm van CalmCampus met de vraag: Was je slaap deze week slechter dan gewoonlijk? Met de opties Ja, Nee en Sla deze vraag over",
      step: "Vraag 1 van 4",
      question: "Was je slaap deze week slechter dan gewoonlijk?",
      yes: "Ja",
      no: "Nee",
      skip: "Sla deze vraag over",
    },
  },
  how: {
    label: "Hoe het werkt",
    title: "Eén check-in, stap voor stap.",
    lead: "Dit is de wekelijkse check-in, en die is bewust klein. Als je de Gezondheid-app koppelt, toont de app ook je slaap, hoe regelmatig die is, je stappen, de gemoedstoestanden die je noteert en, met een Apple Watch, nog een paar waarden zoals je hartslag in rust, naast je eigen gewoonlijke week, alleen op de telefoon gelezen. Het lezen van schermtijd is gepland, maar zit nog niet in de app.",
    phone: {
      label:
        "Een resultaatscherm van CalmCampus: Een gesprek waard. Een paar dingen vielen op. Daaronder een knop om te zien waar je terechtkunt en de zin Alleen op deze telefoon bewaard.",
      step: "Je resultaat",
      pill: "Een gesprek waard",
      question: "Een paar dingen vielen op",
      body: "Dit kan een goed moment zijn om met iemand te praten.",
      button: "Bekijk waar je terechtkunt",
      saved: "Alleen op deze telefoon bewaard.",
    },
    steps: [
      {
        title: "Open de app",
        text: "Geen registratie en geen account. Als je wilt, zet je een herinnering aan voor zondagavond. Die staat uit tot je ze zelf aanzet.",
      },
      {
        title: "Beantwoord vier vragen",
        text: "Over de afgelopen week, één voor één: slechter slapen dan gewoonlijk, moeite met je studie plannen, moeilijk aan dingen beginnen, en vrienden, lessen of plannen uit de weg gaan. Antwoord ja of nee, sla een vraag over of ga terug.",
      },
      {
        title: "Bekijk je resultaat",
        text: "De app telt je ja-antwoorden en toont een van vier korte berichten, met één volgende stap. Het is geen score, geen cijfer en geen diagnose.",
      },
      {
        title: "Bekijk de ondersteuning die er al is, als je dat wilt",
        text: "Kies in het tabblad Ondersteuning je instelling om de studentendiensten te zien: KU Leuven, KU Leuven Kulak, UGent, UAntwerpen, VUB of UHasselt. Hulplijnen voor iedereen in België staan er altijd. Je kunt het altijd openen, ook zonder eerst een check-in te doen.",
      },
      {
        title: "Kijk terug op je weken",
        text: "Mijn weken toont één item per week. Verandert er iets, doe dan de check-in van deze week opnieuw: die vervangt de vorige.",
      },
    ],
    results: {
      title: "De vier resultaten",
      head: ["Ja-antwoorden", "Wat de app zegt", "Wat de app voorstelt"],
      /** data-label of the second and third column, shown on phones. */
      cellLabels: ["Bericht", "Voorstel"],
      rows: [
        {
          yes: "Geen",
          message: "Stabiel",
          suggests: "Als er iets verandert, is er ondersteuning wanneer je die wilt.",
        },
        {
          yes: "Eén",
          message: "Even stilstaan",
          suggests: "Dat komt vaak voor. Erover praten maakt het vaak lichter.",
        },
        {
          yes: "Twee",
          message: "Een gesprek waard",
          suggests: "Een goed moment om met iemand te praten.",
        },
        {
          yes: "Drie of vier",
          message: "Zorg goed voor jezelf",
          suggests: "Een huisarts of je studentenondersteuning kan samen met jou naar het geheel kijken.",
        },
      ],
      foot: "Een overgeslagen vraag telt nooit als ja. Sla je alle vier over, dan zegt de app dat dat prima is en toont hij toch waar je terechtkunt.",
    },
  },
  data: {
    label: "Je antwoorden",
    title: "Je antwoorden blijven op je telefoon.",
    lead: "Ze worden op je iPhone bewaard en nergens anders. Wij krijgen ze nooit, en een universiteit of werkgever ook niet.",
    items: [
      {
        icon: "phone",
        title: "Bewaard op de telefoon",
        text: "Elk antwoord wordt op je iPhone bewaard. Er is geen server van CalmCampus die een kopie zou kunnen bijhouden.",
      },
      {
        icon: "lock",
        title: "Geen account, geen tracking",
        text: "Geen registratie, geen analytics en geen tracking. De app maakt zelf geen netwerkverbindingen.",
      },
      {
        icon: "shield",
        title: "Links alleen als jij tikt",
        text: "De app opent alleen iets buiten zichzelf als jij op een ondersteuningslink, een telefoonnummer of een e-mailknop tikt. Er wordt niets van CalmCampus meegestuurd.",
      },
      {
        icon: "bell",
        title: "Een lokale herinnering",
        text: "De wekelijkse herinnering wordt op de telefoon ingepland. Er is geen pushserver.",
      },
      {
        icon: "trash",
        title: "Alles wissen",
        text: "Eén knop onder Over verwijdert alle antwoorden en instellingen die op de telefoon staan.",
      },
    ],
    note: [
      "Waarom dit belangrijk is: veel apps voor mentale gezondheid delen wat mensen intypen. Eén studie vond dat 33 van 36 populaire apps voor depressie en stoppen met roken gegevens doorstuurden naar derden, vaak zonder dat te vermelden (",
      { cite: 27, label: "Huckvale et al., 2019" },
      ").",
    ],
    policy:
      'Alle details staan in het <a href="https://docs.calmcampus.app/nl/privacy/">privacybeleid</a>, en het <a href="https://docs.calmcampus.app/data-overview.pdf">overzicht van de gegevens</a> (pdf, Engelstalig) legt uit wat de app gebruikt, waar het vandaan komt en waarom.',
  },
  limits: {
    label: "Wat het is en wat niet",
    title: "Ondersteuning bij welzijn, geen behandeling.",
    lead: "CalmCampus geeft je een moment om stil te staan en een wegwijzer naar mensen die kunnen helpen. Het is geen medisch hulpmiddel.",
    does: {
      title: "Wat de app doet",
      items: [
        "Stelt één keer per week vier ja-of-neevragen, in minder dan een minuut.",
        "Toont een kort bericht op basis van je antwoorden, met één volgende stap.",
        "Somt studentendiensten en hulplijnen op die je kunt contacteren.",
        "Houdt een eenvoudig overzicht van je vorige weken bij, op je telefoon, met wat elke week bepaalde als je dat wilt aanduiden.",
        "Toont, als je de Gezondheid-app koppelt, je slaap, stappen en nog een paar waarden naast je eigen gewoonlijke week, op je telefoon.",
        "Werkt in het Engels, Frans en Nederlands.",
      ],
    },
    doesNot: {
      title: "Wat de app niet doet",
      items: [
        "Een diagnose stellen, behandelen of therapie geven. De app vervangt geen arts of studentendiensten.",
        "Je in de gaten houden. Niemand ziet je antwoorden, dus niemand zal je erover contacteren.",
        "Telefoongegevens doorsturen. Gegevens uit de Gezondheid-app worden alleen op je telefoon gelezen, en schermtijd, die gepland is, zou daar ook blijven.",
        "Je antwoorden naar ons, een universiteit of een werkgever sturen.",
      ],
    },
    help: {
      title: "Als je nu hulp nodig hebt",
      text: "Ben jij of iemand anders in gevaar, bel dan het lokale noodnummer: 112 in België. Gaat het niet goed met je, dan raden we je sterk aan om met een arts of je studentenondersteuning te praten. Wij zijn studenten, geen zorgprofessionals, en CalmCampus stelt geen diagnose en behandelt niet.",
    },
  },
  availability: {
    label: "Beschikbaarheid",
    title: "Nog niet beschikbaar.",
    when: {
      title: "Wanneer kan ik de app krijgen?",
      text: 'De app komt naar iPhone, eerst via TestFlight en later in de App Store. Hij is nog niet beschikbaar, en we hebben nog geen datum. Wil je weten wanneer je de app kunt proberen? Schrijf naar <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
    },
    demo: {
      title: "Wil je een kijkje nemen in je browser?",
      text: "Er is een browserdemo, in het Engels of het Frans. Het is een demo in je browser, niet de iPhone-app, en hij kan afwijken van de app.",
      cta: "Open de browserdemo",
      url: "https://uni.calmcampus.app/demo/",
    },
  },
  faq: {
    label: "Vragen",
    title: "Voor je het probeert.",
    items: [
      {
        q: "Is dit een test voor burn-out of depressie?",
        a: [
          "Nee. De vier vragen gaan over alledaagse dingen die je zelf kunt opmerken. Het resultaat is een kort bericht en een wegwijzer naar ondersteuning, geen klinische beoordeling. Alleen een professional kan je zeggen wat er aan de hand is.",
        ],
      },
      {
        q: "Kan mijn universiteit of werkgever mijn antwoorden zien?",
        a: [
          "Nee. Je antwoorden worden op je telefoon bewaard en nergens naartoe gestuurd, dus niemand anders kan ze zien: wij niet, een universiteit niet, een werkgever niet. Als je in de app je instelling kiest, verandert alleen welke studentendiensten je te zien krijgt.",
        ],
      },
      {
        q: "En de back-ups van mijn iPhone?",
        a: [
          "Zoals andere apps bewaart CalmCampus zijn gegevens in de appopslag van je iPhone. Als je iCloud-reservekopie gebruikt, neemt Apple appgegevens op in die back-up (",
          { cite: 37, label: "Apple Support" },
          "). Die back-up hoort bij je Apple-account, en CalmCampus krijgt nooit een kopie. Als je je gegevens in de app wist, verdwijnen ze van de telefoon.",
        ],
      },
      {
        q: "Waarom een vraag over slaap?",
        a: [
          "Slaap merk je makkelijk op, en hij verandert vaak als een week zwaar wordt. Studies leggen een verband tussen slecht slapen en later een sombere stemming en angst, zowel bij universiteitsstudenten (",
          { cite: 11, label: "Lindsay et al., 2022" },
          ") als in de algemene bevolking (",
          { cite: 12, label: "Hertenstein et al., 2019" },
          "). Een ja op die vraag is op zich nergens een teken van.",
        ],
      },
      {
        q: "Waarom maar één keer per week?",
        a: [
          "De meeste mensen stoppen snel met apps voor mentale gezondheid. In één grote studie hield de mediane app na 30 dagen 3,3% van zijn gebruikers over (",
          { cite: 31, label: "Baumel et al., 2019" },
          "). We hebben de check-in kort en wekelijks gehouden, zodat je hem makkelijk volhoudt, en er is er hoogstens één per week.",
        ],
      },
      {
        q: "Wat als ik me na een check-in slechter voel?",
        a: [
          "Dat kan gebeuren. In onderzoek naar het bijhouden van je stemming bij mensen met depressie of een bipolaire stoornis meldde een kleine groep deelnemers (ongeveer 4%) extra belasting of stress (",
          { cite: 34, label: "Astill Wright et al., 2025" },
          "). Je kunt elke vraag overslaan, op elk moment stoppen en alles wissen. Voel je je slechter, praat dan met iemand die je vertrouwt, een arts of je studentenondersteuning.",
        ],
      },
      {
        q: "Is aangetoond dat het helpt?",
        a: [
          'Nog niet. CalmCampus is nog niet getest, en we weten niet of het helpt. In het <a href="/report/">impactrapport</a> staan de vragen die nog openliggen.',
        ],
      },
      {
        q: "Ik werk in een bedrijf. Is de app iets voor mij?",
        a: [
          'Deze app is geschreven voor studenten. Voor wie werkt, is er CalmTeams by CalmCampus, een studentenprototype. Op <a href="/companies/">CalmTeams by CalmCampus</a> lees je wat we samen met werkgevers verkennen.',
        ],
      },
      {
        q: "Welke talen en welke telefoons?",
        a: [
          "Engels, Frans en Nederlands. De app volgt de taal van je telefoon, en je kunt die wijzigen onder Over. De eerste versie is alleen voor iPhone.",
        ],
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Vragen over de app?",
    lead: "Schrijf ons over de app of je privacy, of om te horen wanneer je de app kunt proberen. We beantwoorden elk bericht. Stuur ons alsjeblieft niets over je gezondheid: we zijn geen hulpdienst.",
  },
};

export default nl;
