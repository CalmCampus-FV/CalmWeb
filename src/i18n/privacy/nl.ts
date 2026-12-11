// Privacybeleid (calmcampus.app/nl/privacy/), in het Nederlands. Dezelfde vorm als en.ts.
import type en from "./en";

const nl: typeof en = {
  title: "Privacybeleid | CalmCampus",
  description:
    "Hoe de CalmCampus-app voor iPhone en calmcampus.app met je gegevens omgaan. Antwoorden blijven op je iPhone, de Gezondheid-app is optioneel en wordt alleen op de telefoon gelezen, en er is geen tracking.",
  ogTitle: "Privacybeleid van CalmCampus",
  ogDescription:
    "Antwoorden blijven op je iPhone. De Gezondheid-app is optioneel en wordt alleen op de telefoon gelezen. Geen accounts, analyses of tracking.",
  hero: {
    tags: ["Je gegevens", "Bijgewerkt op 11 december 2026"],
    title: "Privacybeleid",
    lead: "Hoe de CalmCampus-app voor iPhone en deze website met je gegevens omgaan, in gewone woorden.",
  },
  summary: {
    title: "Kort samengevat",
    items: [
      "Je check-in-antwoorden en instellingen worden alleen op je iPhone bewaard. Wij krijgen ze nooit.",
      "De app heeft geen accounts, geen analyses, geen tracking, geen advertenties en geen code van derden.",
      "De Gezondheid-app is optioneel. Als je die koppelt, leest de app je slaap en stappen op je iPhone, schrijft ze nooit iets in Gezondheid en stuurt ze die gegevens nergens naartoe.",
      "Je kunt alles wat de app bewaart op elk moment met één knop wissen.",
    ],
  },
  sections: [
    {
      id: "who",
      title: "Wie we zijn",
      blocks: [
        "CalmCampus is een studentenproject van Florian Braùn en Hélène David, in Leuven, België. De app is een studentenprototype.",
        'Dit beleid geldt voor de CalmCampus-app voor iPhone en voor deze website, calmcampus.app. Heb je een vraag over je privacy, schrijf dan naar <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
      ],
    },
    {
      id: "app",
      title: "Wat de app bewaart, en waar",
      blocks: [
        "De app bewaart twee soorten gegevens, en alleen op je iPhone:",
        [
          "<strong>Je wekelijkse check-in-antwoorden.</strong> Vier ja-of-neevragen over je week. Je kunt elke vraag overslaan; een overgeslagen vraag wordt als overgeslagen bewaard.",
          "<strong>Je instellingen.</strong> De taal van de app, de instelling die je koos in het tabblad Ondersteuning, of de herinnering aanstaat, of je de Gezondheid-app wilde koppelen, en of je het welkomstscherm al zag.",
        ],
        "Er is geen CalmCampus-account en geen CalmCampus-server, en de app maakt zelf geen netwerkverbindingen. Wij krijgen je antwoorden dus nooit, en een universiteit of werkgever evenmin.",
        "De app bevat geen code voor analyses, advertenties of tracking en geen softwarekits van derden. Haar privacymanifest vermeldt geen tracking en geen verzamelde gegevens, omdat er niets je iPhone verlaat.",
      ],
    },
    {
      id: "health",
      title: "Gezondheid-app (optioneel)",
      blocks: [
        "Of je de Gezondheid-app koppelt, kies je zelf, en de rest van de app werkt zonder net hetzelfde. Er wordt niets gelezen tot je op Koppel de Gezondheid-app tikt en toegang geeft in het toestemmingsscherm van iOS.",
        "Als je haar koppelt:",
        [
          "De app leest twee soorten gegevens: <strong>slaap</strong> en <strong>stappen</strong>. Ze leest de voorbije vier weken, om je voorbije 7 dagen naast je eigen gewoonlijke week te tonen.",
          "Ze leest ze alleen op je iPhone, wanneer ze die moet tonen. CalmCampus bewaart die waarden niet: de app houdt ze in het geheugen om ze te tonen en leest ze de volgende keer opnieuw uit de Gezondheid-app. Het enige wat bewaard wordt, is dat jij koos om te koppelen.",
          "Ze schrijft nooit iets in de Gezondheid-app en vraagt daar ook geen toestemming voor.",
          "Je gezondheidsgegevens worden nergens naartoe gestuurd, met niemand gedeeld en niet gebruikt voor advertenties of marketing.",
          "Ze veranderen niets aan het resultaat van je check-in.",
        ],
        "Je kunt de toegang altijd wijzigen of uitzetten in de Gezondheid-app of in Instellingen, Privacy en beveiliging, Gezondheid. In de app kun je de Gezondheid-app ook verbergen via Over.",
      ],
    },
    {
      id: "screen-time",
      title: "Schermtijd",
      blocks: [
        "Schermtijd lezen is gepland. Het zit niet in de huidige versie van de app. We werken dit beleid bij voordat het wordt toegevoegd.",
      ],
    },
    {
      id: "reminder",
      title: "De wekelijkse herinnering",
      blocks: [
        "De herinnering is optioneel en staat uit tot je haar aanzet in Over. Het is een lokale melding, ingepland op je iPhone voor zondag om 18 uur. Er komt geen server aan te pas, en als je haar uitzet, wordt ze verwijderd.",
      ],
    },
    {
      id: "links",
      title: "Links, telefoonnummers en feedback",
      blocks: [
        "Ondersteuningslinks openen in je browser, telefoonnummers in je telefoon-app en e-mailadressen in je mail-app, en alleen als je erop tikt. De sites en diensten die je zo opent, hebben hun eigen privacybeleid.",
        "Stuur feedback, in Over, opent een e-mailconcept in je eigen mail-app. Er wordt niets uit de app bijgevoegd en er wordt niets verstuurd tot jij op verzenden drukt.",
        "Als je ons mailt, vanuit de app of vanaf deze website, komt je bericht bij het CalmCampus-team aan als een gewone e-mail, met je e-mailadres en wat je schreef. Onze mailbox wordt gehost door Google. We lezen je bericht, gebruiken het alleen om je te antwoorden en om CalmCampus te verbeteren, en wissen het als je daarom vraagt. Stuur ons alsjeblieft niets over je gezondheid: we zijn geen hulpdienst.",
      ],
    },
    {
      id: "delete",
      title: "Je gegevens wissen",
      blocks: [
        "In de app wist Over, Wis mijn gegevens elk antwoord en elke instelling op je iPhone en zet het de herinnering uit. Het onthoudt alleen dat je het welkomstscherm al zag, zodat dat scherm niet terugkomt. Dit kan niet ongedaan gemaakt worden. Als je de app verwijdert, worden ze ook gewist.",
        "De toegang tot de Gezondheid-app wordt door iOS beheerd: je wijzigt die in de Gezondheid-app of in Instellingen, niet in CalmCampus.",
      ],
    },
    {
      id: "backups",
      title: "Back-ups en iCloud",
      blocks: [
        "De app synchroniseert niet met iCloud. Zoals alle appgegevens kunnen je antwoorden en instellingen in de back-up van je iPhone zitten, in iCloud of op een computer, als je back-ups aanstaan. Die back-up is van jou en je Apple-account, en CalmCampus krijgt er nooit een kopie van.",
      ],
    },
    {
      id: "website",
      title: "Deze website",
      blocks: [
        "calmcampus.app is een statische website. Ze gebruikt geen cookies, geen analyses, geen trackers en geen scripts of lettertypes van derden.",
        'Ze wordt gehost door Vercel. Zoals elke webhost verwerkt Vercel de gewone gegevens van een verzoek, zoals je IP-adres, je browsertype en het adres van de pagina die je opent, om de pagina\'s te tonen en de dienst te beveiligen. Wij gebruiken die gegevens niet om bezoekers te volgen of te profileren. Zie de <a href="https://vercel.com/legal/privacy-notice" hreflang="en">privacyverklaring van Vercel</a> (Engelstalig).',
        "Links naar andere sites, zoals LinkedIn, GitHub of de pagina om een gesprek in te plannen, brengen je naar diensten met hun eigen privacybeleid.",
      ],
    },
    {
      id: "rights",
      title: "Je rechten",
      blocks: [
        'Volgens de AVG kun je ons vragen welke gegevens we over je hebben, en vragen om ze te verbeteren of te wissen. Voor de app hebben we niets op te zoeken: je antwoorden staan alleen op je iPhone, en je kunt ze zelf wissen. Voor e-mails die je ons stuurde, schrijf naar <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
        'Ben je niet tevreden met ons antwoord, dan kun je een klacht indienen bij de Belgische <a href="https://www.gegevensbeschermingsautoriteit.be/burger">Gegevensbeschermingsautoriteit</a>.',
      ],
    },
    {
      id: "changes",
      title: "Wijzigingen in dit beleid",
      blocks: [
        "We werken dit beleid bij telkens als de app verandert wat ze leest of bewaart, bijvoorbeeld voordat schermtijd wordt toegevoegd, en we passen de datum bovenaan deze pagina aan. Laatst bijgewerkt: 11 december 2026.",
      ],
    },
  ],
  contact: {
    label: "Vragen",
    title: "Vragen over je privacy?",
    lead: "Schrijf ons. We antwoorden op elk bericht.",
  },
};

export default nl;
