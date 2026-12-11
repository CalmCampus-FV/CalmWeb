// Privacybeleid (calmcampus.app/nl/privacy/), in het Nederlands. Dezelfde vorm als en.ts.
import type en from "./en";

const nl: typeof en = {
  title: "Privacybeleid | CalmCampus",
  description:
    "Hoe de CalmCampus-app voor iPhone, calmcampus.app, de demo's en de formulieren met je gegevens omgaan. Antwoorden blijven op je iPhone, de Gezondheid-app is optioneel en wordt alleen op de telefoon gelezen, en er is geen tracking.",
  ogTitle: "Privacybeleid van CalmCampus",
  ogDescription:
    "Antwoorden blijven op je iPhone. De Gezondheid-app is optioneel en wordt alleen op de telefoon gelezen. Geen accounts, analyses of tracking.",
  hero: {
    tags: ["Je gegevens", "Bijgewerkt op 11 december 2026"],
    title: "Privacybeleid",
    lead: "Hoe de CalmCampus-app voor iPhone, onze websites, onze demo's en onze formulieren met je gegevens omgaan, in gewone woorden.",
  },
  summary: {
    title: "Kort samengevat",
    items: [
      "Je check-in-antwoorden en instellingen worden alleen op je iPhone bewaard. Wij krijgen ze nooit.",
      "De app heeft geen accounts, geen analyses, geen tracking, geen advertenties en geen code van derden.",
      "De Gezondheid-app is optioneel. Als je die koppelt, leest de app je slaap en stappen op je iPhone, schrijft ze nooit iets in Gezondheid en stuurt ze die gegevens nergens naartoe.",
      "Je kunt alles wat de app bewaart op elk moment met één knop wissen.",
      "Onze websites en browserdemo's gebruiken geen cookies, analyses of trackers. Wat je in een demo invult, blijft in je browser.",
      "Onze formulieren werken anders: ze sturen je antwoorden naar een database in de EU. Elk formulier zegt vóór de eerste vraag wat het bewaart, en hoe lang.",
    ],
  },
  sections: [
    {
      id: "who",
      title: "Wie verantwoordelijk is",
      blocks: [
        "CalmCampus is een studentenproject van Florian Braùn en Hélène David, in Leuven, België. De app is een studentenprototype. Florian Braùn en Hélène David beslissen hoe je gegevens gebruikt worden: volgens de AVG zijn zij de verwerkingsverantwoordelijken.",
        'Heb je een vraag over je privacy, schrijf dan naar <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
        "Dit beleid geldt voor de CalmCampus-app voor iPhone, deze website (calmcampus.app), onze documenten (docs.calmcampus.app), onze browserdemo's (uni.calmcampus.app en biz.calmcampus.app) en onze formulieren (form.calmcampus.app). CalmCampus is gemaakt voor studenten in het hoger onderwijs en voor volwassenen op het werk. Het is niet bedoeld voor kinderen.",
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
      id: "apple",
      title: "Wat Apple met ons deelt",
      blocks: [
        "Apple levert de app, via TestFlight zolang ze getest wordt en later via de App Store. Apple beheert je Apple-account en je downloads volgens zijn eigen privacybeleid, en CalmCampus ziet die niet. Wel deelt Apple een paar dingen met appontwikkelaars:",
        [
          "<strong>TestFlight.</strong> Als we je per e-mail uitnodigden, zien we de naam en het e-mailadres die we gebruikten. TestFlight toont ons ook wanneer de app geïnstalleerd werd, hoeveel sessies en crashes er waren, en de feedback of schermafbeeldingen die je zelf vanuit TestFlight stuurt.",
          "<strong>Crashrapporten en appstatistieken.</strong> Als Deel met appontwikkelaars aanstaat in Instellingen, Privacy en beveiliging, Analyse en verbeteringen, stuurt Apple ons crashrapporten en statistieken over hoe de app gebruikt wordt, in een vorm die je volgens Apple niet identificeert. Je kunt dat daar altijd uitzetten.",
        ],
        "We gebruiken dit alleen om problemen in de app op te lossen.",
      ],
    },
    {
      id: "links",
      title: "Links, telefoonnummers en e-mails",
      blocks: [
        "Ondersteuningslinks openen in je browser, telefoonnummers in je telefoon-app en e-mailadressen in je mail-app, en alleen als je erop tikt. De sites en diensten die je zo opent, hebben hun eigen privacybeleid.",
        "Stuur feedback, in Over, opent een e-mailconcept in je eigen mail-app. Er wordt niets uit de app bijgevoegd en er wordt niets verstuurd tot jij op verzenden drukt.",
        "Als je ons mailt, vanuit de app, een website of een demo, komt je bericht bij het CalmCampus-team aan als een gewone e-mail, met je e-mailadres en wat je schreef. Onze mailbox wordt gehost door Google. We lezen je bericht en gebruiken het alleen om je te antwoorden en om CalmCampus te verbeteren. Stuur ons alsjeblieft niets over je gezondheid: we zijn geen hulpdienst.",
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
      title: "Deze website en onze documenten",
      blocks: [
        "calmcampus.app en docs.calmcampus.app zijn statische websites. Ze gebruiken geen cookies, geen analyses, geen trackers en geen scripts of lettertypes van derden.",
        'Ze worden gehost door Vercel. Zoals elke webhost verwerkt Vercel de gewone gegevens van een verzoek, zoals je IP-adres, je browsertype en het adres van de pagina die je opent, om de pagina\'s te tonen en de dienst te beveiligen. Wij gebruiken die gegevens niet om bezoekers te volgen of te profileren. Zie de <a href="https://vercel.com/legal/privacy-notice" hreflang="en">privacyverklaring van Vercel</a> (Engelstalig).',
        "Links naar andere sites, zoals LinkedIn, GitHub of de pagina om een gesprek in te plannen, brengen je naar diensten met hun eigen privacybeleid.",
      ],
    },
    {
      id: "demos",
      title: "Browserdemo's",
      blocks: [
        "Op uni.calmcampus.app en biz.calmcampus.app staan demo's van CalmCampus die in je browser werken. Het zijn niet de iPhone-app.",
        [
          "Wat je in een demo invult, zoals je antwoorden, de taal en welke onderdelen je al probeerde, blijft in de opslag van je browser op je toestel. Het wordt nooit naar ons gestuurd.",
          "De vorige weken en telefoongegevens in een demo zijn verzonnen voorbeelden.",
          "Sommige demo's bewaren een kopie van hun eigen bestanden op je toestel, zodat ze ook zonder verbinding openen.",
          "Je kunt de gegevens van een demo wissen met de wisknop, als die er is, of door de browsergegevens voor de site te wissen.",
        ],
        "De demo's gebruiken geen cookies, analyses of trackers. Net als deze website worden ze gehost door Vercel.",
      ],
    },
    {
      id: "forms",
      title: "Formulieren",
      blocks: [
        "We hebben eigen formulieren op form.calmcampus.app, bijvoorbeeld voor enquêtes of om je te laten weten wanneer de app klaar is. Anders dan de app moet een formulier je antwoorden naar een server sturen. Vóór de eerste vraag toont elk formulier een privacyverklaring die zegt of het anoniem of op naam is, wat het bewaart en hoe lang. Die verklaring vult dit beleid aan.",
        [
          "<strong>Anonieme formulieren</strong> bewaren je antwoorden zonder je naam, e-mailadres, IP-adres, toestelgegevens, cookies of account, en zonder datum die preciezer is dan de week. We kunnen niet zien welke antwoorden van jou zijn, dus we kunnen ze niet wissen nadat je ze verstuurd hebt. Schrijf in open vragen alsjeblieft geen namen of details die jou of anderen herkenbaar maken.",
          "<strong>E-mail voor nieuws.</strong> Bij sommige anonieme formulieren kun je een e-mailadres achterlaten om van ons te horen. Dat is optioneel en wordt los van je antwoorden bewaard, zonder enig verband tussen de twee.",
          "<strong>Formulieren op naam</strong> vragen alleen de gegevens die het formulier nodig heeft, zoals je naam en e-mailadres, en alleen met je toestemming. Ze worden automatisch gewist aan het einde van de termijn die het formulier vermeldt. Na het versturen krijg je een wiscode: daarmee kun je je antwoorden altijd zelf wissen op form.calmcampus.app/f/.",
          "<strong>Terwijl je een formulier invult</strong>, blijven je antwoorden in de opslag van je browser, zodat je later verder kunt. Ze worden gewist als je verstuurt. Sommige formulieren onthouden op je toestel ook dat je al geantwoord hebt.",
        ],
        "Verzoeken naar form.calmcampus.app lopen via Cloudflare, dat je IP-adres ziet terwijl het ze aflevert. Wij bewaren het niet, en onze server houdt geen logboek van verzoeken bij. De antwoorden worden bewaard in een Supabase-database in Frankfurt, Duitsland. Alleen het CalmCampus-team kan inloggen om ze te lezen, en de formulieren laden niets van derden.",
      ],
    },
    {
      id: "providers",
      title: "Wie gegevens voor ons verwerkt",
      blocks: [
        "We gebruiken een paar dienstverleners om CalmCampus te laten werken. Elk van hen verwerkt gegevens alleen om ons die dienst te leveren:",
        [
          "<strong>Google</strong> host onze mailbox, contact@calmcampus.app.",
          "<strong>Vercel</strong> host calmcampus.app, docs.calmcampus.app, de demo's en de formulierpagina's.",
          "<strong>Cloudflare</strong> levert verzoeken naar form.calmcampus.app af en geeft formulierantwoorden door aan de database.",
          "<strong>Supabase</strong> bewaart formulierantwoorden, in Frankfurt, Duitsland.",
        ],
        "Google, Vercel en Cloudflare zijn gevestigd in de Verenigde Staten, dus gegevens die ze voor ons verwerken, kunnen daar verwerkt worden. Alle drie zijn gecertificeerd onder het EU-VS-kader voor gegevensbescherming (Data Privacy Framework), waarvan de Europese Commissie oordeelde dat het persoonsgegevens passend beschermt. Supabase houdt onze database in de EU; voor toegang van buiten de EU gebruikt het de standaardcontractbepalingen van de Europese Commissie.",
        "We verkopen je gegevens niet en delen ze met niemand anders, ook niet met universiteiten of werkgevers.",
      ],
    },
    {
      id: "basis",
      title: "Waarom we je gegevens mogen gebruiken",
      blocks: [
        "De AVG vraagt ons te vermelden wat elk gebruik van je gegevens toelaat:",
        [
          "<strong>De app.</strong> We krijgen niets uit de app, dus we hebben geen appgegevens over jou. Het lezen van de Gezondheid-app steunt op de toestemming die je in iOS geeft, en die je altijd kunt intrekken.",
          "<strong>E-mails die je ons stuurt</strong>, en wat Apple met ons deelt: ons gerechtvaardigd belang om je te antwoorden en CalmCampus te verbeteren (artikel 6, lid 1, f, van de AVG).",
          "<strong>Het tonen van de websites, demo's en formulieren</strong>: ons gerechtvaardigd belang om de pagina's te tonen en te beveiligen (artikel 6, lid 1, f).",
          "<strong>Formulieren op naam en een e-mailadres voor nieuws</strong>: je toestemming (artikel 6, lid 1, a). Je kunt die altijd intrekken; dat verandert niets aan wat eerder gebeurde.",
        ],
        "Je bent nooit verplicht ons gegevens te geven. De app werkt zonder account of e-mailadres, en je kunt elke check-in-vraag overslaan. We nemen geen geautomatiseerde beslissingen over jou en doen niet aan profilering: het resultaat van de check-in wordt op je iPhone berekend, en alleen jij ziet het.",
      ],
    },
    {
      id: "retention",
      title: "Hoe lang we gegevens bewaren",
      blocks: [
        [
          "<strong>Appgegevens</strong> blijven op je iPhone tot je ze wist.",
          "<strong>E-mails die je ons stuurt</strong>: zolang we ze nodig hebben om je te antwoorden, en hooguit 12 maanden na ons laatste antwoord. We wissen ze eerder als je dat vraagt.",
          "<strong>Een e-mailadres dat je op een formulier achterliet voor nieuws</strong>: tot we het nieuws hebben gestuurd waar je om vroeg, en hooguit 12 maanden nadat je het achterliet.",
          "<strong>Antwoorden op formulieren op naam</strong>: zolang het formulier vermeldt, daarna worden ze automatisch gewist.",
          "<strong>Antwoorden op anonieme formulieren</strong>: zolang de privacyverklaring van het formulier vermeldt.",
          "<strong>Gegevens van verzoeken</strong> bij Vercel en Cloudflare: korte tijd, volgens hun eigen regels. Wij bewaren er geen kopie van.",
          "<strong>Wat Apple deelt</strong>: Apple beslist hoe lang het dat aan ons toont. Wij bewaren er geen kopie van.",
        ],
      ],
    },
    {
      id: "rights",
      title: "Je rechten",
      blocks: [
        "Volgens de AVG kun je ons vragen:",
        [
          "welke gegevens we over je hebben, en een kopie ervan;",
          "om ze te verbeteren, of om ze te wissen;",
          "om het gebruik ervan te beperken, of ermee te stoppen als we op ons gerechtvaardigd belang steunen;",
          "om gegevens die je ons met je toestemming gaf in een gangbaar formaat te krijgen, of ze aan iemand anders te laten bezorgen.",
        ],
        'Schrijf naar <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>. We antwoorden binnen een maand. Voor de app hebben we niets op te zoeken: je antwoorden staan alleen op je iPhone, en je kunt ze zelf wissen. Antwoorden op anonieme formulieren zijn niet tot jou te herleiden, dus we kunnen ze niet terugvinden of wissen.',
        'Ben je niet tevreden met ons antwoord, dan kun je een klacht indienen bij de Belgische <a href="https://www.gegevensbeschermingsautoriteit.be/burger">Gegevensbeschermingsautoriteit</a>, of bij de autoriteit van het EU-land waar je woont.',
      ],
    },
    {
      id: "changes",
      title: "Wijzigingen in dit beleid",
      blocks: [
        "We werken dit beleid bij telkens als de app, de demo's of de formulieren veranderen wat ze lezen of bewaren, bijvoorbeeld voordat schermtijd wordt toegevoegd, en we passen de datum bovenaan deze pagina aan. Laatst bijgewerkt: 11 december 2026.",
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
