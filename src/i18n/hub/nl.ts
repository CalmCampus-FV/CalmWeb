// The hub (calmcampus.app/nl/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
import type en from "./en";

const nl: typeof en = {
  title: "CalmCampus in Leuven: een wekelijkse check-in voor universiteitsstudenten, privé op je telefoon",
  description:
    "CalmCampus is een korte wekelijkse welzijnscheck-in voor universiteitsstudenten, gestart in Leuven. Hij duurt minder dan een minuut en de antwoorden blijven op de telefoon. Voor universiteiten, voor bedrijven, en de app.",
  ogDescription:
    "Een korte wekelijkse check-in waarbij je antwoorden op je telefoon blijven. Voor universiteiten, voor bedrijven, en de app.",
  orgDescription:
    "CalmCampus is een korte wekelijkse welzijnscheck-in voor universiteitsstudenten, gestart in Leuven. Hij duurt minder dan een minuut en de antwoorden blijven op de telefoon. Geen medische dienst.",
  hero: {
    tags: ["Welzijn, op je toestel", "Gestart op de KU Leuven KICK Challenge 2026"],
    title: "CalmCampus is een rustige wekelijkse check-in. Je antwoorden blijven op je telefoon.",
    lead: "CalmCampus is een korte check-in voor studenten, gebouwd rond privacy. We zijn een klein studententeam en we staan nog aan het begin. Kies waar je wilt beginnen.",
  },
  /** Heading of the three cards, read by screen readers only. */
  startHeading: "Waar wil je beginnen?",
  cards: {
    universities: {
      title: "Voor universiteiten",
      text: "Voor studentendiensten en onderzoekers. Wat we bouwen, het onderzoek erachter en hoe we graag met jullie zouden samenwerken.",
      cta: "Voor universiteiten",
    },
    companies: {
      title: "Voor bedrijven",
      text: "Voor werkgevers die het welzijn van hun medewerkers belangrijk vinden. We praten graag met je over de vraag of een versie voor de werkvloer zou kunnen helpen.",
      cta: "Voor bedrijven",
    },
    app: {
      title: "De app",
      text: "Een wekelijkse check-in voor iPhone. Komt binnenkort, maar is nog niet beschikbaar.",
      cta: "Naar de app",
    },
  },
  privacy: {
    label: "Privacy",
    title: "Antwoorden blijven op de telefoon.",
    lead: "Geen accounts en geen analytics. Niets over een individuele persoon komt bij een universiteit of een werkgever terecht.",
    items: [
      {
        icon: "phone",
        title: "Alleen op het toestel",
        text: "Antwoorden op de check-in blijven op de telefoon. Als je de Gezondheid-app koppelt, leest de app slaap, stappen en nog een paar welzijnswaarden alleen op de telefoon. Schermtijd zou daar ook blijven: het lezen ervan is gepland.",
      },
      { icon: "lock", title: "Geen analytics", text: "Geen trackers en geen advertentienetwerken." },
      { icon: "check", title: "Welzijn, geen diagnose", text: "CalmCampus stelt geen diagnose en behandelt niet." },
    ],
  },
  report: {
    label: "Impactrapport",
    title: "Onze inzet voor welzijn.",
    lead: "De principes waarop CalmCampus gebouwd is, welke gegevens de eerste versie gebruikt en de vragen die nog openliggen. Er zijn nog geen resultaten.",
    cta: "Lees het impactrapport",
  },
  team: {
    label: "Het team",
    title: "De mensen achter CalmCampus.",
    lead: "Twee studenten die CalmCampus zijn begonnen op de KU Leuven KICK Challenge 2026.",
    people: [
      {
        name: "Florian Braùn",
        role: "Medeoprichter · Product en techniek",
        study: "Toegepaste informatica (AI & data engineering)",
        url: "https://braunf.com",
        site: "braunf.com",
        initials: "FB",
        tone: "sage",
      },
      {
        name: "Hélène David",
        role: "Medeoprichter · Business",
        study: "International Business Management (Marketing)",
        url: "https://helene-david.com",
        site: "helene-david.com",
        initials: "HD",
        tone: "terra",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Laten we praten.",
    lead: "Werk je aan een universiteit of in een bedrijf, of heb je gewoon een vraag? Schrijf ons. We beantwoorden elk bericht.",
  },
};

export default nl;
