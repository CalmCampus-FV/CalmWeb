// For universities (calmcampus.app/nl/universities/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
// Citations: source is the row id in research/index.csv, label the visible text of the link.
import type en from "./en";

const nl: typeof en = {
  title: "CalmCampus voor universiteiten",
  description:
    "Een wekelijkse welzijnscheck-in waarbij de antwoorden op de telefoon blijven: het onderzoek erachter, previews om te proberen en wat een pilot zou inhouden.",
  ogDescription:
    "Een wekelijkse check-in waarbij de antwoorden op de telefoon blijven. Previews, onderzoek en wat een pilot met studentendiensten zou inhouden.",
  hero: {
    tags: ["Voor universiteiten", "Gestart op de KU Leuven KICK Challenge 2026"],
    title: "Een korte wekelijkse check-in die de antwoorden van studenten privé houdt.",
    lead: "CalmCampus is een klein studentenproject: een wekelijkse welzijnscheck-in waarbij de antwoorden op de telefoon van de student blijven. We willen het graag zorgvuldig testen, samen met studentendiensten.",
    ctaCall: "Plan een gesprek van 20 minuten",
    ctaPreview: "Probeer het in je browser",
    note: "Geen accounts, geen analytics, niets wordt naar de universiteit gestuurd.",
    phone: {
      label:
        "Een check-inscherm van CalmCampus met de vraag: Had je moeite om je studie te plannen of te organiseren? Met de opties Ja, Nee en Sla deze vraag over",
      step: "Vraag 2 van 4",
      question: "Had je moeite om je studie te plannen of te organiseren?",
      yes: "Ja",
      no: "Nee",
      skip: "Sla deze vraag over",
    },
  },
  why: {
    label: "Waarom CalmCampus",
    title: "Veel studenten worstelen in stilte.",
    lead: "Er is ondersteuning, maar veel studenten die ze nodig hebben, komen er nooit terecht. Jongeren noemen als redenen het vaakst het stigma, niet herkennen wat er aan de hand is en het liever alleen willen oplossen. We willen uitzoeken of een heel lichte, private check-in daarbij helpt.",
    cite: { source: 9, label: "Gulliver et al., <em>BMC Psychiatry</em>, 2010" },
    cards: [
      {
        icon: "clock",
        terra: false,
        title: "Licht genoeg om vol te houden",
        text: "Vier ja-of-neevragen, één keer per week, in minder dan een minuut. Elke vraag kun je overslaan.",
      },
      {
        icon: "users",
        terra: true,
        title: "Verwijst naar jullie diensten",
        text: "Als een student dat wil, wijst de check-in de weg naar de ondersteuning die je universiteit al aanbiedt. Hij staat naast studentendiensten en studentenbegeleiders, niet in hun plaats.",
      },
      {
        icon: "check",
        terra: false,
        title: "Welzijn, geen diagnose",
        text: "Eenvoudige vragen, geen klinische vragenlijst. CalmCampus stelt geen diagnose, behandelt niet en vervangt geen professionele zorg.",
      },
    ],
  },
  privacy: {
    label: "Privacy",
    title: "Antwoorden blijven op de telefoon.",
    lead: "Privacy zit in de manier waarop de app gebouwd is, niet in een zin in een privacybeleid. Wat een student aan CalmCampus vertelt, is voor de student zelf. Het wordt nooit iets wat een universiteit, of ons team, kan opzoeken.",
    items: [
      {
        icon: "phone",
        title: "Alleen op het toestel",
        text: "Antwoorden op de check-in worden op de telefoon van de student bewaard. Er is geen server van CalmCampus die een kopie zou kunnen bewaren.",
      },
      {
        icon: "shield",
        title: "Geen accounts",
        text: "Je hebt geen naam, e-mailadres of login nodig om de app te gebruiken.",
      },
      {
        icon: "lock",
        title: "Geen analytics",
        text: "Geen trackers en geen advertentienetwerken. Niets over een individuele student komt bij de universiteit terecht.",
      },
      {
        icon: "activity",
        title: "Telefoongegevens blijven op de telefoon",
        text: "De iPhone-app is ontworpen om gezondheidsgegevens, zoals slaap en stappen, en schermtijd te lezen, met daarnaast hooguit vier korte vragen per week. Alles zou alleen op de telefoon verwerkt worden en niets zou het toestel verlaten. Het lezen van telefoongegevens is gepland, maar zit nog niet in de huidige versie.",
      },
    ],
  },
  previews: {
    label: "Previews",
    title: "Probeer het zoals een student het zou doen.",
    lead: "De previews werken in je browser, je hoeft niets te installeren. Een rondgang duurt ongeveer vijf minuten. De vorige weken en telefoongegevens erin zijn verzonnen voorbeelden, en ze kunnen afwijken van de iPhone-app.",
    main: {
      title: "De algemene preview",
      text: "Een check-in voor “je universiteit”, in het Engels of het Frans. Begin hier.",
      cta: "Open de algemene preview",
      url: "https://uni.calmcampus.app/demo/",
    },
    institutionsTitle: "Gemaakt voor één instelling, om te bekijken",
    institutionsNote:
      "Ze tonen hoe CalmCampus zich aanpast aan de naam, de taal en de ondersteuningsdiensten van een universiteit. Een preview maken is geen samenwerking: geen van deze instellingen heeft ergens mee ingestemd of CalmCampus gesteund.",
    institutions: [
      {
        name: "EPFL",
        text: "De check-in in het Frans en het Engels, met verwijzingen naar de eigen ondersteuningsdiensten van EPFL.",
        links: '<a href="https://uni.calmcampus.app/epfl/">Open de EPFL-preview</a>',
        wrap: false,
      },
      {
        name: "UNIL",
        text: "Een Franstalige mock-up van CalmCampus in de bestaande UNIL Campus-app. Het is niet de officiële app.",
        links: '<a href="https://uni.calmcampus.app/unil/" hreflang="fr">Open de UNIL-mock-up</a>',
        wrap: false,
      },
      {
        name: "Quivr",
        text: "De check-in in het Dashboard van de studentenapp Quivr, in het Nederlands. Het is geen functie van Quivr.",
        links:
          '<a href="https://uni.calmcampus.app/quivr/" hreflang="nl">Open de Quivr-preview in het Nederlands</a><a href="https://uni.calmcampus.app/quivr/?lang=en" hreflang="en">Open de Quivr-preview in het Engels</a>',
        wrap: true,
      },
    ],
  },
  research: {
    label: "Onderzoek",
    title: "Gebouwd op onderzoek. Ontworpen om getest te worden.",
    lead: "Ons onderzoeksdossier bespreekt 35 studies en rapporten. De nood is goed gedocumenteerd. Wat nog openligt, is of CalmCampus zelf iemand helpt, en dat willen we graag testen.",
    dossier: "Lees het volledige onderzoeksdossier (pdf, Engels)",
    dossierMeta:
      "16 pagina’s voor studentendiensten, ethische commissies en onderzoekers. Elke bron is gelinkt en nagekeken aan de hand van de gegevens van de uitgever of de repository.",
    groups: [
      {
        title: "De nood, in gepubliceerde studies",
        items: [
          {
            stat: "1 op 3",
            word: false,
            text: "eerstejaars aan de KU Leuven (n = 4.921) meldde in het afgelopen jaar een psychisch probleem. Die problemen gingen samen met lagere studieresultaten over het academiejaar.",
            source: 1,
            label: "Bruffaerts et al., <em>J. Affective Disorders</em>, 2018",
          },
          {
            stat: "35%",
            word: false,
            text: "van 13.984 eerstejaarsstudenten in 8 landen, waaronder België, scoorde positief op een screening voor een veelvoorkomende psychische stoornis, op enig moment in hun leven (31% in het afgelopen jaar).",
            source: 2,
            label: "Auerbach et al., <em>J. Abnormal Psychology</em>, 2018",
          },
          {
            stat: "23%",
            word: false,
            text: "van 27.446 Nederlandse studenten in de nationale monitor van 2025 was “florerend”. Vijf van de tien maten voor mentale gezondheid waren verbeterd sinds 2021.",
            source: 5,
            label: "Nuijen et al., RIVM and Trimbos, 2025",
          },
        ],
      },
      {
        title: "Waarom privacy en een korte check-in",
        items: [
          {
            stat: "24,6%",
            word: false,
            text: "van de eerstejaars zei zeker hulp te zoeken bij een emotioneel probleem. De meest genoemde reden om dat niet te doen: het liever alleen willen oplossen (56,4%).",
            source: 8,
            label: "Ebert et al., <em>Int. J. Methods in Psychiatric Research</em>, 2019",
          },
          {
            stat: "33 van de 36",
            word: true,
            text: "hoogst gerangschikte apps voor depressie en stoppen met roken stuurden gegevens door naar derden, vaak zonder dat te vermelden. Antwoorden op de telefoon houden, zonder analytics, vermijdt dat risico.",
            source: 27,
            label: "Huckvale et al., <em>JAMA Network Open</em>, 2019",
          },
        ],
      },
      {
        title: "Waar het bewijs dun is",
        items: [
          {
            stat: "Kleine effecten",
            word: true,
            text: "In 48 studies had digitale zelfhulp kleine effecten bij studenten: g = 0,18 voor depressie en 0,20 voor stress. Voor ons is dat een reden om zorgvuldig te meten.",
            source: 21,
            label: "Harrer et al., <em>Int. J. Methods in Psychiatric Research</em>, 2019",
          },
          {
            stat: "0,82 naar 0,57",
            word: true,
            text: "Een op gps gebaseerd depressiemodel leek nauwkeurig bij 57 studenten (AUC 0,82) en deed het maar iets beter dan toeval in een steekproef van 5.262 (AUC 0,57). Daarom zou CalmCampus niet alleen op telefoongegevens vertrouwen. Het zou ze combineren met de eigen antwoorden van de student en dat algemene beeld aan de student zelf tonen, zonder diagnose.",
            source: 18,
            label: "Müller et al., <em>Scientific Reports</em>, 2021",
          },
          {
            stat: "3,3%",
            word: true,
            text: "Bij 93 apps voor mentale gezondheid was na 30 dagen een mediaan van 3,3% van de gebruikers nog actief. Studenten betrokken houden is onze grootste uitdaging, en dat willen we graag meten.",
            source: 31,
            label: "Baumel et al., <em>J. Medical Internet Research</em>, 2019",
          },
        ],
      },
    ],
    claims: {
      title: "Wat we niet beweren",
      items: [
        "CalmCampus is een welzijnstool, geen medisch hulpmiddel. Het stelt geen diagnose, behandelt niet en vervangt geen studentendiensten of professionele zorg.",
        "Geen enkele studie heeft CalmCampus al getest. De studies hierboven testten andere programma’s. Ze ondersteunen de redenering achter het ontwerp, niet het product.",
        "We beweren niet dat de app burn-out of een andere aandoening kan herkennen. Hij is ontworpen om telefoongegevens te lezen, alleen op de telefoon zelf, en een paar vragen te stellen, meer niet.",
        "Waar digitale zelfhulp werkt, zijn de effecten bij studenten klein, en meer beweren we niet.",
      ],
    },
    plan: {
      title: "Wat we graag zouden testen",
      note: "Alleen vragen. Er zijn nog geen resultaten, en elke studie zou samen met onderzoekers en ethische adviseurs worden opgezet.",
      items: [
        "<strong>Betrokkenheid.</strong> Houden studenten een wekelijkse check-in een heel semester vol?",
        "<strong>Vertrouwen.</strong> Begrijpen studenten dat hun antwoorden op de telefoon blijven, en vinden ze dat belangrijk?",
        "<strong>Welzijn.</strong> Wat verandert er over een semester, in vergelijking met een vergelijkingsgroep?",
        "<strong>Ondersteuning bereiken.</strong> Maakt de app het makkelijker of moeilijker voor studenten om studentendiensten te bereiken? Dat weten we nog niet.",
        "<strong>Veiligheid.</strong> Hoe vaak voelt iemand zich slechter na een check-in, en hoe gaan we daarmee om?",
      ],
      closing: "We willen wat we vinden openlijk delen, ook resultaten die niet in ons voordeel uitvallen.",
    },
  },
  working: {
    label: "Samenwerken met universiteiten",
    title: "Wat een pilot zou inhouden.",
    lead: "Er is niets gepland en geen enkele instelling heeft ergens mee ingestemd. CalmCampus is gestart op de KU Leuven KICK Challenge 2026; daar is het idee ontstaan, het is geen steunbetuiging van de universiteit. Als we samenwerken, volgen we deze volgorde.",
    steps: [
      { title: "Probeer een preview", text: "Ongeveer vijf minuten in een browser, voordat we praten." },
      {
        title: "Een gesprek van 20 minuten",
        text: "Wat studentendiensten al doen, en waar een lichte check-in zou kunnen passen, of niet.",
      },
      {
        title: "Aanpassen, en elke tekst nalezen",
        text: "De naam van je universiteit, de taal (Engels, Frans of Nederlands) en jullie ondersteuningsdiensten. Je team leest elke tekst na voordat een student hem ziet.",
      },
      {
        title: "Eerst ethiek en gegevensbescherming",
        text: "We bekijken ethiek, privacy en gegevensbescherming samen en spreken de onderzoeksvragen af, nog voor er studenten bij betrokken worden.",
      },
      {
        title: "Testen met studenten",
        text: "Daarna delen we wat we vinden, met jullie en publiek, ook resultaten die niet in ons voordeel uitvallen.",
      },
    ],
    gets: {
      title: "Wat je universiteit krijgt, en wat niet",
      items: [
        {
          icon: "check",
          text: "Een check-in onder de naam van je universiteit, die studenten naar jullie eigen ondersteuningsdiensten verwijst.",
        },
        { icon: "check", text: "De bevindingen van wat we samen testen, openlijk gedeeld." },
        {
          icon: "eye",
          text: "<strong>Geen antwoorden van studenten en geen individuele gegevens.</strong> Die blijven op elke telefoon. Niemand anders heeft ze: niet de universiteit, en niet ons team.",
        },
      ],
    },
  },
  contact: {
    label: "Contact",
    title: "Een gesprek van 20 minuten is genoeg om te beginnen.",
    lead: "Schrijf ons en we zoeken een moment. We beantwoorden elk bericht.",
    cards: [
      {
        title: "Studentendiensten",
        text: "Welzijnsmedewerkers, studentenbegeleiders en studentendecanen: vertel ons hoe ondersteuning bij jullie instelling werkt.",
      },
      {
        title: "Onderzoekers",
        text: "Werk je rond welzijn van studenten, ethiek of privacy? We horen graag je kijk op onze onderzoeksvragen.",
      },
      {
        title: "Studenten",
        text: "Wil je de app proberen zodra hij klaar is, of ons vertellen wat zou helpen? Vertel ons over je studentenleven.",
      },
    ],
  },
};

export default nl;
