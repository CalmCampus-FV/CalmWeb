// The companies page (calmcampus.app/nl/companies/), titled "CalmTeams by CalmCampus".
// Strings may hold inline HTML (<em>, <strong>, <a>). Links to site pages are written in English
// ("/report/") and get the language prefix automatically.
// "cite" is a source id in research/index.csv; "label" is the visible link text.
import type en from "./en";

const osha = { id: 39, label: "EU-OSHA, OSH Pulse (Flash Eurobarometer), 2022" };
const who = { id: 40, label: "World Health Organization, <em>Guidelines on mental health at work</em>, 2022" };

const nl: typeof en = {
  title: "CalmTeams by CalmCampus: wekelijkse check-in voor medewerkers",
  description:
    "Voor HR en welzijn: CalmTeams is de versie van CalmCampus voor wie werkt, een studentenprototype. Antwoorden blijven op de telefoon, de werkgever ziet niets.",
  ogDescription:
    "Kan een private wekelijkse check-in je medewerkers helpen? Het onderzoek, het privacyontwerp en hoe we met een werkgever zouden kunnen samenwerken. CalmTeams is een studentenprototype.",
  hero: {
    tag: "Studentenprototype, nog niet in de App Store",
    title: "Kan een korte wekelijkse check-in je medewerkers helpen?",
    lead: "CalmCampus is een wekelijkse welzijnscheck-in die minder dan een minuut duurt, en elk antwoord blijft op de telefoon. We hebben hem gebouwd voor studenten. CalmTeams by CalmCampus is onze versie voor wie werkt: dezelfde soort check-in, met vragen over het werk. Het is een studentenprototype en staat nog niet in de App Store. Samen met HR-, people- en welzijnsverantwoordelijken praten we graag over de vraag of hij past naast de ondersteuning die zij al aanbieden.",
    ctaCall: "Plan een gesprek van 20 minuten",
    ctaPilot: "Hoe we zouden kunnen samenwerken",
    note: "Geen dashboard voor de werkgever. Je zou niemands antwoorden zien, zelfs geen gemiddelden.",
    phone: {
      label:
        "Een check-inscherm uit de studentenapp van CalmCampus met de vraag: Was je slaap deze week slechter dan gewoonlijk? Met de opties Ja, Nee en Sla deze vraag over",
      step: "Vraag 1 van 4",
      question: "Was je slaap deze week slechter dan gewoonlijk?",
      yes: "Ja",
      no: "Nee",
      skip: "Sla deze vraag over",
    },
    caption: "Een vraag uit de studentenapp, zoals die vandaag is.",
  },
  why: {
    label: "Het probleem",
    title: "Druk op het werk komt vaak voor, en is moeilijk bespreekbaar.",
    lead: "Veel werkgevers bieden al ondersteuning: een arbeidsarts, een hulpprogramma voor medewerkers, een leidinggevende die je vertrouwt. Het gat zit vaak in de stap daarvoor. Medewerkers weten niet zeker of wat ze voelen de moeite waard is om aan te kaarten, en velen zijn bang voor wat het hen zou kosten.",
    evidence: [
      {
        stat: "27%",
        text: "van de werknemers in de EU had in de afgelopen 12 maanden stress, depressie of angst die door het werk veroorzaakt of verergerd werd (België 30%, Nederland 28%). In 2022 werden 27.250 werknemers bevraagd.",
        cite: osha,
      },
      {
        stat: "46%",
        text: "van de EU-werknemers in dezelfde enquête zei bloot te staan aan zware tijdsdruk of een te hoge werklast, de meest voorkomende risicofactor in elk land.",
        cite: osha,
      },
      {
        stat: "1 op 2",
        text: "EU-werknemers was het ermee eens dat praten over een psychische aandoening hun loopbaan zou schaden (50%). Bijna zes op de tien (58%) zouden zich toch op hun gemak voelen om met hun leidinggevende te praten. Beide zijn waar, en beide zijn belangrijk.",
        cite: osha,
      },
      {
        stat: "15%",
        text: "van de volwassenen op beroepsactieve leeftijd heeft op elk moment een psychische stoornis. Depressie en angst kosten de wereldeconomie naar schatting 1 biljoen Amerikaanse dollar per jaar, vooral door productiviteitsverlies.",
        cite: who,
      },
    ],
    foot: "Deze cijfers beschrijven de nood. Ze zeggen niets over de vraag of CalmCampus daarbij zou helpen, en dat weet nog niemand.",
  },
  how: {
    label: "Hoe het werkt",
    title: "Vier vragen, één keer per week.",
    lead: "Dit is wat de studentenapp vandaag doet. CalmTeams werkt op dezelfde manier, met vragen over het werk.",
    steps: [
      {
        title: "Een korte check-in",
        text: "Vier ja-of-neevragen over de afgelopen week, bijvoorbeeld over slaap, moeite om aan dingen te beginnen en mensen of plannen uit de weg gaan. Het duurt minder dan een minuut, en elke vraag kun je overslaan.",
      },
      {
        title: "Eén volgende stap",
        text: "De app toont waarop de persoon ja heeft geantwoord en wijst, als die persoon dat wil, de weg naar ondersteuning die al bestaat. Het is geen score en geen diagnose.",
      },
      {
        title: "Hun weken, op hun telefoon",
        text: "Vorige weken blijven op de telefoon, zodat de persoon ze kan terugkijken. Alles kan op elk moment gewist worden. Een wekelijkse herinnering is optioneel en staat standaard uit.",
      },
    ],
    panel: {
      title: "Wat CalmTeams verandert",
      items: [
        "<strong>Vragen over het werk.</strong> De vragen van de studentenapp gaan over studie en lessen. Die van CalmTeams gaan over werk en collega’s. Als we met jou zouden samenwerken, leest jouw team elke tekst na voordat een medewerker ze ziet.",
        "<strong>Jouw ondersteuning, niet de onze.</strong> De studentenapp verwijst naar de studentendiensten van de universiteit. In CalmTeams voegt een bedrijfscode de ondersteuning toe die een bedrijf al aanbiedt, zoals de arbeidsarts of een hulpprogramma voor medewerkers, naast de nationale hulplijnen. Zonder code toont de app de nationale hulplijnen.",
        "<strong>Dezelfde privacy.</strong> Het privacyontwerp hieronder zou voor een werkgever niet veranderen.",
      ],
    },
    foot: "CalmTeams is voor iPhone, in het Engels, Frans en Nederlands. Hij staat nog niet in de App Store. De browserdemo toont werkgevers hoe een check-in voor medewerkers eruit zou kunnen zien, en kan afwijken van de app.",
    demo: "Probeer de demo voor medewerkers in je browser",
    demoUrl: "https://biz.calmcampus.app/demo/?lang=nl",
  },
  privacy: {
    label: "Privacy",
    title: "Je zou niemands antwoorden zien.",
    lead: "Dit is geen beleidsbelofte bovenop een dataplatform. De app heeft geen plek om antwoorden naartoe te sturen. Daar draait het om: een check-in helpt alleen als mensen eerlijk antwoorden, en mensen antwoorden eerlijk als niemand meekijkt.",
    items: [
      {
        icon: "phone",
        title: "Alleen op de telefoon",
        text: "Antwoorden worden op de telefoon van de persoon bewaard. De app maakt zelf geen netwerkverbindingen, en er is geen server die antwoorden bijhoudt.",
      },
      {
        icon: "eye-off",
        title: "Geen dashboard voor de werkgever",
        text: "Geen individuele resultaten, geen teamgemiddelden, geen gebruiksrapporten. Niets over wie dan ook komt bij de werkgever of bij ons terecht.",
      },
      {
        icon: "lock",
        title: "Geen accounts, geen analytics",
        text: "Geen naam, werkmail of login. Geen trackers en geen advertentienetwerken.",
      },
      {
        icon: "trash",
        title: "Gewist wanneer zij dat willen",
        text: "Eén knop verwijdert op elk moment alle antwoorden en instellingen van de telefoon.",
      },
    ],
    backup: {
      text: "Eén eerlijke kanttekening: als iemand een back-up van zijn iPhone maakt, neemt Apple de gegevens van apps daarin op. CalmCampus krijgt nooit een kopie.",
      cite: { id: 37, label: "Apple Support" },
    },
    foot: "Die afweging is echt: je zou gebruik of resultaten niet via de app zelf kunnen meten. Als we zouden samenwerken, zouden we op andere manieren lessen trekken, zoals hieronder beschreven.",
    docs: {
      policy: "Lees het privacybeleid van CalmTeams",
      overview: "Lees het overzicht van de gegevens van CalmTeams (pdf, Engelstalig)",
    },
  },
  demos: {
    label: "Demo’s",
    title: "Bekijk hoe het eruit zou kunnen zien.",
    lead: "Begin met de algemene demo. Elk van de andere toont hoe de check-in eruit zou kunnen zien voor één organisatie: met haar naam, haar taal en de hulp waar mensen nu al terechtkunnen. Ze werken in je browser, je hoeft niets te installeren, en ze duren een paar minuten.",
    note: "Een demo maken is geen samenwerking: geen van deze organisaties heeft ergens mee ingestemd, gebruikt CalmCampus of heeft het gesteund. Antwoorden in een demo blijven in je browser.",
    items: [
      {
        name: "Algemene demo",
        text: "Een wekelijkse check-in voor medewerkers, die toont hoe CalmTeams by CalmCampus eruit zou kunnen zien voor elke werkgever. In het Nederlands, het Frans en het Engels.",
        link: '<a href="https://biz.calmcampus.app/demo/?lang=nl" hreflang="nl">Open de demo</a>',
      },
      {
        name: "BubblyDoo",
        text: "Een wekelijkse check-in zoals die eruit zou kunnen zien voor het team van BubblyDoo, met verwijzingen naar hulp op het werk en daarbuiten. In het Engels en het Nederlands.",
        link: '<a href="https://biz.calmcampus.app/bubblydoo/">Open de BubblyDoo-demo</a>',
      },
      {
        name: "Liantis",
        text: "Een wekelijkse check-in voor kleine teams, met verwijzingen naar de huisarts en de externe preventiedienst van het bedrijf. In het Nederlands.",
        link: '<a href="https://biz.calmcampus.app/for/liantis/" hreflang="nl">Open de Liantis-demo</a>',
      },
      {
        name: "Securex",
        text: "Een extra welzijnsoptie die een preventieadviseur of HR-team aan klantbedrijven zou kunnen aanbieden. In het Nederlands, het Frans en het Engels.",
        link: '<a href="https://biz.calmcampus.app/for/securex/">Open de Securex-demo</a>',
      },
      {
        name: "Xerius",
        text: "Een check-in voor zelfstandigen en freelancers, die geen werkgever of HR-dienst hebben, die Xerius aan zijn leden zou kunnen aanbieden. In het Nederlands, het Frans en het Engels.",
        link: '<a href="https://biz.calmcampus.app/for/xerius/">Open de Xerius-demo</a>',
      },
    ],
  },
  research: {
    label: "Onderzoek",
    title: "Gebouwd op onderzoek. Eerlijk over de hiaten.",
    lead: "Digitale welzijnsprogramma’s kunnen mensen op het werk een beetje helpen. De meeste apps verliezen hun gebruikers snel, en veel apps delen gegevens die ze niet zouden mogen delen. CalmCampus is rond die bevindingen ontworpen, maar is zelf nog niet getest.",
    work: {
      title: "Wat digitale ondersteuning op het werk kan doen",
      evidence: [
        {
          stat: "g = 0,37",
          text: "In 21 studies verbeterden online psychologische programma’s op het werk het welzijn (g = 0,37) en de effectiviteit op het werk (g = 0,25). Dat waren volledige psychologische programma’s. CalmCampus is veel lichter, dus deze resultaten gelden er niet voor.",
          cite: { id: 38, label: "Carolan et al., <em>J. Medical Internet Research</em>, 2017" },
        },
        {
          stat: "Kleine effecten",
          text: "In 176 studies hadden apps voor mentale gezondheid kleine effecten op depressie (g = 0,28) en angst (g = 0,26). Voor ons is dat een reden om weinig te beloven en zorgvuldig te meten.",
          cite: { id: 22, label: "Linardon et al., <em>World Psychiatry</em>, 2024" },
        },
      ],
    },
    design: {
      title: "Waarom het ontwerp klein en privé is",
      evidence: [
        {
          stat: "33 van de 36",
          text: "hoogst gerangschikte apps voor depressie en stoppen met roken stuurden gegevens door naar derden, vaak zonder dat te vermelden. Een app die nergens gegevens naartoe kan sturen, vermijdt dat risico.",
          cite: { id: 27, label: "Huckvale et al., <em>JAMA Network Open</em>, 2019" },
        },
        {
          stat: "3,3%",
          text: "Bij 93 apps voor mentale gezondheid was na 30 dagen een mediaan van 3,3% van de gebruikers nog actief. Daarom is de check-in wekelijks en duurt hij minder dan een minuut, en daarom is mensen betrokken houden het eerste wat we zouden willen meten.",
          cite: { id: 31, label: "Baumel et al., <em>J. Medical Internet Research</em>, 2019" },
        },
        {
          stat: "Het werk zelf",
          text: "De WHO raadt werkgevers aan om rechtstreeks aan de werkomstandigheden te werken, via organisatorische veranderingen en opleiding voor leidinggevenden en werknemers. Een app vervangt daar niets van.",
          cite: who,
        },
      ],
    },
    claims: {
      title: "Wat we niet beweren",
      items: [
        "CalmCampus is een welzijnstool, geen medisch hulpmiddel. Het stelt geen diagnose en behandelt niet.",
        "CalmTeams is een studentenprototype voor wie werkt, en geen enkel bedrijf gebruikt CalmCampus of CalmTeams. Geen van beide apps is al door een studie getest.",
        "We beweren niet dat de app verzuim, stress of burn-out vermindert, of dat hij een van die dingen kan herkennen. Hij is ontworpen om telefoongegevens te lezen, alleen op de telefoon zelf, zodat de werkgever ze nooit zou zien, en een paar vragen te stellen, meer niet.",
        "Hij vervangt geen arbeidsarts, hulpprogramma voor medewerkers, dokter of betere werkomstandigheden.",
      ],
    },
    plan: {
      title: "Open vragen",
      note: "Alleen vragen. Er zijn nog geen resultaten en er is niets gepland.",
      items: [
        "<strong>Behoefte.</strong> Willen medewerkers überhaupt een wekelijkse check-in, en dan nog van hun werkgever?",
        "<strong>Vertrouwen.</strong> Geloven medewerkers dat de werkgever hun antwoorden niet kan zien, en verandert dat hoe ze antwoorden?",
        "<strong>Betrokkenheid.</strong> Houden mensen het langer dan een paar weken vol?",
        "<strong>Ondersteuning bereiken.</strong> Maakt het je bestaande ondersteuning makkelijker of moeilijker bereikbaar? Dat weten we nog niet.",
        "<strong>Veiligheid.</strong> Hoe vaak voelt iemand zich slechter na een check-in, en hoe gaan we daarmee om?",
      ],
      foot: "We willen wat we vinden openlijk delen, ook resultaten die niet in ons voordeel uitvallen.",
    },
  },
  pilot: {
    label: "Samenwerken met bedrijven",
    title: "Hoe we zouden kunnen samenwerken.",
    lead: "Dit is een voorstel om samen vorm te geven, geen pakket. Er is niets gepland, er is geen test voorzien en geen enkel bedrijf heeft ergens mee ingestemd. Als een bedrijf het wil uitproberen, volgen we deze volgorde.",
    steps: [
      {
        title: "Een gesprek van 20 minuten",
        text: "Je vertelt ons wat je medewerkers al aanbiedt en waar de gaten zitten. Wij vertellen je eerlijk wat er bestaat en wat niet. Beide partijen kunnen het daarbij laten.",
      },
      {
        title: "Samen vormgeven",
        text: "We kiezen samen één team of vestiging, een periode en de ondersteuningsdiensten waarnaar de app moet verwijzen. Betrek je functionaris voor gegevensbescherming en je werknemersvertegenwoordigers al vroeg.",
      },
      {
        title: "De formulering aanpassen, en elke tekst nalezen",
        text: "We herschrijven de vragen voor het werk, en je team leest elke tekst na voordat een medewerker hem ziet.",
      },
      {
        title: "Vrijwillig gebruik",
        text: "Medewerkers die het willen proberen, installeren de app op hun eigen telefoon. Niemand krijgt de vraag of ze dat gedaan hebben, of hoe het ging.",
      },
      {
        title: "Leren zonder antwoorden te zien",
        text: "Op het einde vraagt een optionele vragenlijst, los van de app, wat medewerkers ervan vonden. We delen wat we leren met jou, ook wat niet werkte.",
      },
    ],
    get: {
      title: "Wat je zou krijgen",
      items: [
        "Een check-in die medewerkers verwijst naar de ondersteuning die je al aanbiedt.",
        "Eerlijke feedback van de medewerkers die ervoor kozen de vragenlijst in te vullen.",
        "Inspraak in hoe CalmTeams zich verder ontwikkelt voor jouw medewerkers.",
      ],
    },
    notGet: {
      title: "Wat je niet zou krijgen",
      items: [
        "Antwoorden, scores of gebruiksgegevens over individuen of teams.",
        "Een belofte van minder verzuim of betere resultaten. Dat kunnen we niet onderbouwen.",
      ],
    },
    foot: "Praktische beperkingen vandaag: de app werkt alleen op iPhone en staat nog niet in de App Store. We zijn studenten, dus als we met een bedrijf zouden samenwerken, zou dat kleinschalig zijn en in een tempo dat we kunnen bijhouden.",
  },
  contact: {
    label: "Contact",
    title: "Een gesprek van 20 minuten is genoeg om te beginnen.",
    book: "Plan een gesprek van 20 minuten",
    lead: "Zorg je voor het welzijn van medewerkers? Plan een moment dat je past, of schrijf ons. We beantwoorden elk bericht.",
    cards: [
      {
        title: "HR en people managers",
        text: "Vraag je je af of een private check-in zou passen naast wat je al aanbiedt? Een kort gesprek is een goede eerste stap.",
      },
      {
        title: "Welzijn en arbeidsgezondheid",
        text: "Vertel ons waar medewerkers jou om vragen en waar ze vastlopen. Dat zou de vragen bepalen, en waar de app naar verwijst.",
      },
      {
        title: "Privacy en vertegenwoordigers van het personeel",
        text: "Wil je eerst het privacyontwerp bekijken? Vraag ons gerust alles. De code van de app is openbaar.",
        link: {
          href: "https://github.com/CalmCampus-FV/CalmCampus",
          label: "Bekijk de code van de app op GitHub (Engelstalig)",
        },
      },
    ],
  },
};

export default nl;
